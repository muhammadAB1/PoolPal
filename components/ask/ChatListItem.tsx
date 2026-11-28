import { colors } from '@/constants/theme';
import { answerBlocks, type Chat } from '@/data/askPoolTonic';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type ChatListItemProps = {
  chat: Chat;
  /** True while PoolTonic is answering in this chat. */
  sending: boolean;
  /** Draws the line above the row (every row except the first). */
  showDivider: boolean;
  onPress: () => void;
};

/** One row in "Your chats": the first question, the latest message and its time. */
export default function ChatListItem({ chat, sending, showDivider, onPress }: ChatListItemProps) {
  const { t, i18n } = useTranslation();

  // The latest message's first line, without its bullet or step number.
  const last = chat.messages[chat.messages.length - 1];
  const lastLine = last ? (answerBlocks(last.text)[0]?.text ?? last.text) : '';
  const preview = sending
    ? t('ask.thinkingPreview')
    : last?.role === 'user'
      ? t('ask.youSaid', { text: lastLine })
      : lastLine;
  const time = new Date(chat.updatedAt).toLocaleTimeString(i18n.language, { hour: 'numeric', minute: '2-digit' });

  return (
    <TouchableOpacity
      className={`ask-chat-row ${showDivider ? 'border-t border-border-default' : ''}`}
      activeOpacity={0.7}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${chat.title}. ${preview}. ${time}`}
    >
      <View className="min-w-0 flex-1">
        <View className="flex-row items-center gap-2">
          <Text className="ask-chat-row__title" numberOfLines={1}>
            {chat.title}
          </Text>
          <Text className="ask-chat-row__time">{time}</Text>
        </View>
        <Text className={`ask-chat-row__preview ${sending ? 'ask-chat-row__preview--thinking' : ''}`} numberOfLines={1}>
          {preview}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.text.sub} />
    </TouchableOpacity>
  );
}
