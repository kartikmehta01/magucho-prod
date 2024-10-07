import { Col, Form } from '@/React-Bootstrap';
import { Dispatch, SetStateAction } from 'react';

import { ADD } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Input from '@/elements/Input';
import Manipulation from '../Manipulation';

export default function LocationRegistrationStep({
  numberOfSection,
  setNumberOfSection,
  wantManipulation,
}: {
  numberOfSection: number;
  setNumberOfSection: Dispatch<SetStateAction<number>>;
  wantManipulation: boolean;
}) {
  return (
    <>
      <Col md={4}>
        <Form.Group className="form-group" controlId="productTitle">
          <Input
            name="Type of Location"
            label={'Type of Location'}
            placeholder={'Type of Location'}
            type="text"
            required={false}
          />
        </Form.Group>
      </Col>
      <Col md={4}>
        <Form.Group className="form-group" controlId="productTitle">
          <Input
            name="Full Address"
            label={'Full Address'}
            type="text"
            placeholder="Enter full address"
            required={false}
          />
        </Form.Group>
      </Col>
      <Col md={4}>
        {wantManipulation && (
          <Manipulation
            numberOfSection={numberOfSection}
            setNumberOfSection={setNumberOfSection}
          />
        )}
      </Col>
      <Col md={4}>
        <Form.Group
          className="form-group input-with-icon geo-location"
          controlId="productTitle"
        >
          <Form.Label>Geo Location</Form.Label>
          <Form.Control type="text" />
          <ImageWithPlaceholder
            src={ADD}
            alt="Show"
            width={24}
            height={24}
            className="icon"
          />
        </Form.Group>
      </Col>
    </>
  );
}
