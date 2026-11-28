import type { ChatSummary } from '@/data/askPoolTonic';
import { deleteChat } from '@/data/askPoolTonicChats';
import { useTranslation } from 'react-i18next';
import { Alert } from 'react-native';

/** Longest part of a chat's name shown in the "Delete this chat?" message. */
const TITLE_PREVIEW_LENGTH = 60;

/**
 * Returns a function that asks "Delete this chat?" and deletes it if the user agrees.
 * `onDeleted` runs afterwards so the screen can reload its list.
 */
export function useDeleteChat(onDeleted: () => void) {
  const { t } = useTranslation();

  return (chat: ChatSummary) => {
    const title =
      chat.title.length > TITLE_PREVIEW_LENGTH ? `${chat.title.slice(0, TITLE_PREVIEW_LENGTH).trimEnd()}…` : chat.title;

    Alert.alert(t('ask.deleteTitle'), t('ask.deleteBody', { title }), [
      { text: t('ask.cancel'), style: 'cancel' },
      {
        text: t('ask.delete'),
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteChat(chat.id);
            onDeleted();
          } catch {
            Alert.alert(t('ask.deleteFailed'));
          }
        },
      },
    ]);
  };
}
