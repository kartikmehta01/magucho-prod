import { Button, Col } from '@/React-Bootstrap';
import { DELETE, EDIT } from '@/assets/images';

import { ActionType } from '@/types';
import CustomImage from 'elements/ImageWithPlaceholder';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { ROLES } from '@/features/authentication/types';
import { UserAddressDto } from '.';
import { VERIFIED } from '@/assets/images';

interface ViewOnlyProps {
  role: ROLES;
  item: UserAddressDto;
  setItem: (val: UserAddressDto, actionType?: ActionType) => void;
  selectedItem?: UserAddressDto | null;
}

export default function ViewOnlyCard({
  role,
  item,
  setItem,
  selectedItem,
}: ViewOnlyProps) {
  const handleEdit = (actionType: ActionType) => {
    setItem(item, actionType);
  };
  return (
    <Col lg="6">
      <div
        className={
          selectedItem && selectedItem?.id === item.id
            ? 'address-card-selected user-address-card'
            : 'user-address-card'
        }
      >
        <div className="address-card-header">
          <div className="title">{item?.name}</div>
          {role !== ROLES.admin && !item?.isVerified ? (
            <div>
              <Button
                variant="link"
                onClick={() => handleEdit(ActionType.UPDATE)}
              >
                <ImageWithPlaceholder
                  src={EDIT ?? ''}
                  height={20}
                  width={20}
                  alt="edit"
                />
              </Button>
              <Button
                variant="link"
                onClick={() => handleEdit(ActionType.DELETE)}
              >
                <ImageWithPlaceholder
                  src={DELETE ?? ''}
                  height={20}
                  width={20}
                  alt="edit"
                />
              </Button>
            </div>
          ) : item?.isVerified ? (
            <CustomImage src={VERIFIED} alt="Verified" width={23} height={23} />
          ) : (
            <></>
          )}
        </div>
        <div className="card-detail">
          <p>{item?.streetAddress}</p>
          {item?.locality && <p>{item?.locality}</p>}
          <p>{item?.landmark}</p>
          <p>
            {item?.city}, {item.state} {item.postalCode}
          </p>
          <p>{item?.country}</p>
        </div>
      </div>
    </Col>
  );
}
