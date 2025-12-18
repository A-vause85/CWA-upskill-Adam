import type {
  BirminghamMidshiresTheme,
  BlackHorseTheme,
  BosTheme,
  HalifaxTheme,
  Lloyds2023Theme,
  LloydsTheme,
  MbnaTheme,
  ScottishWidows2024Theme,
  ScottishWidowsTheme,
} from '@constellation/themes';
import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme
    extends
      BirminghamMidshiresTheme,
      BlackHorseTheme,
      BosTheme,
      HalifaxTheme,
      Lloyds2023Theme,
      LloydsTheme,
      MbnaTheme,
      ScottishWidows2024Theme,
      ScottishWidowsTheme {}
}
