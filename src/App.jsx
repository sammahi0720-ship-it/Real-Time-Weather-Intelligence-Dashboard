import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  Activity, 
  CloudRain, 
  Wind, 
  Thermometer, 
  Droplets, 
  Building2, 
  Info, 
  LineChart, 
  RotateCcw, 
  Camera, 
  Brain, 
  AlertTriangle, 
  RefreshCw,
  Sun,
  Flame,
  Gauge,
  Workflow,
  Sparkles,
  Search,
  Plus
} from 'lucide-react';

const SCENARIOS = {
  tokyo: {
    title: "Tokyo Bay Bridge Structural Node #4",
    city: "Tokyo",
    assetName: "Aegis Suspension Span - Tokyo",
    assetClass: "Cable-Stayed Bridge (Structural Steel)",
    assetSensors: "Fiber optic tilt, strain, wind vibration meters",
    assetTolerance: "Wind Limit: 110km/h | Load limit: 80MN",
    overallRisk: "Elevated",
    overallRiskColor: "warning",
    overallRiskCode: "#f59e0b",
    temperature: "24.8°C",
    feelsLike: "27.2°C",
    condition: "Typhoon Band Rain",
    precipitation: "94%",
    aqi: "32 (Excellent)",
    wind: "78.4 km/h",
    windDirection: "ESE (Incoming)",
    humidity: "94%",
    pressure: "982 hPa",
    alerts: [
      { id: 1, severity: "critical", msg: "Wind speed exceeding first safety buffer limit (75 km/h). High oscillation alarm initiated." },
      { id: 2, severity: "warning", msg: "Bridge deck vehicle weight limits adjusted down via automated digital road displays." },
      { id: 3, severity: "advisory", msg: "Rainfall rate elevated: Surface drainage operating at 82% drainage capacity." }
    ],
    coordinates: { lat: 35.626, lon: 139.776 },
    deflectionIndex: "18.4 mm (Normal max 25mm)",
    deflectionPercent: 74,
    fissureIndex: "0.04 mm (Unchanged)",
    fissurePercent: 20,
    confidence: "95.2%",
    confidencePercent: 95,
    visionFilter: "Edge Thermal Strain Overlay",
    // Data arrays for local chart simulation
    chartData: {
      temp: {
        dataset1: [40, 50, 65, 80, 92, 94, 94, 90, 85, 70, 60, 45], // Precip Prob (%)
        dataset2: [35, 42, 48, 55, 68, 74, 78, 80, 82, 75, 68, 55]  // Wind Vector (km/h)
      },
      deflect: {
        dataset1: [8, 10, 11, 13, 15, 17, 18, 19, 19, 18, 16, 14],  // Deflection (mm)
        dataset2: [12, 15, 16, 18, 20, 22, 24, 25, 26, 24, 22, 18]  // Material Strain (MPa)
      }
    }
  },
  miami: {
    title: "Miami Port Terminal Seawall & Yard G",
    city: "Miami",
    assetName: "Port of Miami Seawall Sector 3",
    assetClass: "Reinforced Concrete seawall & concrete apron",
    assetSensors: "Ultrasonic tide, hydrostatic pressure, acoustic pile",
    assetTolerance: "Surge Limit: 2.8m | Soil Splay: 5mm",
    overallRisk: "Critical",
    overallRiskColor: "critical",
    overallRiskCode: "#ef4444",
    temperature: "31.2°C",
    feelsLike: "38.5°C",
    condition: "Surge & Thunderstorm",
    precipitation: "99%",
    aqi: "18 (Excellent)",
    wind: "95.0 km/h",
    windDirection: "SE",
    humidity: "98%",
    pressure: "978 hPa",
    alerts: [
      { id: 4, severity: "critical", msg: "Storm surge threat model active. Seawall overflow threshold reached 88% risk metric limit." },
      { id: 5, severity: "critical", msg: "Sub-grade erosion risk detected at Sensor Node S3-A due to water column hydraulic pressure." },
      { id: 6, severity: "warning", msg: "Terminal Gantry Cranes locked down. Emergency hazard evacuation active." }
    ],
    coordinates: { lat: 25.774, lon: -80.170 },
    deflectionIndex: "26.1 mm (EXCEEDED DESIGN RATIO)",
    deflectionPercent: 100,
    fissureIndex: "0.14 mm (Growing microfracture)",
    fissurePercent: 68,
    confidence: "88.4%",
    confidencePercent: 88,
    visionFilter: "Fluid Displacement Analysis Map",
    chartData: {
      temp: {
        dataset1: [70, 80, 90, 95, 99, 99, 99, 95, 80, 60, 50, 40],
        dataset2: [45, 52, 65, 78, 88, 92, 95, 98, 90, 80, 70, 55]
      },
      deflect: {
        dataset1: [12, 15, 18, 22, 24, 25, 26, 28, 29, 25, 20, 15],
        dataset2: [22, 25, 29, 32, 35, 38, 41, 44, 42, 38, 32, 25]
      }
    }
  },
  bengaluru: {
    title: "Bengaluru Metro Viaduct Hub Sector 8",
    city: "Bengaluru",
    assetName: "MG Road Viaduct Overpass & Base Pier",
    assetClass: "Pre-stressed concrete box girder viaduct",
    assetSensors: "Ground penetration radar, piezometers, inclinometers",
    assetTolerance: "Tilt limit: 0.15 deg | Base settlement: 10mm",
    overallRisk: "Warning",
    overallRiskColor: "warning",
    overallRiskCode: "#f59e0b",
    temperature: "22.5°C",
    feelsLike: "22.5°C",
    condition: "Monsoon Downpour",
    precipitation: "100%",
    aqi: "48 (Good)",
    wind: "28.0 km/h",
    windDirection: "W",
    humidity: "95%",
    pressure: "1012 hPa",
    alerts: [
      { id: 7, severity: "warning", msg: "Pier groundwater pressure elevation. Base soil saturation level is extremely high." },
      { id: 8, severity: "warning", msg: "Acoustic emission sensor detects microscopic concrete shear adjustments." },
      { id: 9, severity: "advisory", msg: "Inbound water streams pooling. Automated drainage pump activated." }
    ],
    coordinates: { lat: 12.975, lon: 77.601 },
    deflectionIndex: "4.2 mm (Design limit: 12mm)",
    deflectionPercent: 35,
    fissureIndex: "0.01 mm (Nominal)",
    fissurePercent: 8,
    confidence: "91.5%",
    confidencePercent: 91,
    visionFilter: "Saturated Foundation Hydro-gradient",
    chartData: {
      temp: {
        dataset1: [80, 85, 90, 95, 100, 100, 100, 95, 90, 85, 80, 75],
        dataset2: [15, 18, 22, 25, 26, 28, 28, 25, 22, 18, 15, 12]
      },
      deflect: {
        dataset1: [1.5, 2.0, 2.5, 3.1, 3.8, 4.0, 4.2, 4.3, 4.5, 4.2, 3.8, 3.5],
        dataset2: [5, 6, 7, 9, 11, 12, 12, 13, 14, 13, 11, 9]
      }
    }
  },
  hamburg: {
    title: "Hamburg Elbe Port Crane Sector 12",
    city: "Hamburg",
    assetName: "Aegis Heavy Gantry Crane 12-B",
    assetClass: "Structural Steel Frame Mobile Gantry Crane",
    assetSensors: "LIDAR scanners, laser alignment trackers, rail sensors",
    assetTolerance: "Wind operation limit: 65km/h | Frame twist: 0.8deg",
    overallRisk: "Stable",
    overallRiskColor: "stable",
    overallRiskCode: "#10b981",
    temperature: "4.5°C",
    feelsLike: "0.5°C",
    condition: "Severe Gale & Sleet",
    precipitation: "65%",
    aqi: "25 (Excellent)",
    wind: "58.2 km/h",
    windDirection: "NW",
    humidity: "88%",
    pressure: "995 hPa",
    alerts: [
      { id: 10, severity: "warning", msg: "Wind windgust limit triggered secondary warning alerts. Automated rail clamps activated." },
      { id: 11, severity: "advisory", msg: "Sleet buildup on structural steel beams. Real-time dynamic ice-weight loaded." }
    ],
    coordinates: { lat: 53.535, lon: 9.940 },
    deflectionIndex: "8.5 mm (Normal limit 20mm)",
    deflectionPercent: 42,
    fissureIndex: "0.02 mm (Unchanged)",
    fissurePercent: 12,
    confidence: "96.4%",
    confidencePercent: 96,
    visionFilter: "Dynamic Load Structural Stress Vector",
    chartData: {
      temp: {
        dataset1: [30, 40, 45, 50, 60, 62, 65, 60, 55, 45, 30, 20],
        dataset2: [40, 45, 48, 52, 55, 56, 58, 62, 64, 58, 50, 42]
      },
      deflect: {
        dataset1: [4, 5, 5.5, 6.8, 7.5, 8.0, 8.5, 9.0, 9.2, 8.8, 7.5, 6.0],
        dataset2: [8, 10, 11, 12, 14, 15, 16, 17, 18, 16, 14, 12]
      }
    }
  }
};

export default function App() {
  const [activeScenario, setActiveScenario] = useState('tokyo');
  const [chartType, setChartType] = useState('temp'); // 'temp' or 'deflect'
  const [radarLayer, setRadarLayer] = useState('precipitation'); // 'precipitation', 'wind', 'stress'
  const [laserScanPulse, setLaserScanPulse] = useState(false);
  const [lensFilterIndex, setLensFilterIndex] = useState(0);
  const [toasts, setToasts] = useState([]);
  const [customInstructions, setCustomInstructions] = useState('');
  const [aiReport, setAiReport] = useState(
    "Click the button below to generate a real-time Risk Assessment using Gemini, combining active sensor inputs, structural tolerance metrics, and custom emergency response guidelines."
  );
  const [aiLoading, setAiLoading] = useState(false);
  const [systemTime, setSystemTime] = useState("21:21:00 UTC");
  const [radarCoords, setRadarCoords] = useState("SCANNING...");

  const radarCanvasRef = useRef(null);
  const diagnosticCanvasRef = useRef(null);
  const scenarioData = SCENARIOS[activeScenario];

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setSystemTime(now.toLocaleTimeString() + " UTC");
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Helper to trigger customizable system toast notifications
  const triggerToast = (msg, type = "info") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const handleScenarioChange = (e) => {
    const selected = e.target.value;
    setActiveScenario(selected);
    triggerToast(`Asset scenario swapped to ${SCENARIOS[selected].city}. System state loaded.`, "success");
  };

  const renderSVGChart = () => {
    const hours = ['-6h', '-5h', '-4h', '-3h', '-2h', '-1h', 'Now', '+1h', '+2h', '+3h', '+4h', '+5h'];
    const activeChartData = scenarioData.chartData[chartType];
    const data1 = activeChartData.dataset1;
    const data2 = activeChartData.dataset2;

    const maxVal1 = Math.max(...data1, 1);
    const maxVal2 = Math.max(...data2, 1);
    const chartHeight = 180;
    const chartWidth = 340;
    const paddingLeft = 30;
    const paddingRight = 10;
    const paddingTop = 20;
    const paddingBottom = 20;

    const usableWidth = chartWidth - paddingLeft - paddingRight;
    const usableHeight = chartHeight - paddingTop - paddingBottom;

    // Convert values to screen points
    const points1 = data1.map((val, i) => {
      const x = paddingLeft + (i / (data1.length - 1)) * usableWidth;
      const y = paddingTop + usableHeight - (val / maxVal1) * usableHeight;
      return { x, y };
    });

    const points2 = data2.map((val, i) => {
      const x = paddingLeft + (i / (data2.length - 1)) * usableWidth;
      const y = paddingTop + usableHeight - (val / maxVal2) * usableHeight;
      return { x, y };
    });

    const path1 = points1.reduce((acc, p, i) => i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`, "");
    const path2 = points2.reduce((acc, p, i) => i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`, "");

    // Path area fill for dataset 1
    const areaPath1 = `${path1} L ${points1[points1.length - 1].x} ${paddingTop + usableHeight} L ${points1[0].x} ${paddingTop + usableHeight} Z`;

    return (
      <svg className="w-full h-full" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
        <defs>
          <linearGradient id="areaGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
          const y = paddingTop + usableHeight * ratio;
          return (
            <line 
              key={index} 
              x1={paddingLeft} 
              y1={y} 
              x2={chartWidth - paddingRight} 
              y2={y} 
              stroke="#1e293b" 
              strokeWidth="1" 
            />
          );
        })}

        {/* Chart Lines / Areas */}
        <path d={areaPath1} fill="url(#areaGlow)" />
        <path d={path1} fill="none" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" />
        <path d={path2} fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4,4" />

        {/* Data point indicators */}
        {points1.map((p, i) => i % 3 === 0 && (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="#14b8a6" />
        ))}
        {points2.map((p, i) => i % 3 === 0 && (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="#f59e0b" />
        ))}

        {/* X Axis Labels */}
        {hours.map((h, i) => {
          if (i % 2 !== 0) return null; // Label every 2 hours to prevent congestion
          const x = paddingLeft + (i / (hours.length - 1)) * usableWidth;
          return (
            <text 
              key={i} 
              x={x} 
              y={chartHeight - 3} 
              fill="#64748b" 
              fontSize="8" 
              textAnchor="middle"
              className="font-mono"
            >
              {h}
            </text>
          );
        })}

        {/* Min/Max indicators */}
        <text x={2} y={paddingTop + 10} fill="#14b8a6" fontSize="7" className="font-mono">
          MAX
        </text>
        <text x={2} y={paddingTop + usableHeight} fill="#64748b" fontSize="7" className="font-mono">
          MIN
        </text>
      </svg>
    );
  };

  useEffect(() => {
    const canvas = radarCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let sweepAngle = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.parentElement.clientWidth * dpr;
      canvas.height = canvas.parentElement.clientHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(cx, cy) - 20;

      // Draw Radar Background Structure
      ctx.strokeStyle = 'rgba(20, 184, 166, 0.12)';
      ctx.lineWidth = 1;
      
      // Circles
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, radius * 0.66, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, radius * 0.33, 0, Math.PI * 2); ctx.stroke();

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy); ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius); ctx.lineTo(cx, cy + radius);
      ctx.stroke();

      // Sweep Beam animation
      sweepAngle += 0.015;
      const sweepX = cx + Math.cos(sweepAngle) * radius;
      const sweepY = cy + Math.sin(sweepAngle) * radius;

      // Sweep Line
      ctx.strokeStyle = 'rgba(20, 184, 166, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(sweepX, sweepY);
      ctx.stroke();

      // Soft sweeping gradient trailing (drawn simply with a slice)
      ctx.fillStyle = 'rgba(20, 184, 166, 0.03)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, sweepAngle - 0.25, sweepAngle);
      ctx.lineTo(cx, cy);
      ctx.fill();

      // Render Dynamic Layers based on selection state
      if (radarLayer === 'precipitation') {
        // Render precipitation rain storm cloud overlays
        ctx.fillStyle = 'rgba(20, 184, 166, 0.22)';
        ctx.beginPath();
        ctx.arc(cx - 40, cy - 30, 48, 0, Math.PI * 2);
        ctx.fill();

        // Hotter high-density storm core
        ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
        ctx.beginPath();
        ctx.arc(cx - 52, cy - 20, 24, 0, Math.PI * 2);
        ctx.fill();
      } else if (radarLayer === 'wind') {
        // Draw wind vectors moving sequentially
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.lineWidth = 2;
        const speedOffset = (Date.now() % 1200) / 1200;
        for (let i = -3; i <= 3; i++) {
          const spacingY = cy + i * 36 + speedOffset * 36;
          if (spacingY > cy - radius && spacingY < cy + radius) {
            ctx.beginPath();
            ctx.moveTo(cx - radius * 0.8, spacingY);
            ctx.lineTo(cx + radius * 0.8, spacingY);
            ctx.stroke();
          }
        }
      } else if (radarLayer === 'stress') {
        // Hotspot/Stress Nodes
        ctx.fillStyle = 'rgba(239, 68, 68, 0.75)';
        ctx.beginPath();
        ctx.arc(cx + 45, cy + 35, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx + 45, cy + 35, 12 + Math.sin(Date.now() / 150) * 3, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px monospace';
        ctx.fillText("CRITICAL NODE A4", cx + 62, cy + 39);
      }

      // Draw Aegis Core Asset Base Marker
      ctx.fillStyle = '#14b8a6';
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fill();

      // Outline pulse ring
      ctx.strokeStyle = 'rgba(20, 184, 166, 0.8)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 10 + Math.sin(Date.now() / 250) * 2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.font = '10px sans-serif';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText("TARGET SOURCE", cx + 16, cy + 4);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const computedLat = (scenarioData.coordinates.lat + (y - rect.height / 2) * -0.001).toFixed(4);
      const computedLon = (scenarioData.coordinates.lon + (x - rect.width / 2) * 0.001).toFixed(4);
      setRadarCoords(`${computedLat}° N, ${computedLon}° E`);
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [activeScenario, radarLayer]);

  useEffect(() => {
    const canvas = diagnosticCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let frames = 0;

    const animate = () => {
      frames++;
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Render wireframe outline matching selected city profile
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.lineWidth = 2.5;

      if (activeScenario === 'tokyo' || activeScenario === 'hamburg') {
        // Draw physical structural beams & suspension arches
        ctx.beginPath();
        ctx.moveTo(30, 210);
        ctx.lineTo(160, 45);
        ctx.lineTo(290, 210);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(30, 41, 59, 0.6)';
        ctx.beginPath();
        ctx.moveTo(10, 165);
        ctx.lineTo(310, 165);
        ctx.stroke();

        // Cross tension structural lines
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.25)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(95, 125);
        ctx.lineTo(225, 125);
        ctx.stroke();
      } else if (activeScenario === 'miami') {
        // Seawall vertical segments and rolling fluid simulation
        ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
        ctx.fillRect(0, 145 + Math.sin(frames * 0.04) * 6, canvas.width, 100);

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(50, 20); ctx.lineTo(50, 220);
        ctx.moveTo(160, 20); ctx.lineTo(160, 220);
        ctx.moveTo(270, 20); ctx.lineTo(270, 220);
        ctx.stroke();
      } else {
        // Metro columns
        ctx.fillStyle = 'rgba(30, 41, 59, 0.6)';
        ctx.fillRect(100, 35, 120, 205);
        ctx.strokeStyle = 'rgba(20, 184, 166, 0.3)';
        ctx.lineWidth = 2;
        ctx.strokeRect(100, 35, 120, 205);
      }

      // Overlaid digital scanning grid
      ctx.strokeStyle = 'rgba(20, 184, 166, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < canvas.width; i += 24) {
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
      }
      for (let j = 0; j < canvas.height; j += 24) {
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
      }
      ctx.stroke();

      // Draw focus stress zone box
      const stressPulse = Math.abs(Math.sin(frames * 0.05));
      ctx.fillStyle = `rgba(239, 68, 68, ${0.15 + stressPulse * 0.15})`;
      ctx.fillRect(120, 95, 80, 45);
      ctx.strokeStyle = `rgba(239, 68, 68, ${0.4 + stressPulse * 0.5})`;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(120, 95, 80, 45);

      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 8px monospace';
      ctx.fillText("STRESS AREA: C4", 125, 107);
      ctx.fillText(`VAR: ${ (1.2 + Math.sin(frames*0.03)*0.4).toFixed(2) } MPa`, 125, 120);

      // Laser Recalibration Scan effect overlay
      if (laserScanPulse) {
        const scanY = (frames * 3.5) % canvas.height;
        ctx.strokeStyle = 'rgba(20, 184, 166, 0.8)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, scanY);
        ctx.lineTo(canvas.width, scanY);
        ctx.stroke();

        ctx.fillStyle = 'rgba(20, 184, 166, 0.08)';
        ctx.fillRect(0, scanY - 25, canvas.width, 25);
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [activeScenario, laserScanPulse]);

  // Optical reference scan trigger
  const triggerLaserScan = () => {
    setLaserScanPulse(true);
    triggerToast("Initiating vision spatial laser alignment scan...", "info");
    setTimeout(() => {
      setLaserScanPulse(false);
      triggerToast("Manual Optical Displacements Resynchronized Successfully.", "success");
    }, 2000);
  };

  const cycleFilter = () => {
    const filters = ["Edge Thermal Strain Overlay", "Fluid Displacement Analysis Map", "Saturated Foundation Hydro-gradient"];
    const nextIndex = (lensFilterIndex + 1) % filters.length;
    setLensFilterIndex(nextIndex);
    triggerToast(`Lens filter profile altered to: ${filters[nextIndex]}`, "info");
  };

  const generateAIBrief = async () => {
    setAiLoading(true);
    setAiReport('');

    const systemPrompt = "You are an expert Structural Resiliency and Hydrology AI agent overseeing extreme weather event management.";
    const userPrompt = `
      Draft a high-density, 3-paragraph Operational Safety bulletin for:
      Asset Site: ${scenarioData.title}
      Asset Category: ${scenarioData.assetClass}
      Active Conditions: ${scenarioData.condition} with Wind: ${scenarioData.wind}, Temp: ${scenarioData.temperature}, Precipitation Level: ${scenarioData.precipitation}.
      Target Deflection Telemetry: ${scenarioData.deflectionIndex} against tolerance values of ${scenarioData.assetTolerance}.
      
      Custom Engineering Directives: ${customInstructions || 'None specified.'}

      Ensure the response is organized clearly:
      Paragraph 1: Executive Weather-to-Structural Risk Correlation.
      Paragraph 2: Targeted Emergency Inspection Tasks (Specifically noting how the Vision AI and physical sensors can support).
      Paragraph 3: Strict Engineering Decision Thresholds (e.g., structural evacuation triggers). Keep it direct, clean, and highly professional.
    `;

    // Empty key relies on runtime Canvas proxy execution, if available
    const apiKey = ""; 
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    let success = false;
    let attempts = 0;
    const maxRetries = 3;
    let backoffDelay = 1000;

    if (apiKey === "") {
      // Promptly utilize local structural builder when key is empty to avoid network delays
      setTimeout(() => {
        executeMockSafetyReport(customInstructions);
        setAiLoading(false);
      }, 1200);
      return;
    }

    while (attempts < maxRetries && !success) {
      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: userPrompt }] }],
            systemInstruction: { parts: [{ text: systemPrompt }] }
          })
        });

        if (!response.ok) {
          throw new Error(`API returned failure state: ${response.status}`);
        }

        const data = await response.json();
        const output = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (output) {
          setAiReport(output);
          triggerToast("AI Safety Bulletin compiled successfully.", "success");
          success = true;
        } else {
          throw new Error("Invalid output layout structural design.");
        }
      } catch (err) {
        attempts++;
        if (attempts >= maxRetries) {
          executeMockSafetyReport(customInstructions);
          triggerToast("Gemini offline. Swapped to reliable offline analyzer.", "warning");
        } else {
          await new Promise(res => setTimeout(res, backoffDelay));
          backoffDelay *= 2;
        }
      }
    }
    setAiLoading(false);
  };

  const executeMockSafetyReport = (notes) => {
    const p1 = `The system has completed a structural risk correlation for the ${scenarioData.assetName}. Due to active ${scenarioData.condition} (Wind speed: ${scenarioData.wind}, humidity: ${scenarioData.humidity}), mechanical strain loads on outer anchoring members indicate an elevated fatigue cycle. Calculated deflection reaches ${scenarioData.deflectionIndex}, within operating bounds but exhibiting a steepening displacement slope under peak gust vectors.`;
    const p2 = `Vision AI CCTV streams must maintain a high focus frame rate on ${scenarioData.visionFilter}. Focus inspection efforts on known tension cracks and primary joints where micro-fissures measure approximately ${scenarioData.fissureIndex}. Ensure physical anemometer telemetry correlates accurately with optic-displacement data.`;
    const p3 = `RECOMMENDED RESPONSE: Implement strict operational wind restrictions. If deflection metrics exceed design limits of ${scenarioData.assetTolerance}, initiate emergency structural evacuation protocols instantly. ${notes ? 'ADDITIONAL FIELD DIRECTIVE: ' + notes : ''}`;

    setAiReport(`${p1}\n\n${p2}\n\n${p3}`);
    triggerToast("Operational Safety Bulletin Updated.", "success");
  };

  const clearAIBrief = () => {
    setAiReport("Click the button below to generate a real-time Risk Assessment using Gemini, combining active sensor inputs, structural tolerance metrics, and custom emergency response guidelines.");
    setCustomInstructions('');
    triggerToast("AI assistant panel reset.", "info");
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans">
      
      {/* Top Cybernetic Nav Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0 shadow-lg relative z-10">
        <div className="flex items-center gap-3">
          <div className="bg-teal-600 text-white p-2 rounded-lg flex items-center justify-center shadow-md shadow-teal-900/45 animate-pulse">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-md md:text-lg font-bold tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-teal-100 to-teal-400">
              AEGIS Operational Command
            </h1>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wide uppercase">Weather Intelligence &amp; Vision Structural Health Platform</p>
          </div>
        </div>

        {/* Dynamic Dropdown for active installations */}
        <div className="flex items-center gap-2 bg-slate-950 p-1 border border-slate-800 rounded-lg">
          <span className="text-[10px] text-slate-500 font-bold uppercase px-2">Active Installation:</span>
          <select 
            id="scenarioSelector" 
            value={activeScenario}
            onChange={handleScenarioChange}
            className="bg-slate-900 text-teal-400 font-bold text-xs border-0 focus:ring-1 focus:ring-teal-500 rounded px-2.5 py-1 outline-none cursor-pointer"
          >
            <option value="tokyo">Tokyo Bay (Cable Bridge | Typhoon Wind Alert)</option>
            <option value="miami">Miami Port (Seawall | Hurricane Surge)</option>
            <option value="bengaluru">Bengaluru Metro (Viaduct Overpass | Monsoon saturation)</option>
            <option value="hamburg">Hamburg Elbe Crane (Gantry Crane | Sleet & Gales)</option>
          </select>
        </div>

        {/* Diagnostic Status indicators */}
        <div className="flex items-center gap-6 text-right">
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-bold tracking-wider">Overall Risk Rating</span>
            <div className="flex items-center justify-end gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${
                scenarioData.overallRisk === 'Critical' ? 'bg-red-500' : 'bg-amber-500'
              } animate-ping`} />
              <span className={`text-xs font-bold ${
                scenarioData.overallRisk === 'Critical' ? 'text-red-400' : 'text-amber-400'
              }`}>
                {scenarioData.overallRisk}
              </span>
            </div>
          </div>
          <div className="h-6 w-px bg-slate-800 hidden md:block"></div>
          <div className="hidden md:block">
            <span className="text-[10px] text-slate-500 uppercase block font-bold tracking-wider">System Live Time</span>
            <span className="text-xs font-mono text-slate-300 font-semibold">{systemTime}</span>
          </div>
        </div>
      </header>

      {/* Main Grid workspace */}
      <main className="flex-1 overflow-hidden flex flex-col lg:flex-row">
        
        {}
        {/* Left Column: Environmental values and analytical plots */}
        <section className="w-full lg:w-[28%] border-r border-slate-800 bg-slate-900/40 overflow-y-auto flex flex-col p-4 space-y-4 shrink-0">
          
          {/* Dynamic Weather Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center gap-2.5">
              <div className="p-2 bg-sky-500/10 rounded-lg text-sky-400">
                <Thermometer className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">Temperature</span>
                <span className="text-md font-bold font-mono block text-slate-200">{scenarioData.temperature}</span>
                <span className="text-[9px] text-slate-400 block">{`Feels: ${scenarioData.feelsLike}`}</span>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center gap-2.5">
              <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400">
                <CloudRain className="w-5 h-5" />
              </div>
              <div className="truncate">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">Conditions</span>
                <span className="text-xs font-bold block truncate text-slate-200">{scenarioData.condition}</span>
                <span className="text-[9px] text-slate-400 block">{`Precip: ${scenarioData.precipitation}`}</span>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center gap-2.5">
              <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
                <Wind className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">Wind Velocity</span>
                <span className="text-md font-bold font-mono block text-slate-200">{scenarioData.wind}</span>
                <span className="text-[9px] text-slate-400 block">{`Dir: ${scenarioData.windDirection}`}</span>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center gap-2.5">
              <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                <Droplets className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">Humidity &amp; Air</span>
                <span className="text-md font-bold font-mono block text-slate-200">{scenarioData.humidity}</span>
                <span className="text-[9px] text-emerald-400 block font-semibold">{`AQI: ${scenarioData.aqi}`}</span>
              </div>
            </div>
          </div>

          {}
          {/* Structural Asset Profile overview */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-teal-400" /> Physical Asset Profile
              </h3>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border ${
                scenarioData.overallRisk === 'Critical' 
                  ? 'bg-red-500/15 text-red-400 border-red-500/30' 
                  : 'bg-amber-500/15 text-amber-400 border-amber-500/30'
              }`}>
                {scenarioData.overallRisk === 'Critical' ? 'CRITICAL ALERT' : 'WARNING PROFILE'}
              </span>
            </div>
            
            <div className="space-y-2 text-xs">
              <div className="flex justify-between border-b border-slate-900 pb-1.5">
                <span class="text-slate-500 font-medium">Asset Class</span>
                <span class="font-semibold text-slate-300">{scenarioData.assetClass}</span>
              </div>
              <div className="flex justify-between border-b border-slate-900 pb-1.5">
                <span class="text-slate-500 font-medium">Active Sensor Array</span>
                <span class="font-semibold text-slate-300 truncate max-w-[160px]" title={scenarioData.assetSensors}>
                  {scenarioData.assetSensors}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-900 pb-1.5">
                <span class="text-slate-500 font-medium">Structural Tolerance</span>
                <span class="font-semibold text-slate-300">{scenarioData.assetTolerance}</span>
              </div>
              <div className="flex justify-between">
                <span class="text-slate-500 font-medium">Monitoring Station</span>
                <span class="font-semibold text-teal-400">{scenarioData.title}</span>
              </div>
            </div>
          </div>

          {}
          {/* Environmental Forecasting interactive SVG Plot */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex-1 flex flex-col justify-between min-h-[280px]">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <LineChart className="w-3.5 h-3.5 text-teal-400" /> Environmental Forecast &amp; Stress
              </h3>
              <div className="flex gap-1 bg-slate-950 p-0.5 rounded border border-slate-800">
                <button 
                  onClick={() => setChartType('temp')}
                  className={`text-[9px] px-2 py-0.5 font-bold rounded transition-colors ${
                    chartType === 'temp' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Weather
                </button>
                <button 
                  onClick={() => setChartType('deflect')}
                  className={`text-[9px] px-2 py-0.5 font-bold rounded transition-colors ${
                    chartType === 'deflect' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Stress Load
                </button>
              </div>
            </div>

            <div className="flex-1 relative min-h-[160px] bg-slate-950/60 rounded-lg p-1 border border-slate-800/40">
              {renderSVGChart()}
            </div>

            <div className="mt-2 text-[10px] text-slate-500 bg-slate-950 border border-slate-800/60 rounded p-1.5 text-center flex items-center justify-center gap-1">
              <Info className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span>Data points automatically match calculated scenario stress.</span>
            </div>
          </div>
        </section>

        {        /* Center Column: Live Intelligence Canvas feeds */}
        <section className="flex-1 border-r border-slate-800 bg-slate-950 p-4 flex flex-col gap-4 overflow-y-auto">
          
          {/* 1. Infrastructure Radar and geospatial mapping */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 relative flex-1 min-h-[320px] flex flex-col">
            <div className="absolute top-4 left-4 z-10 bg-slate-950/80 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-slate-800 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal-500 animate-ping"></span>
              <span className="text-[10px] font-bold text-slate-200 tracking-wider uppercase">Interactive Radar</span>
            </div>

            {/* Map Layer control buttons */}
            <div className="absolute top-4 right-4 z-10 bg-slate-950/85 backdrop-blur-md p-1 rounded-lg border border-slate-800 flex items-center gap-1">
              <button 
                onClick={() => setRadarLayer('precipitation')}
                className={`text-[9px] px-2 py-1 font-bold rounded transition-colors ${
                  radarLayer === 'precipitation' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Precipitation
              </button>
              <button 
                onClick={() => setRadarLayer('wind')}
                className={`text-[9px] px-2 py-1 font-bold rounded transition-colors ${
                  radarLayer === 'wind' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Wind Vectors
              </button>
              <button 
                onClick={() => setRadarLayer('stress')}
                className={`text-[9px] px-2 py-1 font-bold rounded transition-colors ${
                  radarLayer === 'stress' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Critical Zones
              </button>
            </div>

            {/* Actual 2D Radar Canvas container */}
            <div className="flex-1 relative overflow-hidden bg-slate-950 rounded-lg border border-slate-800/50 flex items-center justify-center">
              <canvas ref={radarCanvasRef} className="absolute inset-0 w-full h-full cursor-crosshair" />
              
              <div className="absolute bottom-3 left-3 bg-slate-950/90 border border-slate-800 text-[10px] font-mono px-2 py-1 rounded text-slate-400 pointer-events-none tracking-wider">
                GRID: <span className="text-teal-400">{radarCoords}</span>
              </div>

              <div className="absolute bottom-3 right-3 bg-slate-950/90 border border-slate-800 text-[10px] px-2 py-1 rounded text-slate-400 pointer-events-none flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse"></span>
                <span>Spatial Reference Nodes</span>
              </div>
            </div>
          </div>

          {}
          {/* 2. Optical Displacements Video diagnostic pipeline */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-stretch">
            
            {/* Left simulated feed canvas */}
            <div className="relative bg-black rounded-lg border border-slate-800 overflow-hidden flex-1 min-h-[200px] md:max-w-[45%] flex flex-col justify-between">
              <canvas ref={diagnosticCanvasRef} width="320" height="240" className="absolute inset-0 w-full h-full object-cover" />
              
              {/* Scanline overlay effect */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-teal-500/5 to-transparent bg-[length:100%_4px] opacity-60"></div>
              
              <div className="z-10 flex items-center justify-between p-3 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
                <div className="flex items-center gap-1.5 text-red-500 font-bold text-[10px] tracking-wider">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping"></span>
                  <span>CCTV ANALYTICS FEED #09</span>
                </div>
                <span className="text-[9px] font-mono text-slate-400">30.0 FPS</span>
              </div>

              {/* Wireframe overlay markings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-1/3 h-1/3 border border-dashed border-teal-500/30 relative">
                  <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-teal-400"></div>
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-teal-400"></div>
                  <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-teal-400"></div>
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-teal-400"></div>
                </div>
              </div>

              <div className="z-10 flex items-center justify-between p-3 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                <div className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5" />
                  <span>VISION STATUS: ACTIVE</span>
                </div>
                <span className="text-[9px] font-mono text-slate-400 bg-slate-950/80 px-1.5 py-0.5 rounded">FILTER: NORMAL</span>
              </div>
            </div>

            {/* Right diagnostic indicators and telemetry control panel */}
            <div className="flex-1 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Vision Analysis Diagnostics</h4>
                  <span className="text-[9px] font-mono bg-teal-500/10 text-teal-400 px-1.5 py-0.5 rounded border border-teal-500/20 uppercase font-bold tracking-wide">
                    {activeScenario}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                  Optical displacement tracking algorithms correlating concrete settling and structural fatigue factors across active storm gusts.
                </p>

                {/* Progress telemetry indices */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-slate-400 font-semibold">Structural Deflection Index</span>
                      <span className="font-mono text-amber-400 font-bold">{scenarioData.deflectionIndex}</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900">
                      <div 
                        className="bg-amber-500 h-full transition-all duration-700 rounded-full" 
                        style={{ width: `${scenarioData.deflectionPercent}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-slate-400 font-semibold">Micro-Fissure Splay Index</span>
                      <span className="font-mono text-emerald-400 font-bold">{scenarioData.fissureIndex}</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900">
                      <div 
                        className="bg-emerald-500 h-full transition-all duration-700 rounded-full" 
                        style={{ width: `${scenarioData.fissurePercent}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-slate-400 font-semibold">Model Confidence Coefficient</span>
                      <span className="font-mono text-teal-400 font-bold">{scenarioData.confidence}</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900">
                      <div 
                        className="bg-teal-500 h-full transition-all duration-700 rounded-full" 
                        style={{ width: `${scenarioData.confidencePercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action alignment buttons */}
              <div className="pt-2 border-t border-slate-800/60 flex items-center gap-2">
                <button 
                  onClick={triggerLaserScan}
                  className="flex-1 bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-md shadow-teal-900/30 active:scale-95"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Recalibrate Coordinates</span>
                </button>
                <button 
                  onClick={cycleFilter}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all active:scale-95"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Lens Filters</span>
                </button>
              </div>
            </div>

          </div>

        </section>

        {}
        {/* Right Column: Hazards alerts center, AI Assistant, signal relays */}
        <section className="w-full lg:w-[28%] border-l border-slate-800 bg-slate-900/40 overflow-y-auto p-4 flex flex-col space-y-4 shrink-0">
          
          {/* Active alerts panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> Operational Alert Desk
              </h3>
              <span className="bg-red-500/15 text-red-500 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-red-500/30">
                {`${scenarioData.alerts.length} Warnings Active`}
              </span>
            </div>

            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
              {scenarioData.alerts.map((alert) => (
                <div key={alert.id} className="p-2.5 rounded-lg border border-slate-800 bg-slate-950/80 text-xs flex gap-2 items-start">
                  <span className={`px-1.5 py-0.5 rounded text-[8px] uppercase font-black shrink-0 ${
                    alert.severity === 'critical' 
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                      : alert.severity === 'warning'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  }`}>
                    {alert.severity}
                  </span>
                  <span className="text-slate-300 leading-normal font-medium">{alert.msg}</span>
                </div>
              ))}
            </div>
          </div>

          {}
          {/* AI Resiliency Copilot Interface */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex-1 flex flex-col justify-between">
            <div className="mb-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Brain className="w-3.5 h-3.5 text-teal-400 animate-pulse" /> AI Intelligence Copilot
                </h3>
                <span className="text-[9px] font-mono text-slate-500 font-bold">MODEL: GEMINI-3-FLASH</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                Generates high-density structural engineering safety bulletins based on live environmental vectors.
              </p>
            </div>

            {/* Gemini Response window */}
            <div className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-3 overflow-y-auto mb-3 max-h-[220px] relative">
              {aiLoading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2 bg-slate-900/90 rounded-lg">
                  <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-[9px] text-teal-400 uppercase tracking-wider font-bold">Querying weather models...</span>
                </div>
              ) : null}
              <div className="text-xs text-slate-300 leading-relaxed font-medium whitespace-pre-wrap">
                {aiReport}
              </div>
            </div>

            {/* Custom directives inputs */}
            <div className="space-y-2">
              <textarea 
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                placeholder="Add customized focus notes (e.g. 'inspect foundation anchoring', 'adjust high-water gauges')..."
                className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-2 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-teal-500" 
                rows="2"
              />
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={generateAIBrief}
                  disabled={aiLoading}
                  className="flex-1 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-slate-950 font-bold text-xs py-2 rounded-lg flex items-center justify-center gap-1 transition-all active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate AI Brief</span>
                </button>
                <button 
                  onClick={clearAIBrief}
                  title="Reset bulletin"
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs py-2 px-2.5 rounded-lg flex items-center justify-center transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {}
          {/* Signal Quality telemetry markers */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Workflow className="w-3.5 h-3.5 text-teal-400" /> Pipeline Signal Integrity
              </h3>
              <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">STABLE</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="bg-slate-950 p-2 border border-slate-800/80 rounded-lg">
                <span className="text-slate-500 block text-[8px] uppercase font-bold">Reliability Index</span>
                <span className="text-sm font-bold text-slate-200 font-mono">92.5%</span>
              </div>
              <div className="bg-slate-950 p-2 border border-slate-800/80 rounded-lg">
                <span className="text-slate-500 block text-[8px] uppercase font-bold">Signal Latency</span>
                <span className="text-sm font-bold text-slate-200 font-mono">12ms</span>
              </div>
            </div>

            {/* Ingestion Pipelines lists */}
            <div className="mt-3 space-y-1.5 text-[10px]">
              <div className="flex justify-between items-center text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Weather API Relay
                </span>
                <span className="font-mono text-slate-300">224 ms</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Local Strain Telemetry
                </span>
                <span className="font-mono text-slate-300">12 ms</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Vision Diagnostic Engine
                </span>
                <span className="font-mono text-emerald-400 font-bold">ONLINE</span>
              </div>
            </div>
          </div>

        </section>

      </main>

      {}
      {/* Structural bottom bar */}
      <footer className="bg-slate-950 border-t border-slate-800 px-6 py-2.5 flex items-center justify-between text-[10px] text-slate-500 shrink-0">
        <div className="flex items-center gap-4">
          <span><strong>PM Spec:</strong> MVP Phase 1 (Discovery &amp; Proto Validated)</span>
          <span className="h-3 w-px bg-slate-800"></span>
          <span><strong>QA Status:</strong> Edge cases, high wind, saturated hydrology limits calibrated</span>
        </div>
        <div>
          <span>AEGIS Operations &bull; Designed for Civil Engineering Projects</span>
        </div>
      </footer>

      {/* Floated Portal Toast notifications container */}
      <div className="fixed bottom-12 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map(t => (
          <div 
            key={t.id}
            className={`p-3 rounded-lg border shadow-2xl flex items-center gap-2 text-xs font-semibold pointer-events-auto max-w-sm transition-all duration-300 transform translate-y-0 ${
              t.type === 'success' 
                ? 'bg-emerald-950 border-emerald-800 text-emerald-100' 
                : t.type === 'warning'
                ? 'bg-amber-950 border-amber-800 text-amber-100'
                : 'bg-slate-900 border-slate-800 text-slate-300'
            }`}
          >
            <Shield className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{t.msg}</span>
          </div>
        ))}
      </div>

    </div>
  );
}