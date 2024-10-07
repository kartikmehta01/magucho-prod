import { ModalName } from '@/types';

export const getClassName = (modalName: ModalName) => {
  switch (modalName) {
    case ModalName.MESSAGE_MODAL:
      return 'success-modal';
    case ModalName.MENU_MODAL:
      return 'profile-menu';
    case ModalName.RESET_PASSWORD:
      return 'new-password';
    case ModalName.REGISTER_MODAL:
      return 'user-info-modal big-modal';
    default:
      return '';
  }
};
