export type preapareMetaDataProps = {
  title: string;
  description: string;
  imageUrl?: string;
};
export const preapareMetaData = ({
  title,
  description,
  imageUrl = 'String(process.env.NEXT_PUBLIC_APP_URL)/logo-black.png',
}: preapareMetaDataProps) => {
  return {
    title: title,
    description: description,
    openGraph: {
      type: 'website',
      url: String(process.env.NEXT_PUBLIC_APP_URL),
      title: title,
      description: description,
      images: [
        {
          url: imageUrl,
          width: 300,
          height: 300,
          alt: title,
        },
      ],
    },
    twitter: {
      title: title,
      description: description,
      images: [
        {
          url: imageUrl,
          width: 300,
          height: 300,
          alt: title,
        },
      ],
    },
  };
};
