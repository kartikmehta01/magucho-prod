import {
  DUMMYUSER,
  HOME_SLIDER2,
  HOME_SLIDER3,
  PRODUCTIMAGE,
} from '@/assets/images';

{
  /* to be added once the product back to life */
}
export const HOME_SLIDER_DATA = [
  // {
  //   description:
  //     '1 Exterior highlights of the new-gen Mahindra Thar include the signature multi-slat grille, circular headlamps, fender-mounted turn indicators.',
  //   img: SLIDER1,
  //   title: {
  //     start: 'Find and book a',
  //     bold: 'Product',
  //     end: 'in Easy Steps',
  //   },
  // },
  {
    description: `Discover unique and diverse experiences tailored to your passions. From adventurous outdoor escapades and serene wellness retreats to immersive cultural tours and exclusive culinary delights, our Experiences tab offers something for everyone. Whether you're seeking a thrill or a tranquil escape, explore our handpicked selections to find the perfect experience. Dive into new adventures, learn something extraordinary, and create unforgettable memories with our expertly crafted offerings.`,
    img: HOME_SLIDER2,
    title: {
      start: 'Explore and Reserve an Unforgettable',
      bold: 'Experience',
      end: '',
    },
  },
  {
    description:
      'Up-skill and learn at our curated workshops from Industry experts catering to all levels of competencies. We strive to ensure course ware, equipment and location are best in class.',
    img: HOME_SLIDER3,
    title: {
      start: 'Discover and Book a Best in class',
      bold: 'Training',
      end: '',
    },
  },
];

export const CLIENT_TESTIMONIAL = [
  {
    productImg: PRODUCTIMAGE,
    userImage: DUMMYUSER,
    testimonial:
      'Our goal is to build software that enables users who need it to launch their products in this pandemic and all-digital time',
    name: 'Sunaryo Situmorang',
    designation: 'Founder & CEO EventUp',
  },
  {
    productImg: PRODUCTIMAGE,
    userImage: DUMMYUSER,
    testimonial:
      'Our goal is to build software that enables users who need it to launch their products in this pandemic and all-digital time',
    name: 'Sunaryo Situmorang',
    designation: 'Founder & CEO EventUp',
  },
  {
    productImg: PRODUCTIMAGE,
    userImage: DUMMYUSER,
    testimonial:
      'Our goal is to build software that enables users who need it to launch their products in this pandemic and all-digital time',
    name: 'Sunaryo Situmorang',
    designation: 'Founder & CEO EventUp',
  },
];

// -------------------------------

export type vendor_listType = {
  id: string;
  name: string;
  category: string;
  status: string;
  date: string;
};

export const VENDOR_PRODUCTS: vendor_listType[] = [
  {
    id: 'P-12312',
    name: 'Mahindra Thar',
    category: 'Automobile',
    status: 'Active',
    date: '12-08-2021',
  },
  {
    id: 'P-45678',
    name: 'Ford Mustang',
    category: 'Automobile',
    status: 'Inactive',
    date: '15-09-2021',
  },
  {
    id: 'P-98765',
    name: 'Vintage Pocket Watch',
    category: 'Antique',
    status: 'Active',
    date: '05-06-2021',
  },
  {
    id: 'P-78456',
    name: 'Chevrolet Camaro',
    category: 'Automobile',
    status: 'Active',
    date: '22-07-2021',
  },
  {
    id: 'P-55678',
    name: 'Classic Gramophone',
    category: 'Antique',
    status: 'Inactive',
    date: '30-04-2021',
  },
];

export const VENDOR_EXPERIENCES: vendor_listType[] = [
  {
    id: 'E-12345',
    name: 'Mountain Hiking',
    category: 'Adventure',
    status: 'Active',
    date: '10-08-2021',
  },
  {
    id: 'E-67890',
    name: 'Cooking Class',
    category: 'Culinary',
    status: 'Inactive',
    date: '20-09-2021',
  },
  {
    id: 'E-54321',
    name: 'Photography Workshop',
    category: 'Art',
    status: 'Active',
    date: '05-06-2021',
  },
  {
    id: 'E-98765',
    name: 'Yoga Retreat',
    category: 'Wellness',
    status: 'Active',
    date: '22-07-2021',
  },
  {
    id: 'E-23456',
    name: 'Scuba Diving',
    category: 'Adventure',
    status: 'Inactive',
    date: '30-04-2021',
  },
  {
    id: 'E-78901',
    name: 'Wine Tasting Tour',
    category: 'Food & Drink',
    status: 'Active',
    date: '10-03-2021',
  },
];

export const VENDOR_TRAININGS: vendor_listType[] = [
  {
    id: 'T-12345',
    name: 'Web Development Bootcamp',
    category: 'Technology',
    status: 'Active',
    date: '10-08-2021',
  },
  {
    id: 'T-67890',
    name: 'Digital Marketing Workshop',
    category: 'Marketing',
    status: 'Inactive',
    date: '20-09-2021',
  },
  {
    id: 'T-54321',
    name: 'Data Science Training',
    category: 'Data & Analytics',
    status: 'Active',
    date: '05-06-2021',
  },
  {
    id: 'T-98765',
    name: 'Leadership Seminar',
    category: 'Business',
    status: 'Active',
    date: '22-07-2021',
  },
  {
    id: 'T-23456',
    name: 'Language Learning Course',
    category: 'Education',
    status: 'Inactive',
    date: '30-04-2021',
  },
  {
    id: 'T-78901',
    name: 'Project Management Training',
    category: 'Business',
    status: 'Active',
    date: '10-03-2021',
  },
];

type AssetType = {
  slug: string;
  name: string;
  status: string;
  category: string;
  tags: string[];
  description: string;
  location: string[];
  basePrice: string;
  purchaseValue: string;
  purchaseDate: string;
};

export type AssetsType = {
  [assetId: string]: AssetType;
};

export const assetsData: AssetsType = {
  'P-12312': {
    slug: 'mahindra-thar',
    name: 'Mahindra Thar',
    status: 'Active',
    category: 'Automobile',
    tags: ['Automobile', '18+', 'Adventure', 'Cars'],
    description: `Lorem ipsum dolor sit amet consectetur...
    `,
    location: ['New Delhi', 'Gurugram', 'Noida', 'Jaipur'],
    basePrice: '$400',
    purchaseValue: '$1400,000',
    purchaseDate: '14/08/2022',
  },
  'P-45678': {
    slug: 'ford-mustang',
    name: 'Ford Mustang',
    status: 'Active',
    category: 'Automobile',
    tags: ['Automobile', '18+', 'Sports Car'],
    description: `Lorem ipsum dolor sit amet consectetur...
    `,
    location: ['New Delhi', 'Gurugram', 'Noida', 'Jaipur'],
    basePrice: '$400',
    purchaseValue: '$1400,000',
    purchaseDate: '15/09/2021',
  },
  'P-98765': {
    slug: 'vintage-pocket-watch',
    name: 'Vintage Pocket Watch',
    status: 'Active',
    category: 'Antique',
    tags: ['Antique', 'Vintage', 'Collectible'],
    description: `Lorem ipsum dolor sit amet consectetur...
    `,
    location: ['London', 'Paris', 'New York'],
    basePrice: '$200',
    purchaseValue: '$500',
    purchaseDate: '05/06/2021',
  },
  'P-78456': {
    slug: 'chevrolet-camaro',
    name: 'Chevrolet Camaro',
    status: 'Active',
    category: 'Automobile',
    tags: ['Automobile', 'Sports Car', 'Muscle Car'],
    description: `Lorem ipsum dolor sit amet consectetur...
    `,
    location: ['Los Angeles', 'Miami', 'Las Vegas'],
    basePrice: '$450',
    purchaseValue: '$1600,000',
    purchaseDate: '22/07/2021',
  },
  'P-55678': {
    slug: 'classic-gramophone',
    name: 'Classic Gramophone',
    status: 'Inactive',
    category: 'Antique',
    tags: ['Antique', 'Vintage', 'Music'],
    description: `Lorem ipsum dolor sit amet consectetur...
    `,
    location: ['Paris', 'London', 'Berlin'],
    basePrice: '$180',
    purchaseValue: '$600',
    purchaseDate: '30/04/2021',
  },
  // Continue adding more dummy data for other products...
  'E-12345': {
    slug: 'mountain-hiking',
    name: 'Mountain Hiking',
    status: 'Active',
    category: 'Adventure',
    tags: ['Adventure', 'Outdoor', 'Hiking'],
    description: `Embark on an exhilarating mountain hiking adventure and explore breathtaking landscapes...
    `,
    location: ['Rocky Mountains', 'Swiss Alps', 'Himalayas'],
    basePrice: '$120',
    purchaseValue: '$300',
    purchaseDate: '10/08/2021',
  },
  'E-67890': {
    slug: 'cooking-class',
    name: 'Cooking Class',
    status: 'Inactive',
    category: 'Culinary',
    tags: ['Culinary', 'Cooking', 'Skill'],
    description: `Learn to cook delicious dishes from professional chefs in an interactive cooking class...
    `,
    location: ['Paris', 'New York', 'Tokyo'],
    basePrice: '$80',
    purchaseValue: '$200',
    purchaseDate: '20/09/2021',
  },
  'E-54321': {
    slug: 'photography-workshop',
    name: 'Photography Workshop',
    status: 'Active',
    category: 'Art',
    tags: ['Photography', 'Art', 'Skill'],
    description: `Improve your photography skills and capture stunning moments with our photography workshop...
    `,
    location: ['Barcelona', 'Venice', 'New York'],
    basePrice: '$150',
    purchaseValue: '$350',
    purchaseDate: '05/06/2021',
  },
  'E-98765': {
    slug: 'yoga-retreat',
    name: 'Yoga Retreat',
    status: 'Active',
    category: 'Wellness',
    tags: ['Wellness', 'Yoga', 'Relaxation'],
    description: `Immerse yourself in a rejuvenating yoga retreat that will help you find inner peace and relaxation...
    `,
    location: ['Bali', 'Rishikesh', 'Tulum'],
    basePrice: '$200',
    purchaseValue: '$500',
    purchaseDate: '22/07/2021',
  },
  'E-23456': {
    slug: 'scuba-diving',
    name: 'Scuba Diving',
    status: 'Inactive',
    category: 'Adventure',
    tags: ['Adventure', 'Underwater', 'Diving'],
    description: `Explore the wonders of the underwater world through scuba diving and discover vibrant marine life...
    `,
    location: ['Great Barrier Reef', 'Maldives', 'Hawaii'],
    basePrice: '$180',
    purchaseValue: '$400',
    purchaseDate: '30/04/2021',
  },
  'E-78901': {
    slug: 'wine-tasting-tour',
    name: 'Wine Tasting Tour',
    status: 'Active',
    category: 'Food & Drink',
    tags: ['Food & Drink', 'Wine', 'Gastronomy'],
    description: `Indulge in a delightful wine tasting tour and savor the finest wines from renowned vineyards...
    `,
    location: ['Napa Valley', 'Bordeaux', 'Tuscany'],
    basePrice: '$100',
    purchaseValue: '$250',
    purchaseDate: '10/03/2021',
  },
  'T-12345': {
    slug: 'web-development-bootcamp',
    name: 'Web Development Bootcamp',
    status: 'Active',
    category: 'Technology',
    tags: ['Technology', 'Web Development', 'Programming'],
    description: `Join our comprehensive web development bootcamp to master the art of creating dynamic and interactive websites...
    `,
    location: ['Online', 'San Francisco', 'New York'],
    basePrice: '$100',
    purchaseValue: '$250',
    purchaseDate: '10/03/2021',
  },
  'T-67890': {
    slug: 'digital-marketing-workshop',
    name: 'Digital Marketing Workshop',
    status: 'Inactive',
    category: 'Marketing',
    tags: ['Marketing', 'Digital Marketing', 'Online Advertising'],
    description: `Enhance your digital marketing skills through our engaging workshop that covers the latest strategies and trends...
    `,
    location: ['Los Angeles', 'Chicago', 'Toronto'],
    basePrice: '$100',
    purchaseValue: '$250',
    purchaseDate: '10/03/2021',
  },
  'T-54321': {
    slug: 'data-science-training',
    name: 'Data Science Training',
    status: 'Active',
    category: 'Data & Analytics',
    tags: ['Data & Analytics', 'Data Science', 'Machine Learning'],
    description: `Embark on a data-driven journey with our data science training program and learn how to extract valuable insights...
    `,
    location: ['New York', 'San Francisco', 'London'],
    basePrice: '$100',
    purchaseValue: '$250',
    purchaseDate: '10/03/2021',
  },
  'T-98765': {
    slug: 'leadership-seminar',
    name: 'Leadership Seminar',
    status: 'Active',
    category: 'Business',
    tags: ['Business', 'Leadership', 'Management'],
    description: `Unlock your leadership potential with our immersive leadership seminar designed to enhance your management skills...
    `,
    location: ['Chicago', 'New York', 'London'],
    basePrice: '$100',
    purchaseValue: '$250',
    purchaseDate: '10/03/2021',
  },
  'T-23456': {
    slug: 'language-learning-course',
    name: 'Language Learning Course',
    status: 'Inactive',
    category: 'Education',
    tags: ['Education', 'Language Learning', 'Linguistics'],
    description: `Immerse yourself in a new language with our comprehensive language learning course that focuses on practical communication...
    `,
    location: ['Online', 'Paris', 'Tokyo'],
    basePrice: '$100',
    purchaseValue: '$250',
    purchaseDate: '10/03/2021',
  },
  'T-78901': {
    slug: 'project-management-training',
    name: 'Project Management Training',
    status: 'Active',
    category: 'Business',
    tags: ['Business', 'Project Management', 'Team Collaboration'],
    description: `Master the art of effective project management with our practical training program that covers project planning...
    `,
    location: ['Los Angeles', 'Toronto', 'Sydney'],
    basePrice: '$100',
    purchaseValue: '$250',
    purchaseDate: '10/03/2021',
  },
};

export const tagsDummyData: { label: string; value: string }[] = [
  {
    label: 'Adventure',
    value: 'adventure',
  },
  {
    label: 'Extreme Sports',
    value: 'extreme_sports',
  },
  {
    label: 'Outdoor Adventure',
    value: 'outdoor_adventure',
  },
  {
    label: 'Adrenaline Rush',
    value: 'adrenaline_rush',
  },
  {
    label: 'Thrill Seeker',
    value: 'thrill_seeker',
  },
  {
    label: 'Action Packed',
    value: 'action_packed',
  },
];

export const vendorDummy: { label: string; value: string }[] = [
  {
    label: 'Mahindra',
    value: 'mahindra',
  },
  {
    label: 'Afita',
    value: 'afita',
  },
];

export const locationDummy: string[] = ['Chennai', 'New Delhi', 'GuruGram'];

export const BUSSINESS_TYPE = [
  { value: 'AUTOMOTIVE', label: 'Automotive Rentals' },
  {
    value: 'OUTDOOR_RECREATION',
    label: 'Outdoor Recreation and Camping',
  },
  { value: 'ASTRONOMY', label: 'Astronomy and Telescopes' },
  {
    value: 'ADVENTURE_SPORTS',
    label: 'Adventure Sports and Experiences',
  },
  { value: 'TRAVEL_AND_TOURISM', label: 'Travel and Tourism' },
  {
    value: 'EDUCATION_AND_TRAINING',
    label: 'Education and Training',
  },
  {
    value: 'EVENT_MANAGEMENT',
    label: 'Event Management and Experiences',
  },
  {
    value: 'TECHNOLOGY_AND_GADGETS',
    label: 'Technology and Gadgets Rentals',
  },
  {
    value: 'FITNESS_AND_WELLNESS',
    label: 'Fitness and Wellness Experiences',
  },
  {
    value: 'ART_AND_CREATIVITY',
    label: 'Art and Creativity Workshops',
  },
  {
    value: 'FOOD_AND_CULINARY',
    label: 'Food and Culinary Experiences',
  },
  {
    value: 'FASHION_AND_APPAREL',
    label: 'Fashion and Apparel Rentals',
  },
];

export const TYPE_OF_ORGANISATION = [
  { value: 'COMPANY_PARTNERSHIP', label: 'Company/Partnership' },
  { value: 'PROPRIETORSHIP', label: 'Proprietorship/Individual with GST' },
  { value: 'INDIVIDUAL', label: 'Individual' },
];

export const BANK_DETAILS_DUMMY = [
  {
    id: '1',
    bankName: 'ICICI Bank limited.',
    accountNumber: '123456789445',
    ifcsCode: 'PAYTM12455',
    accountHoldersName: 'Rajan Kumar',
    isPrimary: false,
  },
  {
    id: '2',
    bankName: 'ICICI Bank limited.',
    accountNumber: '123456789445',
    ifcsCode: 'PAYTM12455',
    accountHoldersName: 'Rajan Kumar',
    isPrimary: false,
  },
  {
    id: '3',
    bankName: 'Punjab national bank',
    accountNumber: '987654321767',
    ifcsCode: 'ICICI12992',
    accountHoldersName: 'Mohit bhagat',
    isPrimary: true,
  },
  {
    id: '4',
    bankName: 'Citi bank',
    accountNumber: '6789012323234',
    ifcsCode: 'CITI12992',
    accountHoldersName: 'Sahil luthra',
    isPrimary: false,
  },
];
