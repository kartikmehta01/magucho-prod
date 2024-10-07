'use client';

import { memo, useCallback, useEffect, useState } from 'react';

import { Accordion } from '@/React-Bootstrap';
import AccordionItemElement from '../../elements/AccordianItemElement';
import { FaqType } from '@/features/admin/types';
import LoadingSpinner from '../LoadingSpinner';
import { showToast } from '@/toast';
import { useGetAllFaqMutation } from '@/service/faqApi';

type recordType = {
  id: string;
  title: string;
  description: string;
  category?: string;
};

function FaqList() {
  const [getAllFaq, response] = useGetAllFaqMutation();

  useEffect(() => {
    getAllFaq({ wantDataOnly: true });
  }, []);

  const [data, setData] = useState<FaqType[]>();

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error.data.message, 'error');
        return;
      }
    }
    if (response.isSuccess) {
      if (Array.isArray(response?.data)) {
        setData(response.data as FaqType[]);
      }
    }
  }, [response]);
  const groupByCategory = useCallback((): Record<string, recordType[]> => {
    if (!data) {
      return {};
    }
    return (
      data &&
      data.reduce(
        (hash, { ['category']: value, ...rest }) => ({
          ...hash,
          [String(value)]: (hash[String(value)] || []).concat({ ...rest }),
        }),
        {} as Record<string, recordType[]>,
      )
    );
  }, [data]);

  if (response.isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }
  return (
    <>
      {Object.entries(groupByCategory()).map(([category, items]) => (
        <div className="tab-content" key={category}>
          <h3 className="tab-heading mb-2">{category}</h3>
          <Accordion key={category} className="custom-accordion">
            {items.map((item, index) => {
              return (
                <AccordionItemElement
                  key={index}
                  itemKey={index}
                  title={item.title}
                  description={item.description}
                />
              );
            })}
          </Accordion>
        </div>
      ))}
    </>
  );
}

export default memo(FaqList);
