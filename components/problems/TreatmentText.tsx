import type { TextBlock, TextSegment } from '@/data/problems/plan';
import { Text, View } from 'react-native';

type TreatmentTextProps = {
    blocks: TextBlock[];
    /** Muted text for steps that are done or not reached yet. */
    muted?: boolean;
};

/** Paragraphs and lists of a treatment step, with the sibling's bold phrases. */
export default function TreatmentText({ blocks, muted = false }: TreatmentTextProps) {
    const color = muted ? 'text-sub' : 'text-charcoal';

    return (
        <View className="gap-2.5">
            {blocks.map((block, blockIndex) =>
                block.type === 'paragraph' ? (
                    <Text key={blockIndex} className={`text-body font-jakarta leading-6 ${color}`}>
                        <Segments segments={block.lines[0] ?? []} />
                    </Text>
                ) : (
                    <View key={blockIndex} className="gap-2">
                        {block.lines.map((line, lineIndex) => (
                            <View key={lineIndex} className="flex-row items-start gap-2.5">
                                {block.type === 'numbered' ? (
                                    <Text className={`w-5 text-body font-jakarta-bold leading-6 ${color}`}>{lineIndex + 1}.</Text>
                                ) : (
                                    <View className="w-1.5 h-1.5 rounded-full bg-brand-aqua mt-2.5 ml-1" />
                                )}
                                <Text className={`flex-1 text-body font-jakarta leading-6 ${color}`}>
                                    <Segments segments={line} />
                                </Text>
                            </View>
                        ))}
                    </View>
                ),
            )}
        </View>
    );
}

function Segments({ segments }: { segments: TextSegment[] }) {
    return segments.map((segment, index) =>
        segment.bold ? (
            <Text key={index} className="font-jakarta-bold">
                {segment.text}
            </Text>
        ) : (
            segment.text
        ),
    );
}
