import * as Yup from 'yup';

import { ActionType } from '@/types';
import { FAQ_VALIDATION_MESSAGE } from './message';
import { MessageProvider, VALIDATIONS } from 'constants/validationSchema';

export const ALLOWED_ASSET_ACTION_TYPE = [...Object.values(ActionType)];
export const IMAGE_JPEG = 'image/jpeg';

export const CREATE_FAQ = Yup.object({
  title: Yup.string()
    .required(MessageProvider({ required: true, key: 'Title' }))
    .min(
      VALIDATIONS.FAQ.TITLE.MIN,
      MessageProvider({ minValue: VALIDATIONS.FAQ.TITLE.MIN }),
    )
    .max(
      VALIDATIONS.FAQ.TITLE.MAX,
      MessageProvider({ maxValue: VALIDATIONS.FAQ.TITLE.MAX }),
    ),
  description: Yup.string()
    .required(MessageProvider({ required: true, key: 'Description' }))
    .min(
      VALIDATIONS.FAQ.DESCRIPTION.MIN,
      MessageProvider({ minValue: VALIDATIONS.FAQ.DESCRIPTION.MIN }),
    )
    .max(
      VALIDATIONS.FAQ.DESCRIPTION.MAX,
      MessageProvider({ maxValue: VALIDATIONS.FAQ.DESCRIPTION.MAX }),
    ),
  categoryId: Yup.string()
    .uuid(FAQ_VALIDATION_MESSAGE.CATEGORY_ID.INVALID_ID)
    .optional(),
});

export const CREATE_FAQ_CAT = Yup.object({
  name: Yup.string()
    .required(MessageProvider({ required: true, key: 'Category Name' }))
    .min(
      VALIDATIONS.FAQ_CATEGORIES.NAME.MIN,
      MessageProvider({ minValue: VALIDATIONS.FAQ_CATEGORIES.NAME.MIN }),
    )
    .max(
      VALIDATIONS.FAQ_CATEGORIES.NAME.MAX,
      MessageProvider({ maxValue: VALIDATIONS.FAQ_CATEGORIES.NAME.MAX }),
    ),
});
