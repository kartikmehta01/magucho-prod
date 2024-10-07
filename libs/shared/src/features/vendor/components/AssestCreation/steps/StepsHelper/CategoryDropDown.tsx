'use client';

import Select, { OptionsProps } from 'elements/Select';
import { useEffect, useState } from 'react';

import { AssestTypes } from '@/types';
import { CategoryItemWithId } from 'types/category';
import { hasValidationRules } from 'lib/helper/functional';
import { useGetCategoriesWithIdMutation } from '@/service/categoryApi';
import { mappedInfoDescription } from 'constants/static';

interface CategoryDropDownProps {
  register: any;
  errors: any;
  schema: any;
  typeOfAsset?: AssestTypes;
  disabled?: boolean;
}
export default function CategoryDropDown({
  register,
  errors,
  schema,
  typeOfAsset,
  disabled = false,
}: CategoryDropDownProps) {
  const [categoryList, setCategoryList] = useState<OptionsProps[]>();

  const [getCategories, response] = useGetCategoriesWithIdMutation();

  useEffect(() => {
    getCategories({ wantDataOnly: true, page: 1, limit: 100 });
  }, []);
  useEffect(() => {
    if (response.isSuccess) {
      const categories = response?.data as CategoryItemWithId[];

      if (categories?.length) {
        setCategoryList(
          categories?.map((item) => {
            return {
              label: item.name,
              value: item.id,
            };
          }),
        );
      }
    }
  }, [response]);
  if (categoryList?.length) {
    return (
      <Select
        disabled={disabled}
        label="Category"
        name="categoryId"
        register={register}
        errors={errors}
        defaultValue={''}
        options={[{ label: 'Select Category', value: '' }, ...categoryList]}
        hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.CATEGORY.replace(
          'asset',
          typeOfAsset as string,
        )}
        required={hasValidationRules('categoryId', schema)}
      />
    );
  }
  // return null;
}
