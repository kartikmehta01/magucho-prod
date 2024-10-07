'use client';

import { ADMIN_ENDPOINTS, VENDOR_ENDPOINTS } from 'constants/endpoints';
import { CHEVRONDOWN, DUMMYUSER } from '@/assets/images';
import { Container, Dropdown } from '@/React-Bootstrap';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useCallback, useState } from 'react';

import { COMMON_APPLICATION_ENDPOINTS } from 'constants/endpoints';
import ConfirmationModal from '@/components/ConfirmationModal';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import { Modal } from '@/React-Bootstrap';
import { ModalName } from '@/types';
import Modals from '@/Modals/index';
import { ROLES } from '@/features/authentication/types';
import { RequestManagementStatus } from '@/features/admin/types';
import UpdatePasswordForm from '@/features/authentication/components/UpdatePassword';
import { isDesktop } from 'react-device-detect';
import { logout } from 'store/segments/loggedInUser.Slice';
import { setModalName } from '@/segments/modal.Slice';
import { useRouter } from 'next/navigation';

export default function Header({
  role,
  withName = true,
}: {
  role: ROLES;
  withName?: boolean;
}) {
  const { isLoggedIn, user } = useAppSelector((state) => state.loggedInUser);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const handleLogOut = () => {
    router.push(VENDOR_ENDPOINTS.LOGIN);
    dispatch(logout());
  };
  const { vendorStatus } = useAppSelector((state) => state.VendorSlice);
  const { modalName } = useAppSelector((state) => state.modalSlice);
  const [showModal, setShowModal] = useState<boolean>(false);
  const closeModal = () => {
    setShowModal(false);
    dispatch(logout());
    router.push(COMMON_APPLICATION_ENDPOINTS.LOGIN);
  };
  const onYes = () => {
    router.push(COMMON_APPLICATION_ENDPOINTS.DASHBOARD);
    setShowModal(false);
  };
  const handleShowModal = useCallback(
    (modalName: ModalName): void => {
      dispatch(setModalName(modalName));
    },
    [dispatch],
  );

  return (
    <header
      className="header"
      {...(!withName && {
        style: {
          backgroundColor: 'transparent',
          borderBottom: '0px',
        },
      })}
    >
      <Container fluid>
        <div className="menu">
          <div className="user-info">
            <ImageWithPlaceholder
              src={user?.profilePic?.publicUrl ?? DUMMYUSER}
              alt="Profile"
              width={100}
              height={100}
              className="profile-pic"
            />
            {withName && isLoggedIn && (
              <div className="user-name">
                {`${user.firstName} ${user.lastName ? user.lastName : ''}`}
              </div>
            )}
          </div>

          <Dropdown className="user-dropdown me-0">
            <Dropdown.Toggle
              variant="link"
              id="userDropdown"
              className="profile-menu-btn"
            >
              <ImageWithPlaceholder
                src={CHEVRONDOWN}
                height={20}
                width={20}
                alt="Down Arrow"
              />
            </Dropdown.Toggle>

            <Dropdown.Menu>
              {role === ROLES.vendor &&
                isDesktop &&
                (vendorStatus === RequestManagementStatus.SUBMITTED ||
                  vendorStatus === RequestManagementStatus.APPROVED) && (
                  <Link
                    className="dropdown-item"
                    href={
                      role === ROLES.vendor
                        ? VENDOR_ENDPOINTS.PROFILE_SUBMITTED_DETAILS
                        : ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO
                    }
                  >
                    Profile
                  </Link>
                )}
              <p
                onClick={() => handleShowModal(ModalName.UPDATE_PASSWORD)}
                className="dropdown-item"
                style={{ cursor: 'pointer' }}
              >
                Reset Password
              </p>
              <Dropdown.Item className="text-danger" onClick={handleLogOut}>
                Logout
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Modals>
            {modalName === ModalName.UPDATE_PASSWORD && (
              <div>
                <Modal.Header closeButton>
                  <h3 className="modal-inner-title inter-font">
                    RESET PASSWORD
                  </h3>
                  <h3 className="sub-title">Please enter a valid Password</h3>
                </Modal.Header>
                <Modal.Body>
                  <UpdatePasswordForm setShowModal={setShowModal} />
                </Modal.Body>
              </div>
            )}
          </Modals>
          <ConfirmationModal
            title={'Password Updated'}
            content={'Do you want to stay login?'}
            open={showModal}
            onClose={closeModal}
            onYes={onYes}
          />
          {/* <Link href="#notification" className="nav-link">
            <ImageWithPlaceholder src={NOTIFICATION} alt="Notification" />
            <div className="notification-badge"></div>
          </Link> */}
        </div>
      </Container>
    </header>
  );
}
