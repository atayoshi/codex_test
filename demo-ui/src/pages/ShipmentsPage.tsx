import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle, Package, Truck } from "lucide-react";
import type { Shipment, TransportStatus } from "../types/shipment";
import { MOCK_SHIPMENTS } from "../data/mockShipments";
import ShipmentsFilterBar from "../components/filters/ShipmentsFilterBar";
import ShipmentsTable from "../components/table/ShipmentsTable";
import ShipmentDetail from "../components/detail/ShipmentDetail";

export default function ShipmentsPage() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<TransportStatus | "">("");

  const [view, setView] = useState<"list" | "detail">("list");
  const [selected, setSelected] = useState<Shipment | null>(null);

  const shipments = MOCK_SHIPMENTS;

  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const statusCounts = {
    today: shipments.length,
    transport: shipments.filter((s) => s.status === "transport").length,
    abnormal: shipments.filter((s) => s.temperatureStatus === "異常").length,
    completed: shipments.filter((s) => s.status === "completed").length,
  };

  const filtered = shipments.filter((s) =>
    (selectedProduct === "" || s.product === selectedProduct) &&
    (selectedVehicle === "" || s.vehicleId === selectedVehicle) &&
    (selectedStatus === "" || s.status === selectedStatus)
  );

  if (view === "detail" && selected) {
    return <ShipmentDetail shipment={selected} currentTime={currentTime} onBack={() => { setView("list"); setSelected(null); }} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-800 text-white px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">医薬品輸送環境監視システム</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm">{currentTime.toLocaleString("ja-JP")}</span>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-sm">D</div>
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
          <KpiCard title="本日の総出荷数" value={statusCounts.today} icon={<Package className="w-8 h-8 text-gray-400" />} />
          <KpiCard title="輸送中" value={statusCounts.transport} icon={<Truck className="w-8 h-8 text-blue-400" />} valueClass="text-blue-600" />
          <KpiCard title="温度異常" value={statusCounts.abnormal} icon={<AlertTriangle className="w-8 h-8 text-red-400" />} valueClass="text-red-600" />
          <KpiCard title="配送完了" value={statusCounts.completed} icon={<CheckCircle className="w-8 h-8 text-green-400" />} valueClass="text-green-600" />
        </div>

        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900">出荷一覧</h2>
          </div>

          <ShipmentsFilterBar
            selectedProduct={selectedProduct} setSelectedProduct={setSelectedProduct}
            selectedVehicle={selectedVehicle} setSelectedVehicle={setSelectedVehicle}
            selectedStatus={selectedStatus} setSelectedStatus={setSelectedStatus}
          />

          <ShipmentsTable
            shipments={filtered}
            onShowDetail={(s) => { setSelected(s); setView("detail"); }}
          />
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, icon, valueClass = "text-gray-900" }:{
  title: string; value: number | string; icon: React.ReactNode; valueClass?: string;
}) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-gray-600 text-sm">{title}</h3>
        {icon}
      </div>
      <p className={`text-3xl font-bold ${valueClass}`}>{value}</p>
    </div>
  );
}
