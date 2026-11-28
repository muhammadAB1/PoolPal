import { colors, fontFamily } from '@/constants/theme';
import { MAX_QUESTION_LENGTH } from '@/data/askPoolTonic';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { TextInput, TouchableOpacity, View } from 'react-native';

type AskComposerProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  /** True while PoolTonic is answering. Typing still works; sending waits. */
  sending: boolean;
};

/** Question field and send button, pinned to the bottom of the chat. */
export default function AskComposer({ value, onChangeText, onSend, sending }: AskComposerProps) {
  const { t } = useTranslation();
  const canSend = value.trim().length > 0 && !sending;

  return (
    <View className="ask-composer">
      <View className="ask-composer__field">
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={t('ask.placeholder')}
          placeholderTextColor={colors.text.sub}
          selectionColor={colors.brand.blue}
          cursorColor={colors.brand.blueDark}
          accessibilityLabel={t('ask.placeholder')}
          multiline
          maxLength={MAX_QUESTION_LENGTH}
          style={{
            maxHeight: 120,
            paddingTop: 12,
            paddingBottom: 12,
            fontFamily: fontFamily.regular,
            fontSize: 15,
            lineHeight: 20,
            color: colors.text.charcoal,
            textAlignVertical: 'center',
          }}
        />
      </View>

      <TouchableOpacity
        className={`ask-send ${canSend ? '' : 'ask-send--disabled'}`}
        activeOpacity={0.8}
        disabled={!canSend}
        onPress={onSend}
        accessibilityRole="button"
        accessibilityLabel={t('ask.send')}
        accessibilityState={{ disabled: !canSend }}
      >
        {/* The plane's point sits right of centre, so nudge it to look centred */}
        <Ionicons name="send" size={19} color={canSend ? colors.surface.white : colors.text.sub} style={{ marginLeft: 3 }} />
      </TouchableOpacity>
    </View>
  );
}
