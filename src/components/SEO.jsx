import PropTypes from "prop-types";
import { Helmet } from "react-helmet";

const SITE_URL = "https://krishnafastmake.com";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

function Seo({
  title,
  description,
  keywords,
  path = "/",
  image,
  type = "website",
  productSchema = null,
}) {
  const canonicalUrl = `${SITE_URL}${path === "/" ? "/" : path}`;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : DEFAULT_IMAGE;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {productSchema && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: productSchema.name,
            description: productSchema.description || description,
            image: ogImage,
            brand: {
              "@type": "Brand",
              name: "Krishna Fast Make (FastMake)",
            },
            manufacturer: {
              "@type": "Organization",
              name: "Krishna Enterprise",
              alternateName: "Krishna Fast Make",
              url: SITE_URL,
            },
            url: canonicalUrl,
          })}
        </script>
      )}
    </Helmet>
  );
}

Seo.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  keywords: PropTypes.string,
  path: PropTypes.string,
  image: PropTypes.string,
  type: PropTypes.string,
  productSchema: PropTypes.shape({
    name: PropTypes.string.isRequired,
    description: PropTypes.string,
  }),
};

export default Seo;
