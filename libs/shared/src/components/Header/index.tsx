'use client';

import { Button, Container, Nav, Navbar } from '@/React-Bootstrap';
import { LOGO, MENUNEW } from '@/assets/images';
import { memo, useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { usePathname, useSearchParams } from 'next/navigation';

import CustomImage from 'elements/ImageWithPlaceholder';
import Link from 'next/link';
import { ModalName } from '@/types';
import ProfilePic from '../Profile/ProfilePic';
import Search from '@/features/AssetSearch/components/Search';
// import ServiceLocations from '../ServiceLocations';
import { getAppCookie } from 'lib/helper/session.helper';
import { logout } from '@/segments/loggedInUser.Slice';
import { setModalName } from 'store/segments/modal.Slice';

const Header = () => {
  const pathname = usePathname();
  const params = useSearchParams();
  const dispatch = useAppDispatch();
  const { isLoggedIn, user } = useAppSelector((state) => state.loggedInUser);
  const showModal = useCallback(
    (modalName: ModalName): void => {
      dispatch(setModalName(modalName));
    },
    [dispatch],
  );

  useEffect(() => {
    if (!getAppCookie('authOptions:token')) {
      dispatch(logout());
    }
  }, [getAppCookie('authOptions:token')]);

  useEffect(() => {
    if (pathname === '/reset-password' && params?.get('token')) {
      showModal(ModalName.RESET_PASSWORD);
    }
  }, [pathname]);

  return (
    <Navbar fixed="top" className="header">
      <Container>
        <Link href="/" className="navbar-brand">
          <CustomImage
            // className="image-revert-color"
            src={LOGO}
            alt="Logo"
            width={180}
            height={40}
          />
        </Link>
        <Search />
        {!isLoggedIn && (
          <Button
            variant="light"
            onClick={() => showModal(ModalName.SIGNIN_MODAL)}
          >
            Login/Register
          </Button>
        )}
        <Nav navbarScroll style={{ alignItems: 'center' }}>
          {/* to be added once the product back to life */}
          {/* <ServiceLocations /> */}
          {!isLoggedIn ? (
            <Link
              href="#"
              onClick={(e) => {
                e.preventDefault();
                showModal(ModalName.MENU_MODAL);
              }}
            >
              <CustomImage
                src={MENUNEW}
                noPlaceholder={true}
                alt="menu icon"
                height={18}
                width={18}
              />
            </Link>
          ) : (
            <div
              className="user-image c-pointer"
              onClick={() => showModal(ModalName.MENU_MODAL)}
            >
              <div className="user-badge">
                <ProfilePic user={user} />
              </div>
            </div>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
};
export default memo(Header);
