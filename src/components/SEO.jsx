import { Helmet } from 'react-helmet-async'

const SITE_NAME = 'Dive Wellness'
const DEFAULT_IMAGE = '/Dive_logo.svg'

const SEO = ({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  robots = 'index, follow',
  keywords,
}) => {
  const siteUrl = 'https://divewellnessglobal.com'
  const canonical = `${siteUrl}${path}`
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  const resolvedImage = image.startsWith('http') ? image : `${siteUrl}${image}`

  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={resolvedImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedImage} />
    </Helmet>
  )
}

export default SEO
