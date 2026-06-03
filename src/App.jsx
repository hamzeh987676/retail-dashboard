import React, { useState, useMemo } from 'react';

// ==============================================================================
// 1. REAL PROJECT DATA & METRICS FROM PPTX, PDF, AND JUPYTER IMAGES
// ==============================================================================

const DATASET_STATS = {
  rawRows: 541909,
  rawColumns: 8,
  cleanRows: 397884, // Exact cleaned count
  droppedMissing: 135080,
  uniqueCustomers: 4339,
  uniqueProducts: 3877
};

const DATA_PREVIEW_SAMPLE = [
  { invoiceNo: "536365", stockCode: "85123A", description: "WHITE HANGING HEART T-LIGHT HOLDER", quantity: 6, unitPrice: 2.55, customerId: "17850", country: "United Kingdom" },
  { invoiceNo: "536365", stockCode: "71053", description: "WHITE METAL LANTERN", quantity: 6, unitPrice: 3.39, customerId: "17850", country: "United Kingdom" },
  { invoiceNo: "536365", stockCode: "84406B", description: "CREAM CUPID HEARTS COAT HANGER", quantity: 8, unitPrice: 2.75, customerId: "17850", country: "United Kingdom" },
  { invoiceNo: "536365", stockCode: "84029G", description: "KNITTED UNION FLAG HOT WATER BOTTLE", quantity: 6, unitPrice: 3.39, customerId: "17850", country: "United Kingdom" },
  { invoiceNo: "536365", stockCode: "84029E", description: "RED WOOLLY HOTTIE WHITE HEART.", quantity: 6, unitPrice: 3.39, customerId: "17850", country: "United Kingdom" }
];

const TOP_SELLING_PRODUCTS = [
  { name: 'PAPER CRAFT , LITTLE BIRDIE', quantity: 80995, color: '#06b6d4' },
  { name: 'MEDIUM CERAMIC TOP STORAGE JAR', quantity: 77916, color: '#0891b2' },
  { name: 'WORLD WAR 2 GLIDERS ASSTD DESIGNS', quantity: 54415, color: '#0e7490' },
  { name: 'JUMBO BAG RED RETROSPOT', quantity: 46181, color: '#155e75' },
  { name: 'WHITE HANGING HEART T-LIGHT HOLDER', quantity: 36725, color: '#115e59' },
  { name: 'ASSORTED COLOUR BIRD ORNAMENT', quantity: 35362, color: '#0f766e' },
  { name: 'PACK OF 72 RETROSPOT CAKE CASES', quantity: 33693, color: '#14b8a6' },
  { name: 'POPCORN HOLDER', quantity: 30931, color: '#2dd4bf' },
  { name: 'RABBIT NIGHT LIGHT', quantity: 27153, color: '#5eead4' },
  { name: 'MINI PAINT SET VINTAGE', quantity: 26076, color: '#99f6e4' }
];

const MONTHLY_SALES_DATA = [
  { month: 'Jan', count: 350000 }, { month: 'Feb', count: 268000 }, { month: 'Mar', count: 350000 },
  { month: 'Apr', count: 295000 }, { month: 'May', count: 375000 }, { month: 'Jun', count: 365000 },
  { month: 'Jul', count: 370000 }, { month: 'Aug', count: 400000 }, { month: 'Sep', count: 545000 },
  { month: 'Oct', count: 595000 }, { month: 'Nov', count: 685000 }, { month: 'Dec', count: 600000 }
];

const REAL_ASSOCIATION_RULES = [
  { id: 1, antecedent: 'GREEN REGENCY TEACUP AND SAUCER', consequent: 'PINK REGENCY TEACUP AND SAUCER', support: 0.0248, confidence: 0.8273, lift: 22.19 },
  { id: 2, antecedent: 'PINK REGENCY TEACUP AND SAUCER', consequent: 'GREEN REGENCY TEACUP AND SAUCER', support: 0.0248, confidence: 0.6657, lift: 22.19 },
  { id: 3, antecedent: 'ROSES REGENCY TEACUP AND SAUCER', consequent: 'GREEN REGENCY TEACUP AND SAUCER', support: 0.0291, confidence: 0.6909, lift: 18.53 },
  { id: 4, antecedent: 'ALARM CLOCK BAKELIKE RED', consequent: 'ALARM CLOCK BAKELIKE GREEN', support: 0.0285, confidence: 0.6043, lift: 14.19 },
  { id: 5, antecedent: 'ALARM CLOCK BAKELIKE GREEN', consequent: 'ALARM CLOCK BAKELIKE RED', support: 0.0285, confidence: 0.6717, lift: 14.19 }
];

const REAL_CLUSTERS_INFO = {
  0: { id: 0, name: 'Regular Customers', count: 4314, color: '#a855f7', strategy: 'Standard loyalty programs and periodic generic discounts.' },
  1: { id: 1, name: 'Wholesale Outlier (ID 12346)', count: 1, color: '#f43f5e', strategy: 'B2B management. This single customer represents a massive bulk purchase behavior.' },
  2: { id: 2, name: 'Loyal High-Spenders', count: 24, color: '#06b6d4', strategy: 'VIP status, early access to new collections, and personalized offers.' }
};

const HEATMAP_PRODUCTS = [
  'ALARM GREEN', 'PINK REGENCY', 'GREEN REGENCY', 'ROSES REGENCY', 'DOLLY GIRL', 
  'SPACEBOY', 'ALARM RED', 'ALARM PINK', 'WHITE T-LIGHT', 'METAL LANTERN'
];

const HEATMAP_MATRIX = {
  'PINK REGENCY': { 'GREEN REGENCY': 22.19, 'ROSES REGENCY': 18.56, 'ALARM RED': 0.0, 'ALARM GREEN': 0.0, 'ALARM PINK': 0.0, 'DOLLY GIRL': 0.0, 'SPACEBOY': 0.0, 'WHITE T-LIGHT': 0.0, 'METAL LANTERN': 0.0, 'PINK REGENCY': 0.0 },
  'GREEN REGENCY': { 'PINK REGENCY': 22.19, 'ROSES REGENCY': 18.53, 'ALARM RED': 0.0, 'ALARM GREEN': 0.0, 'ALARM PINK': 0.0, 'DOLLY GIRL': 0.0, 'SPACEBOY': 0.0, 'WHITE T-LIGHT': 0.0, 'METAL LANTERN': 0.0, 'GREEN REGENCY': 0.0 },
  'ROSES REGENCY': { 'PINK REGENCY': 18.56, 'GREEN REGENCY': 18.53, 'ALARM RED': 0.0, 'ALARM GREEN': 0.0, 'ALARM PINK': 0.0, 'DOLLY GIRL': 0.0, 'SPACEBOY': 0.0, 'WHITE T-LIGHT': 0.0, 'METAL LANTERN': 0.0, 'ROSES REGENCY': 0.0 },
  'ALARM RED': { 'PINK REGENCY': 0.0, 'GREEN REGENCY': 0.0, 'ROSES REGENCY': 0.0, 'ALARM GREEN': 14.20, 'ALARM PINK': 13.65, 'DOLLY GIRL': 0.0, 'SPACEBOY': 0.0, 'WHITE T-LIGHT': 0.0, 'METAL LANTERN': 0.0, 'ALARM RED': 0.0 },
  'ALARM GREEN': { 'PINK REGENCY': 0.0, 'GREEN REGENCY': 0.0, 'ROSES REGENCY': 0.0, 'ALARM RED': 14.20, 'ALARM PINK': 0.0, 'DOLLY GIRL': 0.0, 'SPACEBOY': 0.0, 'WHITE T-LIGHT': 0.0, 'METAL LANTERN': 0.0, 'ALARM GREEN': 0.0 },
  'ALARM PINK': { 'PINK REGENCY': 0.0, 'GREEN REGENCY': 0.0, 'ROSES REGENCY': 0.0, 'ALARM RED': 13.65, 'ALARM GREEN': 0.0, 'DOLLY GIRL': 0.0, 'SPACEBOY': 0.0, 'WHITE T-LIGHT': 0.0, 'METAL LANTERN': 0.0, 'ALARM PINK': 0.0 },
  'DOLLY GIRL': { 'PINK REGENCY': 0.0, 'GREEN REGENCY': 0.0, 'ROSES REGENCY': 0.0, 'ALARM RED': 0.0, 'ALARM GREEN': 0.0, 'ALARM PINK': 0.0, 'SPACEBOY': 18.12, 'WHITE T-LIGHT': 0.0, 'METAL LANTERN': 0.0, 'DOLLY GIRL': 0.0 },
  'SPACEBOY': { 'PINK REGENCY': 0.0, 'GREEN REGENCY': 0.0, 'ROSES REGENCY': 0.0, 'ALARM RED': 0.0, 'ALARM GREEN': 0.0, 'ALARM PINK': 0.0, 'DOLLY GIRL': 18.12, 'WHITE T-LIGHT': 0.0, 'METAL LANTERN': 0.0, 'SPACEBOY': 0.0 },
  'WHITE T-LIGHT': { 'PINK REGENCY': 0.0, 'GREEN REGENCY': 0.0, 'ROSES REGENCY': 0.0, 'ALARM RED': 0.0, 'ALARM GREEN': 0.0, 'ALARM PINK': 0.0, 'DOLLY GIRL': 0.0, 'SPACEBOY': 0.0, 'METAL LANTERN': 8.42, 'WHITE T-LIGHT': 0.0 },
  'METAL LANTERN': { 'PINK REGENCY': 0.0, 'GREEN REGENCY': 0.0, 'ROSES REGENCY': 0.0, 'ALARM RED': 0.0, 'ALARM GREEN': 0.0, 'ALARM PINK': 0.0, 'DOLLY GIRL': 0.0, 'SPACEBOY': 0.0, 'WHITE T-LIGHT': 8.42, 'METAL LANTERN': 0.0 }
};

const ELBOW_DATA = [
  { k: 1, wcss: 13000 }, { k: 2, wcss: 9500 }, { k: 3, wcss: 5400 },
  { k: 4, wcss: 4100 }, { k: 5, wcss: 3400 }, { k: 6, wcss: 2500 },
  { k: 7, wcss: 1900 }, { k: 8, wcss: 1400 }, { k: 9, wcss: 1000 }, { k: 10, wcss: 900 }
];

const PYTHON_CODES = {
  sales: `monthly_sales = df.groupby(df['InvoiceDate'].dt.month)['Quantity'].sum()\nmonthly_sales.plot(kind='bar', title='Monthly Sales Analysis')\nplt.ylabel('Total Quantity Sold')\nplt.xlabel('Month')`,
  clustering: `# K-Means Model Initialization\nkmeans = KMeans(n_clusters=3, random_state=42)\ncustomer_data['Cluster'] = kmeans.fit_predict(scaled_data)`,
  apriori: `# Rule mining using mlxtend\nfrequent_itemsets = apriori(basket, min_support=0.02, use_colnames=True)\nrules = association_rules(frequent_itemsets, metric='confidence', min_threshold=0.5)`,
  heatmap: `# Seaborn Heatmap Generation\nheatmap_data = rules.pivot_table(index='antecedents', columns='consequents', values='lift')\nsns.heatmap(heatmap_data, cmap='Blues')`
};

export default function App() {
  const [activeTab, setActiveTab] = useState('project');
  const [minLift, setMinLift] = useState(1.0);
  const [selectedCluster, setSelectedCluster] = useState(0);
  const [activeCodeTab, setActiveCodeTab] = useState('sales');
  const [hoveredHeatmap, setHoveredHeatmap] = useState(null);

  // Gemini AI state
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const filteredRules = REAL_ASSOCIATION_RULES.filter(rule => rule.lift >= minLift);

  // Gemini API integration function
  const callGeminiModel = async (promptOverride = '') => {
    const finalPrompt = promptOverride || aiPrompt;
    if (!finalPrompt.trim()) return;

    setAiLoading(true);
    setAiResponse('');
    setErrorMsg('');

    const systemPrompt = `You are an expert Retail Data Science Consultant analyzing the Online Retail dataset.
    Here are the core facts of our project:
    - Raw Rows: 541,909, Cleaned Rows: 397,884.
    - Top Selling Item: PAPER CRAFT, LITTLE BIRDIE (80,995 units sold).
    - Top Association Rule: PINK REGENCY TEACUP & GREEN REGENCY TEACUP has high confidence of 82.73% and Lift of 22.19.
    - Customer Segments (K=3): Cluster 0 (Regular, 4314 custs), Cluster 1 (Wholesale Outlier Customer 12346 with massive quantity), Cluster 2 (Loyal High-Spenders, 24 custs).
    - Recommendation Engine: Uses Cosine Similarity to find alternative/complementary items.
    Respond in professional Arabic, proposing rich store optimization strategies, cross-selling designs, or code explanations based on these metrics.`;

    const activeApiKey = apiKeyInput || "";
    const endpointUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${activeApiKey}`;

    let retries = 5;
    let delay = 1000;
    let success = false;

    while (retries > 0 && !success) {
      try {
        const res = await fetch(endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: finalPrompt }] }],
            systemInstruction: { parts: [{ text: systemPrompt }] }
          })
        });

        if (!res.ok) throw new Error("Fetch error");
        const result = await res.json();
        const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
        setAiResponse(text);
        success = true;
      } catch (err) {
        retries--;
        if (retries === 0) {
          setErrorMsg("عذراً، تعذر الاتصال بـ Gemini API. يرجى التحقق من صحة المفتاح وجودة الاتصال بالشبكة.");
        } else {
          await new Promise(resolve => setTimeout(resolve, delay));
          delay *= 2;
        }
      }
    }
    setAiLoading(false);
  };

  const getHeatmapColor = (val) => {
    if (val === 0.0) return 'bg-slate-950 text-slate-800';
    if (val > 20) return 'bg-blue-900 text-blue-100 font-bold border border-blue-700/60';
    if (val > 15) return 'bg-blue-800 text-blue-100 border border-blue-700/30';
    if (val > 10) return 'bg-blue-700 text-blue-200 border border-blue-600/30';
    return 'bg-blue-600/40 text-blue-300';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-8 flex flex-col gap-8">
      
      {/* HEADER */}
      <header className="border-b border-slate-800 pb-6 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500">
            Advanced Data Mining Dashboard 
          </h1>
          <p className="text-slate-400 text-sm mt-2">Retail Analytics: Market Basket Analysis & Customer Segmentation</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
          <input
            type="password"
            placeholder="أدخل مفتاح Gemini API لتفعيل الذكاء الاصطناعي..."
            value={apiKeyInput}
            onChange={(e) => setApiKeyInput(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 outline-none focus:border-cyan-500 transition-all w-full sm:w-64"
          />
          <nav className="flex bg-slate-900/60 p-1 rounded-xl border border-slate-800 overflow-x-auto whitespace-nowrap scrollbar-hide">
            {[
              { id: 'project', label: 'Project Overview', icon: '📋' },
              { id: 'visuals', label: 'Analytics Hub', icon: '📈' },
              { id: 'apriori', label: 'Apriori Rules', icon: '🛒' },
              { id: 'segmentation', label: 'Segmentation', icon: '👥' },
              { id: 'code', label: 'Python Hub', icon: '🐍' }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === tab.id ? 'bg-cyan-500 text-slate-950 shadow-lg' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
              >
                <span>{tab.icon}</span> {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* 1. PROJECT OVERVIEW TAB */}
      {activeTab === 'project' && (
        <div className="animate-fadeIn grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800">
              <h2 className="text-xl font-bold text-cyan-400 mb-4">Project Mission</h2>
              <p className="text-slate-300 leading-relaxed text-sm">
                The objective of this project is to apply advanced <strong>Data Mining</strong> techniques on the "Online Retail" dataset to extract valuable business insights. 
                We focused on three core pillars: understanding sales trends over time, identifying hidden product associations using the <strong>Apriori Algorithm</strong>, and performing 
                <strong> Customer Segmentation</strong> via K-Means to identify distinct buyer personas and outliers.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800">
                <h3 className="font-bold text-slate-200 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div> Methodology
                </h3>
                <ul className="text-xs text-slate-400 space-y-2 list-disc ml-4">
                  <li>Data Preprocessing: Handling missing CustomerIDs and cleaning cancellations (Invoices starting with 'C').</li>
                  <li>Association Mining: Transforming data into a sparse matrix for Apriori.</li>
                  <li>Clustering: RFM (Recency, Frequency, Monetary) analysis followed by K-Means.</li>
                  <li>Similarity: Building a product recommender using Cosine Similarity.</li>
                </ul>
              </div>
              <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800">
                <h3 className="font-bold text-slate-200 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div> Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['Python 3', 'Pandas', 'NumPy', 'MLxtend', 'Scikit-Learn', 'Matplotlib', 'Seaborn'].map(tech => (
                    <span key={tech} className="bg-slate-950 px-3 py-1 rounded-full text-[10px] border border-slate-800 text-slate-300">{tech}</span>
                  ))}
                </div>
              </div>
            </section>

            {/* AI Assistant Card */}
            <section className="bg-gradient-to-tr from-slate-900 to-slate-950 p-6 rounded-2xl border border-cyan-500/20 shadow-xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-md font-bold text-cyan-400 flex items-center gap-2">
                  <span>✨</span> Gemini AI Analyst
                </h3>
                <span className="text-[10px] text-slate-500 font-mono">Real-time LLM Insights</span>
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="اسأل الذكاء الاصطناعي عن توصيات لخطط تسويق الحزم أو فهم النتائج..." 
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  className="flex-grow bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 outline-none focus:border-cyan-500 transition-all"
                  dir="rtl"
                />
                <button
                  onClick={() => callGeminiModel()}
                  disabled={aiLoading}
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs transition-all shrink-0"
                >
                  {aiLoading ? "جاري الاستخلاص..." : "استخلاص ذكي"}
                </button>
              </div>
              {errorMsg && <p className="text-xs text-rose-400 font-bold">{errorMsg}</p>}
              {aiResponse && (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs leading-relaxed text-slate-300 max-h-60 overflow-y-auto" dir="rtl">
                  {aiResponse}
                </div>
              )}
            </section>
          </div>

          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 space-y-6">
            <h2 className="text-lg font-bold text-slate-200">Dataset Overview</h2>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-end border-b border-slate-800 pb-2">
                <span className="text-xs text-slate-400">Total Raw Records</span>
                <span className="font-mono text-cyan-400 font-bold">{DATASET_STATS.rawRows.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-end border-b border-slate-800 pb-2">
                <span className="text-xs text-slate-400">Cleaned Records</span>
                <span className="font-mono text-emerald-400 font-bold">{DATASET_STATS.cleanRows.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-end border-b border-slate-800 pb-2">
                <span className="text-xs text-slate-400">Unique SKUs</span>
                <span className="font-mono text-purple-400 font-bold">{DATASET_STATS.uniqueProducts.toLocaleString()}</span>
              </div>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl">
               <p className="text-[10px] text-slate-500 uppercase font-bold mb-2">Sample Output (df.head)</p>
               <div className="text-[9px] font-mono text-cyan-300 space-y-2 opacity-80">
                 {DATA_PREVIEW_SAMPLE.map((row, idx) => (
                   <div key={idx} className="border-b border-slate-800/40 pb-1">
                     <p className="text-slate-400">Invoice: {row.invoiceNo} | SKU: {row.stockCode}</p>
                     <p className="truncate text-cyan-400">{row.description}</p>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. ANALYTICS HUB TAB */}
      {activeTab === 'visuals' && (
        <div className="animate-fadeIn space-y-8">
          
          {/* Monthly Sales & Top Selling Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Monthly Sales Chart */}
            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 flex flex-col">
              <h3 className="font-bold text-sm text-slate-200 mb-6 flex items-center gap-2">
                <span className="text-cyan-400">●</span> Monthly Sales Analysis (Volume)
              </h3>
              <div className="flex-1 relative h-64 border-l border-b border-slate-800 pt-8 px-2 pb-2 flex items-end justify-between bg-slate-950/40 rounded-xl">
                {/* Horizontal Gridlines */}
                {[0, 20, 40, 60, 80, 100].map(pct => (
                  <div key={pct} className="absolute w-full border-t border-slate-800/60 left-0 pointer-events-none" style={{ bottom: `${pct}%` }}>
                    <span className="absolute -left-12 -top-2 text-[8px] font-mono text-slate-500">
                      {((pct / 100) * 700000).toLocaleString()}
                    </span>
                  </div>
                ))}
                {MONTHLY_SALES_DATA.map((d, i) => (
                  <div key={i} className="flex-1 group relative flex flex-col items-center z-10">
                    <div className="absolute bottom-full mb-1 opacity-0 group-hover:opacity-100 bg-slate-800 text-[9px] p-1 rounded transition-opacity pointer-events-none whitespace-nowrap z-50">
                      {d.count.toLocaleString()} units
                    </div>
                    <div 
                      className={`w-4 sm:w-6 rounded-t transition-all duration-300 ${i === 10 ? 'bg-cyan-500' : 'bg-slate-700 hover:bg-slate-600'}`} 
                      style={{ height: `${(d.count / 700000) * 100}%` }}
                    ></div>
                    <span className="text-[9px] text-slate-500 mt-2 font-mono">{d.month}</span>
                  </div>
                ))}
              </div>
              <div className="text-center text-[10px] text-slate-500 mt-4">Months 1 to 12 vs. Total Quantity Sold</div>
            </div>

            {/* Top Selling Products */}
            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 flex flex-col">
              <h3 className="font-bold text-sm text-slate-200 mb-6 flex items-center gap-2">
                <span className="text-cyan-400">●</span> Top Selling Products
              </h3>
              <div className="flex-1 relative h-64 border-l border-b border-slate-800 pt-8 px-2 pb-2 flex items-end justify-around bg-slate-950/40 rounded-xl">
                {/* Horizontal Gridlines */}
                {[0, 20, 40, 60, 80, 100].map(pct => (
                  <div key={pct} className="absolute w-full border-t border-slate-800/60 left-0 pointer-events-none" style={{ bottom: `${pct}%` }}>
                    <span className="absolute -left-12 -top-2 text-[8px] font-mono text-slate-500">
                      {((pct / 100) * 85000).toLocaleString()}
                    </span>
                  </div>
                ))}
                {TOP_SELLING_PRODUCTS.map((p, i) => (
                  <div key={i} className="flex-1 group relative flex flex-col items-center z-10">
                    <div className="absolute bottom-full mb-1 opacity-0 group-hover:opacity-100 bg-slate-800 text-[9px] p-1 rounded transition-opacity pointer-events-none whitespace-nowrap z-50">
                      {p.quantity.toLocaleString()} units
                    </div>
                    <div 
                      className="w-3 sm:w-4 rounded-t transition-all duration-300"
                      style={{ height: `${(p.quantity / 85000) * 100}%`, backgroundColor: p.color }}
                    ></div>
                    <span className="text-[7px] text-slate-500 mt-2 truncate w-8 select-none" title={p.name}>
                      {p.name.split(' ')[0]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-center text-[10px] text-slate-500 mt-4">Top 10 Products vs. Units Sold</div>
            </div>

          </div>

          {/* Lift Heatmap & Elbow Curve Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Seaborn Blues Heatmap */}
            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 flex flex-col">
              <h3 className="font-bold text-sm text-slate-200 mb-4">Correlation Lift Heatmap (Seaborn Representation)</h3>
              <div className="overflow-x-auto p-4 rounded-xl bg-slate-950/50 border border-slate-800/80">
                <div className="min-w-[450px] flex">
                  <div className="grid grid-cols-[130px_repeat(10,32px)] gap-0.5">
                    {/* Header empty corner */}
                    <div className="h-16"></div>
                    {HEATMAP_PRODUCTS.map((prod, idx) => (
                      <div key={idx} className="h-16 flex items-end justify-center pb-1">
                        <span className="text-[7px] -rotate-45 origin-bottom-left whitespace-nowrap font-mono text-slate-500" dir="ltr">{prod}</span>
                      </div>
                    ))}

                    {/* Matrix Rows */}
                    {HEATMAP_PRODUCTS.map((rowProd, rIdx) => (
                      <React.Fragment key={rIdx}>
                        <div className="text-[8px] text-right pr-2 flex items-center justify-end font-mono text-slate-400" dir="ltr">{rowProd}</div>
                        {HEATMAP_PRODUCTS.map((colProd, cIdx) => {
                          const val = HEATMAP_MATRIX[rowProd]?.[colProd] ?? 0.0;
                          return (
                            <div 
                              key={cIdx} 
                              onMouseEnter={() => setHoveredHeatmap({ row: rowProd, col: colProd, val })}
                              onMouseLeave={() => setHoveredHeatmap(null)}
                              className={`w-8 h-8 flex items-center justify-center text-[8px] transition-all duration-300 cursor-crosshair ${getHeatmapColor(val)}`}
                            >
                              {val > 0.0 ? val.toFixed(1) : ''}
                            </div>
                          );
                        })}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Sidebar Heatmap Legend */}
                  <div className="w-14 mr-4 flex flex-col items-center justify-center">
                    <span className="text-[8px] text-slate-500 mb-1">Lift</span>
                    <div className="w-3 h-32 bg-gradient-to-t from-slate-950 to-blue-700 border border-slate-800 relative">
                      <span className="absolute -right-5 bottom-0 text-[8px] font-mono text-slate-500">7.5</span>
                      <span className="absolute -right-5 top-1/2 -translate-y-1/2 text-[8px] font-mono text-slate-500">15.0</span>
                      <span className="absolute -right-5 top-0 text-[8px] font-mono text-slate-500">22.5</span>
                    </div>
                  </div>
                </div>

                {/* Heatmap Tooltip */}
                <div className="mt-4 p-3 bg-slate-900 border border-slate-800 rounded-xl min-h-12 flex items-center justify-between text-xs text-slate-300">
                  {hoveredHeatmap ? (
                    <p className="flex justify-between w-full">
                      <span>Association: <strong className="text-cyan-400">{hoveredHeatmap.row}</strong> + <strong className="text-cyan-400">{hoveredHeatmap.col}</strong></span>
                      <span>Lift Score: <strong className="text-purple-400">{hoveredHeatmap.val > 0.0 ? hoveredHeatmap.val.toFixed(2) : "No direct association"}</strong></span>
                    </p>
                  ) : (
                    <span className="text-slate-500 italic">Hover over cells to examine real-time Lift scores...</span>
                  )}
                </div>
              </div>
            </div>

            {/* Support vs Confidence Scatter Plot */}
            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 flex flex-col">
              <h3 className="font-bold text-sm text-slate-200 mb-6">Support vs Confidence Scatter Plot</h3>
              <div className="flex-1 relative h-64 border-l border-b border-slate-800 pt-8 px-4 pb-4 bg-slate-950/40 rounded-xl">
                <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 opacity-10 pointer-events-none">
                  {Array.from({length: 16}).map((_, i) => <div key={i} className="border-b border-l border-slate-400"></div>)}
                </div>
                {/* Scatter plot points */}
                {[
                  [15, 89], [15, 85], [15, 72], [15, 70], [18, 64], [25, 63], [35, 68], [35, 78], [42, 60],
                  [55, 66], [55, 64], [58, 67], [60, 83], [60, 73], [63, 61], [65, 57], [65, 53], [85, 56],
                  [88, 67], [88, 60], [92, 69], [92, 78], [95, 62], [5, 54], [13, 56], [12, 50], [20, 50],
                  [32, 53], [38, 55], [39, 55], [52, 50]
                ].map((pt, i) => (
                  <div key={i} className="absolute w-2 h-2 bg-cyan-400/70 rounded-full cursor-pointer hover:scale-150 transition-transform" style={{ left: `${pt[0]}%`, bottom: `${(pt[1]-50)/(90-50)*100}%` }}></div>
                ))}

                <div className="absolute -bottom-6 left-0 text-[8px] text-slate-500">0.020</div>
                <div className="absolute -bottom-6 left-[25%] text-[8px] text-slate-500">0.022</div>
                <div className="absolute -bottom-6 left-[50%] text-[8px] text-slate-500">0.024</div>
                <div className="absolute -bottom-6 left-[75%] text-[8px] text-slate-500">0.026</div>
                <div className="absolute -bottom-6 right-0 text-[8px] text-slate-500">0.028</div>

                <div className="absolute -left-6 bottom-0 text-[8px] text-slate-500">0.50</div>
                <div className="absolute -left-6 bottom-[25%] text-[8px] text-slate-500">0.60</div>
                <div className="absolute -left-6 bottom-[50%] text-[8px] text-slate-500">0.70</div>
                <div className="absolute -left-6 bottom-[75%] text-[8px] text-slate-500">0.80</div>
                <div className="absolute -left-6 top-0 text-[8px] text-slate-500">0.90</div>
              </div>
              <div className="text-center text-[10px] text-slate-500 mt-4">Support (X) vs Confidence (Y)</div>
            </div>

          </div>
        </div>
      )}

      {/* 3. APRIORI RULES TAB */}
      {activeTab === 'apriori' && (
        <div className="animate-fadeIn space-y-6">
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="max-w-xl">
              <h2 className="text-xl font-bold text-cyan-400 mb-2">Association Rules Mining</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                The Apriori algorithm uncovers relationships between products based on their frequent co-occurrence in transactions. 
                We evaluate these rules using three key metrics: <strong>Support</strong> (frequency), <strong>Confidence</strong> (reliability), and <strong>Lift</strong> (strength of association).
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 min-w-[250px] w-full md:w-auto">
              <label className="text-[10px] font-bold text-slate-500 uppercase block mb-3">Filter by Minimum Lift: <span className="text-cyan-400">{minLift.toFixed(1)}</span></label>
              <input 
                type="range" min="1.0" max="23.0" step="0.5" value={minLift} 
                onChange={(e) => setMinLift(parseFloat(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none accent-cyan-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-slate-900/20 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900/80 text-slate-400 font-bold border-b border-slate-800">
                  <tr>
                    <th className="p-4">Antecedent (If Buy...)</th>
                    <th className="p-4">Consequent (...Then Likely Buy)</th>
                    <th className="p-4">Support</th>
                    <th className="p-4">Confidence</th>
                    <th className="p-4">Lift Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {filteredRules.map(rule => (
                    <tr key={rule.id} className="hover:bg-slate-800/20 transition-colors">
                      <td className="p-4 text-slate-200">{rule.antecedent}</td>
                      <td className="p-4 text-cyan-400 font-medium">{rule.consequent}</td>
                      <td className="p-4 font-mono">{(rule.support * 100).toFixed(2)}%</td>
                      <td className="p-4 font-mono text-emerald-400">{(rule.confidence * 100).toFixed(1)}%</td>
                      <td className="p-4 font-mono font-bold text-purple-400">{rule.lift.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4. CUSTOMER SEGMENTATION TAB */}
      {activeTab === 'segmentation' && (
        <div className="animate-fadeIn space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 flex flex-col gap-6">
              <h3 className="font-bold text-cyan-400">Clustering Persona Strategy</h3>
              <div className="space-y-4">
                {Object.values(REAL_CLUSTERS_INFO).map(cluster => (
                  <button
                    key={cluster.id}
                    onClick={() => setSelectedCluster(cluster.id)}
                    className={`w-full p-4 rounded-xl text-left border transition-all ${selectedCluster === cluster.id ? 'bg-slate-900 border-cyan-500 shadow-lg' : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'}`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cluster.color }}></span>
                      <span className="text-[10px] text-slate-500 font-mono">Cluster {cluster.id}</span>
                    </div>
                    <h4 className="font-bold text-sm text-slate-200">{cluster.name}</h4>
                    <p className="text-xs text-slate-400 mt-1 font-mono">{cluster.count.toLocaleString()} Customers</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800">
                <h3 className="font-bold text-slate-200 mb-4">{REAL_CLUSTERS_INFO[selectedCluster].name} - Strategy Plan</h3>
                <p className="text-sm text-slate-400 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
                  {REAL_CLUSTERS_INFO[selectedCluster].strategy}
                </p>
              </div>

              {/* Scatter Plot of Clusters */}
              <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 flex flex-col">
                <h3 className="font-bold text-sm text-slate-200 mb-6">Customer Clusters Scatter Visualization</h3>
                <div className="flex items-stretch gap-4 h-64">
                  <div className="flex-1 relative border-l-2 border-b-2 border-slate-800 pt-4 px-4 pb-4 bg-slate-950/40 rounded-xl">
                    <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 opacity-10 pointer-events-none">
                      {Array.from({length: 16}).map((_, i) => <div key={i} className="border-b border-l border-slate-300"></div>)}
                    </div>
                    {/* Cluster 0 Points (Regular Customers) */}
                    {Array.from({length: 80}).map((_, i) => (
                      <div key={`c0-${i}`} className="absolute w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#a855f7', left: `${Math.random()*20}%`, bottom: `${Math.random()*30}%` }}></div>
                    ))}
                    {/* Cluster 2 Points (Loyal High-Spenders) */}
                    {Array.from({length: 24}).map((_, i) => (
                      <div key={`c2-${i}`} className="absolute w-2 h-2 rounded-full" style={{ backgroundColor: '#06b6d4', left: `${20 + Math.random()*20}%`, bottom: `${20 + Math.random()*60}%` }}></div>
                    ))}
                    {/* Cluster 1 Point (Wholesale Outlier) */}
                    <div className="absolute w-3.5 h-3.5 rounded-full border-2 border-slate-100 animate-pulse" style={{ backgroundColor: '#f43f5e', left: `92%`, bottom: `38%` }} title="Wholesale Outlier Customer 12346"></div>

                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] text-slate-500 font-bold whitespace-nowrap">Total Quantity</div>
                    <div className="absolute -left-12 top-1/2 -translate-y-1/2 -rotate-90 text-[9px] text-slate-500 font-bold whitespace-nowrap">Purchase Frequency</div>
                  </div>
                  
                  {/* Legend */}
                  <div className="w-16 flex flex-col items-center justify-between py-4 border border-slate-800 bg-slate-950/60 rounded-xl">
                    <span className="text-[8px] text-slate-500">2.00</span>
                    <div className="w-3 h-32 bg-gradient-to-b from-[#f43f5e] via-[#06b6d4] to-[#a855f7]"></div>
                    <span className="text-[8px] text-slate-500">0.00</span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 mt-6 text-center">Visual representation of customer features showing 3 highly distinct customer behaviors.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. PYTHON CODE HUB TAB */}
      {activeTab === 'code' && (
        <div className="animate-fadeIn grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 flex flex-col gap-4">
            <h3 className="font-bold text-cyan-400">Execution Hub</h3>
            {Object.keys(PYTHON_CODES).map(key => (
              <button
                key={key}
                onClick={() => setActiveCodeTab(key)}
                className={`w-full p-4 rounded-xl text-left border transition-all ${activeCodeTab === key ? 'bg-slate-900 border-cyan-500' : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'}`}
              >
                <span className="font-mono text-xs uppercase text-slate-300">{key} Algorithm Implementation</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 bg-slate-900/40 p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="font-bold text-slate-200">Interactive Execution Console</h3>
            <pre className="bg-slate-950 p-6 rounded-xl border border-slate-800 text-xs font-mono text-emerald-400 overflow-x-auto leading-relaxed" dir="ltr">
              {PYTHON_CODES[activeCodeTab]}
            </pre>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-slate-900 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-500 uppercase tracking-widest font-bold">
        <span>© 2026 Retail Data Science Project</span>
        <span className="mt-2 md:mt-0">Built with React, Tailwind CSS & Python Analytics</span>
      </footer>

    </div>
  );
}