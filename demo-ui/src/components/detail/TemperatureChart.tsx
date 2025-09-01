import { useEffect, useRef } from "react";

const TEMPS = [
  { time: "10:00", temperature: 4.2 },
  { time: "10:30", temperature: 4.5 },
  { time: "11:00", temperature: 4.1 },
  { time: "11:30", temperature: 4.8 },
  { time: "12:00", temperature: 4.3 },
  { time: "12:30", temperature: 4.6 },
  { time: "13:00", temperature: 4.2 },
];

export default function TemperatureChart() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;

    const width = canvas.width, height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    const padding = { top: 40, right: 40, bottom: 60, left: 60 };
    const gw = width - padding.left - padding.right;
    const gh = height - padding.top - padding.bottom;

    const minTemp = -3, maxTemp = 12, range = maxTemp - minTemp;

    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "#e5e7eb"; ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const y = padding.top + (gh * i) / 10;
      ctx.beginPath(); ctx.moveTo(padding.left, y); ctx.lineTo(padding.left + gw, y); ctx.stroke();
    }
    for (let i = 0; i <= 6; i++) {
      const x = padding.left + (gw * i) / 6;
      ctx.beginPath(); ctx.moveTo(x, padding.top); ctx.lineTo(x, padding.top + gh); ctx.stroke();
    }

    ctx.setLineDash([5,5]); ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2;
    const yDangerHi = padding.top + gh * (1 - (10 - minTemp) / range);
    const yDangerLo = padding.top + gh * (1 - (-1 - minTemp) / range);
    [yDangerHi, yDangerLo].forEach(y => { ctx.beginPath(); ctx.moveTo(padding.left, y); ctx.lineTo(padding.left + gw, y); ctx.stroke(); });

    ctx.setLineDash([3,3]); ctx.strokeStyle = "#10b981";
    const yOptHi = padding.top + gh * (1 - (6 - minTemp) / range);
    const yOptLo = padding.top + gh * (1 - (2 - minTemp) / range);
    [yOptHi, yOptLo].forEach(y => { ctx.beginPath(); ctx.moveTo(padding.left, y); ctx.lineTo(padding.left + gw, y); ctx.stroke(); });

    ctx.setLineDash([]); ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 3; ctx.beginPath();
    TEMPS.forEach((d, i) => {
      const x = padding.left + (gw * i) / (TEMPS.length - 1);
      const y = padding.top + gh * (1 - (d.temperature - minTemp) / range);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.fillStyle = "#2563eb";
    TEMPS.forEach((d, i) => {
      const x = padding.left + (gw * i) / (TEMPS.length - 1);
      const y = padding.top + gh * (1 - (d.temperature - minTemp) / range);
      ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
    });

    ctx.fillStyle = "#374151"; ctx.font = "12px sans-serif";
    for (let i = 0; i <= 10; i++) {
      const t = minTemp + (range * i) / 10;
      const y = padding.top + gh - (gh * i) / 10;
      ctx.fillText(`${t.toFixed(0)}°C`, 10, y + 4);
    }
    TEMPS.forEach((d, i) => {
      const x = padding.left + (gw * i) / (TEMPS.length - 1);
      ctx.fillText(d.time, x - 15, height - 20);
    });

    ctx.fillStyle = "#ef4444"; ctx.fillText("危険 10°C", padding.left + gw - 80, yDangerHi - 10);
    ctx.fillText("危険 -1°C", padding.left + gw - 80, yDangerLo + 20);
    ctx.fillStyle = "#10b981"; ctx.fillText("最適 6°C", padding.left + gw - 80, yOptHi - 10);
    ctx.fillText("最低 2°C", padding.left + gw - 80, yOptLo + 20);
  }, []);

  return <canvas ref={ref} width={600} height={256} className="w-full h-64 bg-gray-50 rounded border" />;
}
