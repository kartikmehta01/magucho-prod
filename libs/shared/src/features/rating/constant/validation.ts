import { NUMBER } from '../../../constants/number';
import * as Yup from 'yup';
import { RATING_VALIDATION_MESSAGE } from './message';
import { MessageProvider, VALIDATIONS } from 'constants/validationSchema';

export const RATING_ITEM = Yup.object({
  ratingAttributeId: Yup.string()
    .required(RATING_VALIDATION_MESSAGE.RATING.KEY.REQUIRED)
    .min(NUMBER.ONE, RATING_VALIDATION_MESSAGE.RATING.MIN),
  value: Yup.number()
    .typeError(RATING_VALIDATION_MESSAGE.RATING.REQUIRED)
    .required(RATING_VALIDATION_MESSAGE.RATING.REQUIRED)
    .min(NUMBER.ONE, RATING_VALIDATION_MESSAGE.RATING.MIN),
});
export const REPLY_VALIDATION = Yup.object({
  comment: Yup.string()
    .required(MessageProvider({ required: true, key: 'Comment' }))
    .min(
      VALIDATIONS.COMMENT.MIN,
      MessageProvider({ minValue: VALIDATIONS.COMMENT.MIN }),
    )
    .max(
      VALIDATIONS.COMMENT.MAX,
      MessageProvider({ maxValue: VALIDATIONS.COMMENT.MAX }),
    ),
});
export const RATING_ATTRIBUTE_VALIDATION = Yup.object({
  name: Yup.string()
    .required(MessageProvider({ required: true, key: 'Attribute Name' }))
    .min(
      VALIDATIONS.RATING_ATTRIBUTE.NAME.MIN,
      MessageProvider({ minValue: VALIDATIONS.RATING_ATTRIBUTE.NAME.MIN }),
    )
    .max(
      VALIDATIONS.RATING_ATTRIBUTE.NAME.MAX,
      MessageProvider({ maxValue: VALIDATIONS.RATING_ATTRIBUTE.NAME.MAX }),
    ),
});
export const CREATE_REVIEWS_AND_RATINGS = Yup.object().shape(
  {
    review: Yup.string().when(['review'], ([value]) => {
      if (value) {
        return Yup.string()

          .min(
            VALIDATIONS.REVIEW.MIN,
            MessageProvider({
              minValue: VALIDATIONS.REVIEW.MIN,
            }),
          )
          .max(
            VALIDATIONS.REVIEW.MAX,
            MessageProvider({
              maxValue: VALIDATIONS.REVIEW.MAX,
            }),
          );
      } else {
        return Yup.string().optional();
      }
    }),
    ratings: Yup.array(RATING_ITEM)
      .required(RATING_VALIDATION_MESSAGE.RATING.REQUIRED)
      .min(NUMBER.ONE, RATING_VALIDATION_MESSAGE.RATING.MIN_ONE),
    feedback: Yup.string().when(['feedback'], ([value]) => {
      if (value) {
        return Yup.string()

          .min(
            VALIDATIONS.FEEDBACK.MIN,
            MessageProvider({
              minValue: VALIDATIONS.FEEDBACK.MIN,
            }),
          )
          .max(
            VALIDATIONS.FEEDBACK.MAX,
            MessageProvider({
              maxValue: VALIDATIONS.FEEDBACK.MAX,
            }),
          );
      } else {
        return Yup.string().optional();
      }
    }),
  },
  [
    ['review', 'review'],
    ['feedback', 'feedback'],
  ],
);
