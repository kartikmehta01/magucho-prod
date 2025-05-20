'use client';

import { COMMON_APPLICATION_ENDPOINTS, MODAL_MESSAGES } from '@/constants';
import { redirect, useRouter } from 'next/navigation';
import { useCallback, useEffect } from 'react';

import Category from '@/components/Categories';
import ExperienceListing from '@/features/experience/components/ExperienceListing';
import HowItWorks from '@/components/Home/HowItWorks';
import { ModalName } from '@/types';
import PartnerWithUsSection from '@/components/Home/PartnerWithUsSection';
import PastAssetListing from '@/components/PastAsset/TopPasstAsset';
import TrainingListing from '@/features/training/components/TrainingListing';
import { setModalName } from '@/segments/modal.Slice';
import { showToast } from '@/toast';
import { topCategoryTitle } from '@/constants';
import { useAppDispatch } from 'hooks/storeHook';
import { useSearchParams } from 'next/navigation';
import { useVerifyEmailMutation } from '@/features/authentication/services/authApi';

export default function UserVerifyEmail() {
  const searchParams = useSearchParams();
  const token = searchParams?.get('token');
  const router = useRouter();

  const [verifyEmail, response] = useVerifyEmailMutation();
  const dispatch = useAppDispatch();
  const showModal = useCallback(
    (modalName: ModalName): void => {
      dispatch(setModalName(modalName));
    },
    [dispatch],
  );

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
        setTimeout(() => {
          router.push(COMMON_APPLICATION_ENDPOINTS.DASHBOARD);
        }, 1000);
      }
    }
    if (response.isSuccess) {
      showToast(MODAL_MESSAGES.EMAIL_VERIFY, 'success');
      setTimeout(() => {
        router.push(COMMON_APPLICATION_ENDPOINTS.DASHBOARD);
      }, 1000);
      showModal(ModalName.SIGNIN_MODAL);
    }
  }, [response]);

  useEffect(() => {
    if (token) {
      verifyEmail({
        token: String(token),
      });
    } else {
      redirect('/');
    }
  }, [token, verifyEmail]);
  return (
    <>
      <HowItWorks />
      <section className="top-category">
        <Category title={topCategoryTitle} limit={4} />
      </section>
      <TrainingListing smallAsset={true} limit={4} />
      <ExperienceListing upcomingAssets={true} limit={2} />
      {/* <ClientTestimonials /> */}
      <PastAssetListing title="A Glimpse Through Our <span>Past Events</span>" />
      <PartnerWithUsSection />
    </>
  );
}
