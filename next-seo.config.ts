const defaultSEO = {
  title: 'Мой сайт',
  description: 'Описание сайта',
  canonical: 'https://mysite.com',
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://mysite.com',
    title: 'Мой сайт',
    description: 'Описание для Open Graph',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'OG Image',
      },
    ],
  },
  twitter: {
    handle: '@handle',
    site: '@site',
    cardType: 'summary_large_image',
  },
};

export default defaultSEO;
