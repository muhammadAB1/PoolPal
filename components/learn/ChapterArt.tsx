import { learnChapterImages } from '@/constants/images';
import { Image, View } from 'react-native';

type ChapterArtProps = {
  /** Chapter code from the curriculum, e.g. "C03". */
  chapterId: string;
};

/**
 * Small rounded box with a chapter's pastel icon.
 * Used on chapter cards, the "Up next" panel and the chapter screen header.
 */
export default function ChapterArt({ chapterId }: ChapterArtProps) {
  return (
    <View className="h-[62px] w-[62px] shrink-0 items-center justify-center rounded-[14px] border border-[#E2ECEE] bg-white">
      {/* Decoration only: the chapter title next to it is what screen readers read. */}
      <Image
        source={learnChapterImages[chapterId]}
        className="h-[57px] w-[57px]"
        resizeMode="contain"
        accessible={false}
      />
    </View>
  );
}
