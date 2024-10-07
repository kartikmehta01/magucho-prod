import 'assets/style/styles';

import ContactUsForm from '@/components/ContactUs/form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us || Magucho',
  description: 'Magucho',
};

const ContactUs = () => {
  return <ContactUsForm />;
};

export default ContactUs;
