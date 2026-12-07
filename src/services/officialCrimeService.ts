import rawStateIndicators from '../data/stateIndicators.json';
import rawStatePopulation from '../data/statePopulation.json';
import rawMunicipalityPopulation from '../data/municipalityPopulation.json';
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

export interface StateMetadata {
  uf: string;
  name: string;
  coords: [number, number];
  zoom: number;
}

export const BRAZIL_STATES: StateMetadata[] = [
  { uf: 'AC', name: 'Acre', coords: [-9.0238, -70.812], zoom: 7 },
  { uf: 'AL', name: 'Alagoas', coords: [-9.5713, -36.782], zoom: 8 },
  { uf: 'AP', name: 'Amapá', coords: [1.4102, -51.77], zoom: 7 },
  { uf: 'AM', name: 'Amazonas', coords: [-3.4168, -65.8561], zoom: 6 },
  { uf: 'BA', name: 'Bahia', coords: [-12.5797, -41.7007], zoom: 7 },
  { uf: 'CE', name: 'Ceará', coords: [-5.4984, -39.3206], zoom: 7 },
  { uf: 'DF', name: 'Distrito Federal', coords: [-15.7998, -47.8645], zoom: 10 },
  { uf: 'ES', name: 'Espírito Santo', coords: [-19.1834, -40.3089], zoom: 8 },
  { uf: 'GO', name: 'Goiás', coords: [-15.827, -49.8362], zoom: 7 },
  { uf: 'MA', name: 'Maranhão', coords: [-4.9609, -45.2744], zoom: 7 },
  { uf: 'MT', name: 'Mato Grosso', coords: [-12.6819, -56.9211], zoom: 6 },
  { uf: 'MS', name: 'Mato Grosso do Sul', coords: [-20.7722, -54.7852], zoom: 7 },
  { uf: 'MG', name: 'Minas Gerais', coords: [-18.5122, -44.555], zoom: 7 },
  { uf: 'PA', name: 'Pará', coords: [-3.4168, -52.2166], zoom: 6 },
  { uf: 'PB', name: 'Paraíba', coords: [-7.24, -36.782], zoom: 8 },
  { uf: 'PR', name: 'Paraná', coords: [-24.8932, -51.55], zoom: 7 },
  { uf: 'PE', name: 'Pernambuco', coords: [-8.8137, -36.9541], zoom: 8 },
  { uf: 'PI', name: 'Piauí', coords: [-7.7183, -42.7289], zoom: 7 },
  { uf: 'RJ', name: 'Rio de Janeiro', coords: [-22.25, -42.66], zoom: 8 },
  { uf: 'RN', name: 'Rio Grande do Norte', coords: [-5.4026, -36.9541], zoom: 8 },
  { uf: 'RS', name: 'Rio Grande do Sul', coords: [-30.0346, -53.2177], zoom: 7 },
  { uf: 'RO', name: 'Rondônia', coords: [-10.83, -63.34], zoom: 7 },
  { uf: 'RR', name: 'Roraima', coords: [2.7376, -62.0751], zoom: 7 },
  { uf: 'SC', name: 'Santa Catarina', coords: [-27.2423, -50.2189], zoom: 8 },
  { uf: 'SP', name: 'São Paulo', coords: [-22.1965, -48.7972], zoom: 7 },
  { uf: 'SE', name: 'Sergipe', coords: [-10.5741, -37.3857], zoom: 9 },
  { uf: 'TO', name: 'Tocantins', coords: [-10.1753, -48.2982], zoom: 7 },
];

const OFFICIAL_STATE_INDICATORS = rawStateIndicators as StateCrimeIndicatorEntry[];
const OFFICIAL_STATE_POPULATIONS = rawStatePopulation as StatePopulationEntry[];
const OFFICIAL_MUNICIPALITY_POPULATIONS =
  rawMunicipalityPopulation as MunicipalityPopulationEntry[];

const MUNICIPALITY_BY_IBGE_CODE = new Map<string, MunicipalityPopulationEntry>(
  OFFICIAL_MUNICIPALITY_POPULATIONS.map((m) => [m.ibgeCode, m])
);

let cachedMunicipalityIndicatorsPromise: Promise<MunicipalityCrimeIndicatorEntry[]> | null = null;

function loadOfficialMunicipalityIndicators(): Promise<MunicipalityCrimeIndicatorEntry[]> {
  if (!cachedMunicipalityIndicatorsPromise) {
    cachedMunicipalityIndicatorsPromise = import('../data/municipalityIndicators.json').then(
      (mod) => mod.default as MunicipalityCrimeIndicatorEntry[]
    );
  }
  return cachedMunicipalityIndicatorsPromise;
}

export const officialCrimeService = {
  getStatesMetadata(): StateMetadata[] {
    return [...BRAZIL_STATES];
  },

  getOfficialPopulations(year = 2025): StatePopulationEntry[] {
    return OFFICIAL_STATE_POPULATIONS.filter((item) => item.year === year);
  },

  getOfficialPopulationByUf(uf: string, year = 2025): StatePopulationEntry | null {
    const normalizedUf = uf.trim().toUpperCase();
    return (
      OFFICIAL_STATE_POPULATIONS.find(
        (item) => item.year === year && item.uf === normalizedUf
      ) ?? null
    );
  },

  getOfficialIndicatorsCatalog(): IndicatorCatalogMetadata[] {
    const seen = new Map<string, IndicatorCatalogMetadata>();
    for (const item of OFFICIAL_STATE_INDICATORS) {
      if (!seen.has(item.indicatorId)) {
        seen.set(item.indicatorId, {
          id: item.indicatorId,
          rawEventName: item.rawEventName,
          label: item.label,
          category: item.category,
          unit: item.unit,
          unitLabel: item.unitLabel,
          scope: item.scope,
          granularity: item.granularity,
          comparisonMethod: item.comparisonMethod,
        });
      }
    }
    return Array.from(seen.values());
  },

  getOfficialStateIndicators(
    filters?: OfficialIndicatorFilters
  ): StateCrimeIndicatorEntry[] {
    const targetYear = filters?.year ?? 2025;
    return OFFICIAL_STATE_INDICATORS.filter((entry) => {
      if (entry.year !== targetYear) return false;
      if (
        filters?.state &&
        filters.state !== 'all' &&
        entry.uf !== filters.state.trim().toUpperCase()
      ) {
        return false;
      }
      if (
        filters?.indicatorId &&
        filters.indicatorId !== 'all' &&
        entry.indicatorId !== filters.indicatorId
      ) {
        return false;
      }
      if (
        filters?.category &&
        filters.category !== 'all' &&
        entry.category !== filters.category
      ) {
        return false;
      }
      return true;
    });
  },

  getOfficialIndicatorSummary(
    indicatorId: string,
    stateUf = 'all',
    year = 2025
  ): OfficialSummaryStats {
    const catalog = this.getOfficialIndicatorsCatalog();
    const meta = catalog.find((c) => c.id === indicatorId) ?? null;

    if (!meta) {
      return {
        indicator: null,
        year,
        selectedUf: stateUf,
        totalValue: null,
        population: null,
        ratePer100k: null,
        unit: null,
        unitLabel: '',
        comparisonMethod: null,
        availableStatesCount: 0,
        unavailableStatesCount: 0,
      };
    }

    const rows = this.getOfficialStateIndicators({
      year,
      indicatorId,
      state: stateUf,
    });

    const validRows = rows.filter((r) => r.value !== null);
    const unavailableStatesCount = rows.length - validRows.length;

    const totalValue =
      validRows.length > 0
        ? Number(
            validRows
              .reduce((acc, r) => acc + (r.value as number), 0)
              .toFixed(meta.unit === 'kg' ? 3 : 0)
          )
        : null;

    const validPopulation =
      validRows.length > 0
        ? validRows.reduce((acc, r) => acc + r.population, 0)
        : null;

    let ratePer100k: number | null = null;
    if (
      meta.comparisonMethod === 'population_per_100k' &&
      totalValue !== null &&
      validPopulation !== null &&
      validPopulation > 0
    ) {
      ratePer100k = Number(((totalValue / validPopulation) * 100_000).toFixed(2));
    }

    return {
      indicator: meta,
      year,
      selectedUf: stateUf === 'all' ? 'all' : stateUf.trim().toUpperCase(),
      totalValue,
      population: validPopulation,
      ratePer100k,
      unit: meta.unit,
      unitLabel: meta.unitLabel,
      comparisonMethod: meta.comparisonMethod,
      availableStatesCount: validRows.length,
      unavailableStatesCount,
    };
  },

  getOfficialStateRanking(
    indicatorId: string,
    mode: MetricDisplayMode = 'rate',
    year = 2025
  ): Array<{
    uf: string;
    stateName: string;
    value: number;
    ratePer100k: number | null;
    population: number;
    metricValue: number;
    unitLabel: string;
    effectiveMode: MetricDisplayMode;
  }> {
    const rows = this.getOfficialStateIndicators({ year, indicatorId });
    const first = rows[0];
    if (!first) return [];

    const effectiveMode: MetricDisplayMode =
      first.comparisonMethod === 'population_per_100k' ? mode : 'absolute';

    return rows
      .filter((r) => {
        if (r.value === null) return false;
        if (effectiveMode === 'rate' && r.ratePer100k === null) return false;
        return true;
      })
      .map((r) => ({
        uf: r.uf,
        stateName: r.stateName,
        value: r.value as number,
        ratePer100k: r.ratePer100k,
        population: r.population,
        metricValue:
          effectiveMode === 'rate'
            ? (r.ratePer100k as number)
            : (r.value as number),
        unitLabel:
          effectiveMode === 'rate' ? 'por 100 mil hab.' : r.unitLabel,
        effectiveMode,
      }))
      .sort((a, b) => b.metricValue - a.metricValue);
  },

  indicatorSupportsMunicipalities(indicatorId: string): boolean {
    const meta = this.getOfficialIndicatorsCatalog().find((c) => c.id === indicatorId);
    return meta?.granularity === 'state_and_municipality';
  },

  getOfficialMunicipalitiesByState(stateUf: string): MunicipalityPopulationEntry[] {
    if (!stateUf || stateUf === 'all') return [];
    const normalizedUf = stateUf.trim().toUpperCase();
    return OFFICIAL_MUNICIPALITY_POPULATIONS.filter((m) => m.uf === normalizedUf);
  },

  getOfficialMunicipalityByCode(municipalityCode: string): MunicipalityPopulationEntry | null {
    return MUNICIPALITY_BY_IBGE_CODE.get(municipalityCode.trim()) ?? null;
  },

  async getOfficialMunicipalityIndicators(params: {
    uf?: string;
    ibgeCode?: string;
    indicatorId: string;
  }): Promise<EnrichedMunicipalityIndicator[]> {
    const meta = this.getOfficialIndicatorsCatalog().find(
      (c) => c.id === params.indicatorId
    );
    if (!meta || meta.granularity !== 'state_and_municipality') {
      return [];
    }

    const allMunicipal = await loadOfficialMunicipalityIndicators();
    const normalizedUf = params.uf && params.uf !== 'all' ? params.uf.trim().toUpperCase() : null;
    const normalizedCode =
      params.ibgeCode && params.ibgeCode !== 'all' ? params.ibgeCode.trim() : null;

    const results: EnrichedMunicipalityIndicator[] = [];
    for (const row of allMunicipal) {
      if (row.indicatorId !== params.indicatorId) continue;
      if (normalizedUf && row.uf !== normalizedUf) continue;
      if (normalizedCode && row.ibgeCode !== normalizedCode) continue;

      const munMeta = MUNICIPALITY_BY_IBGE_CODE.get(row.ibgeCode);
      if (!munMeta) continue;

      results.push({
        ...row,
        municipalityName: munMeta.name,
        population: munMeta.population,
        unit: meta.unit,
        unitLabel: meta.unitLabel,
        comparisonMethod: meta.comparisonMethod,
      });
    }

    return results;
  },

  async getOfficialMunicipalityRanking(
    stateUf: string,
    indicatorId: string,
    mode: MetricDisplayMode = 'rate'
  ): Promise<MunicipalityRankingItem[]> {
    if (!stateUf || stateUf === 'all') return [];

    const rows = await this.getOfficialMunicipalityIndicators({
      uf: stateUf,
      indicatorId,
    });
    const first = rows[0];
    if (!first) return [];

    const effectiveMode: MetricDisplayMode =
      first.comparisonMethod === 'population_per_100k' ? mode : 'absolute';

    return rows
      .filter((r) => {
        if (r.value === null) return false;
        if (effectiveMode === 'rate' && r.ratePer100k === null) return false;
        return true;
      })
      .map((r) => ({
        ibgeCode: r.ibgeCode,
        uf: r.uf,
        municipalityName: r.municipalityName,
        value: r.value as number,
        ratePer100k: r.ratePer100k,
        population: r.population,
        metricValue:
          effectiveMode === 'rate'
            ? (r.ratePer100k as number)
            : (r.value as number),
        unitLabel:
          effectiveMode === 'rate' ? 'por 100 mil hab.' : r.unitLabel,
        effectiveMode,
      }))
      .sort((a, b) => b.metricValue - a.metricValue);
  },

  async getOfficialMunicipalitySummary(
    municipalityCode: string,
    indicatorId: string,
    mode: MetricDisplayMode = 'rate'
  ): Promise<OfficialMunicipalitySummaryStats> {
    const meta =
      this.getOfficialIndicatorsCatalog().find((c) => c.id === indicatorId) ?? null;
    const munMeta = this.getOfficialMunicipalityByCode(municipalityCode);

    if (!meta || !munMeta || meta.granularity !== 'state_and_municipality') {
      return {
        indicator: meta,
        municipality: munMeta,
        value: null,
        ratePer100k: null,
        unit: meta?.unit ?? null,
        unitLabel: meta?.unitLabel ?? '',
        comparisonMethod: meta?.comparisonMethod ?? null,
        stateRankPosition: null,
        stateRankedTotalCount: 0,
      };
    }

    const [munRow] = await this.getOfficialMunicipalityIndicators({
      uf: munMeta.uf,
      ibgeCode: munMeta.ibgeCode,
      indicatorId,
    });

    const ranking = await this.getOfficialMunicipalityRanking(
      munMeta.uf,
      indicatorId,
      mode
    );
    const rankIndex = ranking.findIndex((item) => item.ibgeCode === munMeta.ibgeCode);

    return {
      indicator: meta,
      municipality: munMeta,
      value: munRow ? munRow.value : null,
      ratePer100k: munRow ? munRow.ratePer100k : null,
      unit: meta.unit,
      unitLabel: meta.unitLabel,
      comparisonMethod: meta.comparisonMethod,
      stateRankPosition: rankIndex >= 0 ? rankIndex + 1 : null,
      stateRankedTotalCount: ranking.length,
    };
  },
};