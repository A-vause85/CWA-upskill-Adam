import { Button } from '@constellation/core';
import styled from 'styled-components';

interface BackgroundColourProps {
  $isShown: boolean;
}

export const BackgroundColour = styled.div<BackgroundColourProps>`
  background-color: ${(props) => (props.$isShown ? '#e0f7fa' : '#880808')};
  transition: background-color 0.3s ease;
  padding: 20px;

  @media (max-width: 768px) {
    background-color: ${(props) => (props.$isShown ? '#880808' : '#e0f7fa')};
  }
`;

export const NewButton = styled(Button)`
  &&& {
    background-color: #800080;
  }
`;
