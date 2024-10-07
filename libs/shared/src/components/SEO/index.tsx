export default function Seo({
  metaTitle,
  metaDesciption,
  imageUrl,
}: {
  metaTitle?: string;
  metaDesciption?: string;
  imageUrl?: string;
}) {
  return (
    <>
      <title>{metaTitle}</title>
      <meta property="og:locale" content="en_GB" />
      <meta property="og:site_name" content={metaTitle} />
      <meta property="og:title" content={metaTitle} />
      <meta name="description" content={metaDesciption} />
      <meta property="og:description" content={metaDesciption} />
      {imageUrl && (
        <>
          <meta property="og:image" itemProp="image" content={imageUrl} />
          <meta name="msapplication-TileImage" content={imageUrl} />
          <meta property="og:image:type" content="image/jpeg" />
          <meta property="og:image:width" content="300" />
          <meta property="og:image:height" content="300" />
        </>
      )}
      <meta property="og:type" content="website" />
      <meta property="og:updated_time" content="1697014216" />
    </>
  );
}
