import 'assets/style/styles';

import { CompanyProfileInfoType, PageParmsSlug } from '@/types';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import CompanyDetails from '@/components/CompanyDetails';
import { Metadata } from 'next';
import { cookies } from 'next/headers';
import { preapareMetaData } from 'lib/helper/metadata.helper';
import { redirect } from 'next/navigation';

export async function generateMetadata({
  params,
}: PageParmsSlug): Promise<Metadata> {
  const response = await fetch(
    `${
      process.env.NEXT_PUBLIC_API_BASE_URL
    }${APIS_ENDPOINTS.vendorApiEndpoints.vendorCompanies.PROFILE.replace(
      ':slug',
      params?.slug,
    )}`,
    {
      next: { revalidate: 600 },
    },
  );
  const data = await response.json();
  const profileData = data.data as CompanyProfileInfoType;
  return preapareMetaData({
    title: profileData?.displayName,
    description: profileData?.businessIndustry,
    imageUrl: `${profileData?.logo?.publicUrl}?width=100`,
  });
}

async function fetchData(params: { slug: string }) {
  const cookieStore = cookies();
  const token = cookieStore.get('authOptions:token');
  const headers: any = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['authorization'] = `Bearer ${token.value}`;
  }
  const response = await fetch(
    `${
      process.env.NEXT_PUBLIC_API_BASE_URL
    }${APIS_ENDPOINTS.vendorApiEndpoints.vendorCompanies.PROFILE.replace(
      ':slug',
      params?.slug,
    )}`,
    {
      headers,
      next: {
        revalidate: 0,
        tags: [],
      },
    },
  );

  const profileDataJson = await response.json();
  const profileData = profileDataJson?.data as CompanyProfileInfoType;

  if (!response.ok) {
    redirect('/');
  }

  return { profileData };
}

export default async function CompanyDetailsPage({ params }: PageParmsSlug) {
  try {
    const { profileData } = await fetchData(params);
    return (
      <div className="main-container full-page-height">
        <CompanyDetails
          attributesList={[]}
          profileData={profileData}
          companySlug={params?.slug}
        />
      </div>
    );
  } catch (error) {
    return redirect('/');
  }
}
