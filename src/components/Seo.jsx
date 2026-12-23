import { Helmet } from 'react-helmet-async'
import { siteUrl, siteName, defaultImage } from '../lib/seo'

// One head block for every page: same title, description, canonical, Open Graph
// and Twitter tags in the same order, so search and social previews match.
export default function Seo({
  title,
  description,
  path = null,
  type = 'website',
  image = defaultImage,
  imageAlt = siteName,
  publishedTime = null,
  card = 'summary',
  noindex = false,
}) {
  const url = path ? `${siteUrl}${path === '/' ? '/' : path}` : null

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex' : 'index, follow'} />
      {url ? <link rel="canonical" href={url} /> : null}

      <meta property="og:site_name" content={siteName} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url ? <meta property="og:url" content={url} /> : null}
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      {publishedTime ? <meta property="article:published_time" content={publishedTime} /> : null}

      <meta name="twitter:card" content={card} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}
