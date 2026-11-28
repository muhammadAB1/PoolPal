import { colors, fontFamily } from '@/constants/theme';
import { MAX_QUESTION_LENGTH } from '@/data/askPoolTonic';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TextInput, TouchableOpacity, View } from 'react-native';

type AskComposerProps = {
  /** Called with the typed question. The field clears itself afterwards. */
  onSend: (text: string) => void;
  /** True while PoolTonic is answering. Typing still works; sending waits. */
  sending: boolean;
};

/** Question field and send button, pinned to the bottom of the Ask screens. */
export default function AskComposer({ onSend, sending }: AskComposerProps) {
  const { t } = useTranslation();
  // The typed text lives here, so each keystroke redraws only this bar, not the whole screen.
  const [text, setText] = useState('');
  const canSend = text.trim().length > 0 && !sending;

  const send = () => {
    if (!canSend) return;
    onSend(text);
    setText('');
  };

  return (
    <View className="ask-composer">
      <View className="ask-composer__field">
        <TextInput
          value={text}
          onChangeText={setText}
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
            fontSize: 16,
            lineHeight: 22,
            color: colors.text.charcoal,
            textAlignVertical: 'center',
          }}
        />
      </View>

      <TouchableOpacity
        className={`ask-send ${canSend ? '' : 'ask-send--disabled'}`}
        activeOpacity={0.8}
        disabled={!canSend}
        onPress={send}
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
