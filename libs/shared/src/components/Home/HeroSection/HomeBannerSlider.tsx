import { APIS_ENDPOINTS } from 'constants/endpoints';
import { Container } from '@/React-Bootstrap';
import CustomImage from 'elements/ImageWithPlaceholder';
import { HOMEPAGE_DEFAULT_HERO_SECTION } from 'constants/static';
import { ImageUpload } from 'types/image';
import Link from 'next/link';
import { RIGHTARROW } from '@/assets/images';
import TOPBANNERWATERMARK from '@/assets/images/homepage/top-banner-watermark.png';
import { homeSliderLinkParser } from 'lib/helper/functional';

interface IHeroSectionsResp {
  id: number | string;
  title: string;
  shortDescription: string;
  leftImage: ImageUpload;
  rightImage: ImageUpload;
  buttonText: string;
  buttonLink: string;
  isActive: boolean;
}

export default async function HomeBannerSlider() {
  let hero: IHeroSectionsResp | undefined = undefined;
  try {
    const headers: any = {
      'Content-Type': 'application/json',
    };

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.activeHeroSection}`,
      {
        headers,
        next: {
          revalidate: 0,
        },
      },
    );
    const data = await response.json();
    hero = (data.data as IHeroSectionsResp) ?? HOMEPAGE_DEFAULT_HERO_SECTION;
    console.log('Successfully fetched!');
  } catch (error) {
    hero = HOMEPAGE_DEFAULT_HERO_SECTION as IHeroSectionsResp;
    console.log('Error in fetching hero section', error);
  }
  return (
    <section className="top-banner">
      <CustomImage
        src={hero.rightImage.publicUrl}
        alt="Banner"
        width={1920}
        height={1080}
        className="bg-image"
      />
      <Container>
        <div className="inner-section">
          <div className="banner-left-section">
            <h1
              className="heading d-md-none"
              dangerouslySetInnerHTML={{
                __html: hero.title,
              }}
            />
            <div className="image-container">
              <CustomImage
                src={hero.leftImage.publicUrl}
                noPlaceholder={true}
                alt="Banner"
                width={568}
                height={587}
                className="top-banner-img"
              />
              <CustomImage
                src={TOPBANNERWATERMARK}
                noPlaceholder={true}
                alt="Watermark"
                width={126}
                height={126}
                className="top-banner-watermark"
              />
            </div>
            <div className="text-center">
              <Link
                href={homeSliderLinkParser(hero.buttonLink)}
                className="btn btn-light d-md-none"
              >
                {hero.buttonText}
                <CustomImage
                  src={RIGHTARROW}
                  noPlaceholder={true}
                  alt="Arrow"
                  width={32}
                  height={32}
                />
              </Link>
            </div>
          </div>
          <div className="banner-content d-none d-md-flex">
            <h1
              className="heading"
              dangerouslySetInnerHTML={{
                __html: hero.title,
              }}
            />
            <p>{hero.shortDescription}</p>
            <Link
              href={homeSliderLinkParser(hero.buttonLink)}
              className="btn btn-light"
            >
              {hero.buttonText}
              <CustomImage
                src={RIGHTARROW}
                noPlaceholder={true}
                alt="Arrow"
                width={32}
                height={32}
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
