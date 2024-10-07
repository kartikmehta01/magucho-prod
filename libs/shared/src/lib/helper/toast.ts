import { ToastOptions, toast } from 'react-toastify';

import { HTMLSanitizer } from './functional';

export const showToast = (
  message: string,
  type?: string,
  options?: ToastOptions,
) => {
  switch (type) {
    case 'success':
      toast.success(HTMLSanitizer(message), {
        toastId: 'success',
        autoClose: 2000,
        ...options,
      });
      break;
    case 'error':
      toast.error(HTMLSanitizer(message), {
        toastId: 'error',
        autoClose: 2000,
        ...options,
      });
      break;
    case 'warning':
      toast.warning(HTMLSanitizer(message), {
        toastId: 'warning',
        autoClose: 2000,
        ...options,
      });
      break;
    default:
      toast.info(HTMLSanitizer(message), {
        toastId: 'default',
        autoClose: 2000,
        ...options,
      });
      break;
  }
};
