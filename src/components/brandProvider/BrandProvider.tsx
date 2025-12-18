import React from 'react';

import { BrandProvider as ConstellationBrandProvider } from '@constellation/core';
import {
  birminghamMidshiresTheme,
  blackHorseTheme,
  bosTheme,
  halifaxTheme,
  lloydsTheme,
  lloyds2023Theme,
  mbnaTheme,
  scottishWidowsTheme,
  Theme,
} from '@constellation/themes';

import GlobalStyle from './GlobalStyles';

export enum Brand {
  BOS = 'bos',
  HALIFAX = 'halifax',
  LLOYDS = 'lloyds',
  LLOYDS_2023 = 'lloyds2023',
  MBNA = 'mbna',
  SCOTTISH_WIDOWS = 'sw',
  BIRMINGHAM_MIDSHIRES = 'bm',
  BLACK_HORSE = 'bh',
}

const themeMapper = {
  bos: bosTheme,
  halifax: halifaxTheme,
  lloyds: lloydsTheme,
  lloyds2023: lloyds2023Theme,
  mbna: mbnaTheme,
  sw: scottishWidowsTheme,
  bm: birminghamMidshiresTheme,
  bh: blackHorseTheme,
};

const getTheme = (brand: Brand): Theme => themeMapper[brand] ?? lloydsTheme;

const getThemeFromUrl = (): Brand => {
  const urlParams = new URLSearchParams(window.location.search);
  const theme = urlParams.get('theme');

  const urlTheme = Object.keys(Brand).find((key) => Brand[key] === theme);

  return Brand[urlTheme];
};

function BrandProvider({
  children,
  brand,
}: {
  brand: Brand;
  children: React.ReactNode;
}): React.JSX.Element {
  const themeBrand = getThemeFromUrl() || brand;

  return (
    <>
      <GlobalStyle />
      <ConstellationBrandProvider theme={getTheme(themeBrand)}>
        {children}
      </ConstellationBrandProvider>
    </>
  );
}

export default BrandProvider;
