
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://Nasheta001.github.io/aurasks/',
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
    'index.csr.html': {size: 892, hash: '58670055f19684f4cf272e2612284781bc640118471a55ce3e5f53139735f3ee', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1405, hash: '13278b3ec148f1e256fa1d30833e959435b1ccf9dbd936bb66b2ff56359a1dad', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'case-studies/index.html': {size: 16642, hash: '72a03c7a86d9b0b8d1cf588a98c6ebacb7f5412b016ae4a18a6add5ffa9fb439', text: () => import('./assets-chunks/case-studies_index_html.mjs').then(m => m.default)},
    'news/index.html': {size: 6322, hash: '92221e69b26507ba523c74971df0afa167a1aaa31e8ad8cf168d6e6209eb2ee1', text: () => import('./assets-chunks/news_index_html.mjs').then(m => m.default)},
    'index.html': {size: 21414, hash: 'd2ad3385f725b2a73976690b29d70ddbab3cf9ed1b29c16e521a3247838dfafb', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'contact-us/index.html': {size: 8186, hash: '3cdc8f0503d4d12a82e1f6ffccff2cc302860402f7e5aff73021f5744c990a7b', text: () => import('./assets-chunks/contact-us_index_html.mjs').then(m => m.default)},
    'about-us/index.html': {size: 10925, hash: '15c9fad86127247e601ed8ac1a82822deca2f0d08a38ab78db3a9c4666b1f1e2', text: () => import('./assets-chunks/about-us_index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
