import header from './header';
import homepage from './homepage';
import aboutPage from './aboutPage';
import notfound from './notfound';
import { AppContent } from '../AppContent';

const content: AppContent = {
  homepage,
  aboutPage,
  notfound,
  layoutContent: { ...header },
};

export default content;
