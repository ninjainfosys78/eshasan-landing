// Settings for the `site-kit` commands.
export default {
  site: 'https://eshasan.com',
  // The blog listing is now the Insights section of /resources.
  redirects: {
    exact: new Map([['/blog', '/resources']]),
    nginx: { share: ['location ~ ^/blog/(tag|page)/ { return 301 https://eshasan.com/resources; }'] },
    cloudflare: { tail: ['/blog/tag/* /resources 301', '/blog/page/* /resources 301'] },
  },
};
