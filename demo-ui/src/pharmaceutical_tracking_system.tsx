// src/pharmaceutical_tracking_system.tsx
import { useState, useEffect, useRef } from "react";
import {
  Package,
  Truck,
  AlertTriangle,
  CheckCircle,
  Info,
  ChevronDown,
  ArrowLeft,
  Thermometer,
  Video,
} from "lucide-react";

// ---- 型定義（まずは必要最小限） ----
type TransportStatus = "transport" | "completed";
type TransportStatusLabel = "輸送中" | "配送完了";
type TemperatureStatus = "正常" | "異常";

interface Shipment {
  id: number;
  product: string;
  lot: string;
  quantity: number;
  vehicleId: string;
  origin: string;
  destination: string;
  logistics: string;
  transportStatus: TransportStatusLabel;
  temperatureStatus: TemperatureStatus;
  shipmentTime: string;
  status: TransportStatus;
  driver: string;
  originFull: string;
  destinationFull: string;
  expiryDate: string;
}

const PharmaceuticalTrackingSystem = () => {
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [selectedVehicle, setSelectedVehicle] = useState<string>("");
  const [selectedStatus, setSelectedStatus] = useState<TransportStatus | "">(
    ""
  );
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [currentView, setCurrentView] = useState<"list" | "detail">("list");
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(
    null
  );
  const chartRef = useRef<HTMLCanvasElement | null>(null);

  // サンプルデータ
  const [shipments] = useState<Shipment[]>([
    {
      id: 1,
      product: "血液製剤",
      lot: "BLD-2024-004",
      quantity: 11,
      vehicleId: "TR-001",
      origin: "○○ロジ",
      destination: "○○病院",
      logistics: "○○運輸",
      transportStatus: "輸送中",
      temperatureStatus: "正常",
      shipmentTime: "2025/8/20 10:00",
      status: "transport",
      driver: "田中一郎",
      originFull: "○○ロジ 東京工場",
      destinationFull: "○○病院",
      expiryDate: "2028/10/31",
    },
    {
      id: 2,
      product: "ワクチン",
      lot: "BLD-2024-004",
      quantity: 11,
      vehicleId: "TR-001",
      origin: "○○ロジ",
      destination: "○○病院",
      logistics: "○○運輸",
      transportStatus: "輸送中",
      temperatureStatus: "正常",
      shipmentTime: "2025/8/20 10:03",
      status: "transport",
      driver: "田中一郎",
      originFull: "○○ロジ 東京工場",
      destinationFull: "○○病院",
      expiryDate: "2028/10/31",
    },
    {
      id: 3,
      product: "抗生物質",
      lot: "BLD-2024-004",
      quantity: 11,
      vehicleId: "TR-004",
      origin: "△△ロジ",
      destination: "△△運輸",
      logistics: "△△運輸",
      transportStatus: "配送完了",
      temperatureStatus: "異常",
      shipmentTime: "2025/8/20 9:00",
      status: "completed",
      driver: "鈴木一郎",
      originFull: "△△ロジ 大阪工場",
      destinationFull: "△△病院",
      expiryDate: "2028/10/31",
    },
    {
      id: 4,
      product: "抗がん剤",
      lot: "BLD-2024-004",
      quantity: 11,
      vehicleId: "TR-002",
      origin: "□□ロジ",
      destination: "□□病院",
      logistics: "□□運輸",
      transportStatus: "輸送中",
      temperatureStatus: "正常",
      shipmentTime: "2025/8/20 13:00",
      status: "transport",
      driver: "佐藤次郎",
      originFull: "□□ロジ 名古屋工場",
      destinationFull: "□□病院",
      expiryDate: "2028/10/31",
    },
    {
      id: 5,
      product: "抗がん剤",
      lot: "BLD-2024-004",
      quantity: 11,
      vehicleId: "TR-003",
      origin: "□□ロジ",
      destination: "□□運輸",
      logistics: "□□運輸",
      transportStatus: "配送完了",
      temperatureStatus: "正常",
      shipmentTime: "2025/8/20 13:00",
      status: "completed",
      driver: "高橋三郎",
      originFull: "□□ロジ 名古屋工場",
      destinationFull: "□□運輸",
      expiryDate: "2028/10/31",
    },
  ]);

  // 温度データ（サンプル）
  const temperatureData: { time: string; temperature: number }[] = [
    { time: "10:00", temperature: 4.2 },
    { time: "10:30", temperature: 4.5 },
    { time: "11:00", temperature: 4.1 },
    { time: "11:30", temperature: 4.8 },
    { time: "12:00", temperature: 4.3 },
    { time: "12:30", temperature: 4.6 },
    { time: "13:00", temperature: 4.2 },
  ];

  const showDetail = (shipment: Shipment) => {
    setSelectedShipment(shipment);
    setCurrentView("detail");
  };

  const showList = () => {
    setCurrentView("list");
    setSelectedShipment(null);
  };

  // 時計更新
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 温度グラフ描画
  const drawTemperatureChart = (canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // クリア
    ctx.clearRect(0, 0, width, height);

    // 余白
    const padding = { top: 40, right: 40, bottom: 60, left: 60 };
    const graphWidth = width - padding.left - padding.right;
    const graphHeight = height - padding.top - padding.bottom;

    // 温度範囲
    const minTemp = -3;
    const maxTemp = 12;
    const tempRange = maxTemp - minTemp;

    // 背景
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    // グリッド
    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 1;

    // 水平線
    for (let i = 0; i <= 10; i++) {
      const y = padding.top + (graphHeight * i) / 10;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(padding.left + graphWidth, y);
      ctx.stroke();
    }

    // 垂直線
    for (let i = 0; i <= 6; i++) {
      const x = padding.left + (graphWidth * i) / 6;
      ctx.beginPath();
      ctx.moveTo(x, padding.top);
      ctx.lineTo(x, padding.top + graphHeight);
      ctx.stroke();
    }

    // 危険ライン（赤）
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);

    const dangerHighY =
      padding.top + graphHeight * (1 - (10 - minTemp) / tempRange);
    ctx.beginPath();
    ctx.moveTo(padding.left, dangerHighY);
    ctx.lineTo(padding.left + graphWidth, dangerHighY);
    ctx.stroke();

    const dangerLowY =
      padding.top + graphHeight * (1 - (-1 - minTemp) / tempRange);
    ctx.beginPath();
    ctx.moveTo(padding.left, dangerLowY);
    ctx.lineTo(padding.left + graphWidth, dangerLowY);
    ctx.stroke();

    // 最適ライン（緑）
    ctx.strokeStyle = "#10b981";
    ctx.setLineDash([3, 3]);

    const optimalHighY =
      padding.top + graphHeight * (1 - (6 - minTemp) / tempRange);
    ctx.beginPath();
    ctx.moveTo(padding.left, optimalHighY);
    ctx.lineTo(padding.left + graphWidth, optimalHighY);
    ctx.stroke();

    const optimalLowY =
      padding.top + graphHeight * (1 - (2 - minTemp) / tempRange);
    ctx.beginPath();
    ctx.moveTo(padding.left, optimalLowY);
    ctx.lineTo(padding.left + graphWidth, optimalLowY);
    ctx.stroke();

    // 温度ライン
    ctx.setLineDash([]);
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3;
    ctx.beginPath();

    temperatureData.forEach((d, i) => {
      const x = padding.left + (graphWidth * i) / (temperatureData.length - 1);
      const y =
        padding.top + graphHeight * (1 - (d.temperature - minTemp) / tempRange);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // データポイント
    ctx.fillStyle = "#2563eb";
    temperatureData.forEach((d, i) => {
      const x = padding.left + (graphWidth * i) / (temperatureData.length - 1);
      const y =
        padding.top + graphHeight * (1 - (d.temperature - minTemp) / tempRange);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fill();
    });

    // ラベル
    ctx.fillStyle = "#374151";
    ctx.font = "12px sans-serif";

    // Y軸ラベル
    for (let i = 0; i <= 10; i++) {
      const temp = minTemp + (tempRange * i) / 10;
      const y = padding.top + graphHeight - (graphHeight * i) / 10;
      ctx.fillText(temp.toFixed(0) + "°C", 10, y + 4);
    }

    // X軸ラベル
    temperatureData.forEach((d, i) => {
      const x = padding.left + (graphWidth * i) / (temperatureData.length - 1);
      ctx.fillText(d.time, x - 15, height - 20);
    });

    // テキスト
    ctx.fillStyle = "#ef4444";
    ctx.fillText("危険 10°C", padding.left + graphWidth - 80, dangerHighY - 10);
    ctx.fillText("危険 -1°C", padding.left + graphWidth - 80, dangerLowY + 20);

    ctx.fillStyle = "#10b981";
    ctx.fillText("最適 6°C", padding.left + graphWidth - 80, optimalHighY - 10);
    ctx.fillText("最低 2°C", padding.left + graphWidth - 80, optimalLowY + 20);
  };

  useEffect(() => {
    if (currentView === "detail" && chartRef.current) {
      drawTemperatureChart(chartRef.current);
    }
  }, [currentView, selectedShipment]);

  // ステータス別集計
  const statusCounts = {
    today: shipments.length,
    transport: shipments.filter((s) => s.status === "transport").length,
    abnormal: shipments.filter((s) => s.temperatureStatus === "異常").length,
    completed: shipments.filter((s) => s.status === "completed").length,
  };

  // フィルタリング
  const filteredShipments = shipments.filter((shipment) => {
    return (
      (selectedProduct === "" || shipment.product === selectedProduct) &&
      (selectedVehicle === "" || shipment.vehicleId === selectedVehicle) &&
      (selectedStatus === "" || shipment.status === selectedStatus)
    );
  });

  const getStatusIcon = (status: TransportStatus) => {
    switch (status) {
      case "transport":
        return <Truck className="w-4 h-4 text-blue-500" />;
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      default:
        return <Package className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: TransportStatus) => {
    switch (status) {
      case "transport":
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
            輸送中
          </span>
        );
      case "completed":
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
            配送完了
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
            -
          </span>
        );
    }
  };

  const getTemperatureStatusBadge = (status: TemperatureStatus) => {
    switch (status) {
      case "正常":
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
            ✓ 正常
          </span>
        );
      case "異常":
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">
            ⚠ 異常
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
            -
          </span>
        );
    }
  };

  // 詳細画面（shipment を引数に取る：null問題回避）
  const renderDetailView = (shipment: Shipment) => (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-800 text-white px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button
              onClick={showList}
              className="flex items-center text-blue-400 hover:text-blue-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              一覧に戻る
            </button>
            <h1 className="text-xl font-semibold">
              {shipment.product} - 詳細情報
            </h1>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-600 text-white">
              <Truck className="w-4 h-4 mr-1" />
              {shipment.transportStatus}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm">{currentTime.toLocaleString("ja-JP")}</span>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-sm">
                D
              </div>
              <span className="ml-2">DENSO admin</span>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center mb-4">
                <Package className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="text-lg font-semibold">医薬品情報</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-600">医薬品名</span>
                  <p className="font-medium">{shipment.product}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">製造番号</span>
                  <p className="font-medium">{shipment.lot}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">数量</span>
                  <p className="font-medium">{shipment.quantity}箱(1000個)</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">有効期限</span>
                  <p className="font-medium">{shipment.expiryDate}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center mb-4">
                <Truck className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="text-lg font-semibold">配送情報</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-600">車両ID</span>
                  <p className="font-medium">{shipment.vehicleId}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">運転手</span>
                  <p className="font-medium">{shipment.driver}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">出荷元</span>
                  <p className="font-medium">{shipment.originFull}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">出荷先</span>
                  <p className="font-medium">{shipment.destinationFull}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Thermometer className="w-5 h-5 text-gray-600 mr-2" />
                  <h3 className="text-lg font-semibold">温度監視状況</h3>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">最新更新</div>
                  <div className="font-medium">17:14:57</div>
                  <div className="text-sm text-gray-600">自律高設時間</div>
                  <div className="font-medium">12min</div>
                </div>
              </div>

              <div className="h-64 mb-4 bg-gray-50 rounded border">
                <canvas
                  ref={chartRef}
                  width={600}
                  height={256}
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center mb-4">
                <Video className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="text-lg font-semibold">トラック内モニタリング映像</h3>
              </div>
              <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
                <div className="relative z-10 text-center">
                  <Video className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-300 text-sm">ライブ映像配信中</p>
                  <div className="flex items-center justify-center mt-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2" />
                    <span className="text-red-400 text-xs">REC</span>
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs">
                  車両ID: {shipment.vehicleId}
                </div>
                <div className="absolute top-4 right-4 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs">
                  {currentTime.toLocaleTimeString("ja-JP")}
                </div>
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs">
                  温度: 4.2°C | 湿度: 65%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // メインのレンダリング分岐
  if (currentView === "detail" && selectedShipment) {
    return renderDetailView(selectedShipment);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-800 text-white px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">医薬品輸送環境監視システム</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm">{currentTime.toLocaleString("ja-JP")}</span>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-sm">
                D
              </div>
              <span className="ml-2">DENSO admin</span>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">1件の出荷で温度異常が検出されています。</p>
        </div>

        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">本日の総出荷数</h3>
              <Package className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{statusCounts.today}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">輸送中</h3>
              <Truck className="w-8 h-8 text-blue-400" />
            </div>
            <p className="text-3xl font-bold text-blue-600">{statusCounts.transport}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">温度異常</h3>
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
            <p className="text-3xl font-bold text-red-600">{statusCounts.abnormal}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">配送完了</h3>
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <p className="text-3xl font-bold text-green-600">{statusCounts.completed}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900">出荷一覧</h2>
          </div>

          <div className="px-6 py-4 bg-gray-50 border-b">
            <div className="grid grid-cols-3 gap-4">
              <div className="relative">
                <select
                  className="w-full p-2 border border-gray-300 rounded-md bg-white appearance-none pr-8"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                >
                  <option value="">医薬品名</option>
                  <option value="血液製剤">血液製剤</option>
                  <option value="ワクチン">ワクチン</option>
                  <option value="抗生物質">抗生物質</option>
                  <option value="抗がん剤">抗がん剤</option>
                </select>
                <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-gray-400" />
              </div>

              <div className="relative">
                <select
                  className="w-full p-2 border border-gray-300 rounded-md bg-white appearance-none pr-8"
                  value={selectedVehicle}
                  onChange={(e) => setSelectedVehicle(e.target.value)}
                >
                  <option value="">車両ID</option>
                  <option value="TR-001">TR-001</option>
                  <option value="TR-002">TR-002</option>
                  <option value="TR-003">TR-003</option>
                  <option value="TR-004">TR-004</option>
                </select>
                <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-gray-400" />
              </div>

              <div className="relative">
                <select
                  className="w-full p-2 border border-gray-300 rounded-md bg-white appearance-none pr-8"
                  value={selectedStatus}
                  onChange={(e) =>
                    setSelectedStatus(e.target.value as TransportStatus | "")
                  }
                >
                  <option value="">輸送ステータス</option>
                  <option value="transport">輸送中</option>
                  <option value="completed">配送完了</option>
                </select>
                <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="border-b">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    医薬品名
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    製造番号
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    数量
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    車両ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    出荷元
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    出荷先
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    物流会社
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    輸送ステータス
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    温度ステータス
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    出荷日時
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    詳細
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredShipments.map((shipment) => (
                  <tr key={shipment.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {shipment.product}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {shipment.lot}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {shipment.quantity}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {shipment.vehicleId}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {shipment.origin}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {shipment.destination}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 flex items-center">
                      {getStatusIcon(shipment.status)}
                      <span className="ml-2">{shipment.logistics}</span>
                    </td>
                    <td className="px-4 py-4 text-sm">
                      {getStatusBadge(shipment.status)}
                    </td>
                    <td className="px-4 py-4 text-sm">
                      {getTemperatureStatusBadge(shipment.temperatureStatus)}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {shipment.shipmentTime}
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <button
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                        onClick={() => showDetail(shipment)}
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};


export default PharmaceuticalTrackingSystem;
