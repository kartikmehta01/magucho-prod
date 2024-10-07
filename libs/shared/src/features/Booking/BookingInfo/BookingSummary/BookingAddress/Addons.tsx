import TextArea from '@/elements/TextArea';
import { Col, Row } from 'react-bootstrap';

const Addons = ({ comment, isGift }: { comment: string; isGift: boolean }) => {
  return (
    <>
      <Row className="address">
        <Col>
          <h4>Remarks</h4>
          <TextArea
            name={'address'}
            label={''}
            type={'text'}
            row={0}
            disabled
            defaultValue={comment ?? ''}
            required={false}
          />
        </Col>
      </Row>
      <Row className="address mb-2">
        <Col md={12}>
          <h4>Is Marked as Gift: </h4>
          {isGift ? 'Yes' : 'No'}
        </Col>
      </Row>
    </>
  );
};

export default Addons;
