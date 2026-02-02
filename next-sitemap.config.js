/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.SITE_URL || 'https://dealership-saas-demo.com',
    generateRobotsTxt: true,
    generateIndexSitemap: false,
};
