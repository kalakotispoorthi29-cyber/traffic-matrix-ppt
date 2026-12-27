// Verified factual data sourced directly from TrafficMatrix_Presentation.pptx
// and live inspection of https://traffic-matrix.vercel.app/

export const LIVE_URL = 'https://traffic-matrix.vercel.app/';

export const SLIDE_META = [
  { id: 1, label: 'TrafficMatrix', kicker: 'Opening' },
  { id: 2, label: 'Why Traffic Gets Stuck', kicker: 'The Problem' },
  { id: 3, label: 'Our Solution', kicker: '4-Stage Workflow' },
  { id: 4, label: 'System Architecture', kicker: 'How It Works' },
  { id: 5, label: 'Live India Map', kicker: 'Explorer' },
  { id: 6, label: 'Module 3 Math', kicker: 'Matrix Lab' },
  { id: 7, label: 'Signal Optimization', kicker: 'SciPy SLSQP' },
  { id: 8, label: 'Traffic Simulation', kicker: 'Test & Compare' },
  { id: 9, label: 'Performance Analytics', kicker: 'Metrics' },
  { id: 10, label: 'Technology Stack', kicker: 'Tools' },
  { id: 11, label: 'Impact & Future', kicker: 'Roadmap' },
  { id: 12, label: 'Thank You', kicker: 'Closing' },
];

export const PROBLEMS = [
  { id: 'congestion', title: 'Rising Congestion', detail: 'Rapid vehicle growth puts daily pressure on urban and semi-urban junctions.', color: '#ef4444' },
  { id: 'unbalanced', title: 'Unbalanced Flow', detail: 'One road backs up heavily while the crossing road stays mostly empty.', color: '#f59e0b' },
  { id: 'waiting', title: 'Unnecessary Waiting', detail: 'Drivers wait at red lights even when perpendicular lanes are clear.', color: '#22d3ee' },
  { id: 'rigid', title: 'Fixed Timings', detail: 'Static equal-split timers cannot adapt to peak hours or road incidents.', color: '#8b5cf6' },
];

export const WORKFLOW_STAGES = [
  {
    id: 'observe',
    num: '01',
    verb: 'OBSERVE',
    short: 'Live Traffic Data',
    color: '#22d3ee',
    detail: 'Search mapped Indian locations via OpenStreetMap and pull live TomTom speeds, travel times, and incidents across Live, Simulation, or Combined modes.',
    points: ['India-only OSM search', 'TomTom live speeds & incidents', '3 transparent data modes'],
  },
  {
    id: 'analyze',
    num: '02',
    verb: 'ANALYZE',
    short: 'Roads & Matrices',
    color: '#3b82f6',
    detail: 'Inspect directional road approaches and congestion ratios alongside interactive Module 3 matrix operations verified with NumPy.',
    points: ['Approach congestion ratio', 'Interactive Matrix Lab', 'NumPy precision checks'],
  },
  {
    id: 'optimize',
    num: '03',
    verb: 'OPTIMIZE',
    short: 'Signal Timing',
    color: '#8b5cf6',
    detail: 'Compute constrained green-time splits with SciPy SLSQP while enforcing minimum/maximum green bounds, yellow, and all-red safety clearances.',
    points: ['SciPy SLSQP solver', 'Safety clearance bounds', 'Recommended phase split'],
  },
  {
    id: 'simulate',
    num: '04',
    verb: 'SIMULATE',
    short: 'Compare Results',
    color: '#10b981',
    detail: 'Test baseline equal-split plans against alternative timings in a seeded discrete-time Poisson queuing simulator and inspect analytical metrics.',
    points: ['Side-by-side canvas view', 'Fair seeded arrival stream', 'Webster & Little’s Law KPIs'],
  },
];

export const ARCH_NODES = [
  { id: 'user', layer: '01', title: 'User', sub: 'Browser & Controls', role: 'Searches Indian locations, adjusts scenario constraints, and inspects visual outputs in the web app.', color: '#f8fafc' },
  { id: 'frontend', layer: '02', title: 'React + Vite', sub: 'Interactive UI', role: 'Renders the dashboards, Leaflet India Map, Matrix Lab, Optimizer, Simulator canvas, and Recharts analytics.', color: '#22d3ee' },
  { id: 'backend', layer: '03', title: 'FastAPI Backend', sub: 'Python REST API', role: 'Validates requests, runs math/optimization endpoints, and safely proxies external TomTom API calls.', color: '#3b82f6' },
  { id: 'data', layer: '04', title: 'OSM + TomTom', sub: 'Live Data Sources', role: 'OpenStreetMap provides road geometry and search; TomTom supplies live flow tiles, speeds, travel times, and incidents.', color: '#10b981' },
  { id: 'processing', layer: '05', title: 'Traffic Processing', sub: 'Approach Mapping', role: 'Computes congestion ratios from current vs free-flow speeds and separates Live, Simulation, and Combined inputs.', color: '#22d3ee' },
  { id: 'math', layer: '06', title: 'Matrix + SciPy', sub: 'NumPy & SLSQP', role: 'NumPy verifies Module 3 matrix operations; SciPy SLSQP calculates constrained green-time recommendations.', color: '#8b5cf6' },
  { id: 'sim', layer: '07', title: 'Traffic Simulation', sub: 'Poisson Queuing', role: 'HTML5 Canvas + Python discrete-time queuing engine (local fallback, not SUMO) comparing plans with identical random seeds.', color: '#f59e0b' },
  { id: 'analytics', layer: '08', title: 'Analytics', sub: 'KPIs & Charts', role: 'Displays analytical model estimates (Webster delay, Little’s Law queue, throughput) alongside live speed context.', color: '#10b981' },
];

export const MATH_CONCEPTS = [
  { id: 'matrices', name: 'Matrices', color: '#22d3ee', formula: 'D = [dᵢⱼ]  (4×2)', desc: 'Organize traffic demand by road approach (rows) and observation interval (columns).' },
  { id: 'addition', name: 'Matrix Addition', color: '#3b82f6', formula: 'A + B = [aᵢⱼ + bᵢⱼ]', desc: 'Combine traffic counts or demand tables across matching approaches and intervals.' },
  { id: 'multiplication', name: 'Matrix Multiplication', color: '#6366f1', formula: '(A · B)ᵢⱼ = Σ aᵢₖ bₖⱼ', desc: 'Apply priority weights and phase compatibility mappings to demand data.' },
  { id: 'determinants', name: 'Determinants', color: '#8b5cf6', formula: 'det(A) ≠ 0 ⇒ Unique', desc: 'Test whether a square linear system is invertible and has a unique solution.' },
  { id: 'inverse', name: 'Inverse & Adjoint', color: '#10b981', formula: 'A⁻¹ = adj(A) / det(A)', desc: 'Solve suitable invertible systems step by step using minors, cofactors, and transpose.' },
  { id: 'gauss', name: 'Gauss-Jordan', color: '#f59e0b', formula: '[A | I] → [I | A⁻¹]', desc: 'Reduce an augmented matrix using elementary row operations to isolate the inverse.' },
  { id: 'numpy', name: 'NumPy Verification', color: '#22d3ee', formula: 'max|A·A⁻¹ − I| ≈ 10⁻¹⁵', desc: 'Cross-check every hand-worked calculation with IEEE-754 floating-point precision.' },
];

export const DEMAND_MATRIX = {
  cols: ['Interval 1', 'Interval 2'],
  rows: [
    { label: 'N', name: 'North Approach', values: [540, 497], note: 'Phase P1 (N–S Through)' },
    { label: 'S', name: 'South Approach', values: [480, 442], note: 'Phase P1 (N–S Through)' },
    { label: 'E', name: 'East Approach', values: [660, 607], note: 'Peak simulated demand — Phase P2 (E–W)' },
    { label: 'W', name: 'West Approach', values: [390, 359], note: 'Lowest simulated demand — Phase P2 (E–W)' },
  ],
};

export const ANALYTICS_KPIS = [
  { id: 'wait', label: 'Est. Avg Waiting Time', value: 19.53, decimals: 2, unit: ' s/veh', sub: 'Base: 19.56s  •  +0.15%', color: '#10b981', explain: 'Analytical Webster model estimate per vehicle for the 90s Silk Board scenario using simulated demand inputs.' },
  { id: 'queue', label: 'Est. Avg Queue', value: 10.78, decimals: 2, unit: ' veh', sub: 'Base: 10.8  •  Little’s Law', color: '#22d3ee', explain: 'Estimated average queued vehicles calculated via Little’s Law (L = λW) from model waiting time.' },
  { id: 'throughput', label: 'Est. Throughput', value: 1987.5, decimals: 1, unit: ' veh/hr', sub: 'Base: 1987.5  •  0.0% Δ', color: '#3b82f6', explain: 'Estimated hourly vehicle capacity supported by the configured cycle and saturation rate (1800 veh/hr).' },
  { id: 'cycle', label: 'Cycle Timing Budget', value: 90, decimals: 0, unit: ' s', sub: 'Eff. green: 80s | Lost: 10s', color: '#8b5cf6', explain: 'Total 2-phase cycle length including 3s yellow and 2s all-red clearance per phase (10s total lost time).' },
];

export const ANALYTICS_TIMING_DATA = [
  { phase: 'P1 (N–S)', Baseline: 40.0, Optimized: 38.2 },
  { phase: 'P2 (E–W)', Baseline: 40.0, Optimized: 41.8 },
];

export const ANALYTICS_DELAY_DATA = [
  { approach: 'N', Baseline: 21.1, Optimized: 22.0 },
  { approach: 'S', Baseline: 19.6, Optimized: 20.4 },
  { approach: 'E', Baseline: 20.1, Optimized: 19.4 },
  { approach: 'W', Baseline: 17.54, Optimized: 16.3 },
];

export const TECH_STACK = [
  {
    group: 'Frontend',
    color: '#22d3ee',
    items: [
      { code: 'Re', name: 'React', role: 'Builds all interactive UI views, stateful controls, and modular presentation components.' },
      { code: 'Vi', name: 'Vite', role: 'Provides ultra-fast local development server and optimized production bundling.' },
    ],
  },
  {
    group: 'Backend',
    color: '#10b981',
    items: [
      { code: 'Py', name: 'Python', role: 'Core language for traffic data processing, queuing simulation, and math logic.' },
      { code: 'FA', name: 'FastAPI', role: 'Serves fast validated REST endpoints and safely proxies TomTom Traffic APIs.' },
    ],
  },
  {
    group: 'Mathematics',
    color: '#8b5cf6',
    items: [
      { code: 'NP', name: 'NumPy', role: 'Powers matrix arithmetic, determinants, inverses, rank, and precision verification.' },
      { code: 'SP', name: 'SciPy', role: 'Runs SLSQP constrained optimization to compute recommended green-time splits.' },
    ],
  },
  {
    group: 'Mapping',
    color: '#3b82f6',
    items: [
      { code: 'OS', name: 'OpenStreetMap', role: 'Supplies India-wide road networks and Nominatim place search.' },
      { code: 'TT', name: 'TomTom', role: 'Delivers live Orbis flow tiles, current/free-flow speeds, and v5 incidents.' },
    ],
  },
  {
    group: 'Deployment',
    color: '#f59e0b',
    items: [
      { code: 'Vc', name: 'Vercel', role: 'Hosts the live TrafficMatrix React frontend with global edge delivery.' },
      { code: 'Rd', name: 'Render', role: 'Hosts the FastAPI Python backend service for live API processing.' },
    ],
  },
];

export const CURRENT_CAPABILITIES = [
  { title: 'India Map Explorer', desc: 'Search mapped villages, towns, cities, junctions & PIN codes with OSM roads.' },
  { title: 'Live Traffic Visualization', desc: 'Inspect live TomTom speeds, travel times, congestion ratios & incident markers.' },
  { title: 'Matrix Computation Lab', desc: 'Interactive Module 3 operations with step-by-step derivations and NumPy checks.' },
  { title: 'Signal Optimization', desc: 'Constraint-aware green-time recommendations solved with SciPy SLSQP.' },
  { title: 'Traffic Simulation', desc: 'Seeded discrete-time Poisson queuing engine comparing plans fairly in software.' },
  { title: 'Performance Analytics', desc: 'Webster delay, Little’s Law queue & throughput reports with transparent labeling.' },
];

export const FUTURE_SCOPE = [
  { title: 'Roadside Sensors', desc: 'Connect IoT cameras, radar, or inductive loop detectors for real-time feeds.' },
  { title: 'Accurate Vehicle Counts', desc: 'Capture true lane-level counts and turning-movement ratios automatically.' },
  { title: 'AI Traffic Prediction', desc: 'Forecast short-term congestion peaks using machine learning models.' },
  { title: 'Multi-Intersection Sync', desc: 'Coordinate green waves across connected corridors instead of single junctions.' },
  { title: 'Smart-City Integration', desc: 'Interface safely with authorized municipal traffic management centers.' },
];
