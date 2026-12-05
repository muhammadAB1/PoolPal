import { WEEKDAYS, type Weekday } from '@/data/poolWeeklyReminder';
import i18n from '@/lib/i18n';
import type { Pool } from '@/lib/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Linking, Platform } from 'react-native';

/** Each pool gets its own notification id: `weekly-reminder:<poolId>`. */
const ID_PREFIX = 'weekly-reminder';
const CHANNEL_ID = 'reminders-test';

function reminderId(poolId: string) {
  return `${ID_PREFIX}:${poolId}`;
}

function hour24(time: string) {
  const match = /^(\d{1,2}):00\s*(AM|PM)$/i.exec(time.trim());
  if (!match) return null;
  const hour = Number(match[1]);
  if (hour < 1 || hour > 12) return null;
  const isPm = match[2].toUpperCase() === 'PM';
  if (hour === 12) return isPm ? 12 : 0;
  return isPm ? hour + 12 : hour;
}

/** expo-notifications weekly trigger values: weekday 1 = Sunday ... 7 = Saturday. */
function weeklyTriggerTime(day?: Weekday | null, time?: string | null) {
  if (!day || !time) return null;
  const hour = hour24(time);
  const index = WEEKDAYS.indexOf(day);
  if (hour == null || index < 0) return null;
  return { weekday: index + 1, hour };
}

if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

function enabledKey(poolId: string) {
  return `weeklyReminderOn:${poolId}`;
}

export async function isWeeklyReminderEnabled(poolId: string) {
  return (await AsyncStorage.getItem(enabledKey(poolId))) !== '0';
}

async function getPermission() {
  // Android: create the channel before asking for permission.
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  let permission = await Notifications.getPermissionsAsync();
  if (permission.status !== 'granted' && permission.canAskAgain) {
    permission = await Notifications.requestPermissionsAsync();
  }
  return permission;
}

/** Repeats every week on the pool's day and hour, even if the app is never opened again. */
async function schedule(pool: Pool, when: { weekday: number; hour: number }) {
  await Notifications.scheduleNotificationAsync({
    identifier: reminderId(pool.id),
    content: {
      title: i18n.t('weekly_reminder_notification_title', { poolName: pool.pool_name }),
      body: i18n.t('weekly_reminder_notification_body'),
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
      weekday: when.weekday,
      hour: when.hour,
      minute: 0,
      channelId: CHANNEL_ID,
    },
  });
}

/**
 * Rebuilds the reminders of all the user's pools (app start, pool added/edited/deleted, logout).
 * Never turns a reminder off, so granting permission later in Settings still works.
 */
export async function syncPoolReminders(pools: Pool[]) {
  if (Platform.OS === 'web') return;

  // Clear every old reminder first, including ones for deleted pools.
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(
    scheduled
      .filter((item) => item.identifier.startsWith(ID_PREFIX))
      .map((item) => Notifications.cancelScheduledNotificationAsync(item.identifier)),
  );

  const toSchedule: { pool: Pool; when: { weekday: number; hour: number } }[] = [];
  for (const pool of pools) {
    const when = weeklyTriggerTime(pool.reminder_day, pool.reminder_time);
    if (when && (await isWeeklyReminderEnabled(pool.id))) toSchedule.push({ pool, when });
  }
  if (toSchedule.length === 0) return;

  const permission = await getPermission();
  if (permission.status !== 'granted') return;

  await Promise.all(toSchedule.map(({ pool, when }) => schedule(pool, when)));
}

/**
 * Called when the user flips the reminder switch for one pool.
 * Returns true if the reminder is now scheduled.
 */
export async function setPoolReminder(pool: Pool, enabled: boolean) {
  await AsyncStorage.setItem(enabledKey(pool.id), enabled ? '1' : '0');
  if (Platform.OS === 'web') return false;

  await Notifications.cancelScheduledNotificationAsync(reminderId(pool.id));

  const when = weeklyTriggerTime(pool.reminder_day, pool.reminder_time);
  if (!enabled || !when) return false;

  const permission = await getPermission();
  if (permission.status !== 'granted') {
    await AsyncStorage.setItem(enabledKey(pool.id), '0');
    if (!permission.canAskAgain) await Linking.openSettings();
    return false;
  }

  await schedule(pool, when);
  return true;
}
