import { FC, useState } from 'react';
import { Modal, ModalHeader } from '@/React-Bootstrap';
import { CALL, DUMMYUSER, EMAIL } from '@/assets/images';
import CustomImage from 'elements/ImageWithPlaceholder';
import { useGetMentorDetailsQuery } from '../../../../store/apiServices/mentorApi';
import { MentorResp } from '../../../../features/Mentors/types/index';
import { BookedAssetResp } from '../../types';

interface MentorModalProps {
  item: BookedAssetResp;
}

export const MentorModal: FC<MentorModalProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: mentorDetails, isLoading } = useGetMentorDetailsQuery(
    item.assignedMentorId || '', 
    {
      skip: !item.assignedMentorId || !isOpen
    }
  );

  const handleClick = () => {
    if (item.assignedMentorId) {
      setIsOpen(true);
    }
  };

  return (
    <>
      {item.assignedMentorId ? (
        <span
          className="cursor-pointer text-blue-600 hover:text-blue-800"
        //   onClick={handleClick}
        >
          {item.mentorName || "View Mentor"}
        </span>
      ) : (
        <span>-</span>
      )}

      <Modal
        show={isOpen}
        onHide={() => setIsOpen(false)}
        className="user-info-modal big-modal"
        centered
      >
        <ModalHeader closeButton className="p-0"></ModalHeader>
        <Modal.Body>
          {isLoading ? (
            <div className="text-center p-4">Loading...</div>
          ) : mentorDetails ? (
            <div className="user-info">
              <div className="user-image big">
                <CustomImage
                  noPlaceholder={true}
                  src={DUMMYUSER}
                  alt="User"
                  width={70}
                  height={70}
                  className="user-avatar"
                />
              </div>
              <div className="user-content">
                <div className="user-title">{mentorDetails?.fullName}</div>
              </div>
              <div className="user-content second">
                {mentorDetails?.phoneNumber && (
                  <div className="email">
                    <CustomImage
                      src={CALL}
                      alt="Phone"
                      width={19}
                      height={19}
                      className="me-2"
                    />
                    {mentorDetails?.phoneNumber}
                  </div>
                )}
                {mentorDetails?.email && (
                  <div className="email mb-0">
                    <CustomImage
                      src={EMAIL}
                      alt="Email"
                      width={19}
                      height={19}
                      className="me-2"
                    />
                    {mentorDetails?.email}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center p-4">No mentor details available</div>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
};
