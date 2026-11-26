import { View } from 'react-native';

type ProgressBarProps = {
  /** Read out by screen readers, e.g. "Learning progress". */
  label: string;
  value: number;
  total: number;
};

/**
 * Thin progress track used on the Learn library and chapter screens.
 * Example: <ProgressBar label="Learning progress" value={3} total={57} />
 */
export default function ProgressBar({ label, value, total }: ProgressBarProps) {
  const percent = total > 0 ? Math.round((value / total) * 100) : 0;

  return (
    <View
      className="h-[6px] overflow-hidden rounded-[6px] bg-[#E6EFF0]"
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: total, now: value }}
    >
      {/* Width is calculated at runtime, so it is an inline style. */}
      <View className="h-full rounded-[6px] bg-[#5D948D]" style={{ width: `${percent}%` }} />
    </View>
  );
}
