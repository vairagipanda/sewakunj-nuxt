export default defineEventHandler((event) => {
  const baseUrl = 'https://sewakunj.netlify.app'
  const routes = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    { loc: '/rooms', priority: '0.9', changefreq: 'weekly' },
    { loc: '/gallery', priority: '0.8', changefreq: 'weekly' },
    { loc: '/contact', priority: '0.8', changefreq: 'monthly' },
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${baseUrl}${r.loc}</loc>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})
