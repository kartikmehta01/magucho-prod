'use client';

import { useEffect, useState } from 'react';

import { AssestTypes } from '@/types';
import AssetCardSmall from '@/components/AssetCard/small';
import { Container } from '@/React-Bootstrap';
import { ExperienceListingItem } from '@/features/experience/types';
import Slider from 'react-slick';
import { TrainingListingItem } from '@/features/training/types';
import { sliderSettings } from 'constants/ui';
import { useGetFilteredExperienceMutation } from '@/service/experienceApi';
import { useGetFilteredTrainingMutation } from '@/service/trainingApi';

function PastAssetListing({ title }: { title: string }) {
  const [experience, setExperiences] = useState<ExperienceListingItem[]>();
  const [training, setTrainings] = useState<TrainingListingItem[]>();
  const [getFilteredTraining, response] = useGetFilteredTrainingMutation();
  const [GetFilteredExperience, expResponse] =
    useGetFilteredExperienceMutation();

  useEffect(() => {
    if (!training || !experience) {
      getFilteredTraining({
        page: 1,
        pageSize: 2,
        showExpired: true,
      });
      GetFilteredExperience({
        page: 1,
        pageSize: 2,
        showExpired: true,
      });
    }
  }, [experience, training]);

  useEffect(() => {
    if (response.isSuccess && response.data.data) {
      setTrainings(response?.data?.data);
    }
  }, [response]);

  useEffect(() => {
    if (expResponse.isSuccess && expResponse.data.data) {
      setExperiences(expResponse?.data?.data);
    }
  }, [expResponse]);

  if (!experience || !training) return <></>;
  if ([...experience, ...training].length === 0) return <></>;

  return (
    <section className="training">
      <Container>
        <h3
          className="section-title"
          dangerouslySetInnerHTML={{
            __html: title,
          }}
        />
        <div className="slider-container">
          <Slider {...sliderSettings}>
            {experience &&
              experience?.length > 0 &&
              experience.map((item: any) => (
                <AssetCardSmall
                  asset={item}
                  key={item.name}
                  typeOfAsset={AssestTypes.EXPERIENCE}
                />
              ))}
            {training &&
              training?.length > 0 &&
              training.map((item: any) => (
                <AssetCardSmall
                  asset={item}
                  key={item.name}
                  typeOfAsset={AssestTypes.TRAINING}
                />
              ))}
          </Slider>
        </div>
      </Container>
    </section>
  );
}

export default PastAssetListing;
