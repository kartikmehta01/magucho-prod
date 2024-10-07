import { useState } from 'react';
import { UserListingItem } from '../../types';
import RequestProfile from '@/features/referral/components/modals/RequestProfile';
import { useUpdateUsersStatusMutation } from '@/service/adminApiServices/usersManagement';

export default function UserView({ item }: { item: UserListingItem }) {
  const [show, setShow] = useState(false);
  const [updateUser, responseForUpdate] = useUpdateUsersStatusMutation();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  let actions = [
    {
      name: 'DISABLE',
      func: () => {
        updateUser({ id: item?.id, status: false });
      },
      variant: 'danger',
      className: 'btn-red',
    },
    {
      name: 'ENABLE',
      func: () => {
        updateUser({ id: item?.id, status: true });
      },
      variant: 'primary',
      className: 'btn-green',
    },
  ];
  if (item.isActive) {
    actions = [
      {
        name: 'DISABLE',
        func: () => {
          updateUser({ id: item?.id, status: false });
        },
        variant: 'danger',
        className: 'btn-red',
      },
    ];
  } else {
    actions = [
      {
        name: 'ENABLE',
        func: () => {
          updateUser({ id: item?.id, status: true });
        },
        variant: 'primary',
        className: 'btn-green',
      },
    ];
  }

  return (
    <>
      <p onClick={handleShow} className="link">
        {item.fullName}
      </p>
      <RequestProfile
        req={{ userId: item.id }}
        show={show}
        actions={actions}
        handleClose={handleClose}
        handleShow={handleShow}
      />
    </>
  );
}
