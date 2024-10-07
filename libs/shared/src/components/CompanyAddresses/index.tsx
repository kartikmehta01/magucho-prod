import { useCallback, useEffect, useState } from 'react';

import AddressModal from './AddressModal';
import { Button } from '@/React-Bootstrap';
import { ROLES } from '@/features/authentication/types';
import VendorAddressViewOnly from './ViewOnly';
import {
  useDeleteCompanyAddressMutation,
  useGetCompanyAddressesMutation,
} from '@/service/vendorApiServices/companyAddress';
import { ActionType } from '@/types';
import ConfirmationModal from '../ConfirmationModal';
import { VENDOR_MODAL_CONTENT } from 'constants/static';
import LoadingSpinner from '../LoadingSpinner';
import { RequestManagementStatus } from '@/features/admin/types';
import useResponse from 'hooks/useResponse';
import { MAX_ALTERNATE_ADDRESS_SIZE } from 'constants/config';
export interface companyAddress {
  id?: string;
  name: string;
  streetAddress: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  isVerified: boolean;
}
const CompanyAddresses = ({
  role,
  companyId,
  vendorStatus,
}: {
  role: ROLES;
  companyId: string;
  vendorStatus?: string;
}) => {
  const [show, setShow] = useState<boolean>(false);
  const [list, setList] = useState<companyAddress[]>();
  const [reFetch, setRefetch] = useState<boolean>(false);
  const [actionType, setActionType] = useState<string>('');

  const [item, setItem] = useState<companyAddress | null>(null);
  const [getCompanyAddress, response] = useGetCompanyAddressesMutation();
  const [deleteAddress, responseDelete] = useDeleteCompanyAddressMutation();

  useResponse({
    response: responseDelete,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleErrorCallback: () => {
      setRefetch(true);
    },
    handleSuccessCallback: () => {
      setRefetch(true);
      setShow(false);
      setItem(null);
    },
  });

  useEffect(() => {
    if (companyId) {
      getCompanyAddress({ id: companyId });
    }
  }, [companyId]);

  useEffect(() => {
    if (reFetch) {
      getCompanyAddress({ id: companyId });
      setRefetch(false);
    }
  }, [reFetch]);

  useEffect(() => {
    if (response.isSuccess && response?.data?.data) {
      setList(response?.data?.data);
    }
  }, [response]);

  const handleItemChange = useCallback(
    (newItem: companyAddress, actionTypeItem?: ActionType) => {
      setItem(newItem);
      setActionType(actionTypeItem as ActionType);
    },
    [],
  );

  const handleDelete = (id?: string) => {
    const filteredList = list?.filter(() => {
      return item?.id !== id;
    });
    setList(filteredList ?? []);
    deleteAddress(id as string);
  };

  if (response.isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <div className="product-info product-info-admin">
      <div className="header-with-btn mb-3">
        <div className="inner-title mb-0">Company Addresses</div>
        {role !== ROLES.admin &&
        vendorStatus === RequestManagementStatus.APPROVED &&
        Number(list?.length) < MAX_ALTERNATE_ADDRESS_SIZE ? (
          <Button
            variant="primary"
            onClick={() => {
              setShow((pre) => !pre);
              setActionType(ActionType.CREATE);
            }}
          >
            Add Alternate Address
          </Button>
        ) : (
          <></>
        )}
      </div>
      <div className="divider" />
      {list?.map((item: companyAddress, index) => {
        return (
          <VendorAddressViewOnly
            key={item?.id}
            item={item}
            setItem={handleItemChange}
            show={show}
            role={role}
            setShow={setShow}
            isDivider={!(index === list?.length - 1)}
          />
        );
      })}
      {actionType === ActionType.DELETE && (
        <ConfirmationModal
          open={show}
          onClose={() => {
            setShow(false);
            setItem(null);
          }}
          onYes={() => handleDelete(item?.id)}
          title={VENDOR_MODAL_CONTENT.DELETE_ADDRESS.title}
          content={VENDOR_MODAL_CONTENT.DELETE_ADDRESS.content}
        />
      )}
      {(actionType === ActionType.UPDATE ||
        actionType === ActionType.CREATE) && (
        <AddressModal
          show={show}
          item={item}
          setShow={setShow}
          setItem={setItem}
          setRefetch={setRefetch}
          companyId={companyId}
        />
      )}
    </div>
  );
};

export default CompanyAddresses;
