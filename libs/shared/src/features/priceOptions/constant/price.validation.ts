import * as Yup from 'yup';

import { MessageProvider, VALIDATIONS } from 'constants/validationSchema';

import { ActionType } from '@/types';
import { NumberMessageProvider } from 'lib/helper/functional';
import { PRICE_OPTION_VALIDATION_MESSAGE } from './message';

export const ALLOWED_ASSET_ACTION_TYPE = [...Object.values(ActionType)];
export const IMAGE_JPEG = 'image/jpeg';

export const CREATE_PRICE_OPTION = Yup.object({
  name: Yup.string()
    .required(MessageProvider({ required: true, key: 'Name' }))
    .min(
      VALIDATIONS.PRICE_OPTION.NAME.MIN,
      MessageProvider({ minValue: VALIDATIONS.PRICE_OPTION.NAME.MIN }),
    )
    .max(
      VALIDATIONS.PRICE_OPTION.NAME.MAX,
      MessageProvider({ maxValue: VALIDATIONS.PRICE_OPTION.NAME.MAX }),
    ),
  description: Yup.string()
    .required(MessageProvider({ required: true, key: 'Description' }))
    .min(
      VALIDATIONS.PRICE_OPTION.DESCRIPTION.MIN,
      MessageProvider({ minValue: VALIDATIONS.PRICE_OPTION.DESCRIPTION.MIN }),
    )
    .max(
      VALIDATIONS.PRICE_OPTION.DESCRIPTION.MAX,
      MessageProvider({ maxValue: VALIDATIONS.PRICE_OPTION.DESCRIPTION.MAX }),
    ),
  id: Yup.string()
    .uuid(PRICE_OPTION_VALIDATION_MESSAGE.CATEGORY_ID.INVALID_ID)
    .optional(),
  price: Yup.number()
    .typeError(MessageProvider({ required: true, key: 'Price' }))
    .positive(PRICE_OPTION_VALIDATION_MESSAGE.PRICE.POSITIVE)
    .required(PRICE_OPTION_VALIDATION_MESSAGE.PRICE.REQUIRED)
    .min(1, PRICE_OPTION_VALIDATION_MESSAGE.PRICE.MIN),
  isDefault: Yup.boolean().required(
    PRICE_OPTION_VALIDATION_MESSAGE.isDefault.REQUIRED,
  ),
  updateExistingSlots: Yup.boolean().optional(),
});

export const ADMIN_PREDEFINED_PRICE = Yup.object({
  id: Yup.string()
    .uuid(PRICE_OPTION_VALIDATION_MESSAGE.CATEGORY_ID.INVALID_ID)
    .optional(),
  basePrice: Yup.number()
    .typeError(NumberMessageProvider('Regular Price'))
    .optional(),
  minPrice: Yup.number()
    .typeError(MessageProvider({ required: true, key: 'Min Price' }))
    .required(MessageProvider({ required: true, key: 'Min Price' }))
    .test(
      'baseCheck',
      'Must be less than or equal to Regular price',
      (value, testContext) => {
        if (testContext?.parent?.basePrice < value) return false;
        return true;
      },
    )
    .test(
      'isValid',
      'Must be less than or equal to max price',
      (value, testContext) => {
        if (testContext?.parent?.maxPrice < value) return false;
        return true;
      },
    )
    .max(
      Yup.ref('maxPrice'),
      'Should not be greater than Max and Regular Price',
    ),
  maxPrice: Yup.number()
    .typeError(MessageProvider({ required: true, key: 'Max Price' }))
    .required(MessageProvider({ required: true, key: 'Max Price' }))
    .test(
      'baseCheck',
      'Must be greator than or equal to Regular price',
      (value, testContext) => {
        if (testContext?.parent?.basePrice > value) return false;
        return true;
      },
    )
    .test(
      'isValid',
      'Must be greator than or equal to min price',
      (value, testContext) => {
        if (testContext?.parent?.minPrice > value) return false;
        return true;
      },
    )
    .min(Yup.ref('minPrice'), 'Should not be less than Min and Base Price'),
  commission: Yup.number()
    .typeError(MessageProvider({ required: true, key: 'Commission' }))
    .required(MessageProvider({ required: true, key: 'Commission' }))
    .min(1, 'Commission must be greator than zero')
    .max(99, 'Commission must be less than 100'),
});

export const VENDOR_ASSET_BASE_PRICE = Yup.object({
  basePrice: Yup.number()
    .typeError(NumberMessageProvider('Regular Price'))
    .optional(),
});
