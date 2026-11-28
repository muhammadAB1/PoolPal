import { colors } from '@/constants/theme';
import { answerBlocks, chatTimeLabel, type ChatSummary } from '@/data/askPoolTonic';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

type ChatListItemProps = {
  chat: ChatSummary;
  /** Draws the line above the row (every row except the first in its card). */
  showDivider: boolean;
  onPress: () => void;
  /** Press and hold: asks to delete the chat. */
  onLongPress: () => void;
};

/** One chat in a list: its first question, the latest message and when it changed. */
export default function ChatListItem({ chat, showDivider, onPress, onLongPress }: ChatListItemProps) {
  const { t, i18n } = useTranslation();

  // The latest message's first line, without its bullet or step number.
  const lastLine = chat.lastMessage
    ? (answerBlocks(chat.lastMessage.text)[0]?.text ?? chat.lastMessage.text)
    : '';
  const preview = chat.lastMessage?.role === 'user' ? t('ask.youSaid', { text: lastLine }) : lastLine;
  const time = chatTimeLabel(chat.updatedAt, i18n.language);

  return (
    <TouchableOpacity
      className={`ask-chat-row ${showDivider ? 'border-t border-border-default' : ''}`}
      activeOpacity={0.7}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={350}
      accessibilityRole="button"
      accessibilityLabel={`${chat.title}. ${preview}. ${time}`}
      accessibilityHint={t('ask.deleteHint')}
      accessibilityActions={[{ name: 'delete', label: t('ask.delete') }]}
      onAccessibilityAction={(event) => {
        if (event.nativeEvent.actionName === 'delete') onLongPress();
      }}
    >
      <View className="min-w-0 flex-1">
        <View className="flex-row items-center gap-2">
          <Text className="ask-chat-row__title" numberOfLines={1}>
            {chat.title}
          </Text>
          <Text className="ask-chat-row__time">{time}</Text>
        </View>
        <Text className="ask-chat-row__preview" numberOfLines={1}>
          {preview}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.text.sub} />
    </TouchableOpacity>
  );
}
