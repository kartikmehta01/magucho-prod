import * as Yup from 'yup';

import { ActionType } from '@/types';
import { CATEGORY_VALIDATION_MESSAGE } from './message';
import { NUMBER } from '@/constants';
import { MessageProvider, VALIDATIONS } from 'constants/validationSchema';
import { NumberMessageProvider } from 'lib/helper/functional';

export const ALLOWED_ASSET_ACTION_TYPE = [...Object.values(ActionType)];
export const IMAGE_JPEG = 'image/jpeg';

const ImageUploadInputTypesForCategory = Yup.object({
  fileName: Yup.string()
    .required(CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.REQUIRED)
    .max(
      NUMBER.FIFTY,
      CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.MAX_FILENAME,
    ),
  publicUrl: Yup.string()
    .required(CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.REQUIRED)
    .max(
      NUMBER.FIVE_HUNDRED,
      CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.MAX_PUBLIC_URL,
    ),
  isPrimary: Yup.boolean().required(
    CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.REQUIRED,
  ),
  groupTag: Yup.string()
    .trim()
    .min(NUMBER.ONE, CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.TITLE_REQUIRED)
    .max(NUMBER.TWENTY, CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.REQUIRED)
    .required(CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.TITLE_REQUIRED),
  actionType: Yup.string()
    .trim()
    .oneOf(ALLOWED_ASSET_ACTION_TYPE)
    .max(NUMBER.TWENTY, CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.REQUIRED),
  id: Yup.string().optional(),
});

export const CREATE_CATEGORY = Yup.object().shape(
  {
    name: Yup.string()
      .required(MessageProvider({ required: true, key: 'Name' }))
      .min(
        VALIDATIONS.CATEGORY.NAME.MIN,
        MessageProvider({ minValue: VALIDATIONS.CATEGORY.NAME.MIN }),
      )
      .max(
        VALIDATIONS.CATEGORY.NAME.MAX,
        MessageProvider({ maxValue: VALIDATIONS.CATEGORY.NAME.MAX }),
      ),
    shortDescription: Yup.string()
      .required(MessageProvider({ required: true, key: 'Short Description' }))
      .min(
        VALIDATIONS.CATEGORY.SHORT_DESCRIPTION.MIN,
        MessageProvider({
          minValue: VALIDATIONS.CATEGORY.SHORT_DESCRIPTION.MIN,
        }),
      )
      .max(
        VALIDATIONS.CATEGORY.SHORT_DESCRIPTION.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.CATEGORY.SHORT_DESCRIPTION.MAX,
        }),
      ),
    description: Yup.string()
      .required(MessageProvider({ required: true, key: 'Description' }))
      .min(
        VALIDATIONS.CATEGORY.DESCRIPTION.MIN,
        MessageProvider({ minValue: VALIDATIONS.CATEGORY.DESCRIPTION.MIN }),
      )
      .max(
        VALIDATIONS.CATEGORY.DESCRIPTION.MAX,
        MessageProvider({ maxValue: VALIDATIONS.CATEGORY.DESCRIPTION.MAX }),
      ),
    id: Yup.string()
      .uuid(CATEGORY_VALIDATION_MESSAGE.CATEGORY_ID.INVALID_ID)
      .optional(),
    categoryImages: Yup.array(ImageUploadInputTypesForCategory)
      .required(CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.REQUIRED)
      .min(NUMBER.ONE, CATEGORY_VALIDATION_MESSAGE.CATEGORY_IMAGES.REQUIRED),
    displayPriority: Yup.number().when(['displayPriority'], ([value]) => {
      if (value) {
        return Yup.number().max(
          VALIDATIONS.CATEGORY.DISPLAY_PRIORITY.MAX,
          CATEGORY_VALIDATION_MESSAGE.DISPLAY_PRIORITY.MAX,
        );
      } else {
        return Yup.number()
          .typeError(NumberMessageProvider('displayPriority'))
          .optional();
      }
    }),
  },
  [['displayPriority', 'displayPriority']],
);
