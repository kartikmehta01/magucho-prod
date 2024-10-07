import { ReferralResp } from '@/types';
import { useState } from 'react';
import RequestProfile from '../modals/RequestProfile';

interface FullNameRendererProps {
  item: ReferralResp;
}

export const FullNameRenderer: React.FC<FullNameRendererProps> = ({ item }) => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <p onClick={handleShow} className="link">
        {item.fullName}
      </p>
      <RequestProfile
        req={item}
        show={show}
        handleClose={handleClose}
        handleShow={handleShow}
      />
    </>
  );
};
