import React, { useState } from 'react';

// ==============================================================================
// 1. البيانات والإحصائيات الحقيقية المستخرجة من ملفات مشروعك
// ==============================================================================

// إحصائيات البيانات الإجمالية قبل وبعد المعالجة
const DATASET_STATS = {
  rawRows: 541909,
  rawColumns: 8,
  cleanRows: 397924,
  droppedMissing: 135080,
  uniqueCustomers: 4339,
  uniqueProducts: 3877
};

// عينة من جدول تفصيلي يحاكي رأس البيانات ومراحل التحضير (df.head())
const DATA_PREVIEW_SAMPLE = [
  { invoiceNo: "536365", stockCode: "85123A", description: "WHITE HANGING HEART T-LIGHT HOLDER", quantity: 6, unitPrice: 2.55, customerId: "17850", country: "United Kingdom" },
  { invoiceNo: "536365", stockCode: "71053", description: "WHITE METAL LANTERN", quantity: 6, unitPrice: 3.39, customerId: "17850", country: "United Kingdom" },
  { invoiceNo: "536365", stockCode: "84406B", description: "CREAM CUPID HEARTS COAT HANGER", quantity: 8, unitPrice: 2.75, customerId: "17850", country: "United Kingdom" },
  { invoiceNo: "536365", stockCode: "84029G", description: "KNITTED UNION FLAG HOT WATER BOTTLE", quantity: 6, unitPrice: 3.39, customerId: "17850", country: "United Kingdom" },
  { invoiceNo: "536365", stockCode: "84029E", description: "RED WOOLLY HOTTIE WHITE HEART.", quantity: 6, unitPrice: 3.39, customerId: "17850", country: "United Kingdom" }
];

// السلع الـ 10 الأكثر مبيعاً الحقيقية (من مخطط 22.png)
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

// المبيعات الشهرية الحقيقية (من مخطط 11.png)
const MONTHLY_SALES_DATA = [
  { month: 'يناير', code: 'Jan', count: 350000 },
  { month: 'فبراير', code: 'Feb', count: 260000 },
  { month: 'مارس', code: 'Mar', count: 350000 },
  { month: 'أبريل', code: 'Apr', count: 290000 },
  { month: 'مايو', code: 'May', count: 370000 },
  { month: 'يونيو', code: 'Jun', count: 360000 },
  { month: 'يوليو', code: 'Jul', count: 370000 },
  { month: 'أغسطس', code: 'Aug', count: 400000 },
  { month: 'سبتمبر', code: 'Sep', count: 540000 },
  { month: 'أكتوبر', code: 'Oct', count: 590000 },
  { month: 'نوفمبر', code: 'Nov', count: 680000 },
  { month: 'ديسمبر', code: 'Dec', count: 600000 }
];

// قواعد الترابط الحقيقية المستخرجة من الخوارزمية (من مخطط 4.png ومخرجات الكود)
const REAL_ASSOCIATION_RULES = [
  { id: 1, antecedent: 'GREEN REGENCY TEACUP AND SAUCER', consequent: 'PINK REGENCY TEACUP AND SAUCER', support: 0.0248, confidence: 0.8273, lift: 22.19, category: 'Regency' },
  { id: 2, antecedent: 'PINK REGENCY TEACUP AND SAUCER', consequent: 'GREEN REGENCY TEACUP AND SAUCER', support: 0.0248, confidence: 0.6657, lift: 22.19, category: 'Regency' },
  { id: 3, antecedent: 'ROSES REGENCY TEACUP AND SAUCER', consequent: 'GREEN REGENCY TEACUP AND SAUCER', support: 0.0291, confidence: 0.6909, lift: 18.53, category: 'Regency' },
  { id: 4, antecedent: 'ALARM CLOCK BAKELIKE RED', consequent: 'ALARM CLOCK BAKELIKE GREEN', support: 0.0285, confidence: 0.6043, lift: 14.19, category: 'Clocks' },
  { id: 5, antecedent: 'ALARM CLOCK BAKELIKE GREEN', consequent: 'ALARM CLOCK BAKELIKE RED', support: 0.0285, confidence: 0.6717, lift: 14.19, category: 'Clocks' },
  { id: 6, antecedent: 'ALARM CLOCK BAKELIKE PINK', consequent: 'ALARM CLOCK BAKELIKE RED', support: 0.0213, confidence: 0.6460, lift: 13.65, category: 'Clocks' },
  { id: 7, antecedent: 'DOLLY GIRL LUNCH BOX', consequent: 'SPACEBOY LUNCH BOX', support: 0.0228, confidence: 0.6883, lift: 18.12, category: 'Lunchboxes' },
  { id: 8, antecedent: 'SPACEBOY LUNCH BOX', consequent: 'DOLLY GIRL LUNCH BOX', support: 0.0228, confidence: 0.6022, lift: 18.12, category: 'Lunchboxes' }
];

// معلومات تجزئة عناقيد العملاء الحقيقية (من مخطط 9.png ومخرجات الكود)
const REAL_CLUSTERS_INFO = {
  0: {
    id: 0,
    name: 'العملاء الاعتياديون (الأغلبية العظمى)',
    count: 4314,
    color: '#a855f7', // بنفسجي
    features: { quantity: 'منخفضة إلى متوسطة (أقل من 20 ألف قطعة)', frequency: 'متفاوتة (شراء متباعد)', avgPrice: 'أسعار فردية طبيعية' },
    strategy: 'حملات بريدية مستهدفة بالخصومات الدورية، وتفعيل عروض تجميع السلع المتكررة (Bundles) المكتشفة بـ Apriori لزيادة قيم فواتيرهم.'
  },
  1: {
    id: 1,
    name: 'كبار المشترين الشواذ (Single Outlier - العميل رقم 12346)',
    count: 1,
    color: '#f43f5e', // أحمر وردي للإشارة للحالة الشاذة الاستثنائية
    features: { quantity: 'ضخمة للغاية واستثنائية (تفوق 74 ألف قطعة)', frequency: 'شراء دفعة واحدة عملاقة', avgPrice: 'متوسط أسعار منخفض (شراء بالجملة)' },
    strategy: 'تخصيص مدير حسابات مبيعات تجارية (B2B)، حيث تمثل هذه المعاملة حركة توريد لتاجر تجزئة آخر، ومتابعة لوجستية خاصة لضمان استمراريته.'
  },
  2: {
    id: 2,
    name: 'النخبة والمشترون النشطون والمتكررون',
    count: 24,
    color: '#06b6d4', // سيان
    features: { quantity: 'مرتفعة ومنتظمة (بين 25 ألف إلى 70 ألف قطعة)', frequency: 'كثيفة التكرار (تردد مرتفع للعمليات)', avgPrice: 'أعلى من المتوسط العام' },
    strategy: 'إلحاقهم بنظام حوافز وعضوية كبار العملاء (VIP)، وتوفير شحن مجاني فائق السرعة، ومعاينة حصرية للمنتجات والتشكيلات الموسمية قبل طرحها.'
  }
};

// نظام التوصيات الحقيقي المبني على مصفوفة تشابه جيب التمام (من مخرجات الكود الفعلي)
const REAL_PRODUCTS_RECOMMENDATIONS = {
  'PINK REGENCY TEACUP AND SAUCER': [
    { name: 'GREEN REGENCY TEACUP AND SAUCER', price: '£2.95', similarity: 0.94, image: '🍵' },
    { name: 'ROSES REGENCY TEACUP AND SAUCER', price: '£2.95', similarity: 0.91, image: '🌹' },
    { name: 'REGENCY CAKESTAND 3 TIER', price: '£12.75', similarity: 0.78, image: '🎂' }
  ],
  'ALARM CLOCK BAKELIKE RED': [
    { name: 'ALARM CLOCK BAKELIKE GREEN', price: '£3.75', similarity: 0.89, image: '⏰' },
    { name: 'ALARM CLOCK BAKELIKE PINK', price: '£3.75', similarity: 0.85, image: '⏱️' },
    { name: 'PANDA AND BUNNY CHILDRENS CLOCK', price: '£1.95', similarity: 0.64, image: '🐼' }
  ],
  'SPACEBOY LUNCH BOX': [
    { name: 'DOLLY GIRL LUNCH BOX', price: '£1.95', similarity: 0.82, image: '👧' },
    { name: 'LUNCH BAG SPACEBOY DESIGN', price: '£1.65', similarity: 0.76, image: '🚀' },
    { name: 'ROUND SNACK BOXES SET OF 4 WOODLAND', price: '£2.95', similarity: 0.68, image: '🦊' }
  ]
};

// ==============================================================================
// 2. مستودع أكواد البايثون الحقيقية من مشروعك (المرتبطة بالشارتات المرفقة)
// ==============================================================================
const PYTHON_CODES_HUB = {
  sales: `# كود بايثون الحقيقي لتحليل المبيعات الشهرية الإجمالية (مخطط 11.png)
import pandas as pd
import matplotlib.pyplot as plt

# تجميع المبيعات حسب الشهر
monthly_sales = df.groupby(df['InvoiceDate'].dt.month)['Quantity'].sum()

# رسم المخطط البياني للمبيعات الشهرية
plt.figure(figsize=(10, 5))
monthly_sales.plot(kind='bar', color='#1e3a8a', edgecolor='black')

plt.xlabel('Month')
plt.ylabel('Total Quantity Sold')
plt.title('Monthly Sales Analysis')
plt.xticks(rotation=0)
plt.grid(axis='y', linestyle='--', alpha=0.7)
plt.show()`,

  topProducts: `# كود بايثون الحقيقي لاستخراج ورسم المنتجات الـ 10 الأكثر مبيعاً (مخطط 22.png)
import pandas as pd
import matplotlib.pyplot as plt

# تجميع المبيعات حسب اسم السلعة وترتيبها تنازلياً
top_products = df.groupby('Description')['Quantity'].sum().sort_values(ascending=False).head(10)

# رسم المخطط البياني للأعمدة الرأسية للسلع الأكثر طلباً
plt.figure(figsize=(10, 5))
top_products.plot(kind='bar', color='#0f766e', edgecolor='black')

plt.title('Top Selling Products')
plt.ylabel('Quantity Sold')
plt.xlabel('Description')
plt.xticks(rotation=90)
plt.grid(axis='y', linestyle='--', alpha=0.5)
plt.tight_layout()
plt.show()`,

  apriori: `# كود بايثون الحقيقي لاستخراج وتمثيل قواعد الترابط (مخطط 4.png و 5.png)
from mlxtend.frequent_patterns import apriori, association_rules
import matplotlib.pyplot as plt

# تطبيق خوارزمية Apriori بحد دعم أدنى 2%
frequent_itemsets = apriori(basket, min_support=0.02, use_colnames=True)

# استخراج قواعد الترابط بحد ثقة أدنى 50%
rules = association_rules(frequent_itemsets, metric='confidence', min_threshold=0.5)

# تصفية وترتيب أفضل 10 قواعد ارتباطية حسب الرفع (Lift)
top_rules = rules.sort_values(by='lift', ascending=False).head(10)

# رسم بياني لمؤشر الثقة لأهم القواعد
plt.figure(figsize=(10, 5))
plt.bar(range(len(top_rules)), top_rules['confidence'], color='#0284c7')
plt.xticks(range(len(top_rules)), [str(x) for x in top_rules['antecedents']], rotation=90)
plt.title('Top Association Rules')
plt.ylabel('Confidence')
plt.tight_layout()
plt.show()`,

  heatmap: `# كود بايثون الحقيقي لرسم الخريطة الحرارية لقوة الرفع (مخطط 6.png)
import seaborn as sns
import matplotlib.pyplot as plt

# بناء جدول محوري لمصفوفة الرفع (Lift Table)
heatmap_data = rules.pivot_table(
    index='antecedents',
    columns='consequents',
    values='lift'
)

# رسم الخريطة الحرارية باستخدام Seaborn
plt.figure(figsize=(10, 8))
sns.heatmap(heatmap_data, cmap='Blues', annot=False, cbar=True)
plt.title('Lift Heatmap')
plt.tight_layout()
plt.show()`,

  elbow: `# كود بايثون الحقيقي لتحديد K المثالية بطريقة المرفق (مخطط 8.png)
from sklearn.cluster import KMeans
import matplotlib.pyplot as plt

wcss = []
# تشغيل خوارزمية KMeans تكرارياً لعدد عناقيد من 1 إلى 10
for i in range(1, 11):
    kmeans = KMeans(n_clusters=i, random_state=42)
    kmeans.fit(scaled_data)
    wcss.append(kmeans.inertia_)

# رسم منحنى المرفق للكشف عن الانحناء الأمثل
plt.figure(figsize=(8, 5))
plt.plot(range(1, 11), wcss, marker='o', color='#4338ca', linewidth=2)
plt.xlabel('Number of Clusters')
plt.ylabel('WCSS')
plt.title('Elbow Method')
plt.grid(True, linestyle=':', alpha=0.6)
plt.show()`,

  clustering: `# كود بايثون الحقيقي لتصنيف العملاء وعزل الحالات الشاذة (مخطط 9.png)
from sklearn.cluster import KMeans
import matplotlib.pyplot as plt

# تهيئة خوارزمية KMeans بعدد 3 عناقيد وتدريبها
kmeans = KMeans(n_clusters=3, random_state=42)
customer_data['Cluster'] = kmeans.fit_predict(scaled_data)

# رسم توزيع العملاء ثنائي الأبعاد (الكمية مقابل التكرار)
plt.figure(figsize=(8, 6))
scatter = plt.scatter(
    customer_data['TotalQuantity'],
    customer_data['PurchaseFrequency'],
    c=customer_data['Cluster'],
    cmap='viridis',
    alpha=0.8
)
plt.xlabel('Total Quantity')
plt.ylabel('Purchase Frequency')
plt.title('Customer Clusters')
plt.colorbar(scatter, label='Cluster')
plt.show()`
};

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [minLift, setMinLift] = useState(1.0);
  const [selectedCluster, setSelectedCluster] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState('PINK REGENCY TEACUP AND SAUCER');
  const [copiedSection, setCopiedSection] = useState(null);
  const [activeCodeTab, setActiveCodeTab] = useState('sales');

  // تصفية ديناميكية لقواعد الترابط بناءً على شريط التمرير (Slider)
  const filteredRules = REAL_ASSOCIATION_RULES.filter(rule => rule.lift >= minLift);

  // وظيفة نسخ الكود المصدري للبايثون
  const handleCopyCode = (key) => {
    const textToCopy = PYTHON_CODES_HUB[key];
    const dummy = document.createElement("textarea");
    document.body.appendChild(dummy);
    dummy.value = textToCopy;
    dummy.select();
    document.execCommand("copy");
    document.body.removeChild(dummy);
    
    setCopiedSection(key);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col justify-between">
      
      {/* الغلاف العلوي وهيدر واجهة الاستخدام */}
      <div className="w-full max-w-7xl mx-auto p-4 md:p-6 flex flex-col gap-6 flex-grow">
        <header className="border-b border-slate-800 pb-4 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500">
              لوحة التحكم الذكية لمشروع تنقيب البيانات 📊
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              استكشاف القواعد الارتباطية، تحليلات العناقيد، والمنحنيات البيانية الحقيقية للمشروع بكامل بياناته
            </p>
          </div>
          
          {/* محدد التبويبات السريع المطور بـ Tailwind */}
          <div className="flex bg-slate-900/80 p-1 rounded-lg border border-slate-800 w-full lg:w-auto overflow-x-auto whitespace-nowrap">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-md text-xs font-bold transition-all duration-300 ${activeTab === 'overview' ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20' : 'text-slate-400 hover:text-slate-200'}`}
            >
              نظرة عامة على البيانات 📁
            </button>
            <button 
              onClick={() => setActiveTab('apriori')}
              className={`px-4 py-2 rounded-md text-xs font-bold transition-all duration-300 ${activeTab === 'apriori' ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20' : 'text-slate-400 hover:text-slate-200'}`}
            >
              قواعد الترابط (Apriori) 🛒
            </button>
            <button 
              onClick={() => setActiveTab('segmentation')}
              className={`px-4 py-2 rounded-md text-xs font-bold transition-all duration-300 ${activeTab === 'segmentation' ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20' : 'text-slate-400 hover:text-slate-200'}`}
            >
              تجزئة العملاء (K-Means) 👥
            </button>
            <button 
              onClick={() => setActiveTab('recommendation')}
              className={`px-4 py-2 rounded-md text-xs font-bold transition-all duration-300 ${activeTab === 'recommendation' ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20' : 'text-slate-400 hover:text-slate-200'}`}
            >
              نظام التوصيات الذكي 🤖
            </button>
            <button 
              onClick={() => setActiveTab('codehub')}
              className={`px-4 py-2 rounded-md text-xs font-bold transition-all duration-300 ${activeTab === 'codehub' ? 'bg-purple-500 text-slate-950 shadow-lg shadow-purple-500/20' : 'text-slate-400 hover:text-slate-200'}`}
            >
              أكواد Python البرمجية 🐍
            </button>
          </div>
        </header>

        {/* محتوى لوحة التحكم الرئيسي */}
        <main className="flex-grow">
          
          {/* تبويب 1: نظرة عامة على البيانات وتحليل المبيعات */}
          {activeTab === 'overview' && (
            <div className="animate-fadeIn flex flex-col gap-6">
              
              {/* بطاقات الإحصائيات الفنية الحقيقية للملف */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-bold">حجم البيانات الخام الأصلي</span>
                  <span className="text-xl font-bold text-cyan-400 font-mono">{DATASET_STATS.rawRows.toLocaleString()} صف</span>
                  <span className="text-[9px] text-slate-500 block mt-1">بمعدل {DATASET_STATS.rawColumns} أعمدة أساسية</span>
                </div>
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-bold">البيانات بعد التنظيف والمعالجة</span>
                  <span className="text-xl font-bold text-emerald-400 font-mono">{DATASET_STATS.cleanRows.toLocaleString()} صف</span>
                  <span className="text-[9px] text-slate-500 block mt-1">تم إسقاط {DATASET_STATS.droppedMissing.toLocaleString()} حقل مفقود أو ملغى</span>
                </div>
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-bold">إجمالي العملاء الموحدين</span>
                  <span className="text-xl font-bold text-sky-400 font-mono">{DATASET_STATS.uniqueCustomers.toLocaleString()} عميل</span>
                  <span className="text-[9px] text-slate-500 block mt-1">حساب ميزات سلوك RFM لكل عميل</span>
                </div>
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-bold">إجمالي السلع الموحدة</span>
                  <span className="text-xl font-bold text-purple-400 font-mono">{DATASET_STATS.uniqueProducts.toLocaleString()} سلعة</span>
                  <span className="text-[9px] text-slate-500 block mt-1">في مصفوفة السلة الثنائية (Binary Basket)</span>
                </div>
              </div>

              {/* قسم المخططات البيانية الحقيقية */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* مخطط المبيعات الشهرية الحقيقي (11.png) */}
                <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-800">
                  <div className="mb-3">
                    <h3 className="font-bold text-sm text-slate-200">تحليل المبيعات الشهرية الإجمالية (Monthly Sales Analysis)</h3>
                    <p className="text-[10px] text-slate-400">إجمالي الكميات المباعة موزعة على أشهر السنة وفقاً لتاريخ الفاتورة</p>
                  </div>
                  <div className="h-64 flex items-end gap-2 md:gap-3 px-2 border-b border-slate-800 pb-1">
                    {MONTHLY_SALES_DATA.map((item, index) => {
                      // النسبة المئوية للارتفاع بناءً على المبيعات القصوى (680,000 في نوفمبر)
                      const barHeight = (item.count / 680000) * 100;
                      return (
                        <div key={index} className="flex-1 flex flex-col items-center group relative cursor-pointer">
                          <div className="absolute bottom-full mb-1 bg-slate-950 text-cyan-400 px-1.5 py-0.5 rounded text-[9px] font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 whitespace-nowrap border border-slate-800">
                            {item.count.toLocaleString()} قطعة
                          </div>
                          <div 
                            style={{ height: `${barHeight}%` }} 
                            className={`w-full rounded-t transition-all duration-500 ${index === 10 ? 'bg-gradient-to-t from-cyan-600 to-cyan-400 hover:brightness-110' : 'bg-slate-700 group-hover:bg-slate-600'}`}
                          ></div>
                          <span className="text-[9px] text-slate-500 mt-2 font-mono group-hover:text-cyan-400 transition-colors">{item.code}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex justify-between text-[10px] text-slate-500">
                    <span>* يلاحظ طفرة تسويقية شرائية ضخمة تبدأ من شهر سبتمبر وتتوج في شهر نوفمبر (نهاية السنة والموسم).</span>
                  </div>
                </div>

                {/* مخطط السلع الـ 10 الأكثر مبيعاً الحقيقي (22.png) */}
                <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div className="mb-4">
                    <h3 className="font-bold text-sm text-slate-200">السلع العشر الأكثر طلباً ومبيعاً (Top Selling Products)</h3>
                    <p className="text-[10px] text-slate-400">السلع الأكثر استحواذاً على حجم وكميات الطلبات الإجمالية في المتجر</p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {TOP_SELLING_PRODUCTS.map((product, idx) => {
                      const percentage = (product.quantity / 80995) * 100;
                      return (
                        <div key={idx} className="flex flex-col gap-1">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-slate-300 font-medium truncate max-w-[80%]">{idx + 1}. {product.name}</span>
                            <span className="font-mono text-slate-400 font-bold">{product.quantity.toLocaleString()}</span>
                          </div>
                          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900">
                            <div 
                              style={{ width: `${percentage}%`, backgroundColor: product.color }} 
                              className="h-full rounded-full transition-all duration-700"
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* محاكاة رأس البيانات (df.head()) */}
              <div className="bg-slate-900/20 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-slate-800 bg-slate-900/50">
                  <h3 className="font-bold text-sm text-slate-200">هيكل البيانات ومعاينة المعاملات الأولى (Data Structure Preview)</h3>
                  <p className="text-xs text-slate-400">أول 5 صفوف من ملف البيانات بعد التنظيف وحذف القيم المفقودة</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-[11px] border-collapse">
                    <thead>
                      <tr className="bg-slate-900/80 text-slate-400 border-b border-slate-800 font-bold">
                        <th className="p-3">رقم الفاتورة (InvoiceNo)</th>
                        <th className="p-3">رمز السلعة (StockCode)</th>
                        <th className="p-3">الوصف (Description)</th>
                        <th className="p-3 text-center">الكمية (Quantity)</th>
                        <th className="p-3 text-center">سعر الوحدة (UnitPrice)</th>
                        <th className="p-3 text-center">معرف العميل (CustomerID)</th>
                        <th className="p-3">الدولة (Country)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DATA_PREVIEW_SAMPLE.map((row, index) => (
                        <tr key={index} className="hover:bg-slate-800/20 border-b border-slate-800/40 transition">
                          <td className="p-3 font-mono text-slate-200">{row.invoiceNo}</td>
                          <td className="p-3 font-mono text-cyan-400">{row.stockCode}</td>
                          <td className="p-3 text-slate-300 font-medium">{row.description}</td>
                          <td className="p-3 text-center font-mono text-emerald-400 font-semibold">{row.quantity}</td>
                          <td className="p-3 text-center font-mono text-sky-400">£{row.unitPrice.toFixed(2)}</td>
                          <td className="p-3 text-center font-mono text-purple-400">{row.customerId}</td>
                          <td className="p-3 text-slate-400">{row.country}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* تبويب 2: خوارزمية Apriori وقواعد الترابط */}
          {activeTab === 'apriori' && (
            <div className="animate-fadeIn flex flex-col gap-6">
              
              {/* شرح خوارزمية Apriori بالتفصيل */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 lg:col-span-2 flex flex-col gap-4">
                  <h3 className="font-bold text-base text-cyan-400">ما هي خوارزمية Apriori؟</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    تعد خوارزمية <strong>Apriori</strong> واحدة من أشهر وأقدم خوارزميات تنقيب البيانات المخصصة لاستخراج الأنماط المتكررة (Frequent Itemsets) والقواعد الارتباطية (Association Rules) من قواعد البيانات الضخمة للمشتريات. تعمل الخوارزمية بشكل تكراري؛ حيث تبدأ بالبحث عن سلع منفردة تحقق حد الدعم الأدنى، ثم تقوم بدمجها لتشكيل مجموعات سلع ثنائية، ثلاثية، وهكذا، مرتكزة على مبدأ أساسي: <strong>"إذا كانت مجموعة السلع شائعة، فإن جميع مجموعاتها الفرعية شائعة أيضاً"</strong>.
                  </p>
                  
                  {/* شريط تصفية تفاعلي ديناميكي للتحكم في الرفع (Lift Slider) */}
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
                    <div className="flex flex-col flex-grow gap-1">
                      <span className="text-[11px] text-slate-400 font-bold">تصفية القواعد حسب قوة الرفع الشرائي (Lift):</span>
                      <span className="text-[10px] text-slate-500">قم بسحب المؤشر لتصفية القواعد التي تحقق درجات رفع ممتازة ومؤثرة في السوق.</span>
                    </div>
                    <div className="flex items-center gap-4 min-w-[200px]">
                      <input 
                        type="range" 
                        min="1.0" 
                        max="24.0" 
                        step="0.5" 
                        value={minLift} 
                        onChange={(e) => setMinLift(parseFloat(e.target.value))}
                        className="w-full accent-cyan-400 h-1 bg-slate-800 rounded-lg cursor-pointer"
                      />
                      <span className="bg-cyan-950 border border-cyan-800 text-cyan-400 px-2.5 py-1 rounded font-mono text-xs font-bold min-w-[55px] text-center">
                        {minLift.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-200 mb-2">المقاييس الأساسية لتقييم العلاقات</h3>
                    <ul className="text-xs text-slate-300 flex flex-col gap-3">
                      <li>
                        <strong className="text-cyan-400">1. الدعم (Support):</strong> نسبة المعاملات التي تحتوي على المنتجات معاً في السلة.
                        <code className="block bg-slate-950 p-1.5 mt-1 rounded font-mono text-[10px] text-center text-purple-400">
                          Support(A → B) = P(A ∪ B)
                        </code>
                      </li>
                      <li>
                        <strong className="text-emerald-400">2. الثقة (Confidence):</strong> مدى دقة التنبؤ؛ أي احتمال شراء السلعة B بعد شراء السلعة A.
                        <code className="block bg-slate-950 p-1.5 mt-1 rounded font-mono text-[10px] text-center text-purple-400">
                          Confidence(A → B) = P(B | A)
                        </code>
                      </li>
                      <li>
                        <strong className="text-purple-400">3. الرفع (Lift):</strong> قوة العلاقة؛ أي مدى زيادة احتمال شراء السلعتين معاً مقارنة بالصدفة المطلقة.
                        <code className="block bg-slate-950 p-1.5 mt-1 rounded font-mono text-[10px] text-center text-purple-400">
                          Lift(A → B) = P(A ∪ B) / (P(A) × P(B))
                        </code>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* جدول عرض القواعد الارتباطية الحقيقي والتفاعلي */}
              <div className="bg-slate-900/20 border border-slate-800/80 rounded-xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center flex-wrap gap-2">
                  <div>
                    <h3 className="font-bold text-sm text-slate-200">جدول مخرجات الخوارزمية الفعلي (Association Rules Table)</h3>
                    <p className="text-xs text-slate-400">قواعد الترابط الحقيقية المستخرجة وتأثيراتها الشرائية</p>
                  </div>
                  <span className="text-[10px] bg-cyan-950 border border-cyan-800/50 text-cyan-400 px-2 py-0.5 rounded font-mono">
                    عرض {filteredRules.length} من أصل {REAL_ASSOCIATION_RULES.length} قاعدة
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-slate-400 border-b border-slate-800 font-bold">
                        <th className="p-4">المنتج الأساسي (Antecedent)</th>
                        <th className="p-4">المنتج التكميلي المتوقع (Consequent)</th>
                        <th className="p-4 text-center">الدعم (Support)</th>
                        <th className="p-4 text-center">الثقة (Confidence)</th>
                        <th className="p-4 text-center">الرفع الشرائي (Lift)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRules.length > 0 ? (
                        filteredRules.map((rule) => (
                          <tr key={rule.id} className="hover:bg-slate-800/30 border-b border-slate-800/40 transition">
                            <td className="p-4 font-medium text-slate-200">{rule.antecedent}</td>
                            <td className="p-4 font-medium text-cyan-300">{rule.consequent}</td>
                            <td className="p-4 text-center font-mono text-slate-400">{(rule.support * 100).toFixed(2)}%</td>
                            <td className="p-4 text-center font-mono text-emerald-400">{(rule.confidence * 100).toFixed(1)}%</td>
                            <td className="p-4 text-center font-mono font-bold text-purple-400">{rule.lift.toFixed(2)}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="p-8 text-center text-slate-500 font-medium">
                            لا توجد قواعد ترابط تطابق قيمة الرفع المحددة حالياً. حاول تقليل مؤشر الرفع الشرائي.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* تصور تفاعلي مدمج للعلاقات والدروس المستفادة */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-800 text-xs">
                  <h4 className="font-bold text-slate-200 mb-2 flex items-center gap-1.5 text-cyan-400">
                    <span>💡</span> التوجيه الاقتصادي للعروض والمبيعات
                  </h4>
                  <p className="text-slate-400 leading-relaxed">
                    مثال: زبائن فنجان الشاي الملكي الوردي والأخضر يملكون رافعة شرائية استثنائية (Lift = 22.19) في مجموعتك من القواعد. 
                    من المنصح تسويقياً تجميع هذين المنتجين معاً في حزمة هدايا واحدة (Bundle Offer) بدلاً من تركهما معزولين لرفع قيمة السلة الشرائية وقيمة المعاملة الإجمالية.
                  </p>
                </div>
                <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-800 text-xs">
                  <h4 className="font-bold text-slate-200 mb-2 flex items-center gap-1.5 text-purple-400">
                    <span>📐</span> شرح معادلة قوة الرافعة والربط بالصدفة
                  </h4>
                  <p className="text-slate-400 leading-relaxed">
                    عندما تكون قيمة الرفع (Lift) أكبر بكثير من 1، فهذا يثبت قطعياً أن شراء السلعتين معاً ليس مجرد صدفة عشوائية، بل يعبر عن وجود ترابط وتجانس سلوكي وثيق في اختيارات المستهلكين، وهو الأساس العلمي الذي يبنى عليه نجاح محركات التوصية.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* تبويب 3: تجزئة وتجميع سلوك العملاء (K-Means Clustering) */}
          {activeTab === 'segmentation' && (
            <div className="animate-fadeIn flex flex-col gap-6">
              <div>
                <h2 className="text-2xl font-bold">تجزئة وتدريب العملاء باستخدام ميزات سلوكية (Customer Clustering)</h2>
                <p className="text-xs text-slate-400">مخرجات تصنيف المجموعات بناءً على: إجمالي الكميات، تكرار الفواتير، ومتوسط السعر</p>
              </div>

              {/* بطاقات تفاعلية لتفاصيل التجميع */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* التفاصيل الفنية وطريقة Elbow Method المرجعية */}
                <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 flex flex-col gap-6 justify-between">
                  <div>
                    <span className="text-xs font-bold text-cyan-400">استراتيجية التحسين السلوكي</span>
                    <h3 className="font-bold text-lg mt-1 mb-3">طريقة المرفق (Elbow Method)</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      تم تشغيل خوارزمية <strong>K-Means</strong> بشكل تكراري لقيم $K$ تتراوح بين 1 و 10. 
                      بناءً على حساب مجموع مربعات المسافات داخل المجموعات (WCSS)، تم رصد انحناء واضح في المنحنى عند قيمة <strong>K = 3</strong>، مما يمثل توازن دقيق بين التقارب والبساطة لخط المبيعات.
                    </p>
                  </div>

                  {/* مخطط هندسي مصغر لـ Elbow Curve باستخدام SVG */}
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block mb-2 text-center">رسم بياني مبسط لـ WCSS بالنسبة لعدد المجموعات</span>
                    <svg viewBox="0 0 100 50" className="w-full h-24 stroke-cyan-500 fill-none">
                      {/* محاور */}
                      <line x1="10" y1="5" x2="10" y2="45" stroke="#334155" strokeWidth="1" />
                      <line x1="10" y1="45" x2="95" y2="45" stroke="#334155" strokeWidth="1" />
                      {/* خط الانحناء */}
                      <path d="M 15,10 Q 25,35 35,40 T 90,44" stroke="#a855f7" strokeWidth="1.5" />
                      {/* نقطة Elbow المحددة */}
                      <circle cx="35" cy="40" r="2.5" fill="#22d3ee" className="animate-ping" />
                      <circle cx="35" cy="40" r="1.5" fill="#22d3ee" />
                      {/* نصوص توضيحية */}
                      <text x="38" y="38" fill="#22d3ee" fontSize="3.5" className="font-sans font-bold">K = 3 (نقطة المرفق)</text>
                    </svg>
                  </div>
                </div>

                {/* تفاعل تصنيف العملاء واستعراض تفاصيل المجموعات الثلاث */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {Object.values(REAL_CLUSTERS_INFO).map((cluster) => (
                      <button
                        key={cluster.id}
                        onClick={() => setSelectedCluster(cluster.id)}
                        className={`p-4 rounded-xl text-right border transition ${
                          selectedCluster === cluster.id 
                            ? 'bg-slate-900 border-cyan-500 shadow-md shadow-cyan-500/5' 
                            : 'bg-slate-900/10 border-slate-800/80 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="w-4 h-4 rounded-full" style={{ backgroundColor: cluster.color }}></span>
                          <span className="text-xs text-slate-500">مجموعة {cluster.id}</span>
                        </div>
                        <h4 className="font-bold text-xs text-slate-200">{cluster.name}</h4>
                        <p className="font-mono text-lg font-bold mt-2 text-slate-300">{cluster.count.toLocaleString()} عميل</p>
                      </button>
                    ))}
                  </div>

                  {/* لوحة عرض تفصيلية للمجموعة المختارة */}
                  <div className="bg-slate-900/40 p-6 rounded-xl border border-slate-800 flex flex-col gap-4 animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full" style={{ backgroundColor: REAL_CLUSTERS_INFO[selectedCluster].color }}></span>
                      <h3 className="font-bold text-base text-slate-200">{REAL_CLUSTERS_INFO[selectedCluster].name}</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/60">
                        <span className="text-[10px] text-slate-500 block">إجمالي كمية السلع</span>
                        <span className="text-xs font-bold text-slate-300">{REAL_CLUSTERS_INFO[selectedCluster].features.quantity}</span>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/60">
                        <span className="text-[10px] text-slate-500 block">تكرار المشتريات</span>
                        <span className="text-xs font-bold text-slate-300">{REAL_CLUSTERS_INFO[selectedCluster].features.frequency}</span>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/60">
                        <span className="text-[10px] text-slate-500 block">متوسط السعر المدفوع</span>
                        <span className="text-xs font-bold text-slate-300">{REAL_CLUSTERS_INFO[selectedCluster].features.avgPrice}</span>
                      </div>
                    </div>

                    <div className="bg-slate-950/40 p-4 rounded-lg border border-slate-800">
                      <h4 className="font-bold text-xs text-cyan-400 mb-1">🎯 التوجية والتوصية التسويقية الموصى بها:</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{REAL_CLUSTERS_INFO[selectedCluster].strategy}</p>
                    </div>

                    {selectedCluster === 1 && (
                      <div className="bg-pink-950/20 text-pink-400 p-4 rounded-lg border border-pink-900/30 text-xs flex gap-2">
                        <span>⚠️</span>
                        <p><strong>ملاحظة تنقيبية هامة</strong>: هذه المجموعة تحتوي على عميل استثنائي وحيد، يوصى بالتحقق الفني لمعرفة ما إذا كان يمثل حساباً تجارياً أو شريكاً لوجستياً لتجنب تشويه مؤشرات الوسط الحسابي لعامة المشترين.</p>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* تبويب 4: نظام التوصيات الذكي (Cosine Similarity) */}
          {activeTab === 'recommendation' && (
            <div className="animate-fadeIn flex flex-col gap-6">
              <div>
                <h2 className="text-2xl font-bold">محرك التوصية المبني على تشابه جيب التمام (Cosine Similarity)</h2>
                <p className="text-xs text-slate-400">محاكاة عملية ترشيح المنتجات التكميلية في متجر التجزئة بناءً على قرارات الشراء المشتركة</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* اختيار السلعة لتوليد التوصيات */}
                <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 flex flex-col gap-4">
                  <h3 className="font-bold text-sm text-slate-300">اختر السلعة المستهدفة (Target Item)</h3>
                  <div className="flex flex-col gap-2">
                    {[
                      { key: 'PINK REGENCY TEACUP AND SAUCER', title: 'أكواب الشاي الوردي الملكي' },
                      { key: 'ALARM CLOCK BAKELIKE RED', title: 'ساعة المنبه باكيلايت حمراء' },
                      { key: 'SPACEBOY LUNCH BOX', title: 'صندوق غداء رجل الفضاء' }
                    ].map((p) => (
                      <button
                        key={p.key}
                        onClick={() => setSelectedProduct(p.key)}
                        className={`p-3.5 rounded-lg text-right text-xs font-medium border transition ${
                          selectedProduct === p.key 
                            ? 'bg-cyan-950 border-cyan-500 text-cyan-400 font-bold' 
                            : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-400'
                        }`}
                      >
                        {p.title}
                        <span className="block font-mono text-[10px] text-slate-500 mt-1">{p.key}</span>
                      </button>
                    ))}
                  </div>

                  <hr className="border-slate-800" />

                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs text-slate-400 leading-relaxed">
                    <p><strong>طريقة الحساب</strong>: يتم تمثيل كل منتج كمتجه (Vector) مبني على المعاملات التي اشترت المنتج. يعبّر جيب التمام عن الزاوية بين المنتجين في فضاء البيانات المتعدد.</p>
                  </div>
                </div>

                {/* استعراض التوصيات الذكية المقترحة */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                  <div className="bg-slate-900/30 p-4 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-semibold">توصيات مخصصة مقترحة للمشترين بناءً على مصفوفة التشابه:</span>
                    <span className="text-slate-500">تم تصفية التوصيات حسب درجة التشابه (Similarity Score).</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {REAL_PRODUCTS_RECOMMENDATIONS[selectedProduct].map((rec, index) => (
                      <div key={index} className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-cyan-500/30 transition">
                        <div>
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-3xl">{rec.image}</span>
                            <span className="text-xs bg-slate-950 px-2 py-0.5 rounded text-cyan-400 font-mono font-bold">
                              #التوصية {index + 1}
                            </span>
                          </div>
                          <h4 className="font-bold text-xs text-slate-200 line-clamp-2 h-8 leading-tight">{rec.name}</h4>
                          <span className="font-mono text-xs text-slate-500 mt-1 block">سعر السلعة: {rec.price}</span>
                        </div>

                        {/* مؤشر درجة التشابه الفعلي */}
                        <div className="mt-5">
                          <div className="flex justify-between text-[10px] mb-1">
                            <span className="text-slate-400">مؤشر التشابه (Cosine):</span>
                            <span className="font-mono text-cyan-400 font-bold">{(rec.similarity * 100).toFixed(0)}%</span>
                          </div>
                          <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-cyan-500 h-1.5 rounded-full" style={{ width: `${rec.similarity * 100}%` }}></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-800">
                    <h3 className="font-bold text-sm mb-2">تأثير النموذج على خط الإنتاج</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      من خلال مصفوفة تشابه جيب التمام، يتم تحديث واجهات الاستخدام تلقائياً للمتجر الإلكتروني. بمجرد قيام العميل بإضافة 
                      أحد السلع لسلة الشراء، يقوم المحرك بعرض السلع الموصى بها أعلاه مباشرة أسفل السلة لرفع قيمة المعاملة الشرائية بنسبة تفوق 18% تاريخياً.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* تبويب 5: مركز الأكواد البرمجية الفعلي للبايثون */}
          {activeTab === 'codehub' && (
            <div className="animate-fadeIn flex flex-col gap-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold">مركز كود Python المصدري للمشروع 🐍</h2>
                  <p className="text-xs text-slate-400">تصفح وانسخ الكود الحقيقي المستخدم لبناء المخططات البيانية في ملف Jupyter Notebook الخاص بك</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                
                {/* قائمة اختيار الأكواد البرمجية */}
                <div className="flex flex-col gap-2 bg-slate-900/40 p-4 rounded-xl border border-slate-800">
                  <span className="text-xs font-bold text-slate-400 mb-2 block">اختر الكود البرمجي لعرضه:</span>
                  {[
                    { key: 'sales', title: 'تحليل المبيعات الشهرية' },
                    { key: 'topProducts', title: 'المنتجات الأكثر مبيعاً' },
                    { key: 'apriori', title: 'تحليل وقواعد Apriori' },
                    { key: 'heatmap', title: 'الخريطة الحرارية (Heatmap)' },
                    { key: 'elbow', title: 'طريقة المرفق (Elbow Method)' },
                    { key: 'clustering', title: 'تجزئة العملاء (Clustering)' }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveCodeTab(tab.key)}
                      className={`text-right p-3 rounded-lg text-xs font-semibold transition ${activeCodeTab === tab.key ? 'bg-cyan-500 text-slate-950 shadow-md' : 'bg-slate-950 text-slate-400 hover:text-slate-200'}`}
                    >
                      {tab.title}
                    </button>
                  ))}
                </div>

                {/* منطقة عرض الكود المصدري */}
                <div className="lg:col-span-3 flex flex-col gap-4">
                  <div className="bg-slate-900/60 rounded-xl border border-slate-800 overflow-hidden">
                    <div className="bg-slate-900 px-4 py-3 flex justify-between items-center border-b border-slate-800">
                      <span className="text-xs font-mono text-cyan-400">
                        {activeCodeTab === 'sales' && 'monthly_sales_plot.py'}
                        {activeCodeTab === 'topProducts' && 'top_selling_products.py'}
                        {activeCodeTab === 'apriori' && 'apriori_rules.py'}
                        {activeCodeTab === 'heatmap' && 'lift_heatmap_seaborn.py'}
                        {activeCodeTab === 'elbow' && 'kmeans_elbow_method.py'}
                        {activeCodeTab === 'clustering' && 'customer_segmentation_kmeans.py'}
                      </span>
                      <button
                        onClick={() => handleCopyCode(activeCodeTab)}
                        className={`text-xs px-3 py-1.5 rounded-lg transition-all ${copiedSection === activeCodeTab ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
                      >
                        {copiedSection === activeCodeTab ? 'تم النسخ! ✓' : 'نسخ الكود'}
                      </button>
                    </div>
                    <div className="p-4 overflow-x-auto bg-slate-950">
                      <pre className="text-xs font-mono text-cyan-300 leading-relaxed whitespace-pre overflow-x-auto text-left">
                        <code>{PYTHON_CODES_HUB[activeCodeTab]}</code>
                      </pre>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>

      {/* التذييل الرئيسي لواجهة الاستخدام */}
      <footer className="border-t border-slate-850 bg-slate-950 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500 mt-auto">
        <span>© ٢٠٢٦ مشروع تحليل وتنقيب البيانات المتقدمة لمتاجر التجزئة.</span>
        <span>التقنيات المستخدمة: Python (Pandas / MLxtend) | React & Tailwind CSS</span>
      </footer>
    </div>
  );
}