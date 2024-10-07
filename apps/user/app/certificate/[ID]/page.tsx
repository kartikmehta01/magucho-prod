import 'assets/style/styles';
import { APIS_ENDPOINTS } from 'constants/endpoints';
import { cookies } from 'next/headers';
import { CertificateItemType } from '@/features/experience/types';
import Certificate from '@/components/Certificate';
import { PageParmsSlug } from 'types/pagination';
import { Metadata } from 'next';
import { preapareMetaData } from 'lib/helper/metadata.helper';
import { redirect } from 'next/navigation';

export async function generateMetadata({
  params,
}: PageParmsSlug): Promise<Metadata> {
  // this will be used in future
  // const response = await fetch(
  //   `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.experienceApiEndpoints.HOME}/${params.slug}`,
  //   {
  //     next: { revalidate: 0 },
  //   },
  // );
  return preapareMetaData({
    title: 'magucho/Certificate',
    description: 'test decsription',
    imageUrl: '',
  });
}

interface ParamType {
  ID: string;
}

const CertificatePage = async ({ params }: { params: ParamType }) => {
  const cookieStore = cookies();
  const token = cookieStore.get('authOptions:token');
  const headers: any = {
    'Content-Type': 'application/json',
  };
  let error = false;

  if (token) {
    headers['authorization'] = `Bearer ${token.value}`;
  }
  let isQueryParam = false;
  let certificateItem;
  try {
    if (params?.ID === 'mock') {
      isQueryParam = true;
    } else {
      const response = await fetch(
        `${
          process.env.NEXT_PUBLIC_API_BASE_URL
        }${APIS_ENDPOINTS.certificate.HOME.replace(':id', params?.ID)}`,
        {
          headers,
        },
      );

      if (!response.ok) {
        error = true;
      }
      const data = await response.json();
      certificateItem = data?.data as CertificateItemType;
    }

    return (
      <div className="explore-container main-container">
        <Certificate
          isQueryParam={isQueryParam}
          error={error}
          isPublic={isQueryParam ? false : certificateItem?.isPublic}
          isDownloadable={
            isQueryParam ? false : certificateItem?.isDownloadable
          }
          html={isQueryParam ? '' : certificateItem?.certificate}
        />
      </div>
    );
  } catch (error) {
    // Handle fetch error, e.g., redirect to an Home Page
    redirect('/');
  }
};

export default CertificatePage;
