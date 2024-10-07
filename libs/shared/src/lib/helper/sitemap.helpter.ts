import { APPLICATION_ENDPOINTS } from '@/constants';
import { getIsoFormatedCurrentDate } from './functional';

export const SITEMAP_BASE_URLS = [
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${APPLICATION_ENDPOINTS.EXPERIENCE_LISTING}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${APPLICATION_ENDPOINTS.TRAINING_LISTING}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${APPLICATION_ENDPOINTS.PARTNER}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${APPLICATION_ENDPOINTS.CONCIERGE}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${APPLICATION_ENDPOINTS.EXPLORE}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${APPLICATION_ENDPOINTS.FAQS}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${APPLICATION_ENDPOINTS.CONTACT_US}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${APPLICATION_ENDPOINTS.TERMS_CONDITION}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${APPLICATION_ENDPOINTS.PRIVACY_POLICY}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
  {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${APPLICATION_ENDPOINTS.REFUND_POLICY}`,
    lastModified: getIsoFormatedCurrentDate(),
  },
];
