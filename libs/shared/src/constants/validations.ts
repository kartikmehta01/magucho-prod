import * as Yup from 'yup';

import { MessageProvider, VALIDATIONS } from './validationSchema';

import { BankAccountType } from '@/features/BankingDetails/types';
import { NUMBER } from './number';
import { ROLES } from '@/features/authentication/types';
import { VALIDATION_MESSAGES } from './message';
import { VerificationDocType } from '@/features/vendor/types';

export const ONE_ALPHABET = 'Please enter atleast 1 alphabet';
export const IMAGE_JPEG = 'image/jpeg';
export const ALLOWED_ROLES = [...Object.values(ROLES)];
export const ALLOWED_ACCOUNT_TYPES = [...Object.values(BankAccountType)];
export const pincodeRegex = /^[1-9][0-9]{5}$/;
export const PhoneNumberRegex = /^(?!0+$)\d{8,12}$/;

export const SIGNUP_VALIDATION_SCHEMA = Yup.object().shape(
  {
    firstName: Yup.string()
      .required(VALIDATION_MESSAGES.FIRST_NAME.REQUIRED)
      .min(NUMBER.THREE, VALIDATION_MESSAGES.MIN)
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
        return Yup.string().optional();
      }
    }),
    countryCode: Yup.string().when(['countryCode'], ([value]) => {
      if (value) {
        return Yup.string().matches(
          VALIDATIONS.COUNTRY_CODE.REGEX,
          VALIDATION_MESSAGES.COUNTRY_CODE.INVALID,
        );
      } else {
        return Yup.string().optional();
      }
    }),
    contactNumber: Yup.string()
      .notRequired()
      .test('valid-phone', VALIDATION_MESSAGES.PHONE.INVALID, function (value) {
        if (value && value.length > 0) {
          return Yup.string()
            .min(NUMBER.TEN, VALIDATION_MESSAGES.PHONE.MIN)
            .max(NUMBER.TEN, VALIDATION_MESSAGES.PHONE.MAX)
            .matches(PhoneNumberRegex, VALIDATION_MESSAGES.PHONE.INVALID)
            .isValidSync(value);
        }
        return true;
      }),
    email: Yup.string()
      .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
      .max(
        VALIDATIONS.EMAIL.MAX,
        MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
      )
      .required(MessageProvider({ required: true, key: 'Email' })),
    dateOfBirth: Yup.string()
      .required(VALIDATION_MESSAGES.DATEOFBIRTH.REQUIRED)
      .test(
        'valid-dob',
        VALIDATION_MESSAGES.DATEOFBIRTH.MIN_AGE,
        function (value) {
          const minAgeDate = new Date();
          minAgeDate.setFullYear(minAgeDate.getFullYear() - 5);
          const userDOB = new Date(value);
          return userDOB <= minAgeDate;
        },
      ),
    password: Yup.string()
      .required(MessageProvider({ required: true, key: 'Password' }))
      .min(
        VALIDATIONS.PASSWORD.MIN,
        MessageProvider({ minValue: VALIDATIONS.PASSWORD.MIN }),
      )
      .max(
        VALIDATIONS.PASSWORD.MAX,
        MessageProvider({ maxValue: VALIDATIONS.PASSWORD.MAX }),
      )
      .matches(
        VALIDATIONS.PASSWORD.LOWER_CASE,
        VALIDATION_MESSAGES.PASSWORD.LOWER_CASE,
      )
      .matches(
        VALIDATIONS.PASSWORD.UPPER_CASE,
        VALIDATION_MESSAGES.PASSWORD.UPPER_CASE,
      )
      .matches(VALIDATIONS.PASSWORD.NUMBER, VALIDATION_MESSAGES.PASSWORD.NUMBER)
      .matches(
        VALIDATIONS.PASSWORD.SYMBOL_CASE,
        VALIDATION_MESSAGES.PASSWORD.SYMBOL_CASE,
      ),
  },
  [
    ['countryCode', 'countryCode'],
    ['lastName', 'lastName'],
  ],
);

export const LOGIN_VALIDATION_SCHEMA = Yup.object({
  email: Yup.string()
    .test('required-or-valid', function(value) {
      if (!value || value.trim() === '') {
        return this.createError({ message: 'Email or Phone is required' });
      }
      const emailRegex = VALIDATIONS.EMAIL.REGEX;
      const phoneRegex = /^\d{10}$/; // Assumes 10-digit phone number
      if (!emailRegex.test(value) && !phoneRegex.test(value)) {
        return this.createError({ message: 'Invalid email or phone number' });
      }
      return true;
    })
    .max(
      VALIDATIONS.EMAIL.MAX,
      MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
    ),
  password: Yup.string()
    .required(MessageProvider({ required: true, key: 'Password' }))
    .max(
      VALIDATIONS.PASSWORD.MAX,
      MessageProvider({ maxValue: VALIDATIONS.PASSWORD.MAX }),
    ),
  role: Yup.string().trim().oneOf(ALLOWED_ROLES).optional(),
  extendExpiry: Yup.boolean().optional(),
});

export const REST_PASSWORD = Yup.object({
  email: Yup.string()
    .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
    .max(
      VALIDATIONS.EMAIL.MAX,
      MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
    )
    .required(MessageProvider({ required: true, key: 'Email' })),
  role: Yup.string().trim().oneOf(ALLOWED_ROLES).optional(),
});

export const REST_PASSWORD_CHANGE_CALL = Yup.object({
  password: Yup.string()
    .required(MessageProvider({ required: true, key: 'Password' }))
    .min(
      VALIDATIONS.PASSWORD.MIN,
      MessageProvider({ minValue: VALIDATIONS.PASSWORD.MIN }),
    )
    .max(
      VALIDATIONS.PASSWORD.MAX,
      MessageProvider({ maxValue: VALIDATIONS.PASSWORD.MAX }),
    )
    .matches(
      VALIDATIONS.PASSWORD.LOWER_CASE,
      VALIDATION_MESSAGES.PASSWORD.LOWER_CASE,
    )
    .matches(
      VALIDATIONS.PASSWORD.UPPER_CASE,
      VALIDATION_MESSAGES.PASSWORD.UPPER_CASE,
    )
    .matches(VALIDATIONS.PASSWORD.NUMBER, VALIDATION_MESSAGES.PASSWORD.NUMBER)
    .matches(
      VALIDATIONS.PASSWORD.SYMBOL_CASE,
      VALIDATION_MESSAGES.PASSWORD.SYMBOL_CASE,
    ),
  CNFpassword: Yup.string()
    .required(VALIDATION_MESSAGES.PASSWORD.REQUIRED)
    .oneOf([Yup.ref('password')], 'Passwords must match'),
});
// name: Yup.string()
//     .required(VENDOR_VALIDATION_MESSAGE.PRIMARY_LOCATION.REQUIRED)
//     .min(VALIDATIONS.CREATE_ASSET.STEP4.name.MIN)
//     .max(VALIDATIONS.CREATE_ASSET.STEP4.name.MAX),
//   address: Yup.string()
//     .required(VENDOR_VALIDATION_MESSAGE.PRIMARY_LOCATION.REQUIRED)
//     .min(VALIDATIONS.CREATE_ASSET.STEP4.address.MIN)
//     .max(VALIDATIONS.CREATE_ASSET.STEP4.address.MAX),
//   lat: Yup.number()
//     .required(VENDOR_VALIDATION_MESSAGE.PRIMARY_LOCATION.REQUIRED)
//     .min(VALIDATIONS.CREATE_ASSET.STEP4.lat.MIN)
//     .max(VALIDATIONS.CREATE_ASSET.STEP4.lat.MAX),
//   long: Yup.number()
//     .required(VENDOR_VALIDATION_MESSAGE.PRIMARY_LOCATION.REQUIRED)
//     .min(VALIDATIONS.CREATE_ASSET.STEP4.long.MIN)
//     .max(VALIDATIONS.CREATE_ASSET.STEP4.long.MAX),
//   city: Yup.string()
//     .required(VENDOR_VALIDATION_MESSAGE.PRIMARY_LOCATION.REQUIRED)
//     .min(VALIDATIONS.CREATE_ASSET.STEP4.city.MIN)
//     .max(VALIDATIONS.CREATE_ASSET.STEP4.city.MAX),
//   state: Yup.string()
//     .required(VENDOR_VALIDATION_MESSAGE.PRIMARY_LOCATION.REQUIRED)
//     .min(VALIDATIONS.CREATE_ASSET.STEP4.state.MIN)
//     .max(VALIDATIONS.CREATE_ASSET.STEP4.state.MAX),
export const COMPANY_ADDRESS = Yup.object({
  name: Yup.string()
    .required(MessageProvider({ required: true, key: 'Name' }))
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.name.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.name.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.name.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.name.MAX }),
    ),
  streetAddress: Yup.string()
    .required(MessageProvider({ required: true, key: 'Address' }))
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.address.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.address.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.address.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.address.MAX }),
    ),
  city: Yup.string()
    .required(MessageProvider({ required: true, key: 'City' }))
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.city.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.city.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MAX }),
    ),
  state: Yup.string()
    .required(MessageProvider({ required: true, key: 'State' }))
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.state.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.state.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.state.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.state.MAX }),
    ),
  postalCode: Yup.string()
    .matches(pincodeRegex, 'Invalid PIN code')
    .required(MessageProvider({ required: true, key: 'Pincode' }))
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.pincode.MIN,
      MessageProvider({
        minValue: VALIDATIONS.CREATE_ASSET.STEP4.pincode.MIN,
        isDigit: true,
      }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.pincode.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.CREATE_ASSET.STEP4.pincode.MAX,
        isDigit: true,
      }),
    ),
});

export const LOCATION_MANUAL_ENTRY = Yup.object().shape({
  streetAddress: Yup.string()
    .required(MessageProvider({ required: true, key: 'Address' }))
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.address.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.address.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.address.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.address.MAX }),
    ),
  city: Yup.string()
    .required(MessageProvider({ required: true, key: 'City' }))
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.city.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.city.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MAX }),
    ),
  state: Yup.string()
    .required(MessageProvider({ required: true, key: 'State' }))
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.state.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.state.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.state.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.state.MAX }),
    ),
  lat: Yup.number()
    .nullable()
    .transform((value) => (isNaN(value) ? undefined : value)) // Transform non-numeric input to undefined
    .typeError('Latitude must be a number')
    .min(
      VALIDATIONS.LATLNG_VALID.LAT.MIN,
      MessageProvider({
        minValue: VALIDATIONS.LATLNG_VALID.LAT.MIN,
        onlyNumber: true,
      }),
    )
    .max(
      VALIDATIONS.LATLNG_VALID.LAT.MAX,
      MessageProvider({
        minValue: VALIDATIONS.LATLNG_VALID.LAT.MAX,
        onlyNumber: true,
      }),
    ),
  long: Yup.number()
    .nullable()
    .transform((value) => (isNaN(value) ? undefined : value)) // Transform non-numeric input to undefined
    .typeError('Longitude must be a number')
    .min(
      VALIDATIONS.LATLNG_VALID.LONG.MIN,
      MessageProvider({
        minValue: VALIDATIONS.LATLNG_VALID.LONG.MIN,
        onlyNumber: true,
      }),
    )
    .max(
      VALIDATIONS.LATLNG_VALID.LONG.MAX,
      MessageProvider({
        minValue: VALIDATIONS.LATLNG_VALID.LONG.MAX,
        onlyNumber: true,
      }),
    ),
});

export const USER_ADDRESS = Yup.object().shape(
  {
    name: Yup.string()
      .required(MessageProvider({ required: true, key: 'Name' }))
      .min(
        VALIDATIONS.CREATE_ASSET.STEP4.name.MIN,
        MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.name.MIN }),
      )
      .max(
        VALIDATIONS.CREATE_ASSET.STEP4.name.MAX,
        MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.name.MAX }),
      ),
    streetAddress: Yup.string()
      .required(MessageProvider({ required: true, key: 'Address' }))
      .min(
        VALIDATIONS.CREATE_ASSET.STEP4.address.MIN,
        MessageProvider({
          minValue: VALIDATIONS.CREATE_ASSET.STEP4.address.MIN,
        }),
      )
      .max(
        VALIDATIONS.CREATE_ASSET.STEP4.address.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.CREATE_ASSET.STEP4.address.MAX,
        }),
      ),
    locality: Yup.string().when(['locality'], ([value]) => {
      if (value) {
        return Yup.string()
          .min(
            VALIDATIONS.CREATE_ASSET.STEP4.locality.MIN,
            MessageProvider({
              minValue: VALIDATIONS.CREATE_ASSET.STEP4.locality.MIN,
            }),
          )
          .max(
            VALIDATIONS.CREATE_ASSET.STEP4.locality.MAX,
            MessageProvider({
              maxValue: VALIDATIONS.CREATE_ASSET.STEP4.locality.MAX,
            }),
          );
      } else {
        return Yup.string().optional();
      }
    }),
    landmark: Yup.string().when(['landmark'], ([value]) => {
      if (value) {
        return Yup.string()
          .min(
            VALIDATIONS.CREATE_ASSET.STEP4.landmark.MIN,
            MessageProvider({
              minValue: VALIDATIONS.CREATE_ASSET.STEP4.landmark.MIN,
            }),
          )
          .max(
            VALIDATIONS.CREATE_ASSET.STEP4.landmark.MAX,
            MessageProvider({
              maxValue: VALIDATIONS.CREATE_ASSET.STEP4.landmark.MAX,
            }),
          );
      } else {
        return Yup.string().optional();
      }
    }),
    city: Yup.string()
      .required(MessageProvider({ required: true, key: 'City' }))
      .min(
        VALIDATIONS.CREATE_ASSET.STEP4.city.MIN,
        MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MIN }),
      )
      .max(
        VALIDATIONS.CREATE_ASSET.STEP4.city.MAX,
        MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MAX }),
      ),
    state: Yup.string()
      .required(MessageProvider({ required: true, key: 'State' }))
      .min(
        VALIDATIONS.CREATE_ASSET.STEP4.state.MIN,
        MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.state.MIN }),
      )
      .max(
        VALIDATIONS.CREATE_ASSET.STEP4.state.MAX,
        MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.state.MAX }),
      ),
    postalCode: Yup.string()
      .required(MessageProvider({ required: true, key: 'Pincode' }))
      .min(
        VALIDATIONS.CREATE_ASSET.STEP4.pincode.MIN,
        MessageProvider({
          minValue: VALIDATIONS.CREATE_ASSET.STEP4.pincode.MIN,
          isDigit: true,
        }),
      )
      .max(
        VALIDATIONS.CREATE_ASSET.STEP4.pincode.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.CREATE_ASSET.STEP4.pincode.MAX,
          isDigit: true,
        }),
      )
      .matches(pincodeRegex, 'Invalid PIN code'),
  },
  [
    ['locality', 'locality'],
    ['landmark', 'landmark'],
  ],
);
export const CONTACT_DETAILS = Yup.object({
  name: Yup.string()
    .required(VALIDATION_MESSAGES.CONTACT_DETAILS.NAME.REQUIRED)
    .min(
      VALIDATIONS.CONTACT.NAME.MIN,
      MessageProvider({ minValue: VALIDATIONS.CONTACT.NAME.MIN }),
    )
    .max(
      VALIDATIONS.CONTACT.NAME.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CONTACT.NAME.MAX }),
    ),
  email: Yup.string()
    .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
    .max(
      VALIDATIONS.EMAIL.MAX,
      MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
    )
    .required(MessageProvider({ required: true, key: 'Email' })),
  countryCode: Yup.string()
    .required(VALIDATION_MESSAGES.CONTACT_DETAILS.COUNTRY_CODE.REQUIRED)
    .matches(
      VALIDATIONS.COUNTRY_CODE.REGEX,
      VALIDATION_MESSAGES.COUNTRY_CODE.INVALID,
    ),
  contactNumber: Yup.string()
    .required(MessageProvider({ required: true, key: 'Contact Number' }))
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
    ),
});

export const SUPPORT_SCHEMA = Yup.object({
  email: Yup.string()
    .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
    .max(
      VALIDATIONS.EMAIL.MAX,
      MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
    )
    .required(MessageProvider({ required: true, key: 'Email' })),
  subject: Yup.string()
    .required(MessageProvider({ required: true, key: 'Subject' }))
    .min(
      VALIDATIONS.CONCIERGE_REQUEST.SUBJECT.MIN,
      MessageProvider({ minValue: VALIDATIONS.CONCIERGE_REQUEST.SUBJECT.MIN }),
    )
    .max(
      VALIDATIONS.CONCIERGE_REQUEST.SUBJECT.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CONCIERGE_REQUEST.SUBJECT.MAX }),
    ),
  query: Yup.string()
    .required(MessageProvider({ required: true, key: 'Message' }))
    .min(
      VALIDATIONS.CONCIERGE_REQUEST.QUERY.MIN,
      MessageProvider({ minValue: VALIDATIONS.CONCIERGE_REQUEST.QUERY.MIN }),
    )
    .max(
      VALIDATIONS.CONCIERGE_REQUEST.QUERY.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CONCIERGE_REQUEST.QUERY.MAX }),
    ),
});
export const MANUAL_KYC_SCHEMA = Yup.object({
  verificationType: Yup.string(),
  kycType: Yup.string().required(
    VALIDATION_MESSAGES.MANUAL_KYC.KYCTYPE.REQUIRED,
  ),
  idNumber: Yup.string().required(
    VALIDATION_MESSAGES.MANUAL_KYC.IDNUMBER.REQUIRED,
  ),
  address: Yup.object()
    .when('verificationType', {
      is: (value: any) => value === VerificationDocType.ADDRESS,
      then: () =>
        Yup.object({
          streetAddress: Yup.string()
            .required(
              VALIDATION_MESSAGES.MANUAL_KYC.ADDRESS.STREET_ADDRESS.REQUIRED,
            )
            .min(
              NUMBER.FIVE,
              VALIDATION_MESSAGES.MANUAL_KYC.ADDRESS.STREET_ADDRESS.MIN,
            ),
          city: Yup.string()
            .required(VALIDATION_MESSAGES.MANUAL_KYC.ADDRESS.CITY.REQUIRED)
            .min(
              VALIDATIONS.CREATE_ASSET.STEP4.city.MIN,
              MessageProvider({
                minValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MIN,
              }),
            )
            .max(
              VALIDATIONS.CREATE_ASSET.STEP4.city.MAX,
              MessageProvider({
                maxValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MAX,
              }),
            ),
          state: Yup.string().required(
            VALIDATION_MESSAGES.MANUAL_KYC.ADDRESS.STATE.REQUIRED,
          ),
          postalCode: Yup.string().required(
            VALIDATION_MESSAGES.MANUAL_KYC.ADDRESS.POSTAL_CODE.REQUIRED,
          ),
        }),
      otherwise: () =>
        Yup.object({
          label: Yup.string(),
          streetAddress: Yup.string(),
          city: Yup.string(),
          state: Yup.string(),
          postalCode: Yup.string(),
        }),
    })
    .optional(),
});

export const VENDOR_ON_BOARDING = Yup.object().shape(
  {
    email: Yup.string()
      .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
      .max(
        VALIDATIONS.EMAIL.MAX,
        MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
      )
      .required(MessageProvider({ required: true, key: 'Email' })),
    organizationType: Yup.string()
      .required(MessageProvider({ required: true, key: 'Organization Type' }))
      .max(
        VALIDATIONS.VENDOR_ONBOARDING.ORG_TYPE.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.VENDOR_ONBOARDING.ORG_TYPE.MAX,
        }),
      ),
    name: Yup.string()
      .required(MessageProvider({ required: true, key: 'Name' }))
      .min(
        VALIDATIONS.VENDOR_ONBOARDING.NAME.MIN,
        MessageProvider({ minValue: VALIDATIONS.VENDOR_ONBOARDING.NAME.MIN }),
      )
      .max(
        VALIDATIONS.VENDOR_ONBOARDING.NAME.MAX,
        MessageProvider({ maxValue: VALIDATIONS.VENDOR_ONBOARDING.NAME.MAX }),
      ),
    countryCode: Yup.string()
      .required(VALIDATION_MESSAGES.VENDOR_FORM.COUNTRY_CODE)
      .matches(
        VALIDATIONS.COUNTRY_CODE.REGEX,
        VALIDATION_MESSAGES.COUNTRY_CODE.INVALID,
      )
      .max(NUMBER.FIVE, VALIDATION_MESSAGES.MAX),
    contactNumber: Yup.string()
      .required(MessageProvider({ required: true, key: 'Contact Number' }))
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
      ),
    description: Yup.string()
      .required(MessageProvider({ required: true, key: 'Description' }))
      .min(
        VALIDATIONS.VENDOR_ONBOARDING.DESCRIPTION.MIN,
        MessageProvider({
          minValue: VALIDATIONS.VENDOR_ONBOARDING.DESCRIPTION.MIN,
        }),
      )
      .max(
        VALIDATIONS.VENDOR_ONBOARDING.DESCRIPTION.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.VENDOR_ONBOARDING.DESCRIPTION.MAX,
        }),
      ),
    website: Yup.string().when(['website'], ([value]) => {
      if (value) {
        return Yup.string()
          .matches(
            VALIDATIONS.VENDOR_ONBOARDING.WEBSITE.REGEX,
            VALIDATION_MESSAGES.URL.INVALID,
          )
          .min(
            VALIDATIONS.VENDOR_ONBOARDING.WEBSITE.MIN,
            MessageProvider({
              minValue: VALIDATIONS.VENDOR_ONBOARDING.WEBSITE.MIN,
            }),
          )
          .max(
            VALIDATIONS.VENDOR_ONBOARDING.WEBSITE.MAX,
            MessageProvider({
              maxValue: VALIDATIONS.VENDOR_ONBOARDING.WEBSITE.MAX,
            }),
          );
      } else {
        return Yup.string().optional();
      }
    }),
    businessIndustry: Yup.string()
      .required(
        MessageProvider({
          required: true,
          key: 'Business Industry',
        }),
      )
      .max(
        VALIDATIONS.VENDOR_ONBOARDING.BUSINESS_INDUSTRY.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.VENDOR_ONBOARDING.BUSINESS_INDUSTRY.MAX,
        }),
      ),
  },
  [['website', 'website']],
);
export const HeroSectionImage = Yup.object().shape({
  basePath: Yup.string().required(
    MessageProvider({ key: 'Base Path', required: true }),
  ),
  fileName: Yup.string().required(
    MessageProvider({ key: 'File Name', required: true }),
  ),
  alt: Yup.string().required(MessageProvider({ key: 'Alt', required: true })),
  publicUrl: Yup.string()
    .url('Must be a valid URL')
    .required(MessageProvider({ key: 'Public Url', required: true })),
});
export const HERO_SECTION_VALIDATION = Yup.object().shape({
  title: Yup.string()
    .required(MessageProvider({ key: 'Title', required: true }))
    .min(
      VALIDATIONS.HERO_SECTION.TITLE.MIN,
      MessageProvider({ minValue: VALIDATIONS.HERO_SECTION.TITLE.MIN }),
    )
    .max(
      VALIDATIONS.HERO_SECTION.TITLE.MAX,
      MessageProvider({ maxValue: VALIDATIONS.HERO_SECTION.TITLE.MAX }),
    ),
  shortDescription: Yup.string()
    .required(MessageProvider({ key: 'Short Description', required: true }))
    .min(
      VALIDATIONS.HERO_SECTION.SHORT_DESCRIPTION.MIN,
      MessageProvider({
        minValue: VALIDATIONS.HERO_SECTION.SHORT_DESCRIPTION.MIN,
      }),
    )
    .max(
      VALIDATIONS.HERO_SECTION.SHORT_DESCRIPTION.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.HERO_SECTION.SHORT_DESCRIPTION.MAX,
      }),
    ),
  buttonText: Yup.string()
    .required(MessageProvider({ key: 'Button Text', required: true }))
    .min(
      VALIDATIONS.HERO_SECTION.BUTTON_TEXT.MIN,
      MessageProvider({ minValue: VALIDATIONS.HERO_SECTION.BUTTON_TEXT.MIN }),
    )
    .max(
      VALIDATIONS.HERO_SECTION.BUTTON_TEXT.MAX,
      MessageProvider({ maxValue: VALIDATIONS.HERO_SECTION.BUTTON_TEXT.MAX }),
    ),
  buttonLink: Yup.string()
    .url('Button Link Must be a valid URL')
    .required(MessageProvider({ key: 'Button Link', required: true }))
    .min(
      VALIDATIONS.HERO_SECTION.BUTTON_LINK.MIN,
      MessageProvider({ minValue: VALIDATIONS.HERO_SECTION.BUTTON_LINK.MIN }),
    )
    .max(
      VALIDATIONS.HERO_SECTION.BUTTON_LINK.MAX,
      MessageProvider({ maxValue: VALIDATIONS.HERO_SECTION.BUTTON_LINK.MAX }),
    ),
  isActive: Yup.boolean().optional(),
  leftImage: Yup.array(HeroSectionImage)
    .min(1, MessageProvider({ key: 'Banner Image', required: true }))
    .required(MessageProvider({ key: 'Banner Image', required: true })),
  rightImage: Yup.array(HeroSectionImage)
    .min(1, MessageProvider({ key: 'Banner Background Image', required: true }))
    .required(
      MessageProvider({ key: 'Banner Background Image', required: true }),
    ),
});

export const CONCIERGE_REQUEST_FORM_VALIDATION = Yup.object({
  email: Yup.string()
    .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
    .max(
      VALIDATIONS.EMAIL.MAX,
      MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
    )
    .required(MessageProvider({ required: true, key: 'Email' })),
  name: Yup.string()
    .required(MessageProvider({ required: true, key: 'Name' }))
    .min(
      VALIDATIONS.FULL_NAME.MIN,
      MessageProvider({ minValue: VALIDATIONS.FULL_NAME.MIN }),
    )
    .max(
      VALIDATIONS.FULL_NAME.MAX,
      MessageProvider({ maxValue: VALIDATIONS.FULL_NAME.MAX }),
    ),
  countryCode: Yup.string()
    .required(
      VALIDATION_MESSAGES.CONCIERGE_REQUEST_FORM_MESSAGES.CONTACT_NUMBER
        .REQUIRED,
    )
    .max(NUMBER.FIVE, VALIDATION_MESSAGES.MAX),
  contactNumber: Yup.string()
    .required(MessageProvider({ required: true, key: 'Contact Number' }))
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
    ),
  subject: Yup.string()
    .required(MessageProvider({ required: true, key: 'Subject' }))
    .min(
      VALIDATIONS.CONCIERGE_REQUEST.SUBJECT.MIN,
      MessageProvider({ minValue: VALIDATIONS.CONCIERGE_REQUEST.SUBJECT.MIN }),
    )
    .max(
      VALIDATIONS.CONCIERGE_REQUEST.SUBJECT.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CONCIERGE_REQUEST.SUBJECT.MAX }),
    ),
  query: Yup.string()
    .required(MessageProvider({ required: true, key: 'Query' }))
    .min(
      VALIDATIONS.CONCIERGE_REQUEST.QUERY.MIN,
      MessageProvider({ minValue: VALIDATIONS.CONCIERGE_REQUEST.QUERY.MIN }),
    )
    .max(
      VALIDATIONS.CONCIERGE_REQUEST.QUERY.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CONCIERGE_REQUEST.QUERY.MAX }),
    ),
});

export const UPDATE_PASSWORD = Yup.object({
  oldPassword: Yup.string().required(VALIDATION_MESSAGES.PASSWORD.REQUIRED),
  newPassword: Yup.string()
    .notOneOf(
      [Yup.ref('oldPassword')],
      VALIDATION_MESSAGES.PASSWORD.PASSWORD_MATCH,
    )
    .required(MessageProvider({ required: true, key: 'Password' }))
    .min(
      VALIDATIONS.PASSWORD.MIN,
      MessageProvider({ minValue: VALIDATIONS.PASSWORD.MIN }),
    )
    .max(
      VALIDATIONS.PASSWORD.MAX,
      MessageProvider({ maxValue: VALIDATIONS.PASSWORD.MAX }),
    )
    .matches(
      VALIDATIONS.PASSWORD.LOWER_CASE,
      VALIDATION_MESSAGES.PASSWORD.LOWER_CASE,
    )
    .matches(
      VALIDATIONS.PASSWORD.UPPER_CASE,
      VALIDATION_MESSAGES.PASSWORD.UPPER_CASE,
    )
    .matches(VALIDATIONS.PASSWORD.NUMBER, VALIDATION_MESSAGES.PASSWORD.NUMBER)
    .matches(
      VALIDATIONS.PASSWORD.SYMBOL_CASE,
      VALIDATION_MESSAGES.PASSWORD.SYMBOL_CASE,
    ),
});

export const SET_PASSWORD = Yup.object({
  newPassword: Yup.string()
    .required(MessageProvider({ required: true, key: 'Password' }))
    .min(
      VALIDATIONS.PASSWORD.MIN,
      MessageProvider({ minValue: VALIDATIONS.PASSWORD.MIN }),
    )
    .max(
      VALIDATIONS.PASSWORD.MAX,
      MessageProvider({ maxValue: VALIDATIONS.PASSWORD.MAX }),
    )
    .matches(
      VALIDATIONS.PASSWORD.LOWER_CASE,
      VALIDATION_MESSAGES.PASSWORD.LOWER_CASE,
    )
    .matches(
      VALIDATIONS.PASSWORD.UPPER_CASE,
      VALIDATION_MESSAGES.PASSWORD.UPPER_CASE,
    )
    .matches(VALIDATIONS.PASSWORD.NUMBER, VALIDATION_MESSAGES.PASSWORD.NUMBER)
    .matches(
      VALIDATIONS.PASSWORD.SYMBOL_CASE,
      VALIDATION_MESSAGES.PASSWORD.SYMBOL_CASE,
    ),
});

export const BANK_DETAILS_VALIDATION = Yup.object({
  bankName: Yup.string()
    .required(MessageProvider({ required: true, key: 'Bank Name' }))
    .min(
      VALIDATIONS.BANK_DETAILS.BANK_NAME.MIN,
      MessageProvider({ minValue: VALIDATIONS.BANK_DETAILS.BANK_NAME.MIN }),
    )
    .max(
      VALIDATIONS.BANK_DETAILS.BANK_NAME.MAX,
      MessageProvider({ maxValue: VALIDATIONS.BANK_DETAILS.BANK_NAME.MAX }),
    ),
  accountNumber: Yup.string()
    .required(VALIDATION_MESSAGES.BANK_VALIDATION.ACCOUNT_NUMBER.REQUIRED)
    .max(
      VALIDATIONS.BANK_DETAILS.ACCOUNT_NUMBER.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.BANK_DETAILS.ACCOUNT_NUMBER.MAX,
      }),
    )
    .matches(
      VALIDATIONS.BANK_DETAILS.ACCOUNT_NUMBER.REGEX,
      VALIDATION_MESSAGES.BANK_VALIDATION.ACCOUNT_NUMBER.INVALID,
    ),
  accountType: Yup.string()
    .required(MessageProvider({ required: true, key: 'Account Type' }))
    .trim()
    .oneOf(
      ALLOWED_ACCOUNT_TYPES,
      `AccountType must be one of the following values : ${ALLOWED_ACCOUNT_TYPES.join(',')}.`,
    )
    .max(
      VALIDATIONS.BANK_DETAILS.ACCOUNT_TYPE.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.BANK_DETAILS.ACCOUNT_TYPE.MAX,
      }),
    ),
  ifscCode: Yup.string()
    .required(MessageProvider({ required: true, key: 'Ifsc Code' }))
    .max(
      VALIDATIONS.BANK_DETAILS.IFSC_CODE.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.BANK_DETAILS.IFSC_CODE.MAX,
      }),
    )
    .matches(
      VALIDATIONS.BANK_DETAILS.IFSC_CODE.REGEX,
      VALIDATION_MESSAGES.BANK_VALIDATION.IFSC_CODE.INVALID,
    ),
  accountHolder: Yup.string()
    .required(MessageProvider({ required: true, key: 'Account Holder Name' }))
    .min(
      VALIDATIONS.BANK_DETAILS.ACCOUNT_HOLDER.MIN,
      MessageProvider({
        minValue: VALIDATIONS.BANK_DETAILS.ACCOUNT_HOLDER.MIN,
      }),
    )
    .max(
      VALIDATIONS.BANK_DETAILS.ACCOUNT_HOLDER.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.BANK_DETAILS.ACCOUNT_HOLDER.MAX,
      }),
    ),
  isPrimary: Yup.boolean().optional(),
});
