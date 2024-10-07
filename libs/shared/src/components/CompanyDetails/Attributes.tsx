import { Col, ProgressBar, Row } from '@/React-Bootstrap';

import CustomImage from 'elements/ImageWithPlaceholder';
import { RatingResponse } from '@/features/rating/types';
import { STARRATING } from '@/assets/images';

const Attributes = ({
  attributesList,
}: {
  attributesList: RatingResponse[];
}) => {
  return (
    <div className="content-box overflow-container">
      <Row>
        <Col>
          <CustomImage src={STARRATING} alt="Rating" width={24} height={24} />
          4.5
        </Col>
      </Row>
      <Row>
        <div className="progress-container">
          {attributesList?.map((item) => {
            return (
              <Col key={item.label}>
                <div className="progress-box">
                  <div className="progress-title">{item?.label}</div>
                  <div className="bar">
                    <ProgressBar
                      variant="dark"
                      now={Number((Number(item.avgValue) * 20).toFixed(1))}
                    />
                    <span className="progress-label" key={item.label}>
                      {parseFloat(item.avgValue).toFixed(1)}
                    </span>
                  </div>
                </div>
              </Col>
            );
          })}
        </div>
      </Row>
    </div>
  );
};

export default Attributes;
