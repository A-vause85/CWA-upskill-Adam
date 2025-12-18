import { useContent } from '@interstellar/react-app-content';
import React, { ReactElement, useState } from 'react';

import ClickButton from '../../components/clickButton/ClickButton';
import AccordionGroup from '../../components/accordionGroup/AccordionGroup';
import { useAppContext } from 'src/context/AppContext';
import StyledButton from 'components/styledButton/StyledButton';
import { AboutPageContent } from './AboutPage.config';
import {
  ContentGroup,
  Heading,
  List,
  ListItem,
  Paragraph,
} from '@constellation/core';
import { BackgroundColour } from './AboutPage.styled';

function AboutPage(): ReactElement {
  const {
    heading,
    paragraph,
    paragraphToggle,
    showButton,
    hideButton,
    agreementInPrinciple,
    informationNeeded,
    nextSteps,
  } = useContent<AboutPageContent>();

  const [isContentVisible, setIsContentVisible] = useState(false);

  const accordionItems = [
    {
      id: 'accordion1',
      label: 'What is an Agreement in Principle?',
      children: <Paragraph>{agreementInPrinciple}</Paragraph>,
    },
    {
      id: 'accordion2',
      label: 'What information do I need to get an Agreement in Principle?',
      children: (
        <>
          <Paragraph>{informationNeeded}</Paragraph>
          <List>
            <ListItem>The exact details of your income</ListItem>
            <ListItem>
              Details of your outgoings and any existing credit agreements
            </ListItem>
            <ListItem>Your addresses for the last 3 years</ListItem>
          </List>
        </>
      ),
    },
    {
      id: 'accordion3',
      label: 'What happens after getting an Agreement in Principle?',
      children: <Paragraph>{nextSteps}</Paragraph>,
    },
  ];

  return (
    <>
      <Heading>{heading}</Heading>
      {paragraph && <p>{paragraph}</p>}
      <BackgroundColour $isShown={isContentVisible}>
        <ClickButton
          contentToToggle={paragraphToggle && <p>{paragraphToggle}</p>}
          hideLabel={hideButton}
          showLabel={showButton}
          onToggle={setIsContentVisible}
        />
      </BackgroundColour>

      <StyledButton onClick={() => console.log('clicked')}>
        Custom Styled Button
      </StyledButton>

      <ContentGroup marginTop="04" marginBottom="none">
        <AccordionGroup items={accordionItems} defaultOpenId="accordion1" />
      </ContentGroup>
    </>
  );
}

export default AboutPage;
