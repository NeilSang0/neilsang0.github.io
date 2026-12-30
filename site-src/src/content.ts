// Every line here is Neil's own information, carried over from the previous
// build of the site. Nothing is invented; figures come from the SSRN papers.
export const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'Research', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Training', href: '#training' },
  { label: 'Athlete', href: '#athlete' },
  { label: 'Contact', href: '#contact' },
]
export const EMAIL = 'nsangwaiya@gmail.com'
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/neilsangwaiya/',
  github: 'https://github.com/NeilSang0',
  ssrn1: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7251660',
  ssrn2: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7256019',
  solandor: 'https://solandor.co',
  bindler: 'https://bindler.co',
  apify: 'https://apify.com/bindler',
}
export const HERO_TAGLINE = 'finance undergraduate in Dubai. I publish the research and build the data behind it.'
// Three plain sentences in place of the old paragraph: what I do, split.
export const WHAT_I_DO = [
  { k: 'Publish', t: 'Two quantitative papers on SSRN, priced from primary sources with the full method and data disclosed.' },
  { k: 'Build', t: 'Solandor, a free catalogue of clean energy projects and the investors behind them, running live on its own pipelines.' },
  { k: 'Sell', t: 'Bindler, source-cited Excel workbooks and free browser tools for the regulations finance teams have to file.' },
]
export const ABOUT_TEXT =
  "Finance undergraduate at RIT Dubai working at the intersection of sustainable finance and applied technology. I publish independent quantitative research with full methodology disclosure on SSRN, and I build and operate the data infrastructure behind it: Solandor, a free catalogue of clean energy projects and their funders, and Bindler, source-cited finance and sustainability workbooks. Let's build something worth checking."
// What a stranger can go and check in one click. Solandor's two figures are
// read off its live homepage (27 Dec 2026), the workbook count off bindler.co,
// and both papers are public on SSRN. The research findings that used to sit
// here (2.0 bps, 23 bps) now live in the Research section, where the method
// that produced them is next to them.
export const FACTS = [
  { value: '14,477', label: 'Projects catalogued' },
  { value: '1,596 GW', label: 'Capacity on record' },
  { value: '41', label: 'Workbooks on sale' },
  { value: '2', label: 'Papers on SSRN' },
]
export const SERVICES = [
  { name: 'Empirical research', text: 'Independent quantitative notes on SSRN, built from primary-source government and market data with the full methodology and replication package disclosed.' },
  { name: 'Clean energy data', text: 'Solandor, a free catalogue of clean energy projects and the investors who fund them across the Gulf, South Asia and South East Asia, every record traced to a named public source.' },
  { name: 'Finance workbooks', text: 'Bindler: source-cited Excel workbooks for CSRD, SFDR, EU Taxonomy, CBAM, IFRS S2, GHG Protocol, PCAF, green bonds and solar, wind and battery storage project finance.' },
  { name: 'Data extraction', text: 'Seven production tools on Apify for LLM retrieval pipelines: PDF to Markdown, HTML tables, documentation sites, GitHub repositories, Zendesk, Discourse and WordPress.' },
  { name: 'Finance practice', text: 'Tally ERP entries, multi-currency bank and ledger reconciliation and Excel dataset work at GetMax DMCC; market-entry strategy with X-Culture.' },
]
export const PROJECTS = [
  { name: 'Solandor', category: 'Founder', href: LINKS.solandor, images: ['shots/sol-home.jpg', 'shots/sol-projects.jpg', 'shots/sol-investors.jpg'] },
  { name: 'Bindler', category: 'Founder', href: LINKS.bindler, images: ['shots/bin-home.jpg', 'shots/bin-csrd.jpg', 'shots/bin-solar.jpg'] },
  { name: 'Research', category: 'Author', href: LINKS.ssrn1, images: ['shots/ssrn1.jpg', 'shots/ssrn2.jpg', 'shots/research.jpg'] },
]
export const ROW1 = ['sol-home', 'sol-projects', 'sol-investors', 'sol-markets', 'sol-about', 'sol-dev', 'bin-home', 'bin-csrd', 'bin-ifrs', 'bin-solar', 'bin-cbam'].map((n) => `shots/${n}.jpg`)
export const ROW2 = ['ssrn1', 'ssrn2', 'gh', 'apify', 'bin-ghg', 'bin-pcaf', 'bin-dcf', 'bin-tax', 'bin-green', 'bin-bess'].map((n) => `shots/${n}.jpg`)
export const EDUCATION = 'BSc Finance, Rochester Institute of Technology, Dubai (2024 to present). IB Diploma, Emirates International School, Jumeirah (2024).'
export const CREDENTIALS = 'Thirteen sustainability finance credentials from UNU-IAS, the UNDP SDG Finance Academy and Position Green. Eighteen employer job simulations with Citi, Goldman Sachs, BCG, Oliver Wyman and others. Basketball: captain at Dubai Tribe, Al Nasr Club, RIT Dubai.'

// Everything below is carried over from the previous build, verbatim in fact.
export const PAPERS = [
  {
    id: 'SSRN 7251660', kind: 'Working paper · Aug 2026', href: LINKS.ssrn1,
    title: "India's Sovereign Green Bonds: Did Investors Actually Pay a Premium for Green?",
    abstract: 'Tested for a "greenium" across seven matched sovereign auctions, finding green bonds priced on average 2.0 bps below the conventional curve (a saving of at most about ₹29 crore a year). Showed the premium held only because the RBI cancelled or truncated auctions, a ₹10,302.6 crore borrowing shortfall, with genuine market demand appearing at the 30-year tenor while shorter maturities relied on constrained supply. Sourced entirely from DEA Public Debt Management reports and official auction data.',
    stats: [{ value: '2.0 bps', label: 'mean greenium' }, { value: '7', label: 'matched auctions' }, { value: '30Y', label: 'organic demand tenor' }],
  },
  {
    id: 'SSRN 7256019', kind: 'Working paper · Aug 2026', href: LINKS.ssrn2,
    title: 'What Does CBAM Actually Cost a Gulf Equity Investor?',
    abstract: "Measured how the EU's Carbon Border Adjustment Mechanism affects the top 27 ADX and DFM constituents (Aug 2023 to Jul 2026). Screening out CBAM-exposed names costs just 23 bps of annual tracking error, because a single constituent, Fertiglobe at 0.76% of market cap, drives the exposure. Flagged that the UAE's missing fertilizer default table forces Fertiglobe's ammonia and urea to carry roughly double the default emissions value of identical Egyptian product.",
    stats: [{ value: 'Top 27', label: 'ADX / DFM universe' }, { value: '23 bps', label: 'annual tracking error' }, { value: '0.76%', label: 'Fertiglobe, exposure driver' }],
  },
]
export const EXPERIENCE = [
  { role: 'Finance & Accounts Intern', org: 'GetMax DMCC · Dubai, UAE', when: 'Jun to Aug 2026', text: 'Reviewed, verified and posted core financial entries in Tally ERP. Reconciled multi-currency bank statements and vendor balances. Cleaned and structured institutional financial datasets in Microsoft Excel and supported quantitative B2B lead generation streams.', tags: ['Tally ERP', 'Bank reconciliation', 'Ledger audit', 'Excel modeling'] },
  { role: 'International Business Consultant', org: 'X-Culture Global', when: 'Jan to May 2025', text: 'Led a cross-continental virtual team as project coordinator. Formulated a comprehensive international market-entry strategy addressing marketing positioning, human resource operations, international supply-chain logistics and multi-tier product localisation.', tags: ['Market expansion', 'Cross-border operations', 'Logistics strategy'] },
]
const B = LINKS.bindler
export const CATALOGUE = [
  { group: 'EU disclosure & regulation', items: [['CSRD Double Materiality Assessment', `${B}/csrd-dma/`], ['SFDR PAI Statement, 14 mandatory indicators', `${B}/sfdr-pai/`], ['EU Taxonomy Alignment Screen and Article 8 KPIs', `${B}/eu-taxonomy/`], ['EU CBAM Cost Calculator 2026 to 2034', `${B}/cbam-calculator/`], ['EU AI Act Obligations', `${B}/eu-ai-act-obligations/`]] },
  { group: 'Climate, emissions & green finance', items: [['GHG Protocol Scope 1, 2 and 3 Inventory', `${B}/ghg-inventory/`], ['PCAF Financed Emissions Calculator', `${B}/pcaf-calculator/`], ['IFRS S2 Climate Disclosure', `${B}/ifrs-s2/`], ['Climate Transition Plan', `${B}/transition-plan/`], ['Green Bond Allocation and Impact Report', `${B}/green-bond-report/`]] },
  { group: 'Project & corporate finance', items: [['Solar PV Project Finance', `${B}/solar-pv-project-finance/`], ['Wind Project Finance', `${B}/wind-project-finance/`], ['BESS Project Finance', `${B}/bess-project-finance/`], ['Integrated 3-Statement DCF Valuation', `${B}/dcf-model/`], ['SaaS Financial Model, 36 months', `${B}/saas-model/`], ['UAE Corporate Tax', `${B}/uae-corporate-tax/`]] },
  { group: 'Services', items: [['Bespoke workbook builds', `${B}/bespoke-build/`], ['Advisory services', `${B}/services/`]] },
]
export const SHELVES = 'Single, team and consultancy licences on every product.'
export const SHELF_LINKS: [string, string][] = [
  ['Gumroad', 'https://bindler6.gumroad.com'],
  ['Flevy', 'https://flevy.com'],
  ['Eloquens', 'https://www.eloquens.com/channel/neil-sangwaiya-bindler'],
  ['Apify', 'https://apify.com/bindler'],
  ['Leanpub', 'https://leanpub.com/autopilot-company'],
]
export const APIFY_TOOLS = [
  { name: 'PDF to Clean Markdown', text: 'Reconstructs exact reading order from raw bounding-box glyph coordinates; detects multi-column layouts and re-synthesizes hyphenated split words.' },
  { name: 'HTML Table Extractor', text: 'Expands irregular colspan and rowspan attributes into strict rectangular matrices, handling stacked multi-tier headers and ARIA tree branches.' },
  { name: 'Documentation Site Scraper', text: 'Framework-agnostic crawler for Docusaurus, Mintlify, GitBook, MkDocs and ReadTheDocs hierarchies without navigation noise.' },
  { name: 'GitHub Repo to RAG', text: 'Extracts full repositories into parsed AST trees in a single unified archive request, bypassing the 60 requests per hour unauthenticated rate threshold.' },
  { name: 'Zendesk, Discourse & WordPress Extractors', text: 'Three enterprise forum and CMS extractors with full taxonomy resolution, thread nesting preservation and cursor-based pagination recovery.' },
]
// Read off the live page on 27 December 2026: 550 tools, 17 categories.
export const AITOOLFINDER = {
  href: 'https://aitoolfinder.neil-lancers.workers.dev/',
  text: 'An independent directory of AI tools, each one compared on features, pricing, what it is good at, what it is not, and the alternatives worth checking before you commit. Built on Cloudflare Workers and served from the edge.',
  figures: [
    { value: '550', label: 'Tools compared' },
    { value: '17', label: 'Categories' },
  ],
}
export const SOLANDOR_TEXT = 'A free catalogue of clean energy projects and the investors who fund them across the Gulf, South Asia and South East Asia. Every record names the public source it came from. Scheduled ingestion from regulatory filings, normalisation across inconsistent schemas, and the front end serving it, all on Cloudflare Workers.'
// Figures read off the live homepage on 27 December 2026.
export const SOLANDOR_FIGURES = [
  { value: '14,477', label: 'projects on record' },
  { value: '25', label: 'countries' },
  { value: '1,596 GW', label: 'capacity counted' },
  { value: '201', label: 'checked by their owners' },
]
export const BINDLER_TEXT = 'Excel workbooks, decks and datasets for the regulations finance teams have to file, with every figure and threshold cited to the regulation it comes from and recalculated before listing. Free tools run in the browser with no sign-up, and the same rule engines are published as a JSON API.'
// Read off bindler.co on 27 December 2026: its own tools line (41 workbooks,
// 3 decks, a dataset, 3 Notion templates) and its free-tools line (17
// calculators). The shelves are the five the site names.
export const BINDLER_FIGURES = [
  { value: '41', label: 'workbooks' },
  { value: '17', label: 'free calculators' },
  { value: '5', label: 'shelves' },
]
export const SIMULATIONS = [
  { track: 'Banking, markets & asset management', items: [['Citi', 'Investment Banking: M&A valuation and financial spreading'], ['Bank of America', 'DCF model design and valuation sensitivity tables'], ['Goldman Sachs', 'Global Markets risk assessment'], ['Goldman Sachs', 'Asset Management operations'], ['Fidelity International', 'Quantitative portfolio optimisation and Sharpe ratio balancing'], ['Wells Fargo', 'Commercial Banking lending and credit structuring']] },
  { track: 'Strategy & climate finance', items: [['BCG', 'Climate & Sustainability net zero roadmapping'], ['BCG', 'Strategic management consulting'], ['Oliver Wyman', 'Climate and financed Scope 3 emissions'], ['ACCA', 'Sustainability and ESG integration in banking'], ['Clifford Chance', 'Climate change regulatory and disclosure directives']] },
  { track: 'M&A, PE & project finance', items: [['Goodwin', 'Private equity deal structuring and M&A'], ['DLA Piper', 'Corporate M&A for AI innovation'], ['Bryan Cave Leighton Paisner', 'Private equity and corporate M&A'], ['Bryan Cave Leighton Paisner', 'Real estate debt financing'], ['Mayer Brown', 'Financing renewable energy projects'], ['Ashurst', 'Energy and large-scale infrastructure projects'], ['Gateley', 'Corporate transactions and M&A law']] },
]
export const HONOURS = [
  { title: 'Certificate of Recognition, CBI Hackathon', sub: 'Commercial Bank International · 24 September 2026', text: 'Recognised for successful participation in the CBI Hackathon, run by Commercial Bank International in the UAE.' },
  { title: '1st place overall, Deloitte Business Simulation', sub: 'Edumundo · Oct 2025', text: 'Ranked 1st among all participating university teams internationally in financial ratio analysis, capital allocation and sustained profitability.' },
  { title: 'Selected participant, Entrepreneurship Bootcamp', sub: 'RIT Dubai · Feb 2026', text: 'Completed intensive Harvard Business Impact Simulation on high-velocity venture building, market scaling and early-stage cap table management.' },
  { title: 'Co-Chair, G20 Committee', sub: 'Model United Nations · 2023', text: 'Moderated multilateral economic policy debates, financial stability directives and sovereign debt restructuring resolutions for diplomatic delegates.' },
]
export const UNDP = { title: 'UNDP SDG Finance Academy', sub: 'United Nations Development Programme · 6 assessed courses · 98% overall average', courses: [['Sustainable Finance & SDG Academy', '100%'], ['Finance for Climate & Energy', '100%'], ['Integrated Financing Frameworks', '100%'], ['Public Finance & SDG Budgeting', '100%'], ['Impact Measurement & Management', '95%'], ['Unlocking Private Capital', '94%']] }
export const POSITION_GREEN = { title: 'Position Green Academy', sub: 'European ESG disclosure compliance', items: ['CSRD / ESRS regulatory mechanics', 'SFDR classification and fund disclosure', 'GHG Protocol: foundations', 'Carbon footprinting and net-zero planning', 'VSME reporting standard', 'Circular economy frameworks', 'UN Sustainable Development Goals'] }
export const UNU = { title: 'UNU-IAS, Net Zero 101', sub: 'United Nations University, Institute for the Advanced Study of Sustainability', text: 'Decarbonisation pathways, climate science fundamentals, carbon offset integrity and international emissions accounting standards.' }
export const SKILLS = [
  { name: 'Finance & valuation', text: 'DCF modeling, sensitivity analysis, greenium empirical pricing, yield-curve matched analysis, asset allocation, ratio analysis, Tally ERP.' },
  { name: 'Sustainability & ESG', text: 'CSRD / ESRS, SFDR classification, GHG Protocol Scope 1 to 3, CBAM carbon tariffs, SDG impact measurement, climate risk assessment.' },
  { name: 'Data & tooling', text: 'Python, document parsing (PDF glyph coordinate reconstruction), HTML table matrix extraction, Cloudflare Workers, edge RAG pipelines, Git.' },
  { name: 'Tools & workflows', text: 'Apify SDK, Microsoft Excel and advanced spreads, Bloomberg Terminal navigation, Google Analytics, Jira, Postman, Cursor.' },
  { name: 'Professional competencies', text: 'Global cross-functional coordination (X-Culture), diplomatic moderation (MUN chair).' },
  { name: 'Certifications', text: 'Google AI Essentials (5-course series), Google Analytics and Google Ads, Coursera Investment Risk Management, Business Analysis and Process Management, Advanced Microsoft Excel and BMC Strategy, ABRSM Music Theory Grade 5 and Trumpet Grade 3.' },
  { name: 'Languages', text: 'English and Hindi, native and fluent bilingual.' },
]
export const SCHOOLS = [
  { name: 'Rochester Institute of Technology, Dubai', degree: 'BSc Finance · Fall 2026 GPA 3.4', when: '2024 to present', text: 'Coursework in financial modeling, corporate valuation, asset pricing, capital markets and econometric analysis.' },
  { name: 'Emirates International School, Jumeirah', degree: 'International Baccalaureate Diploma Programme', when: 'Graduated 2024', text: 'Appointed School Prefect. Economics, mathematics and sciences.' },
  { name: 'Dubai International Academy', degree: 'IB Middle Years Programme', when: '2020 to 2022', text: '' },
  { name: 'Lancers International School', degree: 'IB Primary and Middle Years Programme', when: '2014 to 2020', text: '' },
]
export const FAQ = [
  { q: "What are Neil Sangwaiya's primary empirical research specializations?", a: "My empirical research targets the pricing dynamics of sovereign green debt and cross-border regulatory environmental tariffs. On SSRN, I have published primary econometric investigations into India's Sovereign Green Bonds (quantifying the 2.0 bps greenium and analyzing auction truncation mechanics) as well as the quantitative equity risk of the EU's Carbon Border Adjustment Mechanism (CBAM) on ADX and DFM benchmark indices." },
  { q: 'What technical infrastructure and data products has Neil developed?', a: 'I build and maintain production retrieval and extraction tooling. Through Bindler (bindler.co) I build and sell source-cited Excel workbooks for sustainability disclosure, climate reporting and project finance, from CSRD and IFRS S2 to solar, wind and battery storage models, sold on Gumroad, Flevy, Eloquens and eFinancialModels, alongside seventeen free calculators that run in the browser and the same rule engines published as a JSON API. I have also authored seven data extraction tools on Apify that reconstruct reading order from raw PDF glyph coordinates, resolve irregular HTML tables and ingest complex developer documentation. I founded Solandor (solandor.co), a free catalogue that now holds 14,477 clean energy projects across 25 countries, every record naming the public source it came from.' },
  { q: "What is Neil's background as a student athlete?", a: 'Standing 6′6″, I have competed at elite levels in basketball since 2018. I served as team captain for Dubai Tribe (U16 and U19 divisions), played for Al Nasr Club, and currently compete for RIT Dubai. My athletic development includes international tournaments across Europe and the GCC, as well as high-intensity training at Combine Academy in North Carolina, USA.' },
  { q: 'How does Neil bridge finance theory with the tools behind it?', a: 'Instead of relying on aggregated commercial datasets with opaque methodology, I engineer custom extraction harnesses that scrape, parse, and structure primary source government and corporate filings (DEA reports, reserve bank auction notices, EU CBAM annexes). This end-to-end provenance guarantees complete methodological transparency and reproducible statistical findings.' },
]

// The athlete section. Every line is from the basketball record already on
// this page and on the CV; nothing new is claimed.
export const ATHLETE = {
  text: "Starting forward and center. I captained Dubai Tribe through both the U16 and U19 divisions, played for Al Nasr Club, and now play for the RIT Dubai men's team. Club tournaments in Austria, GCC tournaments in Oman, and elite athlete development at Combine Academy in North Carolina, with multiple tournament MVP citations along the way.",
  facts: [
    { value: '6\u20326\u2033', label: 'Forward and center' },
    { value: '2018', label: 'Competing since' },
    { value: 'U16 + U19', label: 'Captain, Dubai Tribe' },
    { value: '3', label: 'Countries abroad: Austria, Oman, USA' },
  ],
  teams: ['Al Nasr Club', 'Dubai Tribe', 'RIT Dubai', 'Combine Academy, USA'],
}
// The tape under the hero. Only figures that already appear, sourced, further
// down this page. A ticker of invented prices would be decoration that lies.
export const TAPE = [
  ['Solandor', '14,477 projects'], ['On record', '1,596 GW'], ['Bindler', '41 workbooks'],
  ['Greenium', '2.0 bps'], ['CBAM tracking error', '23 bps'], ['UNDP SDG Finance', '98% avg'],
  ['Deloitte simulation', '#1'], ['SSRN', '2 papers'], ['Apify', '7 tools'], ['AIToolFinder', '550 tools'],
]
