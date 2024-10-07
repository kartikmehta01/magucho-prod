import { LOGO1, LOGO2, LOGO3, LOGO5, LOGO8, LOGO9 } from '@/assets/images';

import { Container } from '@/React-Bootstrap';
import CustomImage from 'elements/ImageWithPlaceholder';

const PartnerWithUsLogos = ({ title }: { title: string }) => {
  return (
    <section className="logo-section">
      <Container>
        <h4 className="section-title">{title}</h4>
        <div className="logo-container">
          <div className="logo-box">
            <CustomImage src={LOGO1} alt="Spotify" width={168} height={50} />
          </div>
          <div className="logo-box">
            <CustomImage src={LOGO2} alt="Google" width={152} height={49} />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PartnerWithUsLogos;
