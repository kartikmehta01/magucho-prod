//TODO:- Fix the sitemap cache so that in future it serve the sitemap cached every one day and not cretate new sitemap everytime.

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { MetadataRoute } from 'next';
import { SITEMAP_BASE_URLS } from 'lib/helper/sitemap.helpter';
import { getIsoFormatedCurrentDate } from 'lib/helper/functional';

const getAssetUrls = async (): Promise<MetadataRoute.Sitemap> => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.assetSearch}`,
    {
      method: 'post',
      headers: { 'Content-Type': 'application/json' },
      body: '{"limit":40000}',
      cache: 'no-store',
    },
  );

  const data = await response.json();
  const asset = data?.data;
  return asset?.map((item: any) => {
    return {
      url: `${process.env.NEXT_PUBLIC_APP_URL}/${item.assetType}/${item.slug}`,
      lastModified: getIsoFormatedCurrentDate(),
    };
  });
};

function generateSiteMap(item: MetadataRoute.Sitemap) {
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">
    ${item
      .map(({ url, lastModified }) => {
        return `
        <url>
            <loc>${url}</loc>
            <lastmod>${lastModified}</lastmod>
        </url>
        `;
      })
      .join('')}
   </urlset>
 `;
}

export async function GET() {
  const assetUrl = await getAssetUrls();
  const body = generateSiteMap([...SITEMAP_BASE_URLS, ...assetUrl]);
  return new Response(body, {
    status: 200,
    headers: {
      'Cache-control': 'public, s-maxage=0, stale-while-revalidate',
      'content-type': 'application/xml',
    },
  });
}
