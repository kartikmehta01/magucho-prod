import React from 'react';
import { AssestTypes } from '@/types';
import { Row, Col, OverlayTrigger, Button } from '@/React-Bootstrap';

const DetailsCard = ({
  typeOfAsset,
  renderTooltipStep1,
  renderTooltipStep2,
  step1Text,
  step2Text,
  heading = '',
  step1Heading = '',
  step2Heading = '',
}: {
  typeOfAsset: AssestTypes | string;
  renderTooltipStep1?: (e: any) => React.ReactNode;
  renderTooltipStep2?: (e: any) => React.ReactNode;
  step1Text?: string;
  step2Text?: string;
  heading?: string;
  step1Heading?: string;
  step2Heading?: string;
}) => {
  return (
    <div>
      <p className="mb-3 mt-3">{heading?.replace(':assetType', typeOfAsset)}</p>
      <Row className="mb-3">
        <Col md={6}>
          <p className="mb-2">
            <strong>{step1Heading} </strong>{' '}
            {step1Text?.replace(':assetType', typeOfAsset)}
            {renderTooltipStep1 && (
              <OverlayTrigger
                placement="right"
                delay={{ show: 250, hide: 400 }}
                overlay={renderTooltipStep1}
              >
                <Button variant="link" className="tooltip-button">
                  See more
                </Button>
              </OverlayTrigger>
            )}
          </p>
        </Col>
        <Col md={6}>
          <p className="mb-4">
            <strong>{step2Heading} </strong>{' '}
            {step2Text?.replace(':assetType', typeOfAsset)}
            {renderTooltipStep2 && (
              <OverlayTrigger
                placement="left"
                delay={{ show: 250, hide: 400 }}
                overlay={renderTooltipStep2}
              >
                <Button variant="link" className="tooltip-button">
                  See more
                </Button>
              </OverlayTrigger>
            )}
          </p>
        </Col>
      </Row>
    </div>
  );
};

export default DetailsCard;
