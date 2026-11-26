import { Text, TouchableOpacity } from 'react-native';

type BackLinkProps = {
  /** Where it goes back to, e.g. "Learning library" or a chapter title. */
  label: string;
  onPress: () => void;
};

/**
 * Teal "‹  Label" text link at the top of the Learn chapter and lesson screens.
 * Switches views inside Learn, so it takes onPress instead of using the router.
 */
export default function BackLink({ label, onPress }: BackLinkProps) {
  return (
    <TouchableOpacity
      className="min-h-[44px] justify-center self-start"
      activeOpacity={0.78}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Text className="text-[15px] font-bold text-[#285C66]">{'‹  ' + label}</Text>
    </TouchableOpacity>
  );
}
