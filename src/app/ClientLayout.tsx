'use client';
import { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { store } from './providers/store';
import { DefaultSeo } from 'next-seo';
import defaultSEO from '../../next-seo.config';

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      {/* <DefaultSeo {...defaultSEO} /> */}
      {children}
    </Provider>
  );
}
