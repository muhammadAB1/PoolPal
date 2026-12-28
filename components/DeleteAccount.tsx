import { useSupabase } from '@/hooks/supabaseHooks';
import { getStorePurchases, type StorePurchases } from '@/lib/purchases';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Linking, Modal, Pressable, Text, TouchableOpacity, View } from 'react-native';

type DeleteAccountProps = {
  userId: string;
  /** Runs after the account is gone and the user is signed out. */
  onDeleted: () => Promise<void>;
};

const RED = '#C3363A';

/** The "Delete account" button on the profile screen, and the popup that asks before deleting. */
export default function DeleteAccount({ userId, onDeleted }: DeleteAccountProps) {
  const { t } = useTranslation();
  const { deleteAccount, logout } = useSupabase();
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [purchases, setPurchases] = useState<StorePurchases | null>(null);

  // Only the store can stop its own payments. Warn too when we couldn't check.
  const paysInStore = !purchases || purchases.canStillCharge;

  const open = async () => {
    setBusy(true);
    setPurchases(await getStorePurchases(userId));
    setBusy(false);
    setFailed(false);
    setVisible(true);
  };

  const close = () => {
    if (!busy) setVisible(false);
  };

  const confirm = async () => {
    setBusy(true);
    setFailed(false);
    const { error } = await deleteAccount();
    if (error) {
      setBusy(false);
      setFailed(true);
      return;
    }
    await logout(); // The login is already gone on the server. This clears it from the phone.
    setVisible(false);
    await onDeleted();
  };

  return (
    <>
      <TouchableOpacity
        className="mt-3 min-h-12 items-center justify-center"
        onPress={open}
        disabled={busy}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel={t('account_delete')}
        accessibilityState={{ disabled: busy, busy }}
      >
        {busy && !visible ? (
          <ActivityIndicator color={RED} />
        ) : (
          <Text className="text-body font-jakarta-bold" style={{ color: RED }}>
            {t('account_delete')}
          </Text>
        )}
      </TouchableOpacity>

      <Modal visible={visible} transparent animationType="fade" onRequestClose={close}>
        <Pressable
          className="flex-1 items-center justify-center px-6"
          style={{ backgroundColor: 'rgba(7,59,92,0.45)' }}
          onPress={close}
          accessible={false}
        >
          <Pressable
            onPress={() => {}}
            accessible={false}
            className="w-full max-w-90 bg-surface-white rounded-3xl p-5"
          >
            <Text className="text-h3 font-jakarta-extrabold text-brand-navy" accessibilityRole="header">
              {t('account_delete_confirm_title')}
            </Text>
            <Text className="text-body font-jakarta text-sub mt-2.5 leading-relaxed">
              {t('account_delete_confirm_desc')}
            </Text>

            {paysInStore && (
              <View className="mt-4 rounded-2xl bg-warning-bg px-4 pt-3.5 pb-3.5">
                <Text className="text-body font-jakarta text-charcoal leading-relaxed">
                  {t('account_delete_store_warning')}
                </Text>
                {purchases && (
                  <TouchableOpacity
                    className="min-h-11 justify-center self-start"
                    onPress={() => void Linking.openURL(purchases.manageUrl)}
                    disabled={busy}
                    accessibilityRole="link"
                  >
                    <Text className="text-body font-jakarta-bold text-brand-blue">
                      {t('account_delete_open_store')}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}

            {failed && (
              <Text
                className="text-body font-jakarta-bold mt-4"
                style={{ color: RED }}
                accessibilityLiveRegion="polite"
              >
                {t('account_delete_error')}
              </Text>
            )}

            <TouchableOpacity
              className="btn mt-5 min-h-12"
              style={{ backgroundColor: RED }}
              onPress={confirm}
              disabled={busy}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel={t('account_delete')}
              accessibilityState={{ disabled: busy, busy }}
            >
              {busy ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="btn__label btn__label--primary">{t('account_delete')}</Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              className="btn btn--secondary mt-2.5 min-h-12"
              onPress={close}
              disabled={busy}
              activeOpacity={0.7}
              accessibilityRole="button"
            >
              <Text className="btn__label btn__label--secondary">{t('account_delete_keep')}</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
