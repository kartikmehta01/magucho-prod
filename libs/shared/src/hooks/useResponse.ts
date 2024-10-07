import { useEffect, useState } from 'react';

import { PaginationInfo } from '@/features/pagination/types';
import { showToast } from '@/toast';

export interface useResponseProps {
  response: any;
  ShowSuccessToast?: boolean;
  ShowErrorToast?: boolean;
  isResponseOnly?: boolean;
  successToastId?: string;
  errorToastId?: string;
  isTransformedResponse?: boolean;
  handleSuccessCallback?: (arg?: any) => void;
  handleErrorCallback?: (arg?: any) => void;
  handleLoadingCallback?: (arg?: any) => void;
}

const useResponse = <T>({
  response,
  ShowSuccessToast = false,
  ShowErrorToast = false,
  isTransformedResponse = false,
  handleSuccessCallback,
  handleErrorCallback,
  handleLoadingCallback,
  isResponseOnly = false,
  successToastId = '',
  errorToastId = '',
}: useResponseProps) => {
  const [data, setData] = useState<any | null>(null);
  const [pageInfo, setPageInfo] = useState<PaginationInfo>();

  useEffect(() => {
    if (!response) {
      // Handle null or undefined response
      return () => {
        setData(null);
      };
    }

    if (response.isError) {
      if (response.error && 'data' in response.error && ShowErrorToast) {
        showToast(
          response.error.data.message,
          'error',
          errorToastId
            ? {
                toastId: errorToastId,
              }
            : {},
        );
      }
      if (handleErrorCallback) {
        handleErrorCallback();
      }
    }

    if (response.isLoading) {
      if (handleLoadingCallback) {
        handleLoadingCallback();
      }
    }

    if (response.isSuccess && response.data) {
      if (ShowSuccessToast) {
        showToast(
          response.data.message ?? 'Success',
          'success',
          successToastId ? { toastId: successToastId } : {},
        );
      }
      if (handleSuccessCallback) {
        handleSuccessCallback();
      }
      if (isResponseOnly) {
        if (isTransformedResponse) {
          setData(response.data);
          if (response.pageInfo) {
            setPageInfo(response.pageInfo);
          }
        } else {
          setData(response);
        }
        return;
      }
      if (isTransformedResponse) {
        if (response.pageInfo) {
          setPageInfo(response.pageInfo);
        }
        setData(response.data);
      } else {
        setData(response.data?.data);
        if (response?.data?.pageInfo) {
          setPageInfo(response.data.pageInfo);
        }
      }
    }
  }, [response.isError, response.isSuccess, response.data, response?.error]);

  return {
    isSuccess: response.isSuccess,
    isError: response.isError,
    data,
    isLoading: response.isLoading,
    pageInfo,
  };
};

export default useResponse;
