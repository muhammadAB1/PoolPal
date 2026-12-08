import { useState } from 'react';
import { Image, View, type ImageSourcePropType } from 'react-native';

/**
 * A picture scaled to the width it is given, keeping its own shape.
 * The width is measured, because a percentage width does not resolve inside every layout.
 */
export default function FitImage({ source }: { source: ImageSourcePropType }) {
    const [width, setWidth] = useState(0);
    const size = Image.resolveAssetSource(source);
    const ratio = size?.width && size?.height ? size.height / size.width : 0.66;

    return (
        <View className="w-full" onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
            {width > 0 ? (
                <Image source={source} style={{ width, height: Math.round(width * ratio) }} resizeMode="contain" />
            ) : null}
        </View>
    );
}
