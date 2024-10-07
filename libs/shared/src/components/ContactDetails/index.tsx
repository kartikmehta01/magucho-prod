import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/React-Bootstrap';
import { ROLES } from '@/features/authentication/types';
import ContactModal from './ContactModal';
import {
  useDeleteCompanyContactMutation,
  useGetCompanyContactListMutation,
} from '@/service/vendorApiServices/companyContacts';
import VendorContactViewOnly from './ViewOnly';
import ConfirmationModal from '../ConfirmationModal';
import { VENDOR_MODAL_CONTENT } from 'constants/static';
import { showToast } from '@/toast';
import { ActionType } from '@/types';
import LoadingSpinner from '../LoadingSpinner';
import { RequestManagementStatus } from '@/features/admin/types';
import { MAX_ALTERNATE_CONTACT_SIZE } from 'constants/config';
export interface ContactDetailsItem {
  id?: string;
  name: string;
  email: string;
  countryCode: string;
  contactNumber: string;
  isAdmin?: boolean;
}

const ContactDetails = ({
  role,
  companyId,
  vendorStatus,
}: {
  role: ROLES;
  companyId: string;
  vendorStatus?: string;
}) => {
  const [show, setShow] = useState<boolean>(false);
  const [actionType, setActionType] = useState<string>('');
  const [list, setList] = useState<ContactDetailsItem[]>();
  const [reFetch, setRefetch] = useState<boolean>(false);
  const [item, setItem] = useState<ContactDetailsItem | null>(null);
  const [getListOfContact, responseList] = useGetCompanyContactListMutation();
  const [deleteContact, responseDelete] = useDeleteCompanyContactMutation();

  useEffect(() => {
    if (companyId) {
      getListOfContact(companyId);
    }
  }, [companyId]);

  useEffect(() => {
    if (reFetch) {
      getListOfContact(companyId);
      setRefetch(false);
    }
  }, [reFetch]);

  useEffect(() => {
    if (responseList.isSuccess) {
      setList(responseList?.data?.data);
    }
  }, [responseList]);
  useEffect(() => {
    if (responseDelete.isError) {
      if ('data' in responseDelete.error) {
        showToast(responseDelete?.data?.message, 'error');
        setRefetch(true);
      }
    }
    if (responseDelete.isSuccess) {
      showToast(responseDelete?.data?.message, 'success');
      setRefetch(true);
      setShow(false);
      setItem(null);
    }
  }, [responseDelete]);

  const handleItemChange = useCallback(
    (newItem: ContactDetailsItem, actionTypeItem: ActionType) => {
      setItem(newItem);
      setActionType(actionTypeItem);
    },
    [],
  );

  const handleDelete = (id?: string) => {
    const filteredList = list?.filter(() => {
      return item?.id !== id;
    });
    setList(filteredList ?? []);
    deleteContact(id as string);
  };
  if (responseList.isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }
  return (
    <div className="product-info product-info-admin">
      <div className="header-with-btn mb-3">
        <div className="inner-title mb-0">Contact Details</div>
        {role !== ROLES.admin &&
        vendorStatus === RequestManagementStatus.APPROVED &&
        Number(list?.length) < MAX_ALTERNATE_CONTACT_SIZE ? (
          <Button
            variant="primary"
            onClick={() => {
              setShow((pre) => !pre);
              setActionType(ActionType.CREATE);
            }}
          >
            Add Alternate Contact
          </Button>
        ) : (
          <></>
        )}
      </div>
      <div className="divider" />
      {list &&
        list?.map((item: ContactDetailsItem, index: number) => {
          return (
            <VendorContactViewOnly
              key={item.id}
              role={role}
              item={item}
              isDivider={!(index === list?.length - 1)}
              show={show}
              setShow={setShow}
              setItem={handleItemChange}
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
          title={VENDOR_MODAL_CONTENT.DELETE_CONTACT.title}
          content={VENDOR_MODAL_CONTENT.DELETE_CONTACT.content}
        />
      )}
      {(actionType === ActionType.UPDATE ||
        actionType === ActionType.CREATE) && (
        <ContactModal
          item={item}
          show={show}
          setRefetch={setRefetch}
          setShow={setShow}
          setItem={setItem}
        />
      )}
    </div>
  );
};

export default ContactDetails;
