import { ArrowLeft, ArrowRight, Layers, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import {
  GROWTH_LAYERS,
  MATERIAL_DIVISIONS,
  type GrowthCategory,
} from '../data/byhProposalData';
import {
  filterGrowthLayers,
  getAdjacentLayerId,
} from '../utils/proposalLogic';

const FILTER_OPTIONS: { id: GrowthCategory; label: string }[] = [
  { id: 'all', label: 'All 8 Layers' },
  { id: 'demand', label: 'Demand & Awareness' },
  { id: 'creative', label: 'Content & Creative' },
  { id: 'discovery', label: 'Trust & Discovery' },
  { id: 'conversion', label: 'Conversion & Retention' },
];

export function Chapter04Architecture() {
  const [activeCategory, setActiveCategory] = useState<GrowthCategory>('all');
  const [selectedLayerId, setSelectedLayerId] = useState<string>(GROWTH_LAYERS[0].id);
  const [explodedView, setExplodedView] = useState<boolean>(false);

  const visibleLayers = filterGrowthLayers(GROWTH_LAYERS, activeCategory);
  const activeLayer =
    visibleLayers.find((layer) => layer.id === selectedLayerId) ??
    GROWTH_LAYERS.find((layer) => layer.id === selectedLayerId) ??
    GROWTH_LAYERS[0];

  const handleFilterChange = (category: GrowthCategory) => {
    setActiveCategory(category);
    const filtered = filterGrowthLayers(GROWTH_LAYERS, category);
    if (filtered.length > 0 && !filtered.some((l) => l.id === selectedLayerId)) {
      setSelectedLayerId(filtered[0].id);
    }
  };

  const handleStep = (direction: 'prev' | 'next') => {
    const pool = visibleLayers.length > 0 ? visibleLayers : GROWTH_LAYERS;
    setSelectedLayerId(getAdjacentLayerId(pool, activeLayer.id, direction));
  };

  const handleResetView = () => {
    setActiveCategory('all');
    setExplodedView(false);
    setSelectedLayerId(GROWTH_LAYERS[0].id);
  };

  return (
    <section
      id="architecture"
      className="border-b border-white/10 bg-[#131317] py-12 sm:py-24 print-break-before text-[#F3EFE6]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8 sm:space-y-10 print:space-y-3.5">
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5 sm:space-y-3 print:space-y-1.5">
            <p className="text-xs print:text-[9px] font-medium tracking-wide text-[#DFB55B]">
              Chapter 04 · The Eight Layer Growth Architecture
            </p>
            <h2 className="font-display text-2xl sm:text-4xl print:text-[1.7rem] print:leading-tight font-semibold text-[#FAF8F4] text-balance">
              An Interactive Blueprint Connecting Four Craft Divisions to Qualified Revenue
            </h2>
            <p className="text-sm sm:text-base print:text-[8.8px] leading-relaxed print:leading-snug text-[#C9C3B8]">
              Eight coordinated growth stations connecting creative production, local search discovery, and enquiry conversion across Wood, Metal, Fibreglass, and Glass.
            </p>
          </div>

          {/* Interactive Controls Toolbar */}
          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => setExplodedView((prev) => !prev)}
              aria-pressed={explodedView}
              className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                explodedView
                  ? 'border-[#C8942B] bg-[#C8942B] text-[#141414]'
                  : 'border-white/20 bg-[#1E1E20] text-[#FAF8F4] hover:border-[#C8942B]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{explodedView ? 'Stack View' : 'Explode Layers'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-[#1E1E20] px-3.5 py-2 text-xs font-medium text-[#FAF8F4] hover:border-[#C8942B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset View</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-lg border border-white/10 bg-[#1E1E20] p-1.5 no-print"
          role="group"
          aria-label="Filter growth layers by function"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleFilterChange(option.id)}
                className={`min-h-[38px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#C8942B] text-[#141414] font-semibold'
                    : 'text-[#C9C3B8] hover:text-[#FAF8F4]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Main Interactive Stage (screen only): Mobile Grid / Desktop Blueprint + Live Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch print:hidden">
          {/* Mobile Touch-Friendly Station Grid (replaces overlapping floating nodes on narrow screens) */}
          <div className="md:hidden rounded-lg border border-white/15 bg-[#0E0E10] p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-mono-nums text-xs text-[#DFB55B]">
                {visibleLayers.length} Active Stations
              </span>
              <span className="text-[11px] text-[#C9C3B8]">Tap to inspect</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {GROWTH_LAYERS.map((layer) => {
                const isVisible = visibleLayers.some((v) => v.id === layer.id);
                const isSelected = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedLayerId(layer.id)}
                    className={`min-h-[54px] rounded-md border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#DFB55B] bg-[#C8942B] text-[#141414]'
                        : isVisible
                        ? 'border-white/15 bg-[#18181B] text-[#FAF8F4]'
                        : 'border-white/8 bg-[#141414]/60 text-white/35 opacity-55'
                    }`}
                  >
                    <span className="block font-mono-nums text-[10px] leading-none opacity-80">
                      Layer {layer.number}
                    </span>
                    <span className="mt-1 block text-xs font-semibold leading-snug">
                      {layer.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Architectural Blueprint Explorer (tablet & desktop) */}
          <div className="hidden md:flex lg:col-span-7 rounded-lg border border-white/15 bg-[#0E0E10] p-5 sm:p-6 flex-col justify-between architectural-grid">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <span className="font-mono-nums text-xs text-[#DFB55B]">
                B.Y.H Growth Blueprint · {visibleLayers.length} Active Stations
              </span>
              <span className="text-xs text-[#C9C3B8]">
                {explodedView ? 'Expanded Architectural Strata' : 'Integrated System View'}
              </span>
            </div>

            {/* Interactive SVG & Accessible Node Overlay */}
            <div className="relative my-auto w-full aspect-[16/11] min-h-[310px] sm:min-h-[360px]">
              <svg
                viewBox="0 0 1000 440"
                className="w-full h-full"
                aria-hidden="true"
              >
                {/* Architectural Boundary Frame */}
                <rect
                  x="40"
                  y="32"
                  width="920"
                  height="376"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />
                {/* B.Y.H Core Gable Silhouette in Background */}
                <path
                  d="M360 190 L500 85 L640 190"
                  fill="none"
                  stroke="rgba(200,148,43,0.22)"
                  strokeWidth="2"
                />
                {/* Exploded Stratum Rings */}
                {explodedView && (
                  <>
                    <ellipse
                      cx="500"
                      cy="220"
                      rx="380"
                      ry="155"
                      fill="none"
                      stroke="rgba(200,148,43,0.25)"
                      strokeWidth="1"
                    />
                    <ellipse
                      cx="500"
                      cy="220"
                      rx="240"
                      ry="95"
                      fill="none"
                      stroke="rgba(255,255,255,0.14)"
                      strokeWidth="1"
                    />
                  </>
                )}

                {/* Connection Conduits Between Stations */}
                {GROWTH_LAYERS.map((layer) =>
                  layer.connectedTo.map((targetId) => {
                    const target = GROWTH_LAYERS.find((l) => l.id === targetId);
                    if (!target) return null;
                    const isHighlighted =
                      layer.id === activeLayer.id || target.id === activeLayer.id;
                    const x1 = explodedView
                      ? 500 + (layer.blueprintCoords.x - 500) * 1.15
                      : layer.blueprintCoords.x;
                    const y1 = explodedView
                      ? 220 + (layer.blueprintCoords.y - 220) * 1.18
                      : layer.blueprintCoords.y;
                    const x2 = explodedView
                      ? 500 + (target.blueprintCoords.x - 500) * 1.15
                      : target.blueprintCoords.x;
                    const y2 = explodedView
                      ? 220 + (target.blueprintCoords.y - 220) * 1.18
                      : target.blueprintCoords.y;

                    return (
                      <line
                        key={`${layer.id}-${targetId}`}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={isHighlighted ? '#DFB55B' : 'rgba(255,255,255,0.14)'}
                        strokeWidth={isHighlighted ? '2.5' : '1'}
                        strokeDasharray={isHighlighted ? 'none' : '4 4'}
                      />
                    );
                  }),
                )}
              </svg>

              {/* Accessible Interactive Station Buttons Positioned Over Blueprint */}
              <div className="absolute inset-0">
                {GROWTH_LAYERS.map((layer) => {
                  const isVisible = visibleLayers.some((v) => v.id === layer.id);
                  const isSelected = layer.id === activeLayer.id;
                  const isConnected =
                    activeLayer.connectedTo.includes(layer.id) ||
                    layer.connectedTo.includes(activeLayer.id);

                  const leftPct = explodedView
                    ? 50 + ((layer.blueprintCoords.x - 500) / 1000) * 115
                    : (layer.blueprintCoords.x / 1000) * 100;
                  const topPct = explodedView
                    ? 50 + ((layer.blueprintCoords.y - 220) / 440) * 118
                    : (layer.blueprintCoords.y / 440) * 100;

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerId(layer.id)}
                      style={{
                        left: `${Math.min(88, Math.max(12, leftPct))}%`,
                        top: `${Math.min(86, Math.max(14, topPct))}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-md border px-2.5 py-1.5 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'z-20 border-[#DFB55B] bg-[#C8942B] text-[#141414] shadow-lg scale-105'
                          : isConnected && isVisible
                          ? 'z-10 border-[#DFB55B]/60 bg-[#1E1E20] text-[#FAF8F4]'
                          : isVisible
                          ? 'z-10 border-white/20 bg-[#18181B] text-[#C9C3B8] hover:border-[#C8942B] hover:text-[#FAF8F4]'
                          : 'z-0 border-white/10 bg-[#141414]/60 text-white/30 opacity-45'
                      }`}
                    >
                      <span className="block font-mono-nums text-[10px] leading-none opacity-80">
                        {layer.number}
                      </span>
                      <span className="block text-[11px] sm:text-xs font-semibold whitespace-nowrap">
                        {layer.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Material Foundation Strip */}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#C9C3B8]">
              <span>Foundation Divisions:</span>
              <div className="flex flex-wrap items-center gap-3">
                {MATERIAL_DIVISIONS.map((div) => (
                  <span key={div.id} className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-xs"
                      style={{ backgroundColor: div.materialTone }}
                    />
                    <span>{div.name.replace(' Division', '')}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Live Selected Station Specification Panel */}
          <div
            data-testid="active-layer-panel"
            className="lg:col-span-5 rounded-lg border border-white/15 bg-[#1E1E20] p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-[#DFB55B]">
                    Layer {activeLayer.number} · {activeLayer.categoryLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-[#C9C3B8]">
                    {activeLayer.classification}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 no-print">
                  <button
                    type="button"
                    onClick={() => handleStep('prev')}
                    aria-label="Previous growth layer"
                    className="inline-flex items-center justify-center rounded-md border border-white/20 bg-[#141414] p-2 text-[#FAF8F4] hover:border-[#C8942B] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep('next')}
                    aria-label="Next growth layer"
                    className="inline-flex items-center justify-center rounded-md border border-white/20 bg-[#141414] p-2 text-[#FAF8F4] hover:border-[#C8942B] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F4]">
                {activeLayer.name}
              </h3>

              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DFB55B]">
                    Business Problem Solved
                  </h4>
                  <p className="mt-1 leading-relaxed text-[#C9C3B8]">
                    {activeLayer.problemSolved}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DFB55B]">
                    Execution Strategy
                  </h4>
                  <p className="mt-1 leading-relaxed text-[#FAF8F4]/90">
                    {activeLayer.executionStrategy}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DFB55B]">
                    Monthly Activities
                  </h4>
                  <ul className="mt-1.5 space-y-1.5 text-[#C9C3B8]">
                    {activeLayer.monthlyActivities.map((act) => (
                      <li key={act} className="flex gap-2">
                        <span aria-hidden="true" className="text-[#C8942B]">
                          ·
                        </span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5 space-y-3">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DFB55B]">
                  Expected Commercial Contribution
                </h4>
                <p className="mt-1 text-sm text-[#FAF8F4]">
                  {activeLayer.commercialContribution}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C9C3B8]">
                  Measurement Indicators
                </h4>
                <p className="mt-1 text-xs text-[#C9C3B8]">
                  {activeLayer.measurementIndicators.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Accessible Station Index Strip for Rapid Desktop Scanning */}
        <div className="hidden md:grid grid-cols-4 lg:grid-cols-8 gap-2.5 print:hidden">
          {GROWTH_LAYERS.map((layer) => {
            const isSelected = layer.id === activeLayer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSelectedLayerId(layer.id);
                }}
                className={`rounded-md border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#DFB55B] bg-[#C8942B] text-[#141414]'
                    : 'border-white/12 bg-[#1E1E20] text-[#C9C3B8] hover:border-[#C8942B] hover:text-[#FAF8F4]'
                }`}
              >
                <span className="block font-mono-nums text-[11px] opacity-80">
                  {layer.number}
                </span>
                <span className="block text-xs font-semibold truncate">
                  {layer.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Print-only Full 8-Layer Architecture Specification Grid (symmetrical 2x4 on 1 page) */}
        <div className="hidden print:grid print:grid-cols-2 print:gap-2.5">
          {GROWTH_LAYERS.map((layer) => (
            <article
              key={layer.id}
              className="rounded-lg border border-white/12 bg-[#16161B] p-2.5 space-y-1 print-avoid-break"
            >
              <div className="border-b border-white/10 pb-1">
                <p className="font-mono-nums text-[7.5px] font-semibold text-[#DFB55B]">
                  Layer {layer.number} · {layer.categoryLabel}
                </p>
                <h3 className="font-display text-sm font-semibold text-[#F3EFE6] leading-tight">
                  {layer.name}
                </h3>
              </div>
              <p className="text-[7.5px] leading-snug text-[#B5AFA4]">
                <span className="font-semibold text-[#F3EFE6]">Problem: </span>
                {layer.problemSolved}
              </p>
              <p className="text-[7.5px] leading-snug text-[#F3EFE6]">
                <span className="font-semibold text-[#DFB55B]">Strategy: </span>
                {layer.executionStrategy}
              </p>
              <ul className="space-y-0.5 text-[7.2px] leading-tight text-[#B5AFA4]">
                {layer.monthlyActivities.map((act) => (
                  <li key={act} className="flex gap-1">
                    <span aria-hidden="true" className="text-[#DFB55B]">·</span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-white/10 pt-1 text-[7.2px] leading-tight text-[#B5AFA4]">
                <span className="font-semibold text-[#DFB55B]">KPIs: </span>
                {layer.measurementIndicators.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
