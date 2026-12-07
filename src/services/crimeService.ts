import { officialCrimeService, BRAZIL_STATES } from './officialCrimeService';
import { demoCrimeService } from './demoCrimeService';
import type { StateMetadata } from './officialCrimeService';
import type { CrimeRecord, CrimeFilters, DataSourceMetadata } from './demoCrimeService';
import type { CityMetadata } from '../data/mockData';
import type {
  StateCrimeIndicatorEntry,
  StatePopulationEntry,
  MunicipalityPopulationEntry,
  MunicipalityCrimeIndicatorEntry,
  EnrichedMunicipalityIndicator,
  MunicipalityRankingItem,
  OfficialMunicipalitySummaryStats,
  IndicatorCatalogMetadata,
  OfficialIndicatorFilters,
  OfficialSummaryStats,
  MetricDisplayMode,
} from '../types/crime';

export { BRAZIL_STATES, officialCrimeService, demoCrimeService };

export type {
  CrimeRecord,
  CrimeFilters,
  StateMetadata,
  DataSourceMetadata,
  CityMetadata,
  StateCrimeIndicatorEntry,
  StatePopulationEntry,
  MunicipalityPopulationEntry,
  MunicipalityCrimeIndicatorEntry,
  EnrichedMunicipalityIndicator,
  MunicipalityRankingItem,
  OfficialMunicipalitySummaryStats,
  IndicatorCatalogMetadata,
  OfficialIndicatorFilters,
  OfficialSummaryStats,
  MetricDisplayMode,
};

export const crimeService = {
  ...officialCrimeService,
  ...demoCrimeService,
};