'use client';

import {
  ADDBUSINESS,
  BOOKMARK,
  CLOSE,
  HELP,
  LOGOUT,
  SHOPPINGBAG,
  STARRATING,
  USER,
} from '@/assets/images';
import { Button, Modal } from '@/React-Bootstrap';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import CustomImage from 'elements/ImageWithPlaceholder';
import Link from 'next/link';
import { ModalName } from '@/types';
import { User } from '@/types';
import { logout } from '@/segments/loggedInUser.Slice';
import { memo } from 'react';
import { setModal } from '@/segments/modal.Slice';
import { useAppDispatch } from 'hooks/storeHook';

export type MenudPopUpProps = {
  isLoggedIn: boolean;
  showModal(name: string): void;
  user: User;
};

const Menu = ({ isLoggedIn, user, showModal }: MenudPopUpProps) => {
  const dispatch = useAppDispatch();
  return (
    <>
      <Modal.Header>
        {isLoggedIn ? (
          <>
            <div className="content-text">
              <Modal.Title className="bottom-margin">
                Hi {user?.firstName} {user?.lastName} !
              </Modal.Title>
            </div>
            <div
              className="close-btn"
              onClick={() => dispatch(setModal(false))}
              title="Close"
            >
              <CustomImage
                noPlaceholder={true}
                src={CLOSE}
                alt="Close"
                width={22}
                height={22}
              />
            </div>
          </>
        ) : (
          <div className="content-text flexCenterSpaceBetween">
            <Modal.Title className="bottom-margin">Hey!</Modal.Title>
            <div
              className="close-btn"
              onClick={() => dispatch(setModal(false))}
              title="Close"
            >
              <CustomImage
                noPlaceholder={true}
                src={CLOSE}
                alt="Close"
                width={22}
                height={22}
              />
            </div>
          </div>
        )}
      </Modal.Header>
      <Modal.Body>
        <div className="sidebar">
          <div className="profile-container">
            <ul className="list-unstyled">
              {isLoggedIn && (
                <li className="user-info-container disabled">
                  <div className="user-info">
                    <div className="user-image">
                      <div className="user-badge">
                        {user?.trustCirclesCompleted ?? 0}
                      </div>
                    </div>
                    <div className="user-content">
                      <div className="user-title">Trust Circles Completed</div>
                      <div className="user-rating">
                        <CustomImage
                          noPlaceholder={true}
                          src={STARRATING}
                          alt="Rating"
                          width={17}
                          height={17}
                        />
                        {user?.avgRating ? user?.avgRating?.toFixed(1) : 0} ·
                        Your rating
                      </div>
                    </div>
                  </div>
                </li>
              )}
              <li className={`list-item ${isLoggedIn ? '' : 'disabled'}`}>
                <Link
                  onClick={() => dispatch(setModal(false))}
                  className="nav-link"
                  href={'/bookings'}
                  title="Your bookings"
                >
                  <div className="image-wrapper">
                    <CustomImage
                      noPlaceholder={true}
                      src={SHOPPINGBAG}
                      alt="Your bookings"
                      width={24}
                      height={24}
                    />
                  </div>
                  <span>Your Bookings</span>
                </Link>
              </li>
              <li className={`list-item ${isLoggedIn ? '' : 'disabled'}`}>
                <Link
                  className="nav-link"
                  onClick={() => dispatch(setModal(false))}
                  href={'/wishlist'}
                  title="Wishlist"
                >
                  <div className="image-wrapper">
                    <CustomImage
                      noPlaceholder={true}
                      src={BOOKMARK}
                      alt="Wishlist"
                      width={24}
                      height={24}
                    />
                  </div>
                  <span>Wishlist</span>
                </Link>
              </li>
              {isLoggedIn && (
                <li className="list-item">
                  <Link
                    className="nav-link"
                    onClick={() => dispatch(setModal(false))}
                    href={APPLICATION_ENDPOINTS.MY_PROFILE}
                    title="Profile"
                  >
                    <div className="image-wrapper">
                      <CustomImage
                        noPlaceholder={true}
                        src={USER}
                        alt="Profile"
                        width={24}
                        height={24}
                      />
                    </div>
                    <span>Profile</span>
                  </Link>
                </li>
              )}
              <li className="list-item">
                <Link
                  onClick={() => dispatch(setModal(false))}
                  className="nav-link"
                  href={APPLICATION_ENDPOINTS.FAQS}
                  title="Help & Support"
                >
                  <div className="image-wrapper">
                    <CustomImage
                      noPlaceholder={true}
                      src={HELP}
                      alt="Help & Support"
                      width={24}
                      height={24}
                    />
                  </div>
                  <span>Help & Support</span>
                </Link>
              </li>
              <li className="list-item">
                <Link
                  onClick={() => dispatch(setModal(false))}
                  className="nav-link border-0"
                  href={'/partner-with-us'}
                  title="Partner with Us"
                >
                  <div className="image-wrapper">
                    <CustomImage
                      noPlaceholder={true}
                      src={ADDBUSINESS}
                      alt="Partner with Us"
                      width={24}
                      height={24}
                    />
                  </div>
                  <span>Partner with Us</span>
                </Link>
              </li>
            </ul>
            <div className="profile-bottom bg-white">
              {isLoggedIn ? (
                <Button
                  variant="link"
                  className="logout-btn"
                  onClick={() => {
                    dispatch(logout());
                  }}
                >
                  <CustomImage
                    noPlaceholder={true}
                    src={LOGOUT}
                    alt="Logout"
                    width={24}
                    height={24}
                  />
                  Logout
                </Button>
              ) : (
                <Button
                  variant="primary w-100"
                  onClick={() => showModal(ModalName.SIGNIN_MODAL)}
                >
                  Login/Register
                </Button>
              )}
            </div>
          </div>
        </div>
      </Modal.Body>
    </>
  );
};

export default memo(Menu);
