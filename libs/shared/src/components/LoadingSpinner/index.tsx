import Spinner from 'react-bootstrap/Spinner';

export default function LoadingSpinner({
  extraClass,
}: {
  extraClass?: string;
}) {
  return (
    <div className={`main-container spinner ${extraClass ? extraClass : ''}`}>
      <Spinner animation="border" />
    </div>
  );
}
