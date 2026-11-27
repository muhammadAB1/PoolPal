import { colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';

type BookmarkButtonProps = {
  saved: boolean;
  /** Read out by screen readers: "Save lesson" or "Remove bookmark". */
  label: string;
  onPress: () => void;
};

/**
 * Round button that saves or unsaves a lesson: an outline bookmark when it isn't saved,
 * a filled teal bookmark on a soft aqua circle when it is.
 * The circle is 40px; hitSlop makes the touch area 48px.
 */
export default function BookmarkButton({ saved, label, onPress }: BookmarkButtonProps) {
  return (
    <TouchableOpacity
      className={`h-10 w-10 items-center justify-center rounded-full ${saved ? 'bg-surface-soft-aqua' : ''}`}
      activeOpacity={0.7}
      onPress={onPress}
      hitSlop={4}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: saved }}
    >
      <Ionicons
        name={saved ? 'bookmark' : 'bookmark-outline'}
        size={20}
        color={saved ? colors.brand.blueDark : colors.text.sub}
      />
    </TouchableOpacity>
  );
}
