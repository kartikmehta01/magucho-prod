'use client';

import 'assets/style/vendor-styles';

import { ADMIN_ENDPOINTS, VENDOR_ENDPOINTS } from 'constants/endpoints';
import {
  CompanyType,
  TypeOfOgranisation,
  VendorDetails,
} from '@/features/VendorCreation/types';
import { EDITABLE_FEILDS, statusColors } from '@/constants';
import { Nav, Tab } from '@/React-Bootstrap';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import CompanyAddresses from '../CompanyAddresses';
import ContactDetails from '../ContactDetails';
import Icon from '../Icon';
import Link from 'next/link';
import LoadingSpinner from '../LoadingSpinner';
import ProfileInfoStep1 from '../../features/vendor/ProfileInfo/steps/ProfileInfoStep1';
import ProfileInfoStep2 from '../../features/vendor/ProfileInfo/steps/ProfileInfoStep2';
import { ROLES } from '@/features/authentication/types';
import { RequestManagementStatus } from '@/features/admin/types';
import { TableStatusText } from '../Table/TableStatusText';
import { User } from 'types/user';
import VendorInfoViewOnly from './ViewOnly';
import VendorStatusChange from './VendorSatusChange';
import { getAppCookie } from 'lib/helper/session.helper';
import { getCookie } from 'cookies-next';
import { setPageLoader } from '@/segments/loading.Slice';
import { setVendor } from '@/segments/vendor.Slice';
import { showToast } from '@/toast';
import { useGetProfileInfoMutation } from '@/service/userApi';
import { useGetVendorCompanayMutation } from '@/service/vendorApiServices/vendorCompanies';
import { useGetVendorRequestDetailsMutation } from '@/service/adminApiServices/vendorOnboarding';

enum VendorInfoTabs {
  INFO = 'info',
  ADDRESS = 'address',
  CONTACT = 'contact',
}
const VendorInfo = ({ role }: { role: ROLES }) => {
  const [companyId, setCompanyId] = useState<string>();
  const [activeTab, setActiveTab] = useState<string>(VendorInfoTabs.INFO);
  const searchParams = useSearchParams();
  const compId =
    getAppCookie('authOptions:companyId') || searchParams.get('companyId');
  const [vendorId, setVendorId] = useState<string>();
  const requestId = getCookie('requestId') || searchParams.get('requestId');
  const [companyDetails, setCompanyDetails] = useState<CompanyType>();
  const [companyEdit, setCompanyEdit] = useState<boolean>(false);
  const [vendorEdit, setVendorEdit] = useState<boolean>(false);
  const [typeofOrganisation, setTypeOfOrganisation] =
    useState<TypeOfOgranisation>();
  const [vendorDetails, setVendorDetails] = useState<VendorDetails | User>();
  const [getVendorDetails, responseVendor] = useGetProfileInfoMutation();
  const router = useRouter();
  const { vendorStatus } = useAppSelector((state) => state.VendorSlice);
  const pagePath = usePathname();

  useEffect(() => {
    if (!vendorId && searchParams.get('vendorId')) {
      setVendorId(searchParams.get('vendorId') as string);
    }
  }, [router, searchParams.get('vendorId')]);

  useEffect(() => {
    if (companyDetails?.vendorId) {
      setVendorId(companyDetails?.vendorId);
    }
  }, [companyDetails]);
  let path = '';
  const [urlInfo, setUrlInfo] = useState({
    VENDOR:
      VENDOR_ENDPOINTS.PROFILE_SUBMITTED_DETAILS + '?requestId=' + requestId,
    COMPANY_ADMIN: requestId
      ? VENDOR_ENDPOINTS.PROFILE_SUBMITTED_DETAILS + '?requestId=' + requestId
      : ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO +
        '?companyId=' +
        compId +
        '&vendorId=' +
        vendorId,
    ADMIN: requestId
      ? ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO + '?requestId=' + requestId
      : ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO +
        '?companyId=' +
        compId +
        '&vendorId=' +
        vendorId,
    USER: '',
    MENTOR: '',
  });
  const refetchCompany = useCallback(() => {
    if (compId || companyDetails?.id) {
      console.log('Refetching company details for ID:', compId || companyDetails?.id);
      getCompanyDetailsById({
        id: compId || (companyDetails?.id as string),
      });
    }
  }, [companyId, compId, companyDetails]);
  const refetchVendor = useCallback(() => {
    if (vendorId || vendorDetails?.id) {
      console.log('Refetching vendor details for ID:', vendorId || vendorDetails?.id);
      getVendorDetails(vendorId ?? (vendorDetails?.id as string));
    }
  }, [vendorId, vendorDetails]);
  const generateInfoUrls = (
    requestId?: string,
    compId?: string,
    vendorId?: string,
  ): { [key in ROLES]: string } => {
    return {
      VENDOR:
        VENDOR_ENDPOINTS.PROFILE_SUBMITTED_DETAILS + '?requestId=' + requestId,
      COMPANY_ADMIN: requestId
        ? VENDOR_ENDPOINTS.PROFILE_SUBMITTED_DETAILS + '?requestId=' + requestId
        : VENDOR_ENDPOINTS.PROFILE_SUBMITTED_DETAILS +
          '?companyId=' +
          compId +
            '&vendorId=' +
            vendorId,
      ADMIN: requestId
        ? ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO + '?requestId=' + requestId
        : ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO +
          '?companyId=' +
          compId +
          '&vendorId=' +
          vendorId,
      USER: '',
      MENTOR: '',
    };
  };

  useEffect(() => {
    const urls = generateInfoUrls(
      requestId as string,
      compId as string,
      vendorId,
    );
    setUrlInfo(urls);
  }, [requestId, compId, vendorId]);

  useEffect(() => {
    if (
      pagePath === '/' ||
      (!pagePath.includes(VENDOR_ENDPOINTS.PROFILE_SUBMITTED_DETAILS) &&
        role === ROLES.vendor)
    ) {
      path = urlInfo[role];
    } else if (
      pagePath === '/' ||
      (!pagePath.includes(ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO) &&
        role === ROLES.admin)
    ) {
      path = urlInfo[role];
    }
  }, [pagePath, urlInfo]);

  useEffect(() => {
    if (path) router.push(path);
  }, [path]);

  const [getRequests, response] = useGetVendorRequestDetailsMutation();
  const [getCompanyDetailsById, responseCompany] =
    useGetVendorCompanayMutation();
  const dispatch = useAppDispatch();
  const [status, setStatus] = useState<string>('');
  const SearchParams = useSearchParams();

  useEffect(() => {
    if (requestId) {
      getRequests({ id: requestId });
    } else if (compId) {
      getCompanyDetailsById({
        id: compId,
      });
      if (vendorId) {
        getVendorDetails(vendorId);
      }
    }
  }, [requestId, compId, vendorId]);

  useEffect(() => {
    if (!requestId && !compId) {
      router.back();
    }
  }, [requestId, compId]);

  useEffect(() => {
    if (responseCompany.isError) {
      if ('data' in responseCompany.error) {
        showToast(responseCompany.error?.data?.message, 'error');
        dispatch(setPageLoader(false));
        router.back();
      }
    }
    if (responseCompany.isLoading) {
      dispatch(setPageLoader(true));
    }
    if (responseCompany.isSuccess) {
      setCompanyId(responseCompany.data?.data?.id);
      setCompanyDetails(responseCompany.data?.data);
      setTypeOfOrganisation(responseCompany.data?.data?.organizationType);
      dispatch(setPageLoader(false));
    }
  }, [responseCompany]);

  useEffect(() => {
    if (responseVendor.isSuccess) {
      setVendorDetails(responseVendor?.data?.data);
    }
  }, [responseVendor]);

  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    } else if (response.isSuccess) {
      setCompanyId(response?.data?.data?.company?.id);
      setCompanyDetails(response.data?.data?.company);
      setStatus(response.data?.data?.status);
      role === ROLES.vendor && dispatch(setVendor(response.data?.data?.status));
      setTypeOfOrganisation(response.data?.data?.organizationType);
      setVendorDetails(response.data?.data?.vendor);
      dispatch(setPageLoader(false));
    } else if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
        dispatch(setPageLoader(false));
        router.back();
      }
    }
  }, [response]);

  useEffect(() => {
    if (responseVendor.isSuccess) {
      console.log('Vendor details updated, refetching company details');
      refetchCompany();
    }
  }, [responseVendor.isSuccess]);

  useEffect(() => {
    if (responseCompany.isSuccess) {
      console.log('Company details updated, refetching vendor details');
      refetchVendor();
    }
  }, [responseCompany.isSuccess]);

  useEffect(() => {
    if (
      vendorStatus &&
      vendorStatus !== RequestManagementStatus.SUBMITTED &&
      vendorStatus !== RequestManagementStatus.APPROVED
    ) {
      router.back();
    }
  }, [vendorStatus]);

  const Cancel = useCallback(() => {
    router.back();
  }, [router]);

  const handleTabChange = useCallback(
    (eventKey: string | null) => {
      if (eventKey !== null) {
        if (eventKey !== activeTab) {
          setActiveTab(eventKey);
        }
        if (urlInfo[role].includes('?')) {
          router.push(`${urlInfo[role]}&activeTab=${eventKey}`);
        } else {
          router.push(`${pagePath}?activeTab=${eventKey}`);
        }
      }
    },
    [pagePath, requestId, companyId, activeTab, vendorId],
  );
  useEffect(() => {
    if (SearchParams.get('activeTab')) {
      handleTabChange(SearchParams.get('activeTab'));
    }
  }, [SearchParams.get('activeTab')]);
  if (responseCompany?.isLoading || response?.isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }
  return (
    companyDetails && (
      <>
        <div className="header-container">
          <h1 className="page-header with-back-btn">
            <Link
              href={
                role === ROLES.vendor
                  ? '/'
                  : requestId
                    ? ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.REQUESTS
                    : ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.VENDORS
              }
              className="material-symbols-outlined c-pointer"
            >
              <Icon name="keyboard_backspace" width={22} height={22} />
            </Link>
            {companyDetails?.name} &nbsp;{' '}
            <TableStatusText
              backgroundColor={
                companyDetails?.isActive
                  ? status === RequestManagementStatus.SUBMITTED
                    ? statusColors.submitted.backgroundColor
                    : statusColors.active.backgroundColor
                  : statusColors.inActive.backgroundColor
              }
              color={'#ffffff'}
              label={
                companyDetails?.isActive
                  ? status === RequestManagementStatus.SUBMITTED
                    ? 'In Review'
                    : 'Active'
                  : 'InActive'
              }
            />
          </h1>
          <div>
            {role && status && (
              <VendorStatusChange role={role} status={status} />
            )}
          </div>
        </div>
        <Tab.Container
          defaultActiveKey={VendorInfoTabs.INFO}
          activeKey={activeTab}
          id="vendorInfoManagement"
          onSelect={handleTabChange}
        >
          <div className="header-with-btn">
            <Nav variant="tabs">
              <Nav.Item>
                <Link
                  className={`nav-link ${
                    VendorInfoTabs.INFO === activeTab ? 'active' : ''
                  }`}
                  href={`${urlInfo[role]}&activeTab=${VendorInfoTabs.INFO}`}
                >
                  Info
                </Link>
              </Nav.Item>
              <Nav.Item>
                <Link
                  className={`nav-link  ${
                    VendorInfoTabs.ADDRESS === activeTab ? 'active' : ''
                  }`}
                  href={`${urlInfo[role]}&activeTab=${VendorInfoTabs.ADDRESS}`}
                >
                  Address
                </Link>
              </Nav.Item>
              <Nav.Item>
                <Link
                  className={`nav-link  ${
                    VendorInfoTabs.CONTACT === activeTab ? 'active' : ''
                  }`}
                  href={`${urlInfo[role]}&activeTab=${VendorInfoTabs.CONTACT}`}
                >
                  Contact
                </Link>
              </Nav.Item>
            </Nav>
          </div>
          <Tab.Content>
            <Tab.Pane eventKey={VendorInfoTabs.INFO}>
              <div className="form-card admin-vendor-detail">
                {companyEdit ? (
                  <ProfileInfoStep1
                    editableFeilds={EDITABLE_FEILDS.company}
                    setEdit={setCompanyEdit}
                    companyId={companyId}
                    companyDetails={companyDetails}
                    cancle={Cancel}
                    IsFooterDisabled={true}
                    vendorDetails={vendorDetails}
                    setRefetch={refetchCompany}
                  />
                ) : (
                  <VendorInfoViewOnly
                    isEditable={true}
                    status={status}
                    companyDetails={companyDetails}
                    edit={setCompanyEdit}
                    role={role}
                    isKybRequired={false}
                  />
                )}
                {typeofOrganisation !== TypeOfOgranisation.INDIVIDUAL &&
                vendorEdit ? (
                  <>
                    <ProfileInfoStep2
                      editableFeilds={
                        typeofOrganisation ===
                        TypeOfOgranisation.COMPANY_PARTNERSHIP
                          ? EDITABLE_FEILDS.vendor
                          : EDITABLE_FEILDS.proprietorship
                      }
                      companyId={companyId}
                      companyDetails={companyDetails}
                      cancle={Cancel}
                      setRefetch={refetchVendor}
                      setEdit={setVendorEdit}
                      IsFooterDisabled={true}
                      vendorDetails={vendorDetails}
                    />
                    <div className="divider" />
                  </>
                ) : (
                  typeofOrganisation !== TypeOfOgranisation.INDIVIDUAL && (
                    <VendorInfoViewOnly
                      isEditable={
                        typeofOrganisation ===
                        TypeOfOgranisation.COMPANY_PARTNERSHIP
                      }
                      status={status}
                      vendorDetails={vendorDetails}
                      edit={setVendorEdit}
                      role={role}
                      isKybRequired={false}
                    />
                  )
                )}
                <VendorInfoViewOnly
                  isEditable={false}
                  status={status}
                  companyDetails={companyDetails}
                  edit={setVendorEdit}
                  role={role}
                  isKybRequired={true}
                  isIdentityVerified={companyDetails?.isIdentityVerified}
                  isAddressVerified={companyDetails?.isAddressVerified}
                />
              </div>
            </Tab.Pane>
            <Tab.Pane eventKey={VendorInfoTabs.ADDRESS}>
              {activeTab === VendorInfoTabs.ADDRESS && (
                <CompanyAddresses
                  vendorStatus={vendorStatus}
                  companyId={companyDetails.id}
                  role={role}
                />
              )}
            </Tab.Pane>
            <Tab.Pane eventKey={VendorInfoTabs.CONTACT}>
              {activeTab === VendorInfoTabs.CONTACT && (
                <ContactDetails
                  vendorStatus={vendorStatus}
                  companyId={companyDetails.id}
                  role={role}
                />
              )}
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
      </>
    )
  );
};

export default VendorInfo;
