import { Button, Form } from '@/React-Bootstrap';
import { CALANDERTODAY, SEARCH } from '@/assets/images';

import CustomImage from 'elements/ImageWithPlaceholder';
import Input from '@/elements/Input';

export default function BookProduct() {
  return (
    <>
      <h3 className="heading">Book a product now</h3>
      <Form>
        <Form.Group className="form-group input-with-icon" controlId="search">
          <Input
            name="Select Date"
            placeholder={'Select Date'}
            type="text"
            required={false}
          />
          <CustomImage
            noPlaceholder={true}
            src={SEARCH}
            alt="Search"
            width={18}
            height={18}
            className="icon"
          />
        </Form.Group>
        <Form.Group className="form-group input-with-icon" controlId="calender">
          <Input
            name="Select Date"
            placeholder={'Select Date'}
            type="text"
            required={false}
          />
          <CustomImage
            src={CALANDERTODAY}
            alt="Calender"
            width={18}
            height={18}
            className="icon"
          />
        </Form.Group>
        <Button variant="primary" type="submit" className="w-100">
          Search
        </Button>
      </Form>
    </>
  );
}
