import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import ConciergeHistoryTable from '../ConciergeHistoryTable';
import { useGetConciergesDetailsMutation } from '@/service/adminApiServices/conciergeManagement';
import useResponse from 'hooks/useResponse';
import LoadingSpinner from '@/components/LoadingSpinner';

const ConciergeDetails = ({
  id,
  children,
}: {
  id: string;
  children?: React.ReactNode;
}) => {
  const [getConciergeDetails, response] = useGetConciergesDetailsMutation();
  const { data } = useResponse({ response });
  useEffect(() => {
    if (id) getConciergeDetails(id);
  }, [id]);
  if (!data) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }
  return (
    data && (
      <>
        <Row>
          <Col className="title-details">
            Rquest Number:{' '}
            <span className="value-details">{data.requestNumber}</span>
          </Col>
          <Col className="title-details">
            Status : <span className="value-details">{data.status ?? '-'}</span>
          </Col>
        </Row>
        <Row className="mt-2">
          <Col className="title-details">
            Full Name :{' '}
            <span className="value-details">{data.name ?? '-'}</span>
          </Col>
          <Col className="title-details">
            Email : <span className="value-details">{data.email ?? '-'}</span>
          </Col>
        </Row>
        <Row className="mt-2">
          <Col className="title-details">
            Phone :{' '}
            <span className="value-details">
              {' '}
              {data.countryCode + ' ' + data.contactNumber ?? '-'}
            </span>
          </Col>
          <Col className="title-details">
            Subject :{' '}
            <span className="value-details">{data.subject ?? '-'}</span>
          </Col>
        </Row>
        <Row className="mt-2">
          <Col className="title-details">
            Query : <span className="value-details">{data.query}</span>
          </Col>
        </Row>
        {children && <div className="divider mt-2" />}
        {children}
        <div className="divider mt-2" />
        <ConciergeHistoryTable rows={data?.history} />
      </>
    )
  );
};

export default ConciergeDetails;
