export const formatAddress = ({
  billingAddress1,
  billingAddress2,
  billingCity,
  billingState,
  billingCountry,
  billingPostalCode,
}: {
  billingAddress1: string;
  billingAddress2?: string | null;
  billingCity: string;
  billingState: string;
  billingCountry: string;
  billingPostalCode: string;
}) => {
  const addressParts = [
    billingAddress1,
    billingAddress2,
    billingCity,
    billingState,
    billingCountry,
    billingPostalCode,
  ];

  // Filter out null or undefined values
  const formattedAddress = addressParts.filter(Boolean).join(', ');

  return formattedAddress;
};
