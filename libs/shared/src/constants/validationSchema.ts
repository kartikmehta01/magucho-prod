export interface IMessageProviderProps {
  required?: boolean;
  key?: string;
  minValue?: number;
  maxValue?: number;
  isDigit?: boolean;
  onlyNumber?: boolean;
  invalid?: boolean;
}

export const MessageProvider = ({
  required,
  minValue,
  maxValue,
  key,
  isDigit,
  onlyNumber,
  invalid,
}: IMessageProviderProps): string => {
  if (required) {
    return `${key} is required`;
  } else if (minValue !== undefined && onlyNumber) {
    return `Minimum allowed value is ${minValue} `;
  } else if (minValue !== undefined) {
    return `Minimum ${minValue} ${isDigit ? 'digits' : 'characters'} required`;
  } else if (maxValue !== undefined && onlyNumber) {
    return `Maximum allowed value is ${maxValue}`;
  } else if (maxValue !== undefined) {
    return `Maximum ${maxValue} ${isDigit ? 'digits' : 'characters'} allowed`;
  } else if (invalid) {
    return `Invalid ${key}`;
  }
  return '';
};

export const VALIDATIONS = {
  BASE_PRICE: {
    NUMBER: 'Base Price must be a number',
  },
  HERO_SECTION: {
    TITLE: {
      MAX: 100,
      MIN: 3,
    },
    SHORT_DESCRIPTION: {
      MIN: 10,
      MAX: 500,
    },
    BUTTON_TEXT: {
      MIN: 3,
      MAX: 50,
    },
    BUTTON_LINK: {
      MIN: 10,
      MAX: 500,
    },
  },
  INTERESTS: {
    MAX: 50,
  },
  EMAIL: {
    MAX: 150,
    MIN: 8,
    REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  PASSWORD: {
    MIN: 8,
    MAX: 50,
    LOWER_CASE: /^(?=.*[a-z])/,
    UPPER_CASE: /^(?=.*[A-Z])/,
    NUMBER: /^(?=.*\d)/,
    SYMBOL_CASE: /^(?=.*[@$!%*?&])/,
  },
  BANK_DETAILS: {
    BANK_NAME: {
      MAX: 100,
      MIN: 5,
    },
    IFSC_CODE: {
      MAX: 20,
      REGEX: /^[A-Za-z]{4}0\d{6}$/,
    },
    ACCOUNT_HOLDER: {
      MAX: 110,
      MIN: 5,
    },
    ACCOUNT_TYPE: {
      MAX: 20,
    },
    ACCOUNT_NUMBER: {
      MAX: 18,
      REGEX: /^[0-9]{9,18}$/,
    },
    COUNT: {
      MAX: 5,
    },
  },
  CREATE_ASSET: {
    STEP1: {
      NAME: {
        MIN: 5,
        MAX: 250,
      },
      TAG_LENGTH: {
        MAX: 30,
      },
      IMAGES: {
        BASEPATH: {
          MAX: 200,
        },
        FILENAME: {
          MAX: 60,
          REGEX:
            /^(?=.{1,60}$)[\w\s-]+\.((png)|(jpg)|(jpeg)|(heif)|(heic)|(webp)|(svg)|(avif)|(gif))$/i,
        },
        ALT: {
          MAX: 100,
        },
        PUBLIC_URL: {
          MAX: 500,
        },
      },
      SHORT_DESCRIPTION: {
        MIN: 10,
        MAX: 500,
      },
      DESCRIPTION: {
        MIN: 10,
        MAX: 5000,
      },
      QUANTITY: {
        MIN: 1,
        MAX: 500,
      },
      DISPLAY_PRIORITY: {
        MAX: 100,
      },
    },
    STEP2: {
      TITLE: {
        MIN: 3,
        MAX: 100,
      },
      DESCRIPTION: {
        MIN: 10,
        MAX: 2500,
      },
    },
    STEP3: {
      docTitle: {
        MIN: 5,
        MAX: 50,
      },
    },
    STEP4: {
      invalidAddress: 'Invalid address',
      name: {
        MIN: 3,
        MAX: 50,
      },
      city: {
        MIN: 3,
        MAX: 50,
      },
      state: {
        MIN: 2,
        MAX: 50,
      },
      long: {
        MIN: -180,
        MAX: 180,
      },
      lat: {
        MIN: -90,
        MAX: 90,
      },
      address: {
        MIN: 5,
        MAX: 200,
      },
      country: {
        MIN: 2,
        MAX: 50,
      },
      pincode: {
        MIN: 3,
        MAX: 20,
      },
      locality: {
        MIN: 5,
        MAX: 200,
      },
      landmark: {
        MIN: 3,
        MAX: 50,
      },
    },
    STEP5: {
      refundRemarks: {
        MIN: 10,
        MAX: 250,
      },
    },
  },
  PRICE_OPTION: {
    NAME: {
      MIN: 3,
      MAX: 50,
    },
    DESCRIPTION: {
      MIN: 3,
      MAX: 50,
    },
  },
  ASSET_REVIEW: {
    MIN: 5,
    MAX: 250,
  },
  REFERRAL: {
    MESSAGE: {
      MIN: 5,
      MAX: 250,
    },
  },
  COMMENT: {
    MIN: 10,
    MAX: 500,
  },
  BOOKING_CANCELLATION: {
    CANCELLATION_REMARKS: {
      MIN: 10,
      MAX: 250,
    },
    PERCENTAGE: {
      MIN: 0,
      MAX: 100,
    },
  },
  BOOKING: {
    REMARKS: {
      MIN: 3,
      MAX: 100,
    },
    REFUNDS: {
      MESSAGE: {
        MIN: 10,
        MAX: 250,
      },
    },
    COMMENTS: {
      MIN: 10,
      MAX: 250,
    },
  },
  CATEGORY: {
    NAME: {
      MIN: 5,
      MAX: 50,
    },
    DESCRIPTION: {
      MIN: 10,
      MAX: 2500,
    },
    SHORT_DESCRIPTION: {
      MIN: 10,
      MAX: 200,
    },
    DISPLAY_PRIORITY: {
      MAX: 20,
    },
  },
  FAQ: {
    TITLE: {
      MIN: 5,
      MAX: 200,
    },
    DESCRIPTION: {
      MIN: 10,
      MAX: 500,
    },
  },
  FAQ_CATEGORIES: {
    NAME: {
      MIN: 5,
      MAX: 50,
    },
  },
  VENDOR_ONBOARDING: {
    CONTACT_NUMBER: {
      MIN: 10,
      MAX: 10,
      REGEX: /^(?!0+$)\d{8,12}$/,
    },
    WEBSITE: {
      MIN: 5,
      MAX: 200,
      REGEX:
        // eslint-disable-next-line no-useless-escape
        /^(http:\/\/www\.|https:\/\/www\.|http:\/\/|https:\/\/)?[a-z0-9]+([\-\.]{1}[a-z0-9]+)\.[a-z]{2,5}(:[0-9]{1,5})?(\/.)?$/,
    },
    DESCRIPTION: {
      MIN: 10,
      MAX: 500,
    },
    NAME: {
      MIN: 5,
      MAX: 110,
    },
    ORG_TYPE: {
      MAX: 50,
    },
    BUSINESS_INDUSTRY: {
      MAX: 100,
    },
  },
  COMPANY_REGISTRATION: {
    NAME: {
      MIN: 5,
      MAX: 200,
    },
    DISPLAY_NAME: {
      MIN: 3,
      MAX: 200,
    },
    DESCRIPTION: {
      MIN: 10,
      MAX: 2500,
    },
  },
  CONTACT: {
    NAME: {
      MIN: 5,
      MAX: 110,
    },
  },
  CERTIFICATE: {
    LOGO_NAME: {
      MIN: 3,
      MAX: 100,
    },
    REMARKS: {
      MIN: 3,
      MAX: 100,
    },
  },
  SLOT_OPTIONS: {
    NAME: {
      MIN: 3,
      MAX: 50,
    },
  },
  RATING_ATTRIBUTE: {
    NAME: {
      MIN: 5,
      MAX: 50,
    },
  },
  FIRST_NAME: {
    MIN: 2,
    MAX: 50,
    REGEX: /^[a-zA-Z\s]+$/,
  },
  LAST_NAME: {
    MIN: 2,
    MAX: 50,
    REGEX: /^[a-zA-Z\s]+$/,
  },
  FULL_NAME: {
    MIN: 5,
    MAX: 110,
  },
  COUNTRY_CODE: {
    REGEX: /^(\+?\d{1,3}|\d{1,4})$/,
  },
  REVIEW: {
    MIN: 5,
    MAX: 250,
  },
  FEEDBACK: {
    MIN: 5,
    MAX: 250,
  },
  CONCIERGE_REQUEST: {
    QUERY: {
      MIN: 10,
      MAX: 500,
    },
    SUBJECT: {
      MIN: 5,
      MAX: 50,
    },
  },
  LATLNG_VALID: {
    LAT: {
      MIN: -90,
      MAX: 90,
    },
    LONG: {
      MIN: -180,
      MAX: 180,
    },
  },
  ASSET_STATUS_UPDATE: {
    REMARKS: {
      MIN: 10,
      MAX: 250,
    },
  },
};
