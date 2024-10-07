import * as Yup from 'yup';

import { MessageProvider, VALIDATIONS } from 'constants/validationSchema';

import { MIN_AGE_SIGNUP, NUMBER } from '@/constants';
import { NumberMessageProvider } from 'lib/helper/functional';
import { VALIDATION_MESSAGES } from 'constants/message';

// export const ALLOWED_MARITAL_STATUS = [...Object.values(MaritalStatusOptions)];

export const EDIT_PERSONAL_DETAILS = Yup.object().shape(
  {
    email: Yup.string()
      .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
      .max(
        VALIDATIONS.EMAIL.MAX,
        MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
      )
      .required(MessageProvider({ required: true, key: 'Email' })),
    firstName: Yup.string()
      .required(MessageProvider({ required: true, key: 'First Name' }))
      .min(
        VALIDATIONS.FIRST_NAME.MIN,
        MessageProvider({ minValue: VALIDATIONS.FIRST_NAME.MIN }),
      )
      .max(
        VALIDATIONS.FIRST_NAME.MAX,
        MessageProvider({ maxValue: VALIDATIONS.FIRST_NAME.MAX }),
      )
      .matches(
        VALIDATIONS.FIRST_NAME.REGEX,
        MessageProvider({ key: 'First Name', invalid: true }),
      ),
    lastName: Yup.string().when(['lastName'], ([value]) => {
      if (value) {
        return Yup.string()
          .min(
            VALIDATIONS.LAST_NAME.MIN,
            MessageProvider({
              minValue: VALIDATIONS.LAST_NAME.MIN,
            }),
          )
          .max(
            VALIDATIONS.LAST_NAME.MAX,
            MessageProvider({
              maxValue: VALIDATIONS.LAST_NAME.MAX,
            }),
          )
          .matches(
            VALIDATIONS.LAST_NAME.REGEX,
            MessageProvider({ key: 'Last Name', invalid: true }),
          );
      } else {
        return Yup.string()
          .optional()
          .nullable()
          .transform((value, originalValue) => {
            return value === '' ? null : value;
          });
      }
    }),
    countryCode: Yup.string().optional().nullable(),
    contactNumber: Yup.string()
      .notRequired()
      .test('valid-phone', VALIDATION_MESSAGES.PHONE.INVALID, function (value) {
        if (value && value.length > 0) {
          return Yup.string()
            .required(
              MessageProvider({ required: true, key: 'Contact Number' }),
            )
            .min(
              VALIDATIONS.VENDOR_ONBOARDING.CONTACT_NUMBER.MIN,
              VALIDATION_MESSAGES.PHONE.MIN,
            )
            .max(
              VALIDATIONS.VENDOR_ONBOARDING.CONTACT_NUMBER.MAX,
              VALIDATION_MESSAGES.PHONE.MAX,
            )
            .matches(
              VALIDATIONS.VENDOR_ONBOARDING.CONTACT_NUMBER.REGEX,
              VALIDATION_MESSAGES.PHONE.INVALID,
            )
            .isValidSync(value);
        }
        return true;
      }),
    dateOfBirth: Yup.string()
      .required(MessageProvider({ required: true, key: 'Date Of Birth' }))
      .test(
        'valid-dob',
        VALIDATION_MESSAGES.DATEOFBIRTH.MIN_AGE,
        function (value: any) {
          const minAgeDate = new Date();
          minAgeDate.setFullYear(minAgeDate.getFullYear() - MIN_AGE_SIGNUP);
          const userDOB = new Date(value);
          return userDOB <= minAgeDate;
        },
      ),
    userDetails: Yup.object()
      .nullable()
      .shape(
        {
          maritalStatus: Yup.string()
            .optional()
            .nullable()
            .transform((value, originalValue) => {
              return value === '' ? null : value;
            }),
          children: Yup.number().when(['children'], ([value]) => {
            if (value === 0 || value > 0 || value < 0) {
              return Yup.number()
                .positive('Children count must be a positive number')
                .typeError(NumberMessageProvider('Children count'))
                .max(NUMBER.TWENTY, 'Maximun 20 Childrens are allowed');
            } else {
              return Yup.number()
                .transform((value) =>
                  value === '' ||
                  isNaN(value) ||
                  value === null ||
                  value === undefined
                    ? null
                    : value,
                )
                .nullable()
                .optional();
            }
          }),
          interests: Yup.array(
            Yup.string().max(
              VALIDATIONS.INTERESTS.MAX,
              `Max ${VALIDATIONS.INTERESTS.MAX} characters allowed in one tag`,
            ),
          ).notRequired(),
        },
        [['children', 'children']],
      ),
  },
  [
    ['lastName', 'lastName'],
    ['dateOfBirth', 'dateOfBirth'],
  ],
);
