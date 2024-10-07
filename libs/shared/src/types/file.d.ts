import { Updateble } from './abstract';
import { Order } from '@/components/RepeatableChild';

export enum UploadType {
  IMAGE = 'IMAGE',
  DOCUMENT = 'DOCUMENT',
}

export interface FileUpload extends Updateble {
  order: number;
  docTitle: string;
  basePath: string;
  fileName: string;
  publicUrl: string;
  uploadType: string;
}
