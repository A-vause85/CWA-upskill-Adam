import { Button } from '@constellation/core';
import StyledButton from 'components/styledButton/StyledButton';
import React, { useState, ReactNode } from 'react';
import { NewButton } from 'routes/aboutPage/AboutPage.styled';

interface ClickButtonProps {
  contentToToggle?: ReactNode;
  showLabel?: string;
  hideLabel?: string;
  onToggle?: (isShown: boolean) => void;
}

function ClickButton({
  contentToToggle,
  showLabel = 'Show',
  hideLabel = 'Hide',
  onToggle,
}: ClickButtonProps) {
  const [showContent, setShowContent] = useState(false);

  const toggleContent = () => {
    const newState = !showContent;
    setShowContent(newState);
    if (onToggle) {
      onToggle(newState);
    }
  };

  return (
    <>
      <StyledButton onClick={toggleContent}>
        {showContent ? showLabel : hideLabel}
      </StyledButton>
      {showContent && contentToToggle}
    </>
  );
}
export default ClickButton;
