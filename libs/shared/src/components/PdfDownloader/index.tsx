import { useState } from 'react';
import { handleDownload } from 'lib/helper/functional';
import { getS3AssetuploadURL } from '@/service/awsUploadAxios';
import { OperationType } from '@/types';

interface IPdfDownloader {
  basePath: string;
  fileName: string;
  title?: string;
  reactElement?: React.ReactNode;
  aTitle?: string;
  className?: string;
}
const PdfDownloader = ({
  basePath,
  fileName,
  title,
  reactElement,
  aTitle,
  className = '',
}: IPdfDownloader) => {
  const [isLoading, setIsLoadingDownload] = useState<boolean | undefined>(
    false,
  );
  const handleDownloadPdf = async () => {
    setIsLoadingDownload(true);
    try {
      const getPreSingedUrl: any = await getS3AssetuploadURL({
        basePath,
        fileName,
        operationType: OperationType.GET_OBJECT,
      });
      const preSingedUrl = getPreSingedUrl?.data;
      if (preSingedUrl) {
        handleDownload(preSingedUrl, fileName ?? '', (e?: boolean) =>
          setIsLoadingDownload(e),
        );
      }
    } catch (error) {
      setIsLoadingDownload(false);
    }
  };
  return isLoading ? (
    <a>Downloading...</a>
  ) : reactElement ? (
    <a
      className={className}
      title={aTitle ?? 'Download Pdf'}
      onClick={fileName && basePath ? handleDownloadPdf : () => ''}
    >
      {reactElement}
    </a>
  ) : (
    <a
      className={className}
      title={aTitle ?? 'Download Pdf'}
      onClick={fileName && basePath ? handleDownloadPdf : () => ''}
    >
      {title ?? ' Download Pdf'}
    </a>
  );
};

export default PdfDownloader;
