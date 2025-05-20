'use client';

import { Accordion, Nav, Navbar } from '@/React-Bootstrap';
import { getAppCookie, setAppCookies } from 'lib/helper/session.helper';
import { useCallback, useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { LOGO_WHITE } from '@/assets/images';
import Link from 'next/link';
import { OPENMENU } from '@/assets/images';
import { RequestManagementStatus } from '@/features/admin/types';
import Stepper from './Stepper';
import { StepperDataType } from '../types';
import { TypeOfOgranisation } from '@/features/VendorCreation/types';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';
import { useAppSelector } from 'hooks/storeHook';

type SidebarItemType = {
  href: string;
  title: string;
  img: string;
  DROPDOWN_DATA?: {
    href: string;
    title: string;
    img: string;
  }[];
};

type SidebarProp = {
  wantStepper: boolean;
  wantSidebar?: boolean;
  isSubmitted?: boolean;
  SIDE_BAR_DATA?: SidebarItemType[] | null;
  STEPPER_DATA: StepperDataType;
};

export default function Sidebar({
  wantStepper = false,
  SIDE_BAR_DATA,
  wantSidebar = true,
  STEPPER_DATA,
  isSubmitted = false,
}: SidebarProp) {
  const searchParams = useSearchParams();
  const [isActive, setIsActive] = useState(true);
  // const [IswantStepper, setIsWantStepper] = useState(wantStepper);
  const [stepDataToUse, setStepDataToUse] =
    useState<StepperDataType>(STEPPER_DATA);
  const { vendorStatus } = useAppSelector((state) => state.VendorSlice);
  const [showDropDown, setShowDropDown] = useState<string>('');
  const pathname = usePathname();

  const toggleClass = useCallback(() => {
    setIsActive(!isActive);
    setAppCookies('Hamburger', String(!isActive));
  }, [isActive]);

  useEffect(() => {
    const activeState = getAppCookie('Hamburger') as boolean;
    if (activeState !== undefined) {
      setIsActive(activeState);
    }
  }, [pathname]);

  useEffect(() => {
    if (STEPPER_DATA) {
      setStepDataToUse(STEPPER_DATA);
    }
  }, [STEPPER_DATA]);

  useEffect(() => {
    const typeofOrganisation = searchParams?.get('typeofOrganisation');
    const indexOf = stepDataToUse?.steps.indexOf('STEP2');
    if (typeofOrganisation === TypeOfOgranisation.INDIVIDUAL && indexOf >= 0) {
      setStepDataToUse((pre) => {
        return {
          descriptionOfEachStep: pre.descriptionOfEachStep,
          steps: pre.steps.filter((_, index) => index !== indexOf),
          labels: pre.labels.filter((_, index) => index !== indexOf),
        };
      });
    } else if (
      typeofOrganisation === TypeOfOgranisation.PROPRIETORSHIP ||
      typeofOrganisation === TypeOfOgranisation.COMPANY_PARTNERSHIP
    ) {
      setStepDataToUse(STEPPER_DATA);
    }
  }, [searchParams?.get('typeofOrganisation')]);

  const pathCheck = () => {
    if (SIDE_BAR_DATA) {
      SIDE_BAR_DATA.find((item) => {
        if (item.DROPDOWN_DATA) {
          const exist = item.DROPDOWN_DATA.find(
            (item) => item.href === pathname,
          );
          if (exist) {
            setShowDropDown(item.title);
            return true;
          } else {
            setShowDropDown('');
          }
        }
      });
    }
    return false;
  };

  useEffect(() => {
    pathCheck();
  }, [pathname]);
  return (
    <Navbar
      className={`vendor-sidebar-menu ${!isActive && !wantStepper && 'hide'}`}
    >
      <div className="navbar-top">
        {!wantStepper && vendorStatus !== RequestManagementStatus.SUBMITTED && (
          <ImageWithPlaceholder
            src={OPENMENU}
            alt="Open"
            width={23}
            height={23}
            className={`open-menu ${isActive ? '' : 'rotate-180-with-trans'}`}
            onClick={toggleClass}
          />
        )}
        <Link href={VENDOR_ENDPOINTS.DASHBOARD} className="navbar-brand">
          <ImageWithPlaceholder
            src={LOGO_WHITE}
            alt="Logo"
            width={130}
            height={29}
            className="logo"
          />
        </Link>
      </div>

      {!wantStepper && wantSidebar && (
        <Nav>
          {SIDE_BAR_DATA !== null &&
            SIDE_BAR_DATA?.map((item) => (
              <div key={item.href}>
                {item.DROPDOWN_DATA && item.DROPDOWN_DATA.length ? (
                  <Accordion
                    className="navbar-accordian"
                    activeKey={showDropDown ? showDropDown : ''}
                    key={item.title}
                  >
                    <Accordion.Item eventKey={item.title}>
                      <Accordion.Header
                        onClick={() => {
                          if (showDropDown) {
                            setShowDropDown('');
                          } else {
                            setShowDropDown(item.title);
                          }
                        }}
                      >
                        <div className="nav-link">
                          <ImageWithPlaceholder
                            src={item.img}
                            alt="Dashboard"
                            width={24}
                            height={24}
                            className="menu-icon"
                          />
                          <span className="link-text">{item.title}</span>
                        </div>
                      </Accordion.Header>
                      <Accordion.Body>
                        {item.DROPDOWN_DATA?.map((ele) => (
                          <Link
                            key={ele.href}
                            href={ele.href}
                            title={ele.title}
                            className={`nav-link nav-link-menu ${
                              pathname === ele.href ||
                              pathname.startsWith(ele.href + '/')
                                ? 'active'
                                : ''
                            }`}
                          >
                            <ImageWithPlaceholder
                              src={ele.img}
                              alt={ele.title}
                              width={24}
                              height={24}
                              className="menu-icon"
                            />
                            <span className="link-text">{ele.title}</span>
                          </Link>
                        ))}
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={item.title}
                    className={`nav-link ${
                      pathname === item.href ||
                      pathname.startsWith(item.href + '/')
                        ? 'active'
                        : ''
                    }`}
                  >
                    <ImageWithPlaceholder
                      src={item.img}
                      alt={item.title}
                      width={24}
                      height={24}
                      className="menu-icon"
                    />
                    <span className="link-text">{item.title}</span>
                  </Link>
                )}
              </div>
            ))}
        </Nav>
      )}

      {(isSubmitted || (wantStepper && stepDataToUse)) && (
        <Stepper
          steps={stepDataToUse?.steps}
          descriptionOfEachStep={stepDataToUse?.descriptionOfEachStep}
          labels={stepDataToUse?.labels}
          isSubmitted={isSubmitted}
        />
      )}

      <div className="always-bottom">
        <Link href={VENDOR_ENDPOINTS.TERMS_CONDITION}>Terms & Conditions</Link>
        <Link href={VENDOR_ENDPOINTS.ASSET_TERMS_CONDITIONS}>
          Asset Terms & Conditions
        </Link>
      </div>
    </Navbar>
  );
}
