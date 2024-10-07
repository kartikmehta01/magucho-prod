interface UserShippingAddressProps {
  address1: string;
  address2?: string | null;
  firstName: string;
  lastName?: string;
  postalCode: string;
  country: string;
  state: string;
  city: string;
}
const UserShippingAddress = ({
  address1,
  address2,
  firstName,
  lastName,
  postalCode,
  country,
  state,
  city,
}: UserShippingAddressProps) => {
  return (
    <>
      <p>
        {firstName} {lastName}
      </p>
      <p>{address1}</p>
      <p>{address2}</p>
      <p>
        {city} {state} {postalCode}
      </p>
      <p>{country}</p>
    </>
  );
};

export default UserShippingAddress;
