import { Text, TouchableOpacity } from 'react-native';

type LearnButtonProps = {
  label: string;
  onPress: () => void;
  /** White button with a teal label instead of the teal primary button. */
  secondary?: boolean;
  /** Faded and not tappable, e.g. "Previous" on the first card. */
  disabled?: boolean;
};

/**
 * Button used across the Learn screens (Start, Resume, Next card, Quiz, Try again…).
 * Colours come from the Learn kit design.
 */
export default function LearnButton({ label, onPress, secondary = false, disabled = false }: LearnButtonProps) {
  return (
    <TouchableOpacity
      className={`min-h-[46px] items-center justify-center rounded-[11px] border px-[13px] py-[11px] ${
        secondary ? 'border-[#D9E7EB] bg-white' : 'border-[#285C66] bg-[#285C66]'
      } ${disabled ? 'opacity-[0.43]' : ''}`}
      activeOpacity={0.78}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <Text className={`text-center text-[14px] font-bold ${secondary ? 'text-[#285C66]' : 'text-white'}`}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}
