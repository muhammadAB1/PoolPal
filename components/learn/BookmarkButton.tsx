import { TouchableOpacity, View } from 'react-native';

type BookmarkButtonProps = {
  saved: boolean;
  /** Read out by screen readers: "Save lesson" or "Remove bookmark". */
  label: string;
  onPress: () => void;
};

/**
 * 44×44 button that saves or unsaves a lesson.
 * The bookmark shape is drawn with Views: a small rectangle with a notch at
 * the bottom (a square turned 45°, coloured like the button so it looks cut out).
 */
export default function BookmarkButton({ saved, label, onPress }: BookmarkButtonProps) {
  return (
    <TouchableOpacity
      className={`h-[44px] w-[44px] items-center justify-center rounded-[10px] border ${
        saved ? 'border-[#AED3C9] bg-[#E7F2EE]' : 'border-[#D9E7EB] bg-white'
      }`}
      activeOpacity={0.78}
      onPress={onPress}
      hitSlop={3}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: saved }}
    >
      {/* Drawing only: screen readers use the label above. */}
      <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <View
          className={`h-[16px] w-[13px] rounded-[2px] border-[1.5px] border-[#285C66] ${saved ? 'bg-[#84BCB2]' : ''}`}
        >
          <View
            className={`absolute -bottom-[5px] left-[1px] h-[8px] w-[8px] rotate-45 border-l-[1.5px] border-t-[1.5px] border-[#285C66] ${
              saved ? 'bg-[#E7F2EE]' : 'bg-white'
            }`}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}
