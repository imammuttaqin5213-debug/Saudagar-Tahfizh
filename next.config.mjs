// Situs statis untuk GitHub Pages; PAGES_BASE_PATH diisi oleh workflow deploy.
export default { output: 'export', basePath: process.env.PAGES_BASE_PATH || '', devIndicators: false };
