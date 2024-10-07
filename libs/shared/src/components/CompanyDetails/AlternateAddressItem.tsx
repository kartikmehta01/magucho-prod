import { memo } from 'react';
import { ICompanyAddress } from '@/types';
import { Row, Col } from '@/React-Bootstrap';

interface IAlternateAddressItemProps {
  address?: ICompanyAddress;
}

const AlternateAddressItem = ({ address }: IAlternateAddressItemProps) => {
  if (address?.isVerified) return <></>;
  return (
    <Row>
      <Col md={12}>
        <p>
          <strong>Base Address</strong> -{address?.streetAddress}
        </p>
      </Col>
      <Col md={4}>
        <p>
          <strong>Country</strong> - {address?.country}
        </p>
      </Col>
      <Col md={4}>
        <p>
          <strong>State</strong> - {address?.state}
        </p>
      </Col>
      <Col md={4}>
        <p>
          <strong>City</strong> - {address?.city}
        </p>
      </Col>
      <Col md={12}>
        <p>
          <strong>Postal Code</strong> - {address?.postalCode}
        </p>
      </Col>
    </Row>
  );
};

export default memo(AlternateAddressItem);
