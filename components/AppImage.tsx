import { Image, type ImageProps } from 'expo-image';
import { styled } from 'nativewind';
import type { ComponentType } from 'react';

type AppImageProps = ImageProps & { className?: string };

// NativeWind only maps `className` on core React Native components,
// so expo-image is wrapped once here. `styled` returns `any`, hence the type.
const StyledImage: ComponentType<AppImageProps> = styled(Image, { className: 'style' });

/**
 * expo-image with `className` support. Use it where images affect speed:
 * scrolling lists, large images drawn small, and remote photos.
 * It decodes each image at the size it is drawn, off the main thread,
 * and keeps decoded images in memory so revisiting a screen is instant.
 */
export default function AppImage(props: AppImageProps) {
  return <StyledImage cachePolicy="memory-disk" {...props} />;
}
