import { Text, View } from 'react-native';

type ScreenTitleProps = {
  title: string;
  description?: string;
};

/**
 * Large heading with an optional description, used at the top of the
 * Learn library, chapter and lesson screens.
 */
export default function ScreenTitle({ title, description }: ScreenTitleProps) {
  return (
    <View className="shrink gap-[6px]">
      <Text accessibilityRole="header" className="text-[32px] font-extrabold tracking-[-1.15px] text-[#19323E]">
        {title}
      </Text>
      {description ? <Text className="text-[14px] leading-[21px] text-[#48636E]">{description}</Text> : null}
    </View>
  );
}
