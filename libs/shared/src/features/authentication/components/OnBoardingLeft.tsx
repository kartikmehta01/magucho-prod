import CustomImage from '@/elements/ImageWithPlaceholder';
import { LOGO_WHITE } from '@/assets/images';

export default function OnboardingLeft() {
  return (
    <div className="left-section">
      <div className="left-inner">
        <CustomImage
          src={LOGO_WHITE}
          alt="logo"
          height={80}
          width={361}
          className="logo"
        />
        <div className="bg-star"></div>
      </div>
    </div>
  );
}
