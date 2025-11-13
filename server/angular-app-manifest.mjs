
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/aurasks/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/aurasks"
  },
  {
    "renderMode": 2,
    "route": "/aurasks/about-us"
  },
  {
    "renderMode": 2,
    "route": "/aurasks/contact-us"
  },
  {
    "renderMode": 2,
    "route": "/aurasks/case-studies"
  },
  {
    "renderMode": 2,
    "route": "/aurasks/news"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 864, hash: '5728b474dc75cc2e51422746180a543dd688d9ef5b99949cd145125d912d5c72', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1377, hash: '0cc8b7b1b08fa80a2092166f9ab7d48b027835dd6c6f3515a94d9c510c77636d', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'case-studies/index.html': {size: 16334, hash: 'b64a7f5f559be5da17ef58861aef36db5725f1ad4641aac5339c15b0a031b2a5', text: () => import('./assets-chunks/case-studies_index_html.mjs').then(m => m.default)},
    'news/index.html': {size: 6014, hash: '5c75a3d8a0497b132b5e062155c00802fc86bed2d776b775f0c5ce50987d2913', text: () => import('./assets-chunks/news_index_html.mjs').then(m => m.default)},
    'index.html': {size: 21078, hash: '0a8cc0d67a8304508cf28aa555f84a0097659335fce578e5ff2e984e3a4720a7', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'contact-us/index.html': {size: 7934, hash: 'cfe0aa89d8a9d2d4921527b1cab8951cc9c49391b4f15db9b2b441541a118561', text: () => import('./assets-chunks/contact-us_index_html.mjs').then(m => m.default)},
    'about-us/index.html': {size: 10617, hash: 'fb4c0708e50b8473e1a569bb1f00f09afb7a1becddf9bb35c5277039bf2dd8fe', text: () => import('./assets-chunks/about-us_index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
