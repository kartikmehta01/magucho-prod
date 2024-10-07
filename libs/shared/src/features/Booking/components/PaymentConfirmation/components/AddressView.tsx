import { UserAddressDto } from '@/components/UserAddresses';

interface IAddressViewProps {
  address: UserAddressDto;
}

const AddressView = ({ address }: IAddressViewProps) => {
  return (
    <>
      <strong>{address.name}</strong> {address?.streetAddress},
      {address?.landmark ? `${address.landmark},` : null}
      {address?.locality ? `${address.locality},` : null}
      {address?.city},{address?.state}-{address?.postalCode},{address?.country}
    </>
  );
};

export const generateAddressId = (address: UserAddressDto) => {
  return (
    address.name + address.streetAddress + address?.landmark ??
    '' + address?.locality ??
    '' + address.city + address.state + address.postalCode + address.country
  );
};

export default AddressView;
