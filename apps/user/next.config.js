const path = require("path");
//@ts-check

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { composePlugins, withNx } = require("@nx/next");

const cspHeader = `
    default-src 'self';
    connect-src 'self' data: *.google-analytics.com 
    *.googleapis.com ${process.env.NEXT_PUBLIC_BACKEND_BASE}
    *.facebook.com ${process.env.NEXT_PUBLIC_ASSET_PUBLIC_BUCKET_HOST} 
    ${process.env.NEXT_PUBLIC_ASSET_PRIVATE_BUCKET_HOST} *.razorpay.com
    localhost:3002 maps.googleapis.com;
    script-src 'self' 'unsafe-eval' 'unsafe-inline'
    razorpay.com *.razorpay.com 
    googletagmanager.com *.googletagmanager.com 
    *.google.com *.googleapis.com *.gstatic.com
    *.facebook.net maps.googleapis.com;
    style-src 'self' 'unsafe-inline' fonts.googleapis.com *.googleapis.com;
    img-src 'self' blob: data: ${process.env.NEXT_PUBLIC_ASSET_BASE_URL} 
    ${process.env.NEXT_PUBLIC_ASSET_PRIVATE_BUCKET_HOST} *.gstatic.com *.googleapis.com
    maps.gstatic.com maps.googleapis.com khms0.googleapis.com khms1.googleapis.com
    geo0.ggpht.com geo1.ggpht.com geo2.ggpht.com geo3.ggpht.com;
    font-src 'self' fonts.gstatic.com;
    object-src 'none';
    media-src 'self' https://d26o1mly6i4gjg.cloudfront.net;
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    frame-src *.google.com *.razorpay.com;
    upgrade-insecure-requests;
`;

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  nx: {
    // Set this to true if you would like to use SVGR
    // See: https://github.com/gregberge/svgr
    svgr: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  sassOptions: {
    includePaths: [path.join(__dirname, "../../libs/shared/src/assets/style")],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspHeader.replace(/\n/g, ""),
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

const plugins = [
  // Add more Next.js plugins to this list if needed.
  withNx,
];

module.exports = composePlugins(...plugins)(nextConfig);
