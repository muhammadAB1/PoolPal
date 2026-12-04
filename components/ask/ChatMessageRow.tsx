import AnswerProducts from '@/components/ask/AnswerProducts';
import { askImages } from '@/constants/images';
import { colors, shadow } from '@/constants/theme';
import { answerBlocks, type ChatMessage } from '@/data/askPoolTonic';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Image, Text, TouchableOpacity, View } from 'react-native';

type ChatMessageRowProps = {
  message: ChatMessage;
  /** Show this answer's follow-up chips (only under the latest answer). */
  showSuggestions: boolean;
  /** Sends a follow-up question. */
  onAsk: (question: string) => void;
  /** Sends a question that failed again. */
  onRetry: (message: ChatMessage) => void;
};

/** One message: the user's question on the right, or PoolTonic's answer on the left. */
export default function ChatMessageRow({ message, showSuggestions, onAsk, onRetry }: ChatMessageRowProps) {
  const { t } = useTranslation();

  if (message.role === 'user') {
    return (
      <View className="items-end">
        <View className="ask-bubble" accessible accessibilityLabel={t('ask.youSaid', { text: message.text })}>
          <Text className="ask-bubble__text" selectable>
            {message.text}
          </Text>
        </View>

        {message.failed ? (
          <TouchableOpacity
            className="min-h-11 flex-row items-center gap-1.5"
            activeOpacity={0.7}
            onPress={() => onRetry(message)}
            accessibilityRole="button"
            accessibilityLabel={`${t('ask.notSent')} ${t('ask.tryAgain')}`}
          >
            <Ionicons name="refresh" size={16} color={colors.brand.blueDark} />
            <Text className="text-[13.5px] leading-[19px] font-jakarta-semibold text-sub">{t('ask.notSent')}</Text>
            <Text className="text-[13.5px] leading-[19px] font-jakarta-bold text-[#285C66]">{t('ask.tryAgain')}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    );
  }

  const suggestions = showSuggestions ? (message.suggestions ?? []) : [];

  return (
    <View className="flex-row items-start gap-2.5">
      <Image source={askImages.mark} className="ask-avatar" resizeMode="contain" accessible={false} />

      <View className="min-w-0 flex-1 items-start">
        <View
          className="ask-answer gap-2"
          style={shadow.card}
          accessible
          accessibilityLabel={t('ask.poolTonicSaid', { text: message.text })}
        >
          {answerBlocks(message.text).map((block, index) => {
            if (block.type === 'bullet') {
              return (
                <View key={index} className="flex-row gap-2.5">
                  <View className="ask-answer__bullet" />
                  {/* shrink, not flex-1: the card sizes to its text, so the text must keep its own width */}
                  <Text className="ask-answer__text shrink" selectable>
                    {block.text}
                  </Text>
                </View>
              );
            }
            if (block.type === 'step') {
              return (
                <View key={index} className="flex-row gap-2.5">
                  <View className="ask-answer__step">
                    <Text className="ask-answer__step-label">{block.number}</Text>
                  </View>
                  <Text className="ask-answer__text shrink" selectable>
                    {block.text}
                  </Text>
                </View>
              );
            }
            return (
              <Text key={index} className="ask-answer__text" selectable>
                {block.text}
              </Text>
            );
          })}
        </View>

        {message.productIds?.length ? <AnswerProducts productIds={message.productIds} /> : null}

        {suggestions.length > 0 ? (
          <View className="mt-3 flex-row flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <TouchableOpacity
                // Index too: the model sometimes suggests the same question twice.
                key={`${index}-${suggestion}`}
                className="ask-chip"
                activeOpacity={0.75}
                onPress={() => onAsk(suggestion)}
                accessibilityRole="button"
              >
                <Text className="ask-chip__label">{suggestion}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}
      </View>
    </View>
  );
}
