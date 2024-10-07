'use client';

import { useAppDispatch, useAppSelector } from '@/hooks';
import { useEffect, useState } from 'react';

import { AssestTypes } from '@/types';
import { CertificateTableHeader } from './Column';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Table } from '@/components/Table';
import { setPageLoader } from '@/segments/loading.Slice';
import { showToast } from '@/toast';
import { useGetCertificateByAssetMutation } from '@/service/certificateApi';

interface CertificateTablePropType {
  typeOfAsset: AssestTypes;
  assetId: string;
}

export default function CertificateTable({
  typeOfAsset,
  assetId,
}: CertificateTablePropType) {
  const dispatch = useAppDispatch();
  const [getCertificates, response] = useGetCertificateByAssetMutation();
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);

  const [listOfCertificates, setListOfCertificates] = useState();

  useEffect(() => {
    if (typeOfAsset && assetId) {
      getCertificates({ type: typeOfAsset, assetId });
    }
  }, [typeOfAsset, assetId]);

  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    }
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response?.data?.message, 'error');
        dispatch(setPageLoader(false));
      }
    }
    if (response.isSuccess) {
      dispatch(setPageLoader(false));
      setListOfCertificates(response.data?.data);
    }
  }, [response]);

  if (pageLoader) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <Table columns={CertificateTableHeader} rows={listOfCertificates ?? []} />
  );
}
