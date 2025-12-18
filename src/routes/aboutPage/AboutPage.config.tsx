import { Content } from '@interstellar/react-app-content';

export interface AboutPageContent extends Content {
  heading?: string;
  paragraph?: string;
  paragraphToggle?: string;
  hideButton?: string;
  showButton?: string;
  agreementInPrinciple?: string;
  informationNeeded?: string;
  nextSteps?: string;
}
