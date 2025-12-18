import React, { ReactNode, useState } from 'react';

interface AppContextType {
  sharedValue: string;
  updateSharedValue: (newValue: string) => void;
  buttonColour: string;
  setButtonColour: (colour: string) => void;
}

const AppContext = React.createContext<AppContextType>({
  sharedValue: 'Initial Shared Value',
  updateSharedValue: () => {},
  buttonColour: '#0000FF',
  setButtonColour: () => {},
});

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [sharedValue, setSharedValue] = useState('Initial Shared Value');
  const [buttonColour, setButtonColour] = useState('#0000FF');

  const updateSharedValue = (newValue: string) => {
    setSharedValue(newValue);
  };

  return (
    <AppContext.Provider
      value={{
        sharedValue,
        updateSharedValue,
        buttonColour,
        setButtonColour,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextType {
  return React.useContext(AppContext);
}
