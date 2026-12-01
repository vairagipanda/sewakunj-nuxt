export default defineEventHandler((event) => {
  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `User-agent: *
Allow: /
Disallow: /admin

Sitemap: https://sewakunj.netlify.app/sitemap.xml
`
})
