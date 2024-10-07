import { ICompanyAddress, ICompanyContacts } from '@/types';

import AlternateAddressItem from './AlternateAddressItem';
import AlternateContactItem from './AlternateContactItem';
import { memo } from 'react';

interface IAlternateDetailsWrapperProps {
  address?: ICompanyAddress[];
  contacts?: ICompanyContacts[];
}

const AlternateDetailsWrapper = ({
  address,
  contacts,
}: IAlternateDetailsWrapperProps) => {
  if ((address && address.length > 1) || (contacts && contacts.length > 0)) {
    return (
      <div className="alternate-details-wrapper">
        <div className="alternate-address-wrapper">
          {address?.length && address.length > 1 && (
            <div className="w-100 mb-3">
              <h4 className="title">Locations where we are available.</h4>
            </div>
          )}
          {address?.map((ele: ICompanyAddress) => {
            return <AlternateAddressItem key={ele.id} address={ele} />;
          })}
        </div>
        <div className="alternate-contacts-wrapper">
          {contacts?.length
            ? contacts.length > 0 && (
                <div className="w-100 mb-3">
                  <h4 className="title">Alternate contacts.</h4>
                </div>
              )
            : null}
          {contacts?.map((ele: ICompanyContacts) => {
            return <AlternateContactItem key={ele.id} contacts={ele} />;
          })}
        </div>
      </div>
    );
  }
  return null;
};

export default memo(AlternateDetailsWrapper);
