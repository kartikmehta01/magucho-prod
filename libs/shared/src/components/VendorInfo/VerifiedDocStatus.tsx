import { Col, Row } from '@/React-Bootstrap';

import CustomImage from 'elements/ImageWithPlaceholder';
import { IValidateDocItem } from './ViewOnly';
import { VERIFIED } from '@/assets/images';

export default function VerifiedDocStatus({
  item,
}: {
  item: IValidateDocItem;
}) {
  return (
    <Row>
      <Col md={8}>
        <p>
          <CustomImage
            src={VERIFIED}
            alt="Verified"
            width={20}
            height={20}
            className="me-2"
          />
          <span>{item.validates}</span> - Verified using {item.kycType} no.{' '}
          {item.idNumber}
        </p>
      </Col>
    </Row>
  );
}
