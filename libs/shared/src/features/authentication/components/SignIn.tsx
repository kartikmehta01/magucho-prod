import Link from 'next/link';
import LogInForm from './LogInForm';
import { Modal } from '@/React-Bootstrap';
import { ModalName } from '@/types';
import { ROLES } from '../types';
import SocialLogin from './SocialLogin';
import { memo } from 'react';
import { setModal } from 'store/segments/modal.Slice';
import { useAppDispatch } from 'hooks/storeHook';

export type SignInPopUpProps = {
  showModal(name: string): void;
  role?: ROLES;
};

const SignIn = ({ showModal, role }: SignInPopUpProps) => {
  const dispatch = useAppDispatch();

  return (
    <>
      <Modal.Header closeButton>
        {/* <Modal.Title>Login</Modal.Title> */}
        <h3 className="modal-inner-title mt-0">Hi, Welcome Back! 👋</h3>
        <h3 className="sub-title">Hello again, you’ve been missed!</h3>
      </Modal.Header>
      <Modal.Body>
        <LogInForm
          hide={() => dispatch(setModal(false))}
          showModal={showModal}
          role={role}
        />
        <div className="line-divider">
          <span>Or With</span>
        </div>
        <SocialLogin />
        <div className="signin-bottom">
          Dont have an account ?
          <Link
            href="#"
            onClick={(e) => {
              e.preventDefault();
              showModal(ModalName.REGISTER_MODAL);
            }}
            title="Sign up"
          >
            Sign up
          </Link>
        </div>
      </Modal.Body>
    </>
  );
};

export default memo(SignIn);
