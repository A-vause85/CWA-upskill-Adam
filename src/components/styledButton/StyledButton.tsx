import { Button } from '@constellation/core';
import { useAppContext } from '../../context/AppContext';
import React from 'react';

interface StyledButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

function StyledButton({ onClick, children }: StyledButtonProps) {
  const { buttonColour, setButtonColour } = useAppContext();

  const getRandomColor = () => {
    const colors = [
      '#FF0000',
      '#00FF00',
      '#0000FF',
      '#FFFF00',
      '#FF00FF',
      '#00FFFF',
      '#FFA500',
      '#800080',
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const handleClick = () => {
    setButtonColour(getRandomColor());
    onClick();
  };

  return (
    <Button
      onClick={handleClick}
      style={{
        backgroundColor: buttonColour,
      }}
    >
      {children}
    </Button>
  );
}

export default StyledButton;
