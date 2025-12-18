import { HomePageContent } from '../routes/homePage/HomePage.config';
import { AboutPageContent } from '../routes/aboutPage/AboutPage.config';

import { HeaderContent } from 'components/header/HeaderComponent.config';
import { NotFoundContent } from 'routes/notFound/NotFound.config';

export interface AppContent {
  homepage: HomePageContent;
  aboutPage: AboutPageContent;
  notfound: NotFoundContent;
  layoutContent: HeaderContent;
}
