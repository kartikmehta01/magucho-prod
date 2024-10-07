import { memo } from 'react';
import { ICompanyContacts } from '@/types';
import { Row, Col } from '@/React-Bootstrap';

interface IAlternateContactItemProps {
  contacts?: ICompanyContacts;
}

const AlternateContactItem = ({ contacts }: IAlternateContactItemProps) => {
  return (
    <div>
      <Row>
        <Col md={12}>
          <p>
            <strong>{contacts?.isAdmin ? 'Name' : 'Contact Type'}</strong> -{' '}
            {contacts?.name}
          </p>
        </Col>
      </Row>
      <Row>
        <Col md={5}>
          <p>
            <strong>Email Address</strong> -{contacts?.email}
          </p>
        </Col>
        <Col md={5}>
          <p>
            <strong>Contact Number</strong> -{' '}
            {contacts?.countryCode + ' ' + contacts?.contactNumber}
          </p>
        </Col>
      </Row>
    </div>
  );
};

export default memo(AlternateContactItem);
