'use client';

import Image, { ImageProps } from 'next/image';

import { memo, useEffect, useState } from 'react';
import { StaticImport } from '@/types';
import { BGTILE } from '@/assets/images';

declare const VALID_LOADING_VALUES: readonly ['lazy', 'eager', undefined];
declare type LoadingValue = (typeof VALID_LOADING_VALUES)[number];
interface CustomImageProps extends ImageProps {
  className?: string;
  noPlaceholder?: boolean;
  onClick?: () => void;
  loading?: LoadingValue;
  unoptimized?: boolean;
}

// const getSize = (width: number) => {
//   if (width <= 150) return 'small';
//   if (width <= 300) return 'medium';
//   if (width <= 500) return 'large';
//   return '';
// };

export const myLoader = ({ src, width, quality }: any) => {
  // const imageSize = getSize(width);
  if (src.includes(process.env.NEXT_PUBLIC_ASSET_BASE_URL)) {
    const url = new URL(src);
    url.searchParams.set('width', width.toString());
    url.searchParams.set('quality', (quality || 75).toString());
    // url.searchParams.set('size', imageSize);
    return url.href;
  }
  return src;
};

const CustomImage = ({
  src,
  alt,
  width,
  height,
  className = '',
  onClick,
  loading = 'lazy',
  noPlaceholder = false,
  unoptimized = false,
  ...props
}: CustomImageProps) => {
  const isCustomLoader =
    typeof src === 'string' &&
    src.includes(String(process.env.NEXT_PUBLIC_ASSET_BASE_URL));
  const [imgSrc, setImageSrc] = useState<string | StaticImport>(src);

  useEffect(() => {
    if (src) {
      setImageSrc(src);
    }
  }, [src]);

  return (
    <Image
      placeholder={noPlaceholder ? 'empty' : 'blur'}
      blurDataURL={
        noPlaceholder
          ? ''
          : 'data:image/png;base64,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'
      }
      src={imgSrc ?? ''}
      {...(isCustomLoader && { loader: myLoader })}
      alt={alt}
      onError={() => setImageSrc(BGTILE)}
      loading={loading}
      width={width}
      height={height}
      unoptimized={unoptimized}
      className={className}
      onClick={onClick}
      {...props}
    />
  );
};

export default memo(CustomImage);
