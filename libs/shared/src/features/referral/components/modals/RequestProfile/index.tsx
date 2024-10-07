import { Button, Col, Form, Modal, ModalHeader, Row } from '@/React-Bootstrap';
import {
  CALL,
  DUMMYUSER,
  EMAIL,
  TRAININGICON,
  USERWITHHEART,
} from '@/assets/images';
import { useEffect, useState } from 'react';

import Badges from './Badges';
import CustomImage from 'elements/ImageWithPlaceholder';
import ReviewRatingListing from '@/features/rating/components/ratingListing';
import TextArea from '@/elements/TextArea';
import { UserProfileInfo } from '@/types';
import { useGetProfileInfoMutation } from '@/service/userApi';

export type RequestType = {
  message?: string;
  userId: string;
};

type RequestProfilePropType<T extends RequestType> = {
  req: T;
  handleClose: () => void;
  handleShow?: () => void;
  show: boolean;
  isReferralRequest?: boolean;
  actions?: ActionsOnProfile[];
};

type ActionsOnProfile = {
  name: string;
  func: () => void;
  variant: string;
  className: string;
};

export default function RequestProfile<T extends RequestType>({
  req,
  handleClose,
  show,
  isReferralRequest,
  actions,
}: RequestProfilePropType<T>) {
  const [getProfileInfo, response] = useGetProfileInfoMutation();
  const [profileInfo, setProfileInfo] = useState<UserProfileInfo>();

  useEffect(() => {
    if (show) {
      if (req.userId) {
        getProfileInfo(req.userId);
        return;
      }
    }
  }, [req, show]);

  useEffect(() => {
    if (response.isSuccess) {
      setProfileInfo(response.data.data);
    }
  }, [response]);

  return (
    <Modal
      show={show}
      onHide={handleClose}
      className="user-info-modal big-modal"
      centered
    >
      <ModalHeader closeButton className="p-0"></ModalHeader>
      <Modal.Body>
        <div className="user-info">
          <div className="user-image big">
            <CustomImage
              noPlaceholder={true}
              src={
                profileInfo?.profilePic ? profileInfo?.profilePic : DUMMYUSER
              }
              alt="User"
              width={70}
              height={70}
              className="user-avatar"
            />
          </div>
          <div className="user-content">
            <div className="user-title">{profileInfo?.fullName}</div>
          </div>
          <div className="user-content second">
            {profileInfo?.contactNumber && (
              <div className="email">
                <CustomImage
                  src={CALL}
                  alt="Phone"
                  width={19}
                  height={19}
                  className="me-2"
                />
                {profileInfo?.phoneNumber}
              </div>
            )}
            {profileInfo?.email && (
              <div className="email mb-0">
                <CustomImage
                  src={EMAIL}
                  alt="Email"
                  width={19}
                  height={19}
                  className="me-2"
                />
                {profileInfo?.email}
              </div>
            )}
          </div>
        </div>

        <div className="divider" />
        <div className="bg-help">
          <section className="profile-section">
            <Row>
              <Col md={12}>
                <div className="outer-section">
                  <Row>
                    <Col md={6}>
                      <div className="chip-card">
                        <div className="card-image">
                          <CustomImage
                            src={USERWITHHEART}
                            alt="Card-icon"
                            width={24}
                            height={24}
                          />
                        </div>
                        <div className="content">
                          <div className="card-amount">
                            {profileInfo?.trustCirclesCompleted}
                          </div>
                          <div className="card-title">
                            Trust Circles Completed
                          </div>
                        </div>
                      </div>
                    </Col>

                    <Col md={6}>
                      <div className="chip-card">
                        <div className="card-image">
                          <CustomImage
                            noPlaceholder={true}
                            src={TRAININGICON}
                            alt="Training"
                            width={32}
                            height={32}
                          />
                        </div>
                        <div className="content">
                          <div className="card-amount">
                            {profileInfo?.trainingsCompleted ?? 0}
                          </div>
                          <div className="card-title">Trainings Completed</div>
                        </div>
                      </div>
                    </Col>

                    {profileInfo && <Badges profileInfo={profileInfo} />}
                  </Row>
                </div>
              </Col>
            </Row>
          </section>
        </div>
        {req?.message && (
          <Form className="user-message">
            <Form.Group controlId="UserMessage">
              <TextArea
                required={false}
                name="message"
                label="Message from the user"
                type="text"
                row={4}
                defaultValue={req?.message}
                disabled={false}
              />
            </Form.Group>
          </Form>
        )}
        <div className="divider"></div>
        <div className="vendor-small-profile-rating">
          <ReviewRatingListing
            avgRating={profileInfo?.avgRating}
            isVendor={true}
            id={req?.userId}
          />
        </div>
      </Modal.Body>
      <Modal.Footer>
        {isReferralRequest &&
          actions &&
          actions.map((item) => (
            <Button
              key={item.name}
              variant={item.variant}
              className={item.className}
              onClick={item.func}
            >
              {item.name}
            </Button>
          ))}
      </Modal.Footer>
    </Modal>
  );
}
