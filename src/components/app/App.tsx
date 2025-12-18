import React, { ReactElement } from 'react';

import { ContentProvider } from '@interstellar/react-app-content';

import content from '../../content';
import Routes from '../../routes';
import getThemeFromUrl from '../../utils/getThemeFromUrl';
import useAppConfig from '../appConfig/useAppConfig';
import BrandProvider, { Brand } from '../brandProvider';
import { AppProvider } from '../../context/AppContext';

import AppLayout from 'components/appLayout/Applayout';

function App(): ReactElement {
  const configBrand = useAppConfig().BRAND_NAME;
  const brand: Brand = getThemeFromUrl() || configBrand;

  return (
    <AppProvider>
      <BrandProvider brand={brand}>
        <ContentProvider value={content({ brand }).layoutContent}>
          <AppLayout>
            <Routes />
          </AppLayout>
        </ContentProvider>
      </BrandProvider>
    </AppProvider>
  );
}

export default App;
