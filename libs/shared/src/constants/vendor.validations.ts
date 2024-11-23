import * as Yup from 'yup';

import {
  getNthNumberSuffix,
  HTMLSanitizer,
  NumberMessageProvider,
  RegexChecker,
} from 'lib/helper/functional';
import { MessageProvider, VALIDATIONS } from './validationSchema';
import { VALIDATION_MESSAGES, VENDOR_VALIDATION_MESSAGE } from './message';

import { ActionType } from '@/types';
import { MAX_IMAGES_ALLOWED_TO_UPLOAD } from './static';
import { NUMBER } from './number';

export const ALLOWED_ASSET_ACTION_TYPE = [...Object.values(ActionType)];

const ImageUploadInputTypes = Yup.object({
  basePath: Yup.string()
    .required(MessageProvider({ required: true, key: 'Base Path' }))
    .max(
      VALIDATIONS.CREATE_ASSET.STEP1.IMAGES.BASEPATH.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.CREATE_ASSET.STEP1.IMAGES.BASEPATH.MAX,
      }),
    ),
  fileName: Yup.string()
    .required(MessageProvider({ required: true, key: 'File Name' }))
    .max(
      VALIDATIONS.CREATE_ASSET.STEP1.IMAGES.FILENAME.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.CREATE_ASSET.STEP1.IMAGES.FILENAME.MAX,
      }),
    )
    .test(
      'valid file format check',
      'Invalid file format',

      function (value, ind) {
        let options = ind?.options as any;
        if (
          !RegexChecker(
            value,
            VALIDATIONS.CREATE_ASSET.STEP1.IMAGES.FILENAME.REGEX,
          )
        ) {
          return this.createError({
            message: `${getNthNumberSuffix(options?.index + 1)} image has Invalid file format`,
          });
        }
        return true;
      },
    ),
  publicUrl: Yup.string()
    .required(MessageProvider({ required: true, key: 'Public Url' }))
    .max(
      VALIDATIONS.CREATE_ASSET.STEP1.IMAGES.PUBLIC_URL.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.CREATE_ASSET.STEP1.IMAGES.PUBLIC_URL.MAX,
      }),
    ),
  isPrimary: Yup.boolean().required(
    VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.IS_PRIMARY,
  ),
  groupTag: Yup.string()
    .trim()
    .min(NUMBER.ONE, VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.TITLE_REQUIRED)
    .max(
      NUMBER.TWENTY,
      VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.GROUP_TAG_MAX_LENGTH,
    )
    .required(VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.TITLE_REQUIRED),
  actionType: Yup.string()
    .trim()
    .oneOf(ALLOWED_ASSET_ACTION_TYPE)
    .max(NUMBER.TWENTY, VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.ACTION_TYPE)
    .optional(),
  id: Yup.string().optional(),
});

const FileUploadInputValidation = Yup.object({
  docTitle: Yup.string()
    .required(VENDOR_VALIDATION_MESSAGE.DOCUMENTS.TITLE.REQUIRED)
    .min(NUMBER.THREE, VENDOR_VALIDATION_MESSAGE.DOCUMENTS.TITLE.MIN)
    .max(NUMBER.TWO_HUNDRED, VENDOR_VALIDATION_MESSAGE.DOCUMENTS.TITLE.MAX),
  // .min(
  //   VALIDATIONS.CREATE_ASSET.STEP3.docTitle.MIN,
  //   MessageProvider({
  //     minValue: VALIDATIONS.CREATE_ASSET.STEP3.docTitle.MIN,
  //   }),
  // )
  // .max(
  //   VALIDATIONS.CREATE_ASSET.STEP3.docTitle.MAX,
  //   MessageProvider({
  //     maxValue: VALIDATIONS.CREATE_ASSET.STEP3.docTitle.MAX,
  //   }),
  // ),
  order: Yup.number().required(),
  basePath: Yup.string()
    .required(VENDOR_VALIDATION_MESSAGE.DOCUMENTS.FILE.REQUIRED)
    .max(
      NUMBER.TWO_HUNDRED,
      VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.MAX_BASEPATH,
    ),
  fileName: Yup.string()
    .required(VENDOR_VALIDATION_MESSAGE.DOCUMENTS.FILE.REQUIRED)
    .max(NUMBER.FIFTY, VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.MAX_FILENAME),
  publicUrl: Yup.string()
    .required(VENDOR_VALIDATION_MESSAGE.DOCUMENTS.FILE.REQUIRED)
    .max(
      NUMBER.FIVE_HUNDRED,
      VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.MAX_PUBLIC_URL,
    ),
  uploadType: Yup.string().required(
    VENDOR_VALIDATION_MESSAGE.DOCUMENTS.FILE.REQUIRED,
  ),
  actionType: Yup.string()
    .trim()
    .oneOf(ALLOWED_ASSET_ACTION_TYPE)
    .max(NUMBER.TWENTY, VENDOR_VALIDATION_MESSAGE.DOCUMENTS.FILE.REQUIRED)
    .optional(),
  id: Yup.string().optional(),
});
export const LocationInputList = Yup.object({
  address: Yup.string()
    .required(VALIDATIONS.CREATE_ASSET.STEP4.invalidAddress)
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.address.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.address.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.address.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.address.MAX }),
    ),
  lat: Yup.number()
    .typeError(NumberMessageProvider('latitude'))
    .optional()
    .nullable()
    // .min(VALIDATIONS.CREATE_ASSET.STEP4.lat.MIN)
    .max(VALIDATIONS.CREATE_ASSET.STEP4.lat.MAX),
  long: Yup.number()
    .typeError(NumberMessageProvider('longitude'))
    .optional()
    .nullable()
    .max(VALIDATIONS.CREATE_ASSET.STEP4.long.MAX),
  city: Yup.string()
    .required(VALIDATIONS.CREATE_ASSET.STEP4.invalidAddress)
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.city.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.city.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MAX }),
    ),
  state: Yup.string()
    .required(VALIDATIONS.CREATE_ASSET.STEP4.invalidAddress)
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.state.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.state.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.state.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.state.MAX }),
    ),
  name: Yup.string()
    .required(VALIDATIONS.CREATE_ASSET.STEP4)
    .min(
      VALIDATIONS.CREATE_ASSET.STEP4.name.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP4.name.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP4.city.MAX }),
    ),
});

const multiStepLists = LocationInputList.concat(
  Yup.object().shape({
    name: Yup.string()
      .required(VALIDATION_MESSAGES.LOCATION.NAME.REQUIRED)
      .min(
        VALIDATIONS.CREATE_ASSET.STEP4.name.MIN,
        MessageProvider({
          minValue: VALIDATIONS.CREATE_ASSET.STEP4.name.MIN,
        }),
      )
      .max(
        VALIDATIONS.CREATE_ASSET.STEP4.name.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.CREATE_ASSET.STEP4.name.MAX,
        }),
      ),
  }),
);

export const AssetCreatedynamicSectionValidation = Yup.object({
  description: Yup.string().test(
    'description-test',
    'Description is required',
    function (value) {
      const cleanData = HTMLSanitizer(value as string);
      if (!cleanData) return false; // If no description, validation passes by default
      if (cleanData?.length < VALIDATIONS.CREATE_ASSET.STEP2.DESCRIPTION.MIN) {
        return this.createError({
          message: MessageProvider({
            minValue: VALIDATIONS.CREATE_ASSET.STEP2.DESCRIPTION.MIN,
          }),
        });
      } else if (
        cleanData?.length > VALIDATIONS.CREATE_ASSET.STEP2.DESCRIPTION.MAX
      ) {
        return this.createError({
          message: MessageProvider({
            maxValue: VALIDATIONS.CREATE_ASSET.STEP2.DESCRIPTION.MAX,
          }),
        });
      }
      return true;
    },
  ),
  order: Yup.number().required(),
  actionType: Yup.string()
    .trim()
    .oneOf(ALLOWED_ASSET_ACTION_TYPE)
    .max(NUMBER.TWENTY, VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.REQUIRED)
    .optional(),
  id: Yup.string().optional(),
  title: Yup.string()
    .trim()
    .min(
      VALIDATIONS.CREATE_ASSET.STEP2.TITLE.MIN,
      MessageProvider({ minValue: VALIDATIONS.CREATE_ASSET.STEP2.TITLE.MIN }),
    )
    .max(
      VALIDATIONS.CREATE_ASSET.STEP2.TITLE.MAX,
      MessageProvider({ maxValue: VALIDATIONS.CREATE_ASSET.STEP2.TITLE.MAX }),
    )
    .required(MessageProvider({ required: true, key: 'Title' })),
});

export const CREATE_PRODUCT_STEP_1 = Yup.object({
  name: Yup.string()
    .required(VENDOR_VALIDATION_MESSAGE.NAME.REQUIRED)
    .min(NUMBER.FIVE, VENDOR_VALIDATION_MESSAGE.NAME.MIN)
    .max(NUMBER.ONE_HUNDRED, VENDOR_VALIDATION_MESSAGE.NAME.MAX),
  shortDescription: Yup.string()
    .required(VENDOR_VALIDATION_MESSAGE.SHORT_DESCRIPTION.REQUIRED)
    .min(NUMBER.TEN, VENDOR_VALIDATION_MESSAGE.SHORT_DESCRIPTION.MIN)
    .max(NUMBER.ONE_HUNDRED, VENDOR_VALIDATION_MESSAGE.SHORT_DESCRIPTION.MAX),
  description: Yup.string()
    .required(VENDOR_VALIDATION_MESSAGE.DESCRIPTION.REQUIRED)
    .min(NUMBER.TEN, VENDOR_VALIDATION_MESSAGE.DESCRIPTION.MIN)
    .max(
      NUMBER.TWO_THOUSAND_FIVE_HUNDRED,
      VENDOR_VALIDATION_MESSAGE.DESCRIPTION.MIN,
    ),
  categoryId: Yup.string()
    .required(VENDOR_VALIDATION_MESSAGE.CATEGORY_ID.REQUIRED)
    .uuid(VENDOR_VALIDATION_MESSAGE.CATEGORY_ID.INVALID_ID),
  images: Yup.array(ImageUploadInputTypes)
    .required(VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.REQUIRED)
    .min(NUMBER.FIVE, VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.MIN),
  tags: Yup.array(Yup.string()).optional(),
  companyId: Yup.string().optional(),
  // startDate: Yup.date()
  //   .typeError(VENDOR_VALIDATION_MESSAGE.START_DATE.REQUIRED)
  //   .min(new Date())
  //   .required(VENDOR_VALIDATION_MESSAGE.START_DATE.REQUIRED),
  // endDate: Yup.date()
  //   .typeError(VENDOR_VALIDATION_MESSAGE.END_DATE.REQUIRED)
  //   .min(Yup.ref('startDate'))
  //   .required(VENDOR_VALIDATION_MESSAGE.END_DATE.REQUIRED),
  quantity: Yup.number()
    .typeError(NumberMessageProvider('Quantity'))
    .optional(),
  basePrice: Yup.number()
    .typeError(NumberMessageProvider('Base Price'))
    .positive()
    .required(VENDOR_VALIDATION_MESSAGE.BASE_PRICE.REQUIRED),
  actualPrice: Yup.number()
    .typeError(NumberMessageProvider('Actual Price'))
    .nullable()
    .positive()
    .optional(),
  // minDays: Yup.number()
  //   .typeError(VENDOR_VALIDATION_MESSAGE.MINDAYS.REQUIRED)
  //   .positive()
  //   .required(VENDOR_VALIDATION_MESSAGE.MINDAYS.REQUIRED),
  // maxDays: Yup.number()
  //   .typeError(VENDOR_VALIDATION_MESSAGE.MAXDAYS.REQUIRED)
  //   .positive()
  //   .required(VENDOR_VALIDATION_MESSAGE.MAXDAYS.REQUIRED),
  taxSlabId: Yup.string().required(VENDOR_VALIDATION_MESSAGE.TAX_SLAB.REQUIRED),
  // turnAround: Yup.number()
  //   .typeError(VENDOR_VALIDATION_MESSAGE.TURN_AROUND.REQUIRED)
  //   .required(VENDOR_VALIDATION_MESSAGE.TURN_AROUND.REQUIRED),
  displayPriority: Yup.number().optional(),
  // locations: Yup.array(
  //   Yup.string().required(VENDOR_VALIDATION_MESSAGE.LOCATIONS.REQUIRED),
  // ).required(VENDOR_VALIDATION_MESSAGE.LOCATIONS.REQUIRED),
});
// export const ADDRESS_VALIDATION = Yup.object({
//   addressInput: Yup.string().optional(),
// });
export const CREATE_ASSET_STEP_1 = Yup.object().shape(
  {
    name: Yup.string()
      .required(MessageProvider({ required: true, key: 'Name' }))
      .min(
        VALIDATIONS.CREATE_ASSET.STEP1.NAME.MIN,
        MessageProvider({
          minValue: VALIDATIONS.CREATE_ASSET.STEP1.NAME.MIN,
        }),
      )
      .max(
        VALIDATIONS.CREATE_ASSET.STEP1.NAME.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.CREATE_ASSET.STEP1.NAME.MAX,
        }),
      ),
    shortDescription: Yup.string()
      .required(MessageProvider({ required: true, key: 'Short Description' }))
      .min(
        VALIDATIONS.CREATE_ASSET.STEP1.SHORT_DESCRIPTION.MIN,
        MessageProvider({
          minValue: VALIDATIONS.CREATE_ASSET.STEP1.SHORT_DESCRIPTION.MIN,
        }),
      )
      .max(
        VALIDATIONS.CREATE_ASSET.STEP1.SHORT_DESCRIPTION.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.CREATE_ASSET.STEP1.SHORT_DESCRIPTION.MAX,
        }),
      ),
    description: Yup.string().test(
      'description-test',
      'Description is required',
      function (value) {
        const cleanData = HTMLSanitizer(value as string);
        if (!cleanData) return false; // If no description, validation passes by default
        if (
          cleanData?.length < VALIDATIONS.CREATE_ASSET.STEP1.DESCRIPTION.MIN
        ) {
          return this.createError({
            message: MessageProvider({
              minValue: VALIDATIONS.CREATE_ASSET.STEP1.DESCRIPTION.MIN,
            }),
          });
        } else if (
          cleanData?.length > VALIDATIONS.CREATE_ASSET.STEP1.DESCRIPTION.MAX
        ) {
          return this.createError({
            message: MessageProvider({
              maxValue: VALIDATIONS.CREATE_ASSET.STEP1.DESCRIPTION.MAX,
            }),
          });
        }
        return true;
      },
    ),
    categoryId: Yup.string()
      .required(VENDOR_VALIDATION_MESSAGE.CATEGORY_ID.REQUIRED)
      .uuid(VENDOR_VALIDATION_MESSAGE.CATEGORY_ID.INVALID_ID),
    images: Yup.array(ImageUploadInputTypes)
      .required(VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.REQUIRED)
      .test(
        'actionTypeOtherThanDelete',
        VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.MIN,
        (items) => {
          const nonDeleteItems = items.filter(
            (item) => !item.actionType || item.actionType !== ActionType.DELETE,
          );
          return nonDeleteItems.length === 0 || nonDeleteItems.length >= 5;
        },
      )
      .test(
        'actionTypeOtherThanDeleteForMax',
        VENDOR_VALIDATION_MESSAGE.TRAINING_IMAGES.Max,
        (items) => {
          const nonDeleteItems = items.filter(
            (item) => !item.actionType || item.actionType !== ActionType.DELETE,
          );
          return nonDeleteItems.length <= MAX_IMAGES_ALLOWED_TO_UPLOAD;
        },
      ),
    tags: Yup.array(
      Yup.string().max(
        VALIDATIONS.CREATE_ASSET.STEP1.TAG_LENGTH.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.CREATE_ASSET.STEP1.TAG_LENGTH.MAX,
        }),
      ),
    ).optional(),
    companyId: Yup.string().optional(),
    taxSlabId: Yup.string().required(
      VENDOR_VALIDATION_MESSAGE.TAX_SLAB.REQUIRED,
    ),
    locationname: Yup.string().optional(),
    addressdetails: Yup.string().optional(),
    bookingPrice: Yup.number()
      .typeError(VENDOR_VALIDATION_MESSAGE.BOOKING_PRICE.REQUIRED)
      .positive(VENDOR_VALIDATION_MESSAGE.BOOKING_PRICE.POSITIVE)
      .max(NUMBER.TEN_MILLION, VENDOR_VALIDATION_MESSAGE.BOOKING_PRICE.MAX)
      .required(VENDOR_VALIDATION_MESSAGE.BOOKING_PRICE.REQUIRED),
    quantity: Yup.number()
      .typeError(VENDOR_VALIDATION_MESSAGE.QUANTITY.REQUIRED)
      .min(
        VALIDATIONS.CREATE_ASSET.STEP1.QUANTITY.MIN,
        VENDOR_VALIDATION_MESSAGE.QUANTITY.MIN,
      )
      .max(
        VALIDATIONS.CREATE_ASSET.STEP1.QUANTITY.MAX,
        VENDOR_VALIDATION_MESSAGE.QUANTITY.MAX,
      )
      .required(MessageProvider({ required: true, key: 'Quantity' })),
    primaryLocation: multiStepLists.required(
      VENDOR_VALIDATION_MESSAGE.PRIMARY_LOCATION.REQUIRED,
    ),
    displayPriority: Yup.number()
      .typeError(NumberMessageProvider('Display Priority'))
      .optional()
      .when('primaryLocation', (displayPriority, schema) =>
        displayPriority
          ? schema.max(VALIDATIONS.CREATE_ASSET.STEP1.DISPLAY_PRIORITY.MAX)
          : schema,
      ),
  },
  [['description', 'description']],
);

export const CREATE_ASSET_STEP_2 = Yup.object({
  sections: Yup.array(AssetCreatedynamicSectionValidation).required(
    VENDOR_VALIDATION_MESSAGE.DYNAMIC_SECTION.REQUIRED,
  ),
});

export const CREATE_ASSET_STEP_3 = Yup.object({
  documents: Yup.array(FileUploadInputValidation),
  assetId: Yup.string().optional(),
});

export const CREATE_ASSET_STEP_4 = Yup.object({
  locations: Yup.array(multiStepLists),
});

export const CREATE_ASSET_STEP_5 = Yup.object({
  days: Yup.number()
    .typeError(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.DAYS.REQUIRED)
    .required(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.DAYS.REQUIRED)
    .min(NUMBER.ZERO, VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.DAYS.MIN)
    .max(NUMBER.FIFTEEN, VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.DAYS.MAX),

  hours: Yup.number()
    .typeError(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.HOURS.REQUIRED)
    .required(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.HOURS.REQUIRED)
    .min(NUMBER.ZERO, VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.HOURS.MIN)
    .max(
      NUMBER.TWENTY_THREE,
      VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.HOURS.MAX,
    ),

  value: Yup.number()
    .typeError(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.PERCENTAGE.REQUIRED)
    .required(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.PERCENTAGE.REQUIRED)
    .min(NUMBER.ONE, VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.PERCENTAGE.MIN)
    .max(
      NUMBER.ONE_HUNDRED,
      VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.PERCENTAGE.MAX,
    ),
});

const policySchema = Yup.object().shape({
  value: Yup.number()
    .typeError(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.PERCENTAGE.REQUIRED)
    .required(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.PERCENTAGE.REQUIRED)
    .min(NUMBER.ONE, VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.PERCENTAGE.MIN)
    .max(
      NUMBER.ONE_HUNDRED,
      VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.PERCENTAGE.MAX,
    ),
  id: Yup.string().optional(),
  days: Yup.number()
    .typeError(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.DAYS.REQUIRED)
    .required(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.DAYS.REQUIRED)
    .min(NUMBER.ZERO, VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.DAYS.MIN)
    .max(NUMBER.FIFTEEN, VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.DAYS.MAX),
  hours: Yup.number()
    .typeError(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.HOURS.REQUIRED)
    .required(VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.HOURS.REQUIRED)
    .min(NUMBER.ZERO, VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.HOURS.MIN)
    .max(
      NUMBER.TWENTY_THREE,
      VENDOR_VALIDATION_MESSAGE.REFUND_POLICY.HOURS.MAX,
    ),
  order: Yup.number().required().oneOf([1, 2, 3]),
});

export const CREATE_ASSET_STEP_5_REMARKS = Yup.object({
  refundRemarks: Yup.string()
    .optional()
    .nullable()
    .max(
      VALIDATIONS.CREATE_ASSET.STEP5.refundRemarks.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.CREATE_ASSET.STEP5.refundRemarks.MAX,
      }),
    ),
  nonRefundable: Yup.boolean().required(),
  policies: Yup.array()
    .of(policySchema)
    .max(3, 'Cannot have more than 3 policies')
    .test(
      'order-test',
      'Orders must be 1, 2, 3 with values in descending order and time in non-increasing order',
      function (policies) {
        if (this.parent.nonRefundable) return true;

        if (!policies) return true; // If no policies, validation passes by default

        // Checking order, value, and time consistency
        for (let i = 0; i < policies.length - 1; i++) {
          const current = policies[i];
          const next = policies[i + 1];

          // Order should be strictly increasing by 1
          if (next.order !== current.order + 1) {
            return this.createError({
              message: `Order of policy ${i + 2} is incorrect`,
            });
          }

          // Value should decrease or stay the same
          if (next.value > current.value) {
            return this.createError({
              message: `Value of policy ${
                i + 2
              } should not be higher than that of policy ${i + 1}`,
            });
          }

          // Combined days and hours should not increase
          if (next.days * 24 + next.hours > current.days * 24 + current.hours) {
            return this.createError({
              message: `Combined days and hours of policy ${
                i + 2
              } should not exceed those of policy ${i + 1}`,
            });
          }
        }

        return true; // If all checks pass
      },
    ),
});

export const VENDOR_REGISTRATION_STEP_1 = Yup.object().shape(
  {
    email: Yup.string()
      .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
      .max(
        VALIDATIONS.EMAIL.MAX,
        MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
      )
      .required(MessageProvider({ required: true, key: 'Email' })),
    organizationType: Yup.string()
      .required(MessageProvider({ required: true, key: 'Organisation Type' }))
      .max(
        VALIDATIONS.VENDOR_ONBOARDING.ORG_TYPE.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.VENDOR_ONBOARDING.ORG_TYPE.MAX,
        }),
      ),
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
    name: Yup.string()
      .required(MessageProvider({ required: true, key: 'Name' }))
      .min(
        VALIDATIONS.COMPANY_REGISTRATION.NAME.MIN,
        MessageProvider({
          minValue: VALIDATIONS.COMPANY_REGISTRATION.NAME.MIN,
        }),
      )
      .max(
        VALIDATIONS.COMPANY_REGISTRATION.NAME.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.COMPANY_REGISTRATION.NAME.MAX,
        }),
      ),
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
    displayName: Yup.string()
      .required(MessageProvider({ required: true, key: 'Display Name' }))

      .min(
        VALIDATIONS.COMPANY_REGISTRATION.DISPLAY_NAME.MIN,
        MessageProvider({
          minValue: VALIDATIONS.COMPANY_REGISTRATION.DISPLAY_NAME.MIN,
        }),
      )
      .max(
        VALIDATIONS.COMPANY_REGISTRATION.DISPLAY_NAME.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.COMPANY_REGISTRATION.DISPLAY_NAME.MAX,
        }),
      ),
    description: Yup.string().optional(),
  },
  [
    ['website', 'website'],
    ['countryCode', 'countryCode'],
  ],
);

export const VENDOR_REGISTRATION_STEP_2 = Yup.object().shape(
  {
    email: Yup.string()
      .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
      .max(
        VALIDATIONS.EMAIL.MAX,
        MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
      )
      .required(MessageProvider({ required: true, key: 'Email' })),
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
    firstName: Yup.string()
      .required(MessageProvider({ required: true, key: 'First Name' }))
      .min(
        VALIDATIONS.FIRST_NAME.MIN,
        MessageProvider({ minValue: VALIDATIONS.FIRST_NAME.MIN }),
      )
      .max(
        VALIDATIONS.FIRST_NAME.MAX,
        MessageProvider({ maxValue: VALIDATIONS.FIRST_NAME.MAX }),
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
          );
      } else {
        return Yup.string().optional();
      }
    }),
    // this will be used in future
    designation: Yup.string().optional(),
    // .required(VENDOR_VALIDATION_MESSAGE.DESIGNATION.REQUIRED)
    // .min(NUMBER.FOUR, VENDOR_VALIDATION_MESSAGE.DESIGNATION.MIN)
    // .max(
    //   NUMBER.TWO_THOUSAND_FIVE_HUNDRED,
    //   VENDOR_VALIDATION_MESSAGE.DESIGNATION.MIN,
    // ),
  },
  [['lastName', 'lastName']],
);

// TODO: Need to work on this once vendor Registration api is complete

// export const VENDOR_REGISTRATION_STEP_3 = Yup.object({
//   accountNumber: Yup.string()
//     .matches(VALIDATIONS.EMAIL.REGEX,'Invalid Email')
//     .max(NUMBER.ONE_HUNDRED)
//     .required(VALIDATION_MESSAGES.EMAIL.REQUIRED)
//     .matches(VALIDATIONS.EMAIL.REGEX,'Invalid Email'),
//   ifscCode: Yup.string()
//     .required(VALIDATION_MESSAGES.PHONE.INVALID)
//     .min(NUMBER.EIGHT, VALIDATION_MESSAGES.PHONE.MIN),
//   fullName: Yup.string()
//     .required(VENDOR_VALIDATION_MESSAGE.NAME.REQUIRED)
//     .min(NUMBER.FIVE, VENDOR_VALIDATION_MESSAGE.NAME.MIN)
//     .max(NUMBER.ONE_HUNDRED, VENDOR_VALIDATION_MESSAGE.NAME.MAX),
//   bankName: Yup.string()
//     .required(VENDOR_VALIDATION_MESSAGE.DESCRIPTION.REQUIRED)
//     .min(NUMBER.FIVE, VENDOR_VALIDATION_MESSAGE.DESCRIPTION.MIN)
//     .max(
//       NUMBER.TWO_THOUSAND_FIVE_HUNDRED,
//       VENDOR_VALIDATION_MESSAGE.DESCRIPTION.MIN,
//     ),
//   branchName: Yup.string()
//     .required(VENDOR_VALIDATION_MESSAGE.DESCRIPTION.REQUIRED)
//     .min(NUMBER.TEN, VENDOR_VALIDATION_MESSAGE.DESCRIPTION.MIN)
//     .max(
//       NUMBER.TWO_THOUSAND_FIVE_HUNDRED,
//       VENDOR_VALIDATION_MESSAGE.DESCRIPTION.MIN,
//     ),
// });

const ImageUploadInputTypesForCat = Yup.object({
  fileName: Yup.string().optional(),
  publicUrl: Yup.string().optional(),
  // .required(CATEGORY_VALIDATION_MESSAGE.LOGO.REQUIRED)
  // .max(NUMBER.FIVE_HUNDRED, CATEGORY_VALIDATION_MESSAGE.LOGO.MAX_PUBLIC_URL),
  basePath: Yup.string().optional(),
});
const ImageUploadInputTypesForSignature = Yup.object({
  fileName: Yup.string().optional(),
  publicUrl: Yup.string().optional(),
});

export const PROFILE_INFO_STEP_1 = Yup.object().shape(
  {
    email: Yup.string()
      .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
      .max(
        VALIDATIONS.EMAIL.MAX,
        MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
      )
      .required(MessageProvider({ required: true, key: 'Email' })),
    organizationType: Yup.string()
      .required(MessageProvider({ required: true, key: 'Organisation Type' }))
      .max(
        VALIDATIONS.VENDOR_ONBOARDING.ORG_TYPE.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.VENDOR_ONBOARDING.ORG_TYPE.MAX,
        }),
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
    name: Yup.string()
      .required(MessageProvider({ required: true, key: 'Name' }))
      .min(
        VALIDATIONS.COMPANY_REGISTRATION.NAME.MIN,
        MessageProvider({
          minValue: VALIDATIONS.COMPANY_REGISTRATION.NAME.MIN,
        }),
      )
      .max(
        VALIDATIONS.COMPANY_REGISTRATION.NAME.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.COMPANY_REGISTRATION.NAME.MAX,
        }),
      ),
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
    displayName: Yup.string()
      .required(MessageProvider({ required: true, key: 'Display Name' }))
      .min(
        VALIDATIONS.COMPANY_REGISTRATION.DISPLAY_NAME.MIN,
        MessageProvider({
          minValue: VALIDATIONS.COMPANY_REGISTRATION.DISPLAY_NAME.MIN,
        }),
      )
      .max(
        VALIDATIONS.COMPANY_REGISTRATION.DISPLAY_NAME.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.COMPANY_REGISTRATION.DISPLAY_NAME.MAX,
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
    logo: Yup.array(ImageUploadInputTypesForCat).optional(),
    signature: Yup.array(ImageUploadInputTypesForSignature)
      .min(1, MessageProvider({ required: true, key: 'Signature' }))
      .required(MessageProvider({ required: true, key: 'Signature' })),
    description: Yup.string()
      .required(MessageProvider({ required: true, key: 'Description' }))
      .min(
        VALIDATIONS.COMPANY_REGISTRATION.DESCRIPTION.MIN,
        MessageProvider({
          minValue: VALIDATIONS.COMPANY_REGISTRATION.DESCRIPTION.MIN,
        }),
      )
      .max(
        VALIDATIONS.COMPANY_REGISTRATION.DESCRIPTION.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.COMPANY_REGISTRATION.DESCRIPTION.MAX,
        }),
      ),
  },
  [
    ['website', 'website'],
    ['displayName', 'displayName'],
  ],
);

export const PROFILE_INFO_STEP_2 = Yup.object().shape(
  {
    email: Yup.string()
      .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
      .max(
        VALIDATIONS.EMAIL.MAX,
        MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
      )
      .required(MessageProvider({ required: true, key: 'Email' })),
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
        return Yup.string().nullable().optional();
      }
    }),
    // this will be used in future
    // designation: Yup.string().optional(),
    // .required(VENDOR_VALIDATION_MESSAGE.DESIGNATION.REQUIRED)
    // .min(NUMBER.FIVE, VENDOR_VALIDATION_MESSAGE.DESIGNATION.MIN)
    // .max(
    //   NUMBER.TWO_THOUSAND_FIVE_HUNDRED,
    //   VENDOR_VALIDATION_MESSAGE.DESIGNATION.MIN,
    // ),
  },
  [['lastName', 'lastName']],
);
export const PROFILE_INFO_STEP_3 = Yup.object({
  aadhaarNumber: Yup.number()
    .typeError(NumberMessageProvider('Aadhaar Number'))
    .max(NUMBER.TWELVE, VALIDATION_MESSAGES.AADHAAR)
    .optional(),
  panNumber: Yup.string().optional(),
  gstNumber: Yup.string()
    .max(NUMBER.FIFTEEN, VALIDATION_MESSAGES.GST)
    .optional(),
  cinNumber: Yup.string().optional(),
});
export const DateObj = Yup.object({
  date: Yup.string().required(VALIDATION_MESSAGES.DATE.REQUIRED),
  status: Yup.string().required(VALIDATION_MESSAGES.STATUS.REQUIRED),
  base_price: Yup.number()
    .typeError(NumberMessageProvider('Base Price'))
    .optional(),
  addOnPrice: Yup.number()
    .typeError(NumberMessageProvider('Add On Price'))
    .required(VALIDATION_MESSAGES.ADDONPRICE.REQUIRED),
  total_price: Yup.number()
    .typeError(NumberMessageProvider('Total Price'))
    .optional(),
});

export const PROFILE_INFO_STEP_4 = Yup.object({
  gstNumber: Yup.string()
    .max(NUMBER.FIFTEEN, VALIDATION_MESSAGES.GST)
    .optional(),
  cinNumber: Yup.string().optional(),
});
export const USER_KYC = Yup.object({
  AadharNumber: Yup.string()
    .typeError(NumberMessageProvider('Aadhaar Number'))
    .max(NUMBER.TWELVE, VALIDATION_MESSAGES.AADHAAR)
    .min(NUMBER.TWELVE, VALIDATION_MESSAGES.AADHAAR)
    .optional(),
});
