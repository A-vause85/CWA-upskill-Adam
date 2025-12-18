import React, { ReactElement } from 'react';

import { ContentProvider } from '@interstellar/react-app-content';
import { Routes, Route } from '@interstellar/react-app-routing';

import HomePage from './homePage/HomePage';
import AboutPage from './aboutPage/AboutPage';
import * as routes from './manifest';
import NotFound from './notFound/NotFound';
import useAppConfig from '../components/appConfig/useAppConfig';
import content from '../content';

import getThemeFromUrl from '../utils/getThemeFromUrl';

function App(): ReactElement {
  const brandConfig = useAppConfig().BRAND_NAME;
  const brand = getThemeFromUrl() || brandConfig;

  return (
    <Routes>
      <Route
        path={routes.Home}
        element={
          <ContentProvider value={content({ brand }).homepage}>
            <HomePage />
          </ContentProvider>
        }
      />
      <Route
        path={routes.About}
        element={
          <ContentProvider value={content({ brand }).aboutPage}>
            <AboutPage />
          </ContentProvider>
        }
      />
      <Route
        path="*"
        element={
          <ContentProvider value={content({ brand }).notfound}>
            <NotFound />
          </ContentProvider>
        }
      />
    </Routes>
  );
}

export default App;
