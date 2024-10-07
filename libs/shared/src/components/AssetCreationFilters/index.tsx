import { Col, Form, Row } from '@/React-Bootstrap';

import { AssetFilterAction } from '@/types';
import { PossibleStatus } from '@/features/experience/types';
import Select from '@/elements/Select';

type AssetCreationFiltersProps = {
  status: AssetFilterAction;
  setStatus: React.Dispatch<React.SetStateAction<AssetFilterAction>>;
};

export default function AssetCreationFilters({
  status,
  setStatus,
}: AssetCreationFiltersProps) {
  return (
    <Row>
      <Col md={3}>
        <Form.Group className="form-group" controlId="status">
          <Select
            name="select"
            defaultValue={status}
            onChange={(e) => setStatus(e as AssetFilterAction)}
            options={PossibleStatus}
            label={'Status'}
            required={false}
          />
        </Form.Group>
      </Col>
    </Row>
  );
}
