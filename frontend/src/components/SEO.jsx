import { Helmet } from 'react-helmet-async';

const siteUrl = import.meta.env.VITE_APP_URL || 'http://localhost:5173';

export default function SEO({ title, description, image, path = '' }) {
  const pageTitle = title ? `${title} | ElectroProject` : 'ElectroProject';
  const pageDescription = description || 'ElectroProject is a modern engineering marketplace for components, kits, learning, projects, and 3D printing services.';
  const url = `${siteUrl}${path}`;
  const ogImage = image || `${siteUrl}/og-default.png`;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
    </Helmet>
  );
}
