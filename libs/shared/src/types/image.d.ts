import { Updateble } from './abstract';

export interface ImageUpload extends BasicImageData, Updateble {
  isPrimary?: boolean;
  groupTag?: string;
  preview?: string;
}

export type ImageGroups = {
  title: string;
  images: FileUpload[] | [];
};

export interface StaticRequire {
  default: StaticImageData;
}

export type StaticImport = StaticRequire | StaticImageData;

export interface StaticImageData {
  src: string;
  height: number;
  width: number;
  blurDataURL?: string;
}

export type ImageWithAlt = {
  img: StaticImageData | string;
  alt: string;
  groupTag: string;
  isPrimary?: boolean;
};

export interface BasicImageData {
  alt?: string;
  fileName: string;
  basePath: string;
  publicUrl: string;
}
