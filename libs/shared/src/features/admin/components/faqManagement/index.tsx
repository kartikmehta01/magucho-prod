'use client';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import FaqCategoriesTable from './FaqCategories';
import FaqTable from './faqTable';
import { FaqsTabsType } from '@/types';
import TabberWithTitles from '@/components/TabberWithTitles';
import { useState } from 'react';
import { OptionsProps } from '@/elements/Select';

const tabs =()=> {
  
  const [categoryOptions, setCategoryOptions] = useState<OptionsProps[]>(
    [],
  );
  return [
  {
    label: 'Faq',
    id: FaqsTabsType.Faq,
    render: (): React.ReactNode => {
      return <FaqTable categoryOptions={categoryOptions} setCategoryOptions={setCategoryOptions}/>;
    },
  },
  {
    label: "Faq's Categories",
    id: FaqsTabsType.Category_Of_Faq,
    render: (): React.ReactNode => {
      return <FaqCategoriesTable setCategoryOptions={setCategoryOptions}/>;
    },
  },
]};



export default function FaqsManagments() {
  return (
    <TabberWithTitles
      title="FAQs Management"
      id="faqsManagment"
      defaultActiveKey={FaqsTabsType.Faq}
      baseLink={ADMIN_ENDPOINTS.FAQS_MANAGEMENT.HOME}
      tabs={tabs()}
    />
  );
}
