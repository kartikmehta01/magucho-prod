import { Card, Col, Row } from '@/React-Bootstrap';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  useDeleteUserAddressMutation,
  useGetUserAddressesQuery,
} from '@/service/userAddressApi';

import { ActionType } from '@/types';
import ConfirmationModal from '@/components/ConfirmationModal';
import Icon from '@/components/Icon';
import LoadingSpinner from '@/components/LoadingSpinner';
import { ROLES } from '@/features/authentication/types';
import UserAddressForm from './UserAddressForm';
import { VENDOR_MODAL_CONTENT } from 'constants/static';
import ViewOnlyCard from './ViewOnlyCard';
import useResponse from 'hooks/useResponse';
import { useSearchParams } from 'next/navigation';

export interface UserAddressDto {
  id?: string;
  name: string;
  streetAddress: string;
  locality: string;
  landmark: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  isVerified: boolean;
}

const UserAddresses = ({ role }: { role: ROLES }) => {
  const SearchParams = useSearchParams();
  const [showModal, setShowModal] = useState<boolean>(false);
  const [showAddressForm, setShowAddressForm] = useState<boolean>(false);
  const [actionType, setActionType] = useState<string>('');
  const [item, setItem] = useState<UserAddressDto | null>(null);
  const isBooking = SearchParams?.get('isBooking');
  const addressId = SearchParams?.get('addressId');
  const { data, isLoading } = useGetUserAddressesQuery({});
  const [deleteUserAddress, responseDelete] = useDeleteUserAddressMutation();

  const formRef = useRef<HTMLDivElement>(null);

  useResponse({
    response: responseDelete,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      setItem(null);
    },
  });

  useEffect(() => {
    if (addressId && data) {
      const address = data.find((item) => item.id === addressId);
      if (address && !address.isVerified) {
        setItem(address);
        setShowAddressForm(true);
        scrollToView();
      }
    }
  }, [addressId, data]);

  const scrollToView = useCallback(() => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [formRef]);

  const handleItemChange = useCallback(
    (newItem: UserAddressDto, actionTypeItem?: ActionType) => {
      setItem(newItem);
      setActionType(actionTypeItem as ActionType);
      if (actionTypeItem === ActionType.DELETE) {
        setShowModal(true);
      } else {
        setShowAddressForm(true);
        scrollToView();
      }
    },
    [],
  );

  const onClose = useCallback(() => {
    setShowAddressForm(false);
    setShowModal(false);
    setItem(null);
  }, []);

  const handleDelete = useCallback(
    (id: string) => {
      deleteUserAddress(id);
      onClose();
    },
    [onClose],
  );

  const onCreate = useCallback(() => {
    setItem(null);
    setShowAddressForm(true);
    setActionType(ActionType.CREATE);
    scrollToView();
  }, []);

  if (isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <>
      <Card>
        <Card.Title>Addresses</Card.Title>
        <div className="divider" />
        <div className="listing-user-addresses">
          <Row>
            <Col lg="6">
              <div
                className={`add-card
              ${
                actionType && actionType === ActionType.CREATE
                  ? ' address-card-selected'
                  : ''
              }
            `}
                onClick={onCreate}
              >
                <span className="material-symbols-outlined">
                  <Icon name="add" height={50} width={50} />
                </span>
                <h2>Add Address</h2>
              </div>
            </Col>
            {data?.map((ele: UserAddressDto) => {
              return (
                <ViewOnlyCard
                  key={ele?.id}
                  item={ele}
                  selectedItem={item}
                  setItem={handleItemChange}
                  role={role}
                />
              );
            })}
          </Row>
        </div>
      </Card>

      <UserAddressForm
        showCard={showAddressForm}
        formRef={formRef}
        item={actionType === ActionType.CREATE ? undefined : item}
        setItem={setItem}
        onCancel={onClose}
        role={role}
        isBooking={isBooking ?? ''}
        addressId={addressId ?? null}
      />

      <ConfirmationModal
        open={showModal}
        onClose={onClose}
        onYes={() => handleDelete(item?.id ?? '')}
        title={VENDOR_MODAL_CONTENT.DELETE_ADDRESS.title}
        content={VENDOR_MODAL_CONTENT.DELETE_ADDRESS.content}
      />
    </>
  );
};

export default UserAddresses;
