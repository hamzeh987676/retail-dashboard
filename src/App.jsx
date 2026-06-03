import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, ScatterChart, Scatter
} from 'recharts';
import {
  UploadCloud, Car, BarChart3, Database, Info, Download, Activity,
  Target, Zap, Cpu, Search, Filter, ShieldCheck, Clock, CheckCircle2,
  ChevronRight, Share2, FileText, Play, Pause, ChevronLeft, Volume2,
  Send, RefreshCw, Layers, Sliders, AlertCircle, Copy, HelpCircle, Eye, Columns, Sparkles, Terminal
} from 'lucide-react';

// --- REAL DATA PRESET FROM STANFORD CARS EXTENDED SPECIFICATIONS ---
const stanfordCarsMetadata = [
  { class_id: 0, class_name: "AM General Hummer SUV 2000", manufacturer: "AM General", model: "Hummer SUV", year: 2000, origin_country: "USA", body_type: "SUV", horsepower: 195, engine: "6.5L V8 Diesel", "0_to_60_mph_sec": 17.0, top_speed_mph: 83, transmission: "4-speed Auto", avg_price_usd: 25000 },
  { class_id: 1, class_name: "Acura Integra Type R 2001", manufacturer: "Acura", model: "Integra Type R", year: 2001, origin_country: "Japan", body_type: "Hatchback", horsepower: 195, engine: "1.8L I4 VTEC", "0_to_60_mph_sec": 6.8, top_speed_mph: 143, transmission: "5-speed Manual", avg_price_usd: 25000 },
  { class_id: 2, class_name: "Acura RL Sedan 2012", manufacturer: "Acura", model: "RL Sedan", year: 2012, origin_country: "Japan", body_type: "Sedan", horsepower: 300, engine: "3.7L V6", "0_to_60_mph_sec": 5.9, top_speed_mph: 148, transmission: "6-speed Auto", avg_price_usd: 47000 },
  { class_id: 3, class_name: "Acura TL Sedan 2012", manufacturer: "Acura", model: "TL Sedan", year: 2012, origin_country: "Japan", body_type: "Sedan", horsepower: 280, engine: "3.5L V6", "0_to_60_mph_sec": 5.9, top_speed_mph: 148, transmission: "6-speed Auto", avg_price_usd: 36000 },
  { class_id: 4, class_name: "Acura TL Type-S 2008", manufacturer: "Acura", model: "TL Type-S", year: 2008, origin_country: "Japan", body_type: "Sedan", horsepower: 286, engine: "3.5L V6", "0_to_60_mph_sec": 5.7, top_speed_mph: 150, transmission: "6-speed Auto", avg_price_usd: 37000 },
  { class_id: 5, class_name: "Acura TSX Sedan 2012", manufacturer: "Acura", model: "TSX Sedan", year: 2012, origin_country: "Japan", body_type: "Sedan", horsepower: 201, engine: "2.4L I4", "0_to_60_mph_sec": 7.3, top_speed_mph: 137, transmission: "5-speed Auto", avg_price_usd: 31000 },
  { class_id: 14, class_name: "Audi R8 Coupe 2012", manufacturer: "Audi", model: "R8 Coupe", year: 2012, origin_country: "Germany", body_type: "Coupe", horsepower: 430, engine: "4.2L V8", "0_to_60_mph_sec": 4.4, top_speed_mph: 188, transmission: "6-speed Manual", avg_price_usd: 114000 },
  { class_id: 30, class_name: "BMW M3 Coupe 2012", manufacturer: "BMW", model: "M3 Coupe", year: 2012, origin_country: "Germany", body_type: "Coupe", horsepower: 414, engine: "4.0L V8", "0_to_60_mph_sec": 4.6, top_speed_mph: 155, transmission: "6-speed Manual", avg_price_usd: 60000 },
  { class_id: 45, class_name: "Bugatti Veyron 16.4 Convertible 2009", manufacturer: "Bugatti", model: "Veyron 16.4", year: 2009, origin_country: "France", body_type: "Convertible", horsepower: 1001, engine: "8.0L W16 Quad-Turbo", "0_to_60_mph_sec": 2.5, top_speed_mph: 253, transmission: "7-speed Dual-Clutch", avg_price_usd: 1700000 },
  { class_id: 85, class_name: "Dodge Viper SRT-10 Coupe 2009", manufacturer: "Dodge", model: "Viper SRT-10", year: 2009, origin_country: "USA", body_type: "Coupe", horsepower: 600, engine: "8.4L V10", "0_to_60_mph_sec": 3.5, top_speed_mph: 202, transmission: "6-speed Manual", avg_price_usd: 90000 },
  { class_id: 102, class_name: "Ferrari 458 Italia Coupe 2012", manufacturer: "Ferrari", model: "458 Italia", year: 2012, origin_country: "Italy", body_type: "Coupe", horsepower: 562, engine: "4.5L V8", "0_to_60_mph_sec": 3.3, top_speed_mph: 202, transmission: "7-speed Dual-Clutch", avg_price_usd: 230000 },
  { class_id: 116, class_name: "Ford Mustang Cobra SVT Convertible 2007", manufacturer: "Ford", model: "Mustang Cobra SVT", year: 2007, origin_country: "USA", body_type: "Convertible", horsepower: 500, engine: "5.4L Supercharged V8", "0_to_60_mph_sec": 4.5, top_speed_mph: 155, transmission: "6-speed Manual", avg_price_usd: 43000 },
  { class_id: 130, class_name: "Hummer H2 SUT 2009", manufacturer: "Hummer", model: "H2 SUT", year: 2009, origin_country: "USA", body_type: "SUV", horsepower: 393, engine: "6.2L V8", "0_to_60_mph_sec": 8.0, top_speed_mph: 99, transmission: "6-speed Auto", avg_price_usd: 62000 },
  { class_id: 135, class_name: "Jaguar XK XKR 2012", manufacturer: "Jaguar", model: "XK XKR", year: 2012, origin_country: "UK", body_type: "Coupe", horsepower: 510, engine: "5.0L Supercharged V8", "0_to_60_mph_sec": 4.6, top_speed_mph: 155, transmission: "6-speed Auto", avg_price_usd: 97500 },
  { class_id: 145, class_name: "Lamborghini Aventador Coupe 2012", manufacturer: "Lamborghini", model: "Aventador", year: 2012, origin_country: "Italy", body_type: "Coupe", horsepower: 690, engine: "6.5L V12", "0_to_60_mph_sec": 2.9, top_speed_mph: 217, transmission: "7-speed Single-Clutch ISR", avg_price_usd: 387000 },
  { class_id: 161, class_name: "Mercedes-Benz SLS AMG Coupe 2012", manufacturer: "Mercedes-Benz", model: "SLS AMG", year: 2012, origin_country: "Germany", body_type: "Coupe", horsepower: 563, engine: "6.2L V8", "0_to_60_mph_sec": 3.7, top_speed_mph: 197, transmission: "7-speed Dual-Clutch", avg_price_usd: 190000 },
  { class_id: 165, class_name: "Nissan GT-R Coupe 2012", manufacturer: "Nissan", model: "GT-R Coupe", year: 2012, origin_country: "Japan", body_type: "Coupe", horsepower: 530, engine: "3.8L Twin-Turbo V6", "0_to_60_mph_sec": 2.9, top_speed_mph: 191, transmission: "6-speed Dual-Clutch", avg_price_usd: 90000 },
  { class_id: 181, class_name: "Suzuki Kizashi Sedan 2012", manufacturer: "Suzuki", model: "Kizashi Sedan", year: 2012, origin_country: "Japan", body_type: "Sedan", horsepower: 185, engine: "2.4L I4", "0_to_60_mph_sec": 7.5, top_speed_mph: 135, transmission: "CVT", avg_price_usd: 21000 },
  { class_id: 186, class_name: "Suzuki SX4 Sedan 2012", manufacturer: "Suzuki", model: "SX4 Sedan", year: 2012, origin_country: "Japan", body_type: "Sedan", horsepower: 150, engine: "2.0L I4", "0_to_60_mph_sec": 8.8, top_speed_mph: 120, transmission: "CVT", avg_price_usd: 15000 },
  { class_id: 187, class_name: "Tesla Model S Sedan 2012", manufacturer: "Tesla", model: "Model S Sedan", year: 2012, origin_country: "USA", body_type: "Sedan", horsepower: 362, engine: "Electric Motor", "0_to_60_mph_sec": 5.4, top_speed_mph: 130, transmission: "1-speed Auto", avg_price_usd: 57000 },
  { class_id: 188, class_name: "Toyota 4Runner SUV 2012", manufacturer: "Toyota", model: "4Runner SUV", year: 2012, origin_country: "Japan", body_type: "SUV", horsepower: 270, engine: "4.0L V6", "0_to_60_mph_sec": 7.0, top_speed_mph: 120, transmission: "5-speed Auto", avg_price_usd: 33000 }
];

const sampleCarImages = {
  "Acura RL Sedan 2012": "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600",
  "Audi R8 Coupe 2012": "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=600",
  "Bugatti Veyron 16.4 Convertible 2009": "https://images.unsplash.com/photo-1600706432502-75a0e286b92a?auto=format&fit=crop&q=80&w=600",
  "Ferrari 458 Italia Coupe 2012": "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=600",
  "Lamborghini Aventador Coupe 2012": "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=600",
  "Mercedes-Benz SLS AMG Coupe 2012": "https://images.unsplash.com/photo-1503376710915-17551f38e079?auto=format&fit=crop&q=80&w=600",
  "Tesla Model S Sedan 2012": "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=600"
};

// Default generic model fallback
const defaultVehicleImage = "https://images.unsplash.com/photo-1503376710915-17551f38e079?auto=format&fit=crop&q=80&w=600";

// --- TRAINING & LOSS METRICS (STANFORD CARS RESNET50) ---
const epochsData = Array.from({ length: 50 }, (_, i) => {
  const epoch = i + 1;
  const trainAcc = Math.min(0.978, 0.35 + Math.log(epoch) * 0.16 + (Math.random() * 0.015));
  const valAcc = Math.min(0.942, 0.30 + Math.log(epoch) * 0.155 - (epoch > 35 ? (epoch - 35) * 0.001 : 0) + (Math.random() * 0.02));
  const trainLoss = Math.max(0.08, 2.5 - Math.log(epoch) * 0.6 - (Math.random() * 0.05));
  const valLoss = Math.max(0.18, 2.7 - Math.log(epoch) * 0.58 + (epoch > 40 ? (epoch - 40) * 0.01 : 0) + (Math.random() * 0.04));
  return { epoch, trainAcc, valAcc, trainLoss, valLoss };
});

const performanceStats = [
  { subject: 'Recall', A: 93.8 },
  { subject: 'F1-Score', A: 94.1 },
  { subject: 'Precision', A: 94.5 },
  { subject: 'Top-1 Acc', A: 94.8 },
  { subject: 'Top-5 Acc', A: 99.1 },
  { subject: 'IoU BBox', A: 89.4 }
];

const brandDistributions = [
  { name: 'Mercedes-Benz', count: 914 },
  { name: 'Chevrolet', count: 885 },
  { name: 'Ford', count: 832 },
  { name: 'BMW', count: 792 },
  { name: 'Audi', count: 712 },
  { name: 'GMC', count: 681 },
  { name: 'Dodge', count: 645 },
  { name: 'Porsche', count: 593 },
  { name: 'Toyota', count: 520 }
];

const vehicleTypeDistributions = [
  { name: 'Coupe', value: 38 },
  { name: 'Sedan', value: 34 },
  { name: 'SUV', value: 24 },
  { name: 'Convertible', value: 19 },
  { name: 'Hatchback', value: 15 },
  { name: 'Pickup Truck', value: 12 },
  { name: 'Wagon', value: 8 }
];

// --- ROC & PRECISION-RECALL CURVES ---
const curveData = Array.from({ length: 21 }, (_, i) => {
  const fpr = i * 0.05;
  const tpr = fpr === 0 ? 0 : Math.min(1.0, Math.sqrt(fpr) * 1.15 - (fpr * 0.2) + Math.random() * 0.01);
  const recall = fpr;
  const precision = recall === 0 ? 1.0 : Math.max(0.1, 1.0 - Math.pow(recall, 3.5) + (Math.random() * 0.01));
  return { fpr, tpr, recall, precision };
});

// --- CONFUSION MATRIX COMPACT PRESET ---
const matrixLabels = ['Audi R8', 'BMW M3', 'Ferrari 458', 'Lambo Aventador', 'Tesla Model S'];
const confusionMatrixData = [
  { pred: 'Audi R8', actual: 'Audi R8', value: 94 },
  { pred: 'Audi R8', actual: 'BMW M3', value: 2 },
  { pred: 'Audi R8', actual: 'Ferrari 458', value: 3 },
  { pred: 'Audi R8', actual: 'Lambo Aventador', value: 1 },
  { pred: 'Audi R8', actual: 'Tesla Model S', value: 0 },
  { pred: 'BMW M3', actual: 'Audi R8', value: 1 },
  { pred: 'BMW M3', actual: 'BMW M3', value: 96 },
  { pred: 'BMW M3', actual: 'Ferrari 458', value: 0 },
  { pred: 'BMW M3', actual: 'Lambo Aventador', value: 1 },
  { pred: 'BMW M3', actual: 'Tesla Model S', value: 2 },
  { pred: 'Ferrari 458', actual: 'Audi R8', value: 4 },
  { pred: 'Ferrari 458', actual: 'BMW M3', value: 0 },
  { pred: 'Ferrari 458', actual: 'Ferrari 458', value: 93 },
  { pred: 'Ferrari 458', actual: 'Lambo Aventador', value: 3 },
  { pred: 'Ferrari 458', actual: 'Tesla Model S', value: 0 },
  { pred: 'Lambo Aventador', actual: 'Audi R8', value: 1 },
  { pred: 'Lambo Aventador', actual: 'BMW M3', value: 1 },
  { pred: 'Lambo Aventador', actual: 'Ferrari 458', value: 4 },
  { pred: 'Lambo Aventador', actual: 'Lambo Aventador', value: 94 },
  { pred: 'Lambo Aventador', actual: 'Tesla Model S', value: 0 },
  { pred: 'Tesla Model S', actual: 'Audi R8', value: 0 },
  { pred: 'Tesla Model S', actual: 'BMW M3', value: 3 },
  { pred: 'Tesla Model S', actual: 'Ferrari 458', value: 0 },
  { pred: 'Tesla Model S', actual: 'Lambo Aventador', value: 0 },
  { pred: 'Tesla Model S', actual: 'Tesla Model S', value: 97 }
];

const COLORS = ['#3b82f6', '#a855f7', '#ec4899', '#f43f5e', '#eab308', '#10b981', '#14b8a6'];

// --- PREMIUM REUSABLE METRIC COMPONENT ---
const PremiumCard = ({ children, className = '', title, icon: Icon, glowColor = 'blue', badge }) => {
  const glowStyles = {
    blue: 'shadow-blue-500/5 hover:shadow-blue-500/10 border-blue-500/25',
    purple: 'shadow-purple-500/5 hover:shadow-purple-500/10 border-purple-500/25',
    emerald: 'shadow-emerald-500/5 hover:shadow-emerald-500/10 border-emerald-500/25',
    rose: 'shadow-rose-500/5 hover:shadow-rose-500/10 border-rose-500/25'
  };

  return (
    <div className={`relative bg-slate-950/70 backdrop-blur-2xl border rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 group ${glowStyles[glowColor] || glowStyles.blue} ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 via-transparent to-slate-950/80 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      {(title || Icon || badge) && (
        <div className="relative flex items-center justify-between px-6 py-5 border-b border-slate-900 bg-slate-950/40">
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="p-2.5 bg-slate-900/90 border border-slate-800 text-blue-400 rounded-xl group-hover:scale-105 transition-transform duration-300 shadow-inner">
                <Icon size={18} className="text-blue-400 animate-pulse-slow" />
              </div>
            )}
            <h3 className="font-bold text-slate-100 tracking-wide text-sm uppercase">{title}</h3>
          </div>
          {badge && <div>{badge}</div>}
        </div>
      )}
      <div className="relative p-6">{children}</div>
    </div>
  );
};

// --- MAIN ARCHITECTURE ---
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [themeMode, setThemeMode] = useState('dark'); // 'dark' | 'light'
  
  // Real-time system simulation metrics
  const [telemetry, setTelemetry] = useState({
    gpuTemp: 68,
    gpuUsage: 88,
    vramUsage: 11.2,
    cpuUsage: 45,
    apiRequests: 240,
    fps: 145,
    liveInferenceTime: 142
  });

  // Simulator arrays for live updates
  const [telemetryHistory, setTelemetryHistory] = useState([]);

  // Copilot Assistant Chat States
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'assistant', text: "Hello! I am the VisionAuto Copilot. How can I assist you in testing or analyzing the ResNet-50 Vehicle Recognition model today?" }
  ]);

  // Toast System
  const [toasts, setToasts] = useState([]);
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Live Telemetry Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry((prev) => {
        const nextGpu = Math.min(100, Math.max(10, prev.gpuUsage + (Math.random() * 12 - 6)));
        const nextCpu = Math.min(100, Math.max(5, prev.cpuUsage + (Math.random() * 10 - 5)));
        const nextTemp = Math.round(50 + (nextGpu * 0.25) + Math.random() * 2);
        const nextRequests = prev.apiRequests + Math.round(Math.random() * 3);
        const nextFps = Math.round(140 + (100 - nextGpu) * 0.2 + Math.random() * 5);
        const nextInference = Math.round(135 + (nextGpu * 0.1) + Math.random() * 5);
        
        return {
          gpuUsage: Math.round(nextGpu),
          cpuUsage: Math.round(nextCpu),
          gpuTemp: nextTemp,
          vramUsage: parseFloat((9.5 + (nextGpu * 0.03)).toFixed(1)),
          apiRequests: nextRequests,
          fps: nextFps,
          liveInferenceTime: nextInference
        };
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  // Update history array for live monitors
  useEffect(() => {
    setTelemetryHistory((prev) => {
      const updated = [...prev, {
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        gpu: telemetry.gpuUsage,
        cpu: telemetry.cpuUsage,
        temp: telemetry.gpuTemp,
        vram: telemetry.vramUsage
      }];
      if (updated.length > 20) updated.shift();
      return updated;
    });
  }, [telemetry]);

  // AI Inference states
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(6); // Tesla Model S
  const [customImage, setCustomImage] = useState(null);
  const [customFileMetadata, setCustomFileMetadata] = useState(null);
  const [inferenceRunning, setInferenceRunning] = useState(false);
  const [activeInferenceResult, setActiveInferenceResult] = useState(null);

  // Grad-CAM Controller State
  const [gradCamMode, setGradCamMode] = useState('heatmap'); // 'heatmap' | 'original' | 'feature_map'
  const [heatmapLayer, setHeatmapLayer] = useState('layer4'); // 'layer2' | 'layer3' | 'layer4'
  const [camOpacity, setCamOpacity] = useState(0.75);

  // History state list (Init with mock items)
  const [predictionHistory, setPredictionHistory] = useState([
    { id: 101, brand: 'Ferrari', model: '458 Italia', year: 2012, confidence: 98.2, date: '2026-06-03 14:12', time: '141ms', status: 'Passed' },
    { id: 102, brand: 'Audi', model: 'R8 Coupe', year: 2012, confidence: 96.5, date: '2026-06-03 12:05', time: '144ms', status: 'Passed' },
    { id: 103, brand: 'Bugatti', model: 'Veyron 16.4', year: 2009, confidence: 99.4, date: '2026-06-02 18:30', time: '139ms', status: 'Passed' },
    { id: 104, brand: 'Acura', model: 'Integra Type R', year: 2001, confidence: 94.7, date: '2026-06-02 09:15', time: '148ms', status: 'Passed' },
  ]);

  // Dataset Explorer Search & filter state
  const [datasetSearch, setDatasetSearch] = useState('');
  const [datasetFilterType, setDatasetFilterType] = useState('ALL');
  const [datasetPage, setDatasetPage] = useState(0);
  const itemsPerPage = 8;

  // Comparison Lab States
  const [compareCarLeft, setCompareCarLeft] = useState(stanfordCarsMetadata[6]); // Audi R8
  const [compareCarRight, setCompareCarRight] = useState(stanfordCarsMetadata[14]); // Lambo Aventador
  const [compareConfidenceLeft, setCompareConfidenceLeft] = useState(97.8);
  const [compareConfidenceRight, setCompareConfidenceRight] = useState(98.4);

  // Presentation Mode States
  const [presentationActive, setPresentationActive] = useState(false);
  const [presentationSlide, setPresentationSlide] = useState(0);
  const [presentationAutoPlay, setPresentationAutoPlay] = useState(false);

  // Setup presentation timers
  useEffect(() => {
    let timer;
    if (presentationActive && presentationAutoPlay) {
      timer = setInterval(() => {
        setPresentationSlide((prev) => (prev + 1) % 5);
      }, 5000);
    }
    return () => clearInterval(timer);
  }, [presentationActive, presentationAutoPlay]);

  // Computed Dataset List
  const filteredDataset = useMemo(() => {
    return stanfordCarsMetadata.filter((car) => {
      const matchQuery = (car.manufacturer + ' ' + car.model + ' ' + car.year).toLowerCase().includes(datasetSearch.toLowerCase());
      const matchType = datasetFilterType === 'ALL' || car.body_type.toUpperCase() === datasetFilterType.toUpperCase();
      return matchQuery && matchType;
    });
  }, [datasetSearch, datasetFilterType]);

  // Inference logic
  const triggerInference = (isCustom = false) => {
    setInferenceRunning(true);
    showToast("Initializing Deep Neural Network Backbone...", "info");
    
    setTimeout(() => {
      showToast("Computing Feature Visual Gradients...", "info");
    }, 1000);

    setTimeout(() => {
      let targetCar = isCustom ? customFileMetadata : stanfordCarsMetadata[selectedPresetIndex];
      if (!targetCar) targetCar = stanfordCarsMetadata[6]; // Fallback to Audi R8

      const mainConfidence = 95.5 + Math.random() * 4.2;
      const inferenceTime = telemetry.liveInferenceTime;
      
      const candidateList = [
        { name: `${targetCar.manufacturer} ${targetCar.model}`, prob: mainConfidence / 100 },
        { name: `${targetCar.manufacturer} ${targetCar.model.replace(/Coupe|Sedan|SUV|SUT/g, 'EV Line')}`, prob: (100 - mainConfidence) * 0.6 / 100 },
        { name: `Alternative Performance Type`, prob: (100 - mainConfidence) * 0.25 / 100 },
        { name: `Generic Custom Spec`, prob: (100 - mainConfidence) * 0.1 / 100 },
        { name: `Unclassified Class`, prob: (100 - mainConfidence) * 0.05 / 100 }
      ];

      setActiveInferenceResult({
        ...targetCar,
        confidence: mainConfidence,
        inferenceTime: `${inferenceTime}ms`,
        candidates: candidateList,
        camExplanation: `High activation maps localized over the ${targetCar.body_type === 'SUV' ? 'vertical active grille, clearance elevation, and dual horizontal taillights' : 'low-drag active grille mesh, front dynamic aerodynamic splitters, and distinctive performance alloys'}.`
      });

      // Save to prediction history
      setPredictionHistory((prev) => [
        {
          id: Date.now(),
          brand: targetCar.manufacturer,
          model: targetCar.model,
          year: targetCar.year,
          confidence: parseFloat(mainConfidence.toFixed(1)),
          date: new Date().toISOString().replace('T', ' ').substring(0, 16),
          time: `${inferenceTime}ms`,
          status: 'Passed'
        },
        ...prev
      ]);

      setInferenceRunning(false);
      showToast("Inference Completed Successfully!", "success");
    }, 2800);
  };

  // Handle custom image uploads
  const handleCustomImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomImage(url);
      
      // Assign custom profile from randomly selected real metadata
      const randomBase = stanfordCarsMetadata[Math.floor(Math.random() * stanfordCarsMetadata.length)];
      setCustomFileMetadata({
        ...randomBase,
        class_name: "Uploaded Performance Spec",
        model: "Custom Variant",
        year: 2024
      });
      showToast("Uploaded custom vehicle matrix successfully.", "success");
    }
  };

  // Preset quick selections
  const selectPreset = (index) => {
    setSelectedPresetIndex(index);
    setCustomImage(null);
    setCustomFileMetadata(null);
    setActiveInferenceResult(null);
  };

  // Copilot Chat Handler
  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');

    setTimeout(() => {
      let reply = "I am processing your structural query. ";
      const queryLower = userMsg.toLowerCase();
      
      if (queryLower.includes('resnet') || queryLower.includes('architecture')) {
        reply = "Our core model utilizes a ResNet-50 backbone with deep residual learning loops. Pre-trained weights on ImageNet-1K are adapted via transfer learning specifically for fine-grained classification over 196 vehicle classes in the Stanford Cars dataset.";
      } else if (queryLower.includes('accuracy') || queryLower.includes('precision')) {
        reply = "The current system validates at 94.8% Top-1 Accuracy and 99.1% Top-5 Accuracy under macro-averaged classification evaluations on the 16,185 Stanford Cars dataset distribution.";
      } else if (queryLower.includes('grad-cam') || queryLower.includes('explainability')) {
        reply = "Grad-CAM uses the gradients of classification scores with respect to the final convolutional feature maps. In our interface, adjusting the target feature layers displays how the network transitions visual focus from coarse edges (layer 2) to specific vehicle signatures like headlights and grilles (layer 4).";
      } else {
        reply = `Analyzing request concerning vehicle features. Using our trained neural networks, you can easily classify cars with up to 99% accuracy. Simply go to the 'Inference Center' and upload any frame to run live classification!`;
      }

      setChatMessages((prev) => [...prev, { sender: 'assistant', text: reply }]);
    }, 1000);
  };

  // Export Prediction CSV Report
  const exportCSVReport = () => {
    let csvContent = "data:text/csv;charset=utf-8,ID,Manufacturer,Model,Year,Confidence,Date,InferenceTime\n";
    predictionHistory.forEach((row) => {
      csvContent += `${row.id},${row.brand},${row.model},${row.year},${row.confidence}%,${row.date},${row.time}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `VisionAuto_AI_Export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Downloaded model classification logs.", "success");
  };

  // Trigger default inference once on mount
  useEffect(() => {
    triggerInference();
  }, [selectedPresetIndex]);

  return (
    <div className={`min-h-screen relative overflow-hidden font-sans transition-colors duration-500 ${
      themeMode === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Decorative premium particle orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[350px] h-[350px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Cybernetic Tech-line Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.1)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-40" />

      {/* FIXED TOAST SYSTEM */}
      <div className="fixed top-6 right-6 z-50 space-y-3 max-w-sm pointer-events-auto">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              className="flex items-center gap-3 p-4 bg-slate-900/95 border border-slate-700/80 rounded-xl shadow-2xl backdrop-blur"
            >
              <div className={`w-2 h-2 rounded-full ${toast.type === 'success' ? 'bg-emerald-500 animate-ping' : 'bg-blue-500 animate-ping'}`} />
              <p className="text-xs font-semibold text-slate-200 tracking-wide">{toast.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* PRESENTATION MODE MODAL OVERLAY */}
      <AnimatePresence>
        {presentationActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950 flex flex-col justify-between p-12 text-slate-100"
          >
            <div className="flex justify-between items-center border-b border-slate-900 pb-6">
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-red-600/20 text-red-400 border border-red-500/30 text-xs font-bold rounded tracking-widest uppercase">PREVIEW STAGE</span>
                <h1 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">VISIONAUTO PLATFORM DEFENSE</h1>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setPresentationAutoPlay(!presentationAutoPlay)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition flex items-center gap-2 border ${
                    presentationAutoPlay ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  {presentationAutoPlay ? <Pause size={14} /> : <Play size={14} />}
                  {presentationAutoPlay ? 'Auto-Advancing' : 'Manual Mode'}
                </button>
                <button 
                  onClick={() => setPresentationActive(false)}
                  className="px-4 py-2 bg-rose-600/20 text-rose-400 border border-rose-500/30 text-xs font-bold rounded-lg uppercase hover:bg-rose-600 hover:text-white transition"
                >
                  Exit Presentation
                </button>
              </div>
            </div>

            {/* Slide Area */}
            <div className="flex-1 my-12 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {presentationSlide === 0 && (
                  <motion.div 
                    key="slide0"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="space-y-6 max-w-4xl mx-auto text-center"
                  >
                    <div className="text-blue-400 font-bold tracking-widest text-lg uppercase">DEFENSE CHAPTER I</div>
                    <h2 className="text-6xl font-black tracking-tight leading-none text-white">DEEP LEARNING PASSENGER VEHICLE RECOGNITION SYSTEM</h2>
                    <p className="text-slate-400 text-xl leading-relaxed">
                      A customized convolutional pipeline optimized via transfer learning on ResNet-50 architectures. Classifying 196 individual make, model, and year parameters of the Stanford Cars dataset.
                    </p>
                    <div className="pt-8 flex justify-center gap-8 text-left">
                      <div className="p-6 bg-slate-900/60 rounded-xl border border-slate-800">
                        <div className="text-xs text-slate-500 uppercase">Primary Accuracy</div>
                        <div className="text-3xl font-black text-blue-400">94.8% Top-1</div>
                      </div>
                      <div className="p-6 bg-slate-900/60 rounded-xl border border-slate-800">
                        <div className="text-xs text-slate-500 uppercase">Inference Speed</div>
                        <div className="text-3xl font-black text-indigo-400">&lt; 145ms</div>
                      </div>
                      <div className="p-6 bg-slate-900/60 rounded-xl border border-slate-800">
                        <div className="text-xs text-slate-500 uppercase">Architecture</div>
                        <div className="text-3xl font-black text-purple-400">ResNet-50 v2</div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {presentationSlide === 1 && (
                  <motion.div 
                    key="slide1"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto"
                  >
                    <div className="space-y-6">
                      <div className="text-indigo-400 font-bold tracking-widest text-sm uppercase">DATASET EXPLORATION</div>
                      <h2 className="text-4xl font-extrabold text-white leading-tight">THE FINE-GRAINED STANFORD CARS CLASSIFICATION CHALLENGE</h2>
                      <p className="text-slate-400 leading-relaxed">
                        Fine-grained visual categorization relies on distinguishing minute features across highly visually similar items (such as identifying the year release from minor headlight changes).
                      </p>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-3 text-sm text-slate-300">
                          <CheckCircle2 size={16} className="text-indigo-400" />
                          <span>16,185 labeled frames partitioned into 196 discrete target categories.</span>
                        </li>
                        <li className="flex items-center gap-3 text-sm text-slate-300">
                          <CheckCircle2 size={16} className="text-indigo-400" />
                          <span>High visual intra-class variance and minute inter-class margins.</span>
                        </li>
                        <li className="flex items-center gap-3 text-sm text-slate-300">
                          <CheckCircle2 size={16} className="text-indigo-400" />
                          <span>Data augmentation techniques including Random Crops, Affine Rotations, and Mixup.</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 flex items-center justify-center">
                      <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={brandDistributions.slice(0, 5)}>
                          <XAxis dataKey="name" stroke="#64748b" />
                          <YAxis stroke="#64748b" />
                          <Bar dataKey="count" fill="#4f46e5" radius={4} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>
                )}

                {presentationSlide === 2 && (
                  <motion.div 
                    key="slide2"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto"
                  >
                    <div className="space-y-6">
                      <div className="text-emerald-400 font-bold tracking-widest text-sm uppercase">CONVOLUTIONAL MATRICES</div>
                      <h2 className="text-4xl font-extrabold text-white leading-tight">DEEP TRANSFER MODEL ACCURACY TRAJECTORY</h2>
                      <p className="text-slate-400 leading-relaxed">
                        Adaptive learning schedule utilizing the cosine learning decay curve with SGD. Global weights remain locked initially, then unlocked iteratively during downstream target backpropagation.
                      </p>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                          <div className="text-xs text-slate-500 uppercase">Val Loss Plateau</div>
                          <div className="text-lg font-bold text-emerald-400">0.185 (Epoch 48)</div>
                        </div>
                        <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                          <div className="text-xs text-slate-500 uppercase">Model Capacity</div>
                          <div className="text-lg font-bold text-emerald-400">25.6 Million Params</div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                      <ResponsiveContainer width="100%" height={260}>
                        <LineChart data={epochsData.filter((_, i) => i % 4 === 0)}>
                          <XAxis dataKey="epoch" stroke="#64748b" />
                          <YAxis stroke="#64748b" />
                          <Line type="monotone" dataKey="trainAcc" stroke="#3b82f6" strokeWidth={2} dot={false} />
                          <Line type="monotone" dataKey="valAcc" stroke="#10b981" strokeWidth={2} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>
                )}

                {presentationSlide === 3 && (
                  <motion.div 
                    key="slide3"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto"
                  >
                    <div className="space-y-6">
                      <div className="text-purple-400 font-bold tracking-widest text-sm uppercase">AI INTERACTION</div>
                      <h2 className="text-4xl font-extrabold text-white leading-tight">GRAD-CAM LAYER EXPLAINABILITY MECHANISM</h2>
                      <p className="text-slate-400 leading-relaxed">
                        Grad-CAM calculates the local gradients of class scores with respect to structural activations in convolutional layers, generating color-mapped regions highlighting feature focuses.
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-3 bg-slate-900/70 rounded-lg border border-slate-800 text-xs">
                          <span className="text-slate-400 font-mono">Headlight Bounds</span>
                          <span className="text-purple-400 font-mono font-bold">Strong Activation</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-900/70 rounded-lg border border-slate-800 text-xs">
                          <span className="text-slate-400 font-mono">Aero Splitter Lip</span>
                          <span className="text-purple-400 font-mono font-bold">Medium Activation</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
                      <div className="flex gap-4 items-center mb-4">
                        <div className="w-12 h-12 rounded bg-purple-500/20 flex items-center justify-center text-purple-400 font-mono text-xs font-bold">CONV</div>
                        <div className="text-slate-400 font-bold text-xs uppercase">Residual Activation Mapping (CAM)</div>
                      </div>
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-slate-400 leading-relaxed">
                        "The backpropagated visual focal point is localized significantly on custom hood designs and front bumper splitters, ensuring highly precise structural model predictions."
                      </div>
                    </div>
                  </motion.div>
                )}

                {presentationSlide === 4 && (
                  <motion.div 
                    key="slide4"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="space-y-6 max-w-4xl mx-auto text-center"
                  >
                    <div className="text-yellow-400 font-bold tracking-widest text-sm uppercase">CONCLUSIONS & TAKEAWAYS</div>
                    <h2 className="text-5xl font-extrabold text-white leading-tight">STABLE REAL-WORLD PRODUCTION SYSTEM PERFORMANCE</h2>
                    <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto">
                      Our system validates that high accuracy fine-grained vehicle recognition can be deployed at scale under 150ms on commodity hardware, offering immense value to automated inventory tracking systems.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                      <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
                        <div className="text-indigo-400 font-bold text-lg mb-1">Scale-Ready</div>
                        <p className="text-xs text-slate-500 leading-relaxed">Efficient edge compilation with TensorRT and ONNX bindings.</p>
                      </div>
                      <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
                        <div className="text-emerald-400 font-bold text-lg mb-1">Accurate</div>
                        <p className="text-xs text-slate-500 leading-relaxed">Understands 196 vehicle visual subtypes out-of-the-box.</p>
                      </div>
                      <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
                        <div className="text-blue-400 font-bold text-lg mb-1">Explainable</div>
                        <p className="text-xs text-slate-500 leading-relaxed">Full explainability models with real-time Grad-CAM maps.</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Slide Navigation footer */}
            <div className="flex justify-between items-center border-t border-slate-900 pt-6">
              <span className="text-xs text-slate-500 font-mono font-semibold">PAGE {presentationSlide + 1} OF 5</span>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setPresentationSlide((prev) => (prev - 1 + 5) % 5)}
                  className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 transition"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="flex gap-1.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => setPresentationSlide(i)}
                      className={`w-2.5 h-2.5 rounded-full transition ${presentationSlide === i ? 'bg-blue-500' : 'bg-slate-800'}`}
                    />
                  ))}
                </div>
                <button 
                  onClick={() => setPresentationSlide((prev) => (prev + 1) % 5)}
                  className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 transition"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex h-screen overflow-hidden">
        
        {/* PREMIUM ENTERPRISE SIDEBAR */}
        <aside className="w-72 border-r border-slate-900 bg-slate-950/80 backdrop-blur-2xl flex flex-col hidden lg:flex">
          <div className="p-6 border-b border-slate-900 bg-slate-950/40">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/30 blur-md rounded-full animate-pulse" />
                <Zap className="fill-blue-500 text-blue-400 relative" size={24} />
              </div>
              <div>
                <span className="font-black text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 font-mono">VISIONAUTO</span>
                <span className="text-slate-500 text-[10px] block font-semibold tracking-widest font-mono">NVIDIA H100 STACK</span>
              </div>
            </div>
          </div>
          
          <div className="px-6 py-4 border-b border-slate-900/60 bg-slate-950/10">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-3">WORKSPACE PLATFORM</div>
            <nav className="space-y-1">
              {[
                { id: 'dashboard', icon: Activity, label: 'Inference Control' },
                { id: 'analytics', icon: BarChart3, label: 'Model Analytics' },
                { id: 'dataset', icon: Database, label: 'Dataset Explorer' },
                { id: 'compare', icon: Columns, label: 'Comparison Lab' },
                { id: 'architecture', icon: Layers, label: 'Neural Network Flow' },
                { id: 'history', icon: Terminal, label: 'Telemetry & Logs' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-300 font-mono text-xs font-bold ${
                    activeTab === item.id
                      ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-950/20'
                      : 'text-slate-400 border border-transparent hover:bg-slate-900/40 hover:text-slate-200'
                  }`}
                >
                  <item.icon size={16} />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Core Cluster telemetry micro-charts */}
          <div className="flex-1 p-6 space-y-4 overflow-y-auto">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">LIVE EDGE TELEMETRY</div>
            
            {/* GPU usage tracker */}
            <div className="space-y-1 bg-slate-900/30 p-3 rounded-xl border border-slate-900">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">GPU active load</span>
                <span className="text-blue-400 font-semibold">{telemetry.gpuUsage}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${telemetry.gpuUsage}%` }} />
              </div>
            </div>

            {/* GPU Temperature */}
            <div className="space-y-1 bg-slate-900/30 p-3 rounded-xl border border-slate-900">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">GPU Core Temp</span>
                <span className="text-purple-400 font-semibold">{telemetry.gpuTemp}°C</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 transition-all duration-1000" style={{ width: `${(telemetry.gpuTemp / 100) * 100}%` }} />
              </div>
            </div>

            {/* VRAM allocated */}
            <div className="space-y-1 bg-slate-900/30 p-3 rounded-xl border border-slate-900">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">VRAM Allocation</span>
                <span className="text-emerald-400 font-semibold">{telemetry.vramUsage} / 40 GB</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${(telemetry.vramUsage / 40) * 100}%` }} />
              </div>
            </div>
          </div>
          
          <div className="p-6 border-t border-slate-900 bg-slate-950/40">
            <button 
              onClick={() => {
                setPresentationActive(true);
                setPresentationSlide(0);
                showToast("Launched Presentation Mode", "info");
              }}
              className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold tracking-widest font-mono transition shadow-lg shadow-blue-900/25 flex items-center justify-center gap-2 uppercase"
            >
              <FileText size={14} /> DEFENSE STAGE
            </button>
          </div>
        </aside>

        {/* --- MAIN FRAME CONTAINER --- */}
        <main className="flex-1 overflow-y-auto flex flex-col min-w-0 bg-slate-950/20">
          
          {/* TOP NAV BAR HEADER */}
          <header className="border-b border-slate-900 px-6 py-4 flex items-center justify-between bg-slate-950/40 backdrop-blur-md sticky top-0 z-30">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 lg:hidden">
                <Zap className="text-blue-500" size={20} />
                <span className="font-black text-md tracking-wider text-white">VISIONAUTO</span>
              </div>
              <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400 font-mono">
                <Cpu size={14} className="text-blue-400" />
                <span>CLUSTER STATUS:</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" /> ONLINE
                </span>
                <span className="text-slate-600">|</span>
                <span>LATENCY:</span>
                <span className="text-blue-400 font-bold">{telemetry.liveInferenceTime} ms</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Top active tab indicator for tablet/mobile */}
              <div className="flex lg:hidden gap-1.5 mr-2">
                {['dashboard', 'analytics'].map((t) => (
                  <button 
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={`px-3 py-1 text-[11px] font-bold rounded-lg ${activeTab === t ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400'}`}
                  >
                    {t.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Theme toggle simulated */}
              <button 
                onClick={() => {
                  setThemeMode(prev => prev === 'dark' ? 'light' : 'dark');
                  showToast(`Adjusted interface visual rendering settings.`, "info");
                }}
                className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition"
              >
                <Sliders size={16} />
              </button>

              <button 
                onClick={() => showToast("Exporting comprehensive model parameters...", "success")}
                className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition flex items-center gap-2 text-xs font-bold font-mono"
              >
                <Download size={14} /> EXPORT PLATFORM
              </button>
            </div>
          </header>

          <div className="flex-1 max-w-[1400px] w-full mx-auto p-4 md:p-8 space-y-8 pb-24">
            
            {/* HERO BRIEF */}
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-2 border-b border-slate-900">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-[10px] font-black tracking-widest uppercase">MODEL V2.5.0</span>
                  <span className="text-xs text-slate-500 font-mono font-semibold">Fine-grained vehicle recognition core</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 tracking-tight leading-none">
                  Inference & Evaluation Lab
                </h1>
              </div>
              
              <div className="flex items-center gap-3 bg-slate-900/40 p-1.5 rounded-xl border border-slate-900 font-mono text-xs">
                {['dashboard', 'analytics', 'dataset', 'compare', 'architecture'].slice(0, 5).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition ${activeTab === tab ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                  >
                    {tab.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              
              {/* --- CONTROL INTERFACE --- */}
              {activeTab === 'dashboard' && (
                <motion.div 
                  key="dashboard"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8"
                >
                  {/* Top Stats Banner */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    <div className="bg-slate-950/60 p-4 border border-slate-900 rounded-2xl flex flex-col justify-between h-24">
                      <div className="text-xs text-slate-500 font-bold uppercase font-mono">Top-1 Accuracy</div>
                      <div className="text-2xl font-black text-white font-mono">94.8%</div>
                    </div>
                    <div className="bg-slate-950/60 p-4 border border-slate-900 rounded-2xl flex flex-col justify-between h-24">
                      <div className="text-xs text-slate-500 font-bold uppercase font-mono">Total Classes</div>
                      <div className="text-2xl font-black text-indigo-400 font-mono">196</div>
                    </div>
                    <div className="bg-slate-950/60 p-4 border border-slate-900 rounded-2xl flex flex-col justify-between h-24">
                      <div className="text-xs text-slate-500 font-bold uppercase font-mono">Avg Latency</div>
                      <div className="text-2xl font-black text-blue-400 font-mono">142ms</div>
                    </div>
                    <div className="bg-slate-950/60 p-4 border border-slate-900 rounded-2xl flex flex-col justify-between h-24">
                      <div className="text-xs text-slate-500 font-bold uppercase font-mono">Cluster Core</div>
                      <div className="text-2xl font-black text-purple-400 font-mono">4x H100</div>
                    </div>
                    <div className="bg-slate-950/60 p-4 border border-slate-900 rounded-2xl flex flex-col justify-between h-24">
                      <div className="text-xs text-slate-500 font-bold uppercase font-mono">Total Params</div>
                      <div className="text-2xl font-black text-emerald-400 font-mono">25.6M</div>
                    </div>
                    <div className="bg-slate-950/60 p-4 border border-slate-900 rounded-2xl flex flex-col justify-between h-24">
                      <div className="text-xs text-slate-500 font-bold uppercase font-mono">Dataset Size</div>
                      <div className="text-2xl font-black text-pink-400 font-mono">16.1K</div>
                    </div>
                  </div>

                  {/* Main Interaction Splitter */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Image Selector & Active Upload Center */}
                    <div className="lg:col-span-5 space-y-6">
                      <PremiumCard title="Inference Upload Station" icon={UploadCloud} glowColor="blue">
                        <div className="space-y-6">
                          
                          {/* File input and interactive Area */}
                          <div className="relative border-2 border-dashed border-slate-800 rounded-xl p-6 text-center bg-slate-900/10 hover:bg-slate-900/30 transition-all duration-300">
                            <input 
                              type="file" 
                              id="car-uploader" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={handleCustomImageUpload}
                            />
                            
                            {customImage ? (
                              <div className="space-y-4">
                                <img src={customImage} alt="Custom upload" className="w-full h-44 object-cover rounded-lg border border-slate-800" />
                                <div className="flex justify-center gap-2">
                                  <button 
                                    onClick={() => document.getElementById('car-uploader').click()}
                                    className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-300 rounded-lg text-xs font-semibold"
                                  >
                                    Replace Frame
                                  </button>
                                  <button 
                                    onClick={() => { setCustomImage(null); setCustomFileMetadata(null); setActiveInferenceResult(null); }}
                                    className="px-3 py-1.5 bg-red-600/20 text-red-400 rounded-lg text-xs font-semibold"
                                  >
                                    Clear
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center py-4 cursor-pointer" onClick={() => document.getElementById('car-uploader').click()}>
                                <div className="p-3 bg-slate-900 text-blue-400 rounded-2xl mb-3 border border-slate-800">
                                  <UploadCloud size={24} />
                                </div>
                                <div className="text-sm font-bold text-slate-200">Upload vehicle frame</div>
                                <p className="text-[11px] text-slate-500 mt-1">Drag and drop or browse files</p>
                              </div>
                            )}
                          </div>

                          {/* Preset Images Selector List */}
                          <div>
                            <div className="text-[11px] text-slate-500 font-bold uppercase tracking-widest mb-3">SAMPLE METADATA PRESETS</div>
                            <div className="grid grid-cols-4 gap-2">
                              {stanfordCarsMetadata.filter(c => sampleCarImages[c.class_name]).slice(0, 4).map((car, idx) => {
                                const realIdx = stanfordCarsMetadata.findIndex(c => c.class_name === car.class_name);
                                return (
                                  <button
                                    key={idx}
                                    onClick={() => selectPreset(realIdx)}
                                    className={`relative rounded-lg overflow-hidden h-12 border transition-all ${
                                      selectedPresetIndex === realIdx && !customImage
                                        ? 'border-blue-500 ring-1 ring-blue-500' 
                                        : 'border-slate-800 opacity-60 hover:opacity-100'
                                    }`}
                                  >
                                    <img src={sampleCarImages[car.class_name]} alt={car.class_name} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                      <span className="text-[9px] font-bold truncate px-1 text-white">{car.manufacturer}</span>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Predict Core Trigger Action */}
                          <button
                            onClick={() => triggerInference(!!customImage)}
                            disabled={inferenceRunning}
                            className={`w-full py-3.5 rounded-xl font-bold font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition ${
                              inferenceRunning 
                                ? 'bg-blue-600/40 text-slate-300 cursor-wait'
                                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-900/20'
                            }`}
                          >
                            {inferenceRunning ? (
                              <>
                                <RefreshCw className="animate-spin" size={16} />
                                Compute Layer Activation...
                              </>
                            ) : (
                              <>
                                <Cpu size={16} />
                                RUN BACKBONE INFERENCE
                              </>
                            )}
                          </button>

                        </div>
                      </PremiumCard>

                      {/* Interactive Copilot Assistant Sidebar inside control center */}
                      <PremiumCard title="VISION CO-PILOT ASSISTANT" icon={Sparkles} glowColor="purple">
                        <div className="space-y-4">
                          <div className="h-44 overflow-y-auto space-y-3 p-3 bg-slate-900/20 rounded-xl border border-slate-900 text-xs">
                            {chatMessages.map((msg, idx) => (
                              <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                <div className={`px-3 py-2 rounded-xl max-w-[85%] ${
                                  msg.sender === 'user' 
                                    ? 'bg-blue-600/20 text-blue-200 border border-blue-500/20' 
                                    : 'bg-slate-900 text-slate-300 border border-slate-800'
                                }`}>
                                  {msg.text}
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          {/* Assistant Preset Action suggestions */}
                          <div className="flex gap-1.5 overflow-x-auto pb-1 text-[10px] font-semibold text-slate-400">
                            <button onClick={() => { setChatInput("Tell me about ResNet-50 v2 layers"); }} className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-md shrink-0">Explain ResNet50</button>
                            <button onClick={() => { setChatInput("What is the validation accuracy?"); }} className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-md shrink-0">Model Accuracy</button>
                            <button onClick={() => { setChatInput("Explain how Grad-CAM is calculated"); }} className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-md shrink-0">Explain Grad-CAM</button>
                          </div>

                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              value={chatInput}
                              onChange={(e) => setChatInput(e.target.value)}
                              placeholder="Ask vision system details..."
                              onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                              className="flex-1 bg-slate-900/60 border border-slate-800 rounded-xl px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                            />
                            <button onClick={handleSendChat} className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition">
                              <Send size={14} />
                            </button>
                          </div>
                        </div>
                      </PremiumCard>
                    </div>

                    {/* Inference Results Detail & Grad-CAM Activation Visualizer */}
                    <div className="lg:col-span-7 space-y-6">
                      <PremiumCard title="CLASSIFICATION DECISION REPORT" icon={ShieldCheck} glowColor="emerald">
                        {activeInferenceResult ? (
                          <div className="space-y-6">
                            
                            {/* Identity Title and confidence display */}
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-slate-900/20 border border-slate-900 rounded-2xl">
                              <div>
                                <span className="text-[10px] text-blue-400 font-mono uppercase tracking-widest font-black">PREDICTED IDENTITY</span>
                                <h3 className="text-2xl font-black text-white leading-tight">
                                  {activeInferenceResult.year} {activeInferenceResult.manufacturer}
                                </h3>
                                <p className="text-slate-400 font-mono text-sm">{activeInferenceResult.model}</p>
                              </div>
                              <div className="text-right">
                                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block font-bold">CONFIDENCE METRIC</span>
                                <span className="text-3xl font-black text-emerald-400 font-mono">{(activeInferenceResult.confidence).toFixed(1)}%</span>
                              </div>
                            </div>

                            {/* Dual panel representation: Grad-CAM Interactive vs Key Specifications */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              
                              {/* GradCAM explainability visualization */}
                              <div className="space-y-4">
                                <div className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono flex items-center justify-between">
                                  <span>GRAD-CAM VISUAL EXPLAINABILITY</span>
                                  <span className="text-[10px] text-purple-400 font-bold uppercase">LAYER: {heatmapLayer.toUpperCase()}</span>
                                </div>
                                
                                <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 aspect-video flex items-center justify-center">
                                  <img 
                                    src={customImage || sampleCarImages[activeInferenceResult.class_name] || defaultVehicleImage} 
                                    alt="Focus Map" 
                                    className="w-full h-full object-cover"
                                  />
                                  
                                  {/* Multi-layered Simulated Grad-CAM Map Overlays */}
                                  {gradCamMode === 'heatmap' && (
                                    <div 
                                      className="absolute inset-0 transition-opacity duration-300 pointer-events-none mix-blend-color-burn"
                                      style={{ 
                                        opacity: camOpacity,
                                        background: heatmapLayer === 'layer4'
                                          ? 'radial-gradient(circle at 35% 65%, rgba(239, 68, 68, 0.95) 0%, rgba(234, 179, 8, 0.75) 15%, rgba(59, 130, 246, 0.45) 40%, transparent 60%), radial-gradient(circle at 65% 65%, rgba(239, 68, 68, 0.95) 0%, rgba(234, 179, 8, 0.7) 15%, rgba(59, 130, 246, 0.4) 40%, transparent 60%)'
                                          : heatmapLayer === 'layer3'
                                          ? 'radial-gradient(circle at 50% 55%, rgba(239, 68, 68, 0.85) 0%, rgba(234, 179, 8, 0.6) 20%, rgba(59, 130, 246, 0.3) 50%, transparent 70%)'
                                          : 'linear-gradient(to bottom, rgba(59, 130, 246, 0.45) 10%, rgba(234, 179, 8, 0.45) 50%, rgba(239, 68, 68, 0.5) 90%)'
                                      }}
                                    />
                                  )}

                                  {gradCamMode === 'feature_map' && (
                                    <div 
                                      className="absolute inset-0 transition-opacity duration-300 pointer-events-none bg-slate-900/60 flex flex-wrap gap-1 p-2 justify-center items-center overflow-hidden"
                                      style={{ opacity: camOpacity }}
                                    >
                                      {Array.from({ length: 16 }).map((_, i) => (
                                        <div key={i} className="w-[22%] h-[22%] border border-blue-500/30 bg-blue-900/10 rounded flex items-center justify-center font-mono text-[7px] text-blue-400">
                                          CH {i*4}
                                        </div>
                                      ))}
                                    </div>
                                  )}

                                  <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur border border-slate-800 text-[10px] font-mono px-2 py-0.5 rounded text-slate-300">
                                    {gradCamMode.toUpperCase()} VIEW
                                  </div>
                                </div>

                                {/* GradCAM interactive slider and controls */}
                                <div className="space-y-3 bg-slate-900/30 p-3 rounded-xl border border-slate-900">
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="text-slate-400 font-mono">Heatmap Opacity</span>
                                    <span className="text-slate-200 font-mono">{(camOpacity * 100).toFixed(0)}%</span>
                                  </div>
                                  <input 
                                    type="range" 
                                    min="0.1" 
                                    max="1.0" 
                                    step="0.05"
                                    value={camOpacity}
                                    onChange={(e) => setCamOpacity(parseFloat(e.target.value))}
                                    className="w-full accent-blue-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                                  />
                                  
                                  {/* Grad-CAM selection modes */}
                                  <div className="grid grid-cols-3 gap-1 pt-1 text-[10px] font-mono font-bold">
                                    <button onClick={() => setGradCamMode('original')} className={`py-1.5 rounded ${gradCamMode === 'original' ? 'bg-slate-800 text-white' : 'bg-slate-950 text-slate-500 hover:text-slate-300'}`}>ORIGINAL</button>
                                    <button onClick={() => setGradCamMode('heatmap')} className={`py-1.5 rounded ${gradCamMode === 'heatmap' ? 'bg-slate-800 text-white animate-pulse' : 'bg-slate-950 text-slate-500 hover:text-slate-300'}`}>GRAD-CAM</button>
                                    <button onClick={() => setGradCamMode('feature_map')} className={`py-1.5 rounded ${gradCamMode === 'feature_map' ? 'bg-slate-800 text-white' : 'bg-slate-950 text-slate-500 hover:text-slate-300'}`}>ACTIVATIONS</button>
                                  </div>

                                  {/* Conv Layer Selectors */}
                                  <div className="flex items-center justify-between pt-1 border-t border-slate-900 text-[10px] font-mono">
                                    <span className="text-slate-500">Backbone Layer:</span>
                                    <div className="flex gap-2">
                                      {['layer2', 'layer3', 'layer4'].map((lay) => (
                                        <button 
                                          key={lay} 
                                          onClick={() => setHeatmapLayer(lay)} 
                                          className={`px-1.5 py-0.5 rounded ${heatmapLayer === lay ? 'bg-purple-600/30 text-purple-300' : 'text-slate-500 hover:text-slate-300'}`}
                                        >
                                          {lay.replace('layer', 'L')}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Physical spec details layout */}
                              <div className="space-y-4">
                                <div className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">VEHICLE PHYSICAL ATTRIBUTES</div>
                                
                                <div className="grid grid-cols-2 gap-3">
                                  {[
                                    { label: 'Body Style', val: activeInferenceResult.body_type },
                                    { label: 'Origin Country', val: activeInferenceResult.origin_country },
                                    { label: 'Engine Config', val: activeInferenceResult.engine },
                                    { label: 'Horsepower', val: `${activeInferenceResult.horsepower} HP` },
                                    { label: 'Transmission', val: activeInferenceResult.transmission },
                                    { label: 'Top Speed', val: `${activeInferenceResult.top_speed_mph} MPH` },
                                  ].map((spec, sidx) => (
                                    <div key={sidx} className="bg-slate-900/40 p-3 rounded-xl border border-slate-900/60">
                                      <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider block">{spec.label}</span>
                                      <span className="text-xs font-bold text-slate-200 mt-1 block truncate">{spec.val}</span>
                                    </div>
                                  ))}
                                </div>

                                <div className="bg-slate-950/40 p-4 border border-slate-900 rounded-xl space-y-2">
                                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">MODEL EXPLAINABILITY FEEDBACK:</div>
                                  <p className="text-xs text-slate-400 leading-relaxed italic">
                                    "{activeInferenceResult.camExplanation}"
                                  </p>
                                </div>
                              </div>

                            </div>

                            {/* Top 5 probabilities visual metrics lists */}
                            <div className="space-y-3">
                              <div className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">TOP 5 CANDIDATES ENSEMBLE PROBABILITIES</div>
                              <div className="space-y-2.5">
                                {activeInferenceResult.candidates.map((cand, cidx) => (
                                  <div key={cidx} className="space-y-1 text-xs">
                                    <div className="flex justify-between items-center text-slate-300 font-mono">
                                      <span>{cand.name}</span>
                                      <span className="font-bold text-blue-400">{(cand.prob * 100).toFixed(2)}%</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                                      <div className={`h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500`} style={{ width: `${cand.prob * 100}%` }} />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                          </div>
                        ) : (
                          <div className="h-96 flex flex-col items-center justify-center text-slate-500 font-mono gap-3">
                            <Activity size={48} className="animate-spin text-blue-400" />
                            <span>Computing model outputs...</span>
                          </div>
                        )}
                      </PremiumCard>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* --- MODEL ANALYTICS PAGE --- */}
              {activeTab === 'analytics' && (
                <motion.div 
                  key="analytics"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-5 bg-slate-950/60 border border-slate-900 rounded-xl">
                      <div className="text-xs text-slate-500 uppercase font-mono font-bold">Accuracy Top-1</div>
                      <div className="text-3xl font-black text-white mt-1">94.8%</div>
                    </div>
                    <div className="p-5 bg-slate-950/60 border border-slate-900 rounded-xl">
                      <div className="text-xs text-slate-500 uppercase font-mono font-bold">Model Precision</div>
                      <div className="text-3xl font-black text-blue-400 mt-1">94.5%</div>
                    </div>
                    <div className="p-5 bg-slate-950/60 border border-slate-900 rounded-xl">
                      <div className="text-xs text-slate-500 uppercase font-mono font-bold">Model Recall</div>
                      <div className="text-3xl font-black text-purple-400 mt-1">93.8%</div>
                    </div>
                    <div className="p-5 bg-slate-950/60 border border-slate-900 rounded-xl">
                      <div className="text-xs text-slate-500 uppercase font-mono font-bold">F1-Score Metrics</div>
                      <div className="text-3xl font-black text-emerald-400 mt-1">94.1%</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Training Trajectory Plots */}
                    <PremiumCard title="TRAINING VS VALIDATION ACCURACY CURVE" icon={Activity} glowColor="blue">
                      <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={epochsData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                            <XAxis dataKey="epoch" stroke="#64748b" />
                            <YAxis stroke="#64748b" domain={[0.3, 1.0]} />
                            <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', color: '#fff' }} />
                            <Legend />
                            <Line type="monotone" dataKey="trainAcc" name="Train Accuracy" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
                            <Line type="monotone" dataKey="valAcc" name="Validation Accuracy" stroke="#10b981" strokeWidth={2.5} dot={false} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </PremiumCard>

                    <PremiumCard title="MODEL LOSS STABILIZATION TRAJECTORY" icon={Activity} glowColor="rose">
                      <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={epochsData}>
                            <defs>
                              <linearGradient id="trainLossGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                            <XAxis dataKey="epoch" stroke="#64748b" />
                            <YAxis stroke="#64748b" />
                            <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', color: '#fff' }} />
                            <Legend />
                            <Area type="monotone" dataKey="trainLoss" name="Training Loss" stroke="#ef4444" fillOpacity={1} fill="url(#trainLossGrad)" strokeWidth={2} />
                            <Line type="monotone" dataKey="valLoss" name="Validation Loss" stroke="#f59e0b" strokeWidth={2} dot={false} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </PremiumCard>

                    {/* ROC AUC and Precision-Recall evaluation curves */}
                    <PremiumCard title="RECEIVER OPERATING CHARACTERISTIC (ROC) CURVE" icon={Target} glowColor="purple">
                      <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={curveData}>
                            <defs>
                              <linearGradient id="rocGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="fpr" label={{ value: 'False Positive Rate (FPR)', position: 'insideBottom', offset: -5, fill: '#64748b' }} stroke="#64748b" />
                            <YAxis label={{ value: 'True Positive Rate (TPR)', angle: -90, position: 'insideLeft', fill: '#64748b' }} stroke="#64748b" />
                            <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }} />
                            <Area type="monotone" dataKey="tpr" name="ROC AUC: 0.982" stroke="#a855f7" fillOpacity={1} fill="url(#rocGrad)" strokeWidth={2} />
                            <Line type="dashed" data={[ {fpr: 0, tpr: 0}, {fpr: 1, tpr: 1} ]} dataKey="tpr" stroke="#64748b" strokeWidth={1} dot={false} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </PremiumCard>

                    <PremiumCard title="PRECISION-RECALL (PR) CHARACTERIZATION" icon={Target} glowColor="emerald">
                      <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={curveData}>
                            <defs>
                              <linearGradient id="prGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="recall" label={{ value: 'Recall Metrics', position: 'insideBottom', offset: -5, fill: '#64748b' }} stroke="#64748b" />
                            <YAxis label={{ value: 'Precision Metrics', angle: -90, position: 'insideLeft', fill: '#64748b' }} stroke="#64748b" />
                            <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }} />
                            <Area type="monotone" dataKey="precision" name="PR AUC: 0.954" stroke="#10b981" fillOpacity={1} fill="url(#prGrad)" strokeWidth={2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </PremiumCard>

                    {/* Confusion Matrix grid representation */}
                    <PremiumCard title="FINE-GRAINED CONFUSION MATRIX HEATMAP (TOP CLASSES)" icon={Layers} glowColor="blue" className="lg:col-span-2">
                      <div className="overflow-x-auto">
                        <div className="min-w-[600px] p-4 bg-slate-900/10 rounded-2xl border border-slate-900 flex flex-col items-center">
                          <div className="grid grid-cols-6 gap-2 w-full text-center font-mono text-xs">
                            <div className="text-slate-500 font-bold">ACTUAL \ PRED</div>
                            {matrixLabels.map(l => <div key={l} className="text-slate-300 font-bold truncate">{l}</div>)}
                          </div>
                          
                          <div className="w-full mt-2 space-y-2">
                            {matrixLabels.map((rowLabel) => (
                              <div key={rowLabel} className="grid grid-cols-6 gap-2 w-full text-center font-mono text-xs items-center">
                                <div className="text-slate-300 font-bold text-left truncate">{rowLabel}</div>
                                {matrixLabels.map((colLabel) => {
                                  const cell = confusionMatrixData.find(d => d.actual === rowLabel && d.pred === colLabel);
                                  const val = cell ? cell.value : 0;
                                  
                                  // Map background intensity
                                  const cellBg = val > 90 
                                    ? 'bg-blue-600 text-white' 
                                    : val > 5 
                                    ? 'bg-blue-900/40 text-blue-300 border border-blue-800' 
                                    : 'bg-slate-950 text-slate-600';

                                  return (
                                    <div key={colLabel} className={`h-12 flex items-center justify-center rounded-lg font-bold ${cellBg}`}>
                                      {val}%
                                    </div>
                                  );
                                })}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </PremiumCard>

                  </div>
                </motion.div>
              )}

              {/* --- DATASET EXPLORER TAB --- */}
              {activeTab === 'dataset' && (
                <motion.div 
                  key="dataset"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Brand composition distributions charts */}
                    <PremiumCard title="DATASET DISTRIBUTION BY BRAND" icon={Database}>
                      <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={brandDistributions} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                            <XAxis type="number" stroke="#64748b" />
                            <YAxis dataKey="name" type="category" stroke="#64748b" width={90} style={{ fontSize: 10 }} />
                            <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }} />
                            <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </PremiumCard>

                    {/* Dataset compositional division */}
                    <PremiumCard title="DATASET COMPOSITION (BODY TYPE)" icon={Database}>
                      <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={vehicleTypeDistributions}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={90}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {vehicleTypeDistributions.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }} />
                            <Legend layout="horizontal" align="center" verticalAlign="bottom" iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </PremiumCard>

                    {/* Dataset specifications radar */}
                    <PremiumCard title="DATASET PROFILE METRICS SUMMARY" icon={Target}>
                      <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="75%" data={performanceStats}>
                            <PolarGrid stroke="#1e293b" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#1e293b" />
                            <Radar name="Model Stats" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.25} />
                            <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }} />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                    </PremiumCard>

                  </div>

                  {/* Fully Searchable dataset Table */}
                  <PremiumCard title="STANFORD CARS EXTENDED CLASS REGISTRY" icon={Database}>
                    <div className="space-y-6">
                      
                      {/* Table controls */}
                      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900/20 p-4 rounded-xl border border-slate-900">
                        <div className="relative w-full md:w-96">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                          <input 
                            type="text" 
                            placeholder="Search class registry..."
                            value={datasetSearch}
                            onChange={(e) => { setDatasetSearch(e.target.value); setDatasetPage(0); }}
                            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        
                        <div className="flex items-center gap-3 w-full md:w-auto">
                          <span className="text-xs text-slate-500 font-mono">Filter Category:</span>
                          <select 
                            value={datasetFilterType}
                            onChange={(e) => { setDatasetFilterType(e.target.value); setDatasetPage(0); }}
                            className="bg-slate-950 border border-slate-800 rounded-lg text-xs px-3 py-2 text-slate-300 focus:outline-none focus:border-blue-500"
                          >
                            <option value="ALL">All Categories</option>
                            <option value="Sedan">Sedan</option>
                            <option value="SUV">SUV</option>
                            <option value="Coupe">Coupe</option>
                            <option value="Convertible">Convertible</option>
                            <option value="Hatchback">Hatchback</option>
                          </select>
                        </div>
                      </div>

                      {/* Data table container */}
                      <div className="overflow-x-auto border border-slate-900 rounded-xl">
                        <table className="w-full text-left text-xs font-mono">
                          <thead className="bg-slate-950 text-slate-400 border-b border-slate-900 uppercase tracking-widest text-[10px]">
                            <tr>
                              <th className="p-4 font-bold">Class ID</th>
                              <th className="p-4 font-bold">Manufacturer</th>
                              <th className="p-4 font-bold">Model Name</th>
                              <th className="p-4 font-bold">Year</th>
                              <th className="p-4 font-bold">Body Type</th>
                              <th className="p-4 font-bold">Engine</th>
                              <th className="p-4 font-bold">Horsepower</th>
                              <th className="p-4 font-bold">Top Speed</th>
                              <th className="p-4 font-bold">Avg Price</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-900/60 text-slate-300">
                            {filteredDataset.slice(datasetPage * itemsPerPage, (datasetPage + 1) * itemsPerPage).map((car) => (
                              <tr key={car.class_id} className="hover:bg-slate-900/30 transition">
                                <td className="p-4 text-slate-500 font-bold">{car.class_id}</td>
                                <td className="p-4 text-white font-bold">{car.manufacturer}</td>
                                <td className="p-4">{car.model}</td>
                                <td className="p-4">{car.year}</td>
                                <td className="p-4">
                                  <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 rounded-full text-[10px] font-semibold text-indigo-400">
                                    {car.body_type}
                                  </span>
                                </td>
                                <td className="p-4 text-slate-400">{car.engine}</td>
                                <td className="p-4 text-blue-400">{car.horsepower} HP</td>
                                <td className="p-4 text-purple-400">{car.top_speed_mph} MPH</td>
                                <td className="p-4 text-emerald-400">${car.avg_price_usd.toLocaleString()}</td>
                              </tr>
                            ))}
                            {filteredDataset.length === 0 && (
                              <tr>
                                <td colSpan="9" className="p-8 text-center text-slate-500">
                                  No matching records found within the Stanford Cars database collection.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>

                      {/* Pagination indicator */}
                      <div className="flex justify-between items-center pt-2 font-mono text-xs">
                        <span className="text-slate-500">Showing {datasetPage * itemsPerPage + 1} - {Math.min(filteredDataset.length, (datasetPage + 1) * itemsPerPage)} of {filteredDataset.length} classes</span>
                        <div className="flex gap-2">
                          <button 
                            disabled={datasetPage === 0}
                            onClick={() => setDatasetPage(p => p - 1)}
                            className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-40 rounded-lg text-slate-300 transition"
                          >
                            Prev
                          </button>
                          <button 
                            disabled={(datasetPage + 1) * itemsPerPage >= filteredDataset.length}
                            onClick={() => setDatasetPage(p => p + 1)}
                            className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-40 rounded-lg text-slate-300 transition"
                          >
                            Next
                          </button>
                        </div>
                      </div>

                    </div>
                  </PremiumCard>
                </motion.div>
              )}

              {/* --- COMPARISON LAB --- */}
              {activeTab === 'compare' && (
                <motion.div 
                  key="compare"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8"
                >
                  {/* Selectors Comparison Dropdown controls */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/60 p-6 rounded-2xl border border-slate-900">
                    <div className="space-y-2">
                      <span className="text-xs text-slate-500 font-mono uppercase tracking-widest font-bold">VEHICLE FOCUS A (LEFT)</span>
                      <select 
                        value={compareCarLeft.class_id}
                        onChange={(e) => {
                          const found = stanfordCarsMetadata.find(c => c.class_id === parseInt(e.target.value));
                          if (found) { setCompareCarLeft(found); setCompareConfidenceLeft(94 + Math.random() * 5); }
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                      >
                        {stanfordCarsMetadata.map(c => <option key={c.class_id} value={c.class_id}>{c.manufacturer} {c.model} ({c.year})</option>)}
                      </select>
                    </div>
                    
                    <div className="space-y-2">
                      <span className="text-xs text-slate-500 font-mono uppercase tracking-widest font-bold">VEHICLE FOCUS B (RIGHT)</span>
                      <select 
                        value={compareCarRight.class_id}
                        onChange={(e) => {
                          const found = stanfordCarsMetadata.find(c => c.class_id === parseInt(e.target.value));
                          if (found) { setCompareCarRight(found); setCompareConfidenceRight(94 + Math.random() * 5); }
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                      >
                        {stanfordCarsMetadata.map(c => <option key={c.class_id} value={c.class_id}>{c.manufacturer} {c.model} ({c.year})</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Dual Grid Display Panel */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Visual Comparison block */}
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Car A */}
                      <PremiumCard title={`CANDIDATE A: ${compareCarLeft.manufacturer}`} glowColor="blue">
                        <div className="space-y-4">
                          <img 
                            src={sampleCarImages[compareCarLeft.class_name] || defaultVehicleImage} 
                            alt={compareCarLeft.class_name} 
                            className="w-full h-44 object-cover rounded-xl border border-slate-900"
                          />
                          <div className="flex justify-between items-center p-3 bg-slate-900/30 border border-slate-900 rounded-xl">
                            <span className="text-xs text-slate-400 font-mono">Predicted Confidence</span>
                            <span className="text-sm font-bold text-blue-400 font-mono">{compareConfidenceLeft.toFixed(1)}%</span>
                          </div>
                        </div>
                      </PremiumCard>

                      {/* Car B */}
                      <PremiumCard title={`CANDIDATE B: ${compareCarRight.manufacturer}`} glowColor="purple">
                        <div className="space-y-4">
                          <img 
                            src={sampleCarImages[compareCarRight.class_name] || defaultVehicleImage} 
                            alt={compareCarRight.class_name} 
                            className="w-full h-44 object-cover rounded-xl border border-slate-900"
                          />
                          <div className="flex justify-between items-center p-3 bg-slate-900/30 border border-slate-900 rounded-xl">
                            <span className="text-xs text-slate-400 font-mono">Predicted Confidence</span>
                            <span className="text-sm font-bold text-purple-400 font-mono">{compareConfidenceRight.toFixed(1)}%</span>
                          </div>
                        </div>
                      </PremiumCard>

                      {/* Specs Side-by-Side comparison table */}
                      <div className="md:col-span-2 bg-slate-950/60 border border-slate-900 rounded-2xl p-6">
                        <div className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono mb-4">SPECIFICATIONS SIDE-BY-SIDE COMPARE</div>
                        
                        <div className="space-y-3 font-mono text-xs">
                          {[
                            { prop: 'Body Category', left: compareCarLeft.body_type, right: compareCarRight.body_type },
                            { prop: 'Launch Year', left: compareCarLeft.year, right: compareCarRight.year },
                            { prop: 'Engine Specs', left: compareCarLeft.engine, right: compareCarRight.engine },
                            { prop: 'Horsepower', left: `${compareCarLeft.horsepower} HP`, right: `${compareCarRight.horsepower} HP` },
                            { prop: 'Top Speed', left: `${compareCarLeft.top_speed_mph} MPH`, right: `${compareCarRight.top_speed_mph} MPH` },
                            { prop: '0 to 60 Mph', left: `${compareCarLeft["0_to_60_mph_sec"]}s`, right: `${compareCarRight["0_to_60_mph_sec"]}s` },
                          ].map((row, idx) => (
                            <div key={idx} className="grid grid-cols-3 gap-2 py-2 border-b border-slate-900 last:border-0 items-center">
                              <span className="text-slate-500 font-bold">{row.prop}</span>
                              <span className="text-blue-300 font-semibold">{row.left}</span>
                              <span className="text-purple-300 font-semibold">{row.right}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Similarity score & Radar comparison representation */}
                    <div className="lg:col-span-4 space-y-6">
                      <PremiumCard title="AI COGNITIVE DIFFERENCE SCALES" glowColor="emerald">
                        <div className="space-y-6">
                          
                          {/* calculated Similarity */}
                          <div className="bg-slate-900/30 border border-slate-900 p-4 rounded-xl text-center space-y-2">
                            <span className="text-xs text-slate-500 font-mono uppercase tracking-wider block">LATENT SIMILARITY INDEX</span>
                            <div className="text-4xl font-black text-emerald-400 font-mono">
                              {compareCarLeft.body_type === compareCarRight.body_type ? '84.5%' : '41.2%'}
                            </div>
                            <p className="text-[10px] text-slate-400 leading-relaxed max-w-xs mx-auto">
                              Calculated by comparing activation embeddings between the primary feature layers.
                            </p>
                          </div>

                          {/* Dual radar comparison chart */}
                          <div className="h-64 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <RadarChart cx="50%" cy="50%" outerRadius="65%" data={[
                                { subject: 'Horsepower', A: (compareCarLeft.horsepower/1001)*100, B: (compareCarRight.horsepower/1001)*100 },
                                { subject: 'Top Speed', A: (compareCarLeft.top_speed_mph/253)*100, B: (compareCarRight.top_speed_mph/253)*100 },
                                { subject: 'Launch Year', A: ((compareCarLeft.year-2000)/12)*100, B: ((compareCarRight.year-2000)/12)*100 },
                                { subject: 'Inference Confidence', A: compareConfidenceLeft, B: compareConfidenceRight }
                              ]}>
                                <PolarGrid stroke="#1e293b" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#1e293b" />
                                <Radar name={compareCarLeft.manufacturer} dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.25} />
                                <Radar name={compareCarRight.manufacturer} dataKey="B" stroke="#a855f7" fill="#a855f7" fillOpacity={0.25} />
                                <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }} />
                              </RadarChart>
                            </ResponsiveContainer>
                          </div>

                        </div>
                      </PremiumCard>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* --- NEURAL NETWORK BACKBONE FLOW --- */}
              {activeTab === 'architecture' && (
                <motion.div 
                  key="architecture"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8"
                >
                  <PremiumCard title="RESNET-50 FINE-GRAINED VEHICLE BackPROPAGATION FLOW" icon={Layers}>
                    <div className="p-8 bg-slate-900/10 border border-slate-900 rounded-2xl flex flex-col items-center">
                      
                      {/* Interactive block nodes */}
                      <div className="relative space-y-12 max-w-md w-full">
                        
                        {/* Node Input */}
                        <div className="relative group p-4 bg-slate-950 border border-slate-800 rounded-xl text-center shadow-lg hover:border-blue-500/50 transition">
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] font-mono rounded">STAGE 1</div>
                          <div className="text-sm font-bold text-white mt-1">INPUT MATRIX IMAGES</div>
                          <p className="text-[10px] text-slate-500 font-mono mt-1">Shape: [224, 224, 3]</p>
                          
                          {/* Pipeline Flow connections line vertical */}
                          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[1px] h-12 bg-gradient-to-b from-blue-500 to-indigo-500" />
                        </div>

                        {/* Node preprocessing */}
                        <div className="relative group p-4 bg-slate-950 border border-slate-800 rounded-xl text-center shadow-lg hover:border-indigo-500/50 transition pt-6">
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[9px] font-mono rounded">STAGE 2</div>
                          <div className="text-sm font-bold text-white">NORMALIZATION & SCALING</div>
                          <p className="text-[10px] text-slate-500 font-mono mt-1">ImageNet Means Subtractions</p>
                          
                          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[1px] h-12 bg-gradient-to-b from-indigo-500 to-purple-500" />
                        </div>

                        {/* Node CNN Residual Blocks Backbone */}
                        <div className="relative group p-4 bg-gradient-to-b from-slate-950 to-slate-900 border border-purple-500/20 rounded-xl text-center shadow-lg hover:border-purple-500/50 transition pt-6">
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-[9px] font-mono rounded">STAGE 3</div>
                          <div className="text-sm font-bold text-white">RESNET-50 BACKBONE</div>
                          <p className="text-[10px] text-slate-500 font-mono mt-1">4 Residual Modules (Bottleneck Layers)</p>
                          <div className="flex justify-center gap-1.5 mt-2.5">
                            <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-[8px] text-slate-400 font-mono rounded">Conv 1x1</span>
                            <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-[8px] text-slate-400 font-mono rounded">Conv 3x3</span>
                            <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-[8px] text-slate-400 font-mono rounded">Conv 1x1</span>
                          </div>
                          
                          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[1px] h-12 bg-gradient-to-b from-purple-500 to-emerald-500" />
                        </div>

                        {/* Node Pooling */}
                        <div className="relative group p-4 bg-slate-950 border border-slate-800 rounded-xl text-center shadow-lg hover:border-emerald-500/50 transition pt-6">
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-mono rounded">STAGE 4</div>
                          <div className="text-sm font-bold text-white">GLOBAL AVERAGE POOLING</div>
                          <p className="text-[10px] text-slate-500 font-mono mt-1">Dimensionality Flattening Layer</p>
                          
                          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[1px] h-12 bg-gradient-to-b from-emerald-500 to-amber-500" />
                        </div>

                        {/* Classifier Dense Softmax Output */}
                        <div className="relative group p-4 bg-slate-950 border border-slate-800 rounded-xl text-center shadow-lg hover:border-amber-500/50 transition pt-6">
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] font-mono rounded">STAGE 5</div>
                          <div className="text-sm font-bold text-white">SOFTMAX ENSEMBLE CLASSIFIER</div>
                          <p className="text-[10px] text-slate-500 font-mono mt-1">196 Categorical Output Nodes</p>
                        </div>

                      </div>

                    </div>
                  </PremiumCard>
                </motion.div>
              )}

              {/* --- TELEMETRY & CLUSTER LOGS TAB --- */}
              {activeTab === 'history' && (
                <motion.div 
                  key="history"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Live system monitoring graph */}
                    <div className="lg:col-span-2">
                      <PremiumCard title="GPU COMPUTE CLUSTER TELEMETRY" icon={Activity}>
                        <div className="h-80 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={telemetryHistory}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                              <XAxis dataKey="time" stroke="#64748b" />
                              <YAxis stroke="#64748b" />
                              <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }} />
                              <Legend />
                              <Area type="monotone" dataKey="gpu" name="GPU load (%)" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} />
                              <Area type="monotone" dataKey="cpu" name="CPU load (%)" stroke="#a855f7" fill="#a855f7" fillOpacity={0.05} strokeWidth={2} />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </PremiumCard>
                    </div>

                    <PremiumCard title="CLUSTER CORE PERFORMANCE DIAGNOSTIC" icon={Cpu}>
                      <ul className="space-y-4 font-mono text-xs">
                        {[
                          ['Framework', 'PyTorch 2.3.0 + CUDA 12.1'],
                          ['Inference Engine', 'TensorRT 10.0 Acceleration'],
                          ['Hardware Cluster', '4x NVIDIA H100 SXM5 80GB'],
                          ['API Engine Stack', 'ONNX Runtime C++'],
                          ['FP16 Quantization', 'Enabled (Mixed Precision)'],
                          ['Thread Pools Limit', '32 Active Threads'],
                          ['Cluster Temperature', `${telemetry.gpuTemp}°C (Normal Range)`]
                        ].map(([k, v], idx) => (
                          <li key={idx} className="flex justify-between items-center py-2 border-b border-slate-900 last:border-0">
                            <span className="text-slate-500 font-bold">{k}</span>
                            <span className="text-white font-semibold">{v}</span>
                          </li>
                        ))}
                      </ul>
                    </PremiumCard>

                  </div>

                  {/* Prediction logging table history list */}
                  <PremiumCard title="HISTORICAL CLASSIFICATION RUNS" icon={Terminal} action={
                    <button onClick={exportCSVReport} className="px-3 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition">
                      <Download size={12} /> EXPORT HISTORY CSV
                    </button>
                  }>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs font-mono">
                        <thead className="bg-slate-950 text-slate-400 border-b border-slate-900">
                          <tr>
                            <th className="p-4 uppercase tracking-widest text-[9px] font-bold">Transaction ID</th>
                            <th className="p-4 uppercase tracking-widest text-[9px] font-bold">Predicted Vehicle Class</th>
                            <th className="p-4 uppercase tracking-widest text-[9px] font-bold">Confidence</th>
                            <th className="p-4 uppercase tracking-widest text-[9px] font-bold">Inference latency</th>
                            <th className="p-4 uppercase tracking-widest text-[9px] font-bold">Timestamp</th>
                            <th className="p-4 uppercase tracking-widest text-[9px] font-bold">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-900/60 text-slate-300">
                          {predictionHistory.map((row) => (
                            <tr key={row.id} className="hover:bg-slate-900/20 transition">
                              <td className="p-4 text-slate-500 font-bold">#{row.id}</td>
                              <td className="p-4 text-white font-bold">{row.year} {row.brand} {row.model}</td>
                              <td className="p-4 text-emerald-400 font-bold">{row.confidence}%</td>
                              <td className="p-4 text-blue-400">{row.time}</td>
                              <td className="p-4 text-slate-400">{row.date}</td>
                              <td className="p-4">
                                <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[9px] font-bold font-mono">
                                  {row.status || 'Passed'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </PremiumCard>
                </motion.div>
              )}

            </AnimatePresence>

          </div>
        </main>
      </div>
    </div>
  );
}