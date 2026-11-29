import type { Page } from '../localization';
import DiabetesPlan from './DiabetesPlan.astro';
import DiabetesPlanInfo from './DiabetesPlanInfo.astro';
import Overview from './Overview.astro';
import PageFrame from './PageFrame.astro';
import Prevention from './Prevention.astro';

export const templates = {
  article: PageFrame,
  overview: Overview,
  prevention: Prevention,
  diabetesplan: DiabetesPlan,
  'diabetesplan-info': DiabetesPlanInfo,
} satisfies Record<Page['template'], typeof PageFrame>;
