import { CARDWITHDOLLAR } from '@/assets/images';
import { Col } from '@/React-Bootstrap';
import CustomImage from 'elements/ImageWithPlaceholder';
import { UserProfileInfo } from '@/types';

export default function Badges({
  profileInfo,
}: {
  profileInfo: UserProfileInfo;
}) {
  const StatusBadgeList = [
    {
      label: 'Product Provider',
      value: profileInfo?.isProductVendor,
    },
    {
      label: 'Experience Provider',
      value: profileInfo?.isExperienceVendor,
    },
    {
      label: 'Training Provider',
      value: profileInfo?.isTrainer,
    },
  ];
  return StatusBadgeList.map((item) => {
    if (item.value) {
      return (
        <>
          <Col md={6}>
            <div className="chip-card">
              <div className="card-image">
                <CustomImage
                  src={CARDWITHDOLLAR}
                  alt="Card-icon"
                  width={24}
                  height={24}
                />
              </div>
              <div className="content">
                <div className="card-title">{item.label}</div>
              </div>
            </div>
          </Col>
        </>
      );
    }
  });
}
