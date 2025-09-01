import { ChevronDown } from "lucide-react";
import type { TransportStatus } from "../../types/shipment";

type Props = {
  selectedProduct: string; setSelectedProduct: (v: string) => void;
  selectedVehicle: string; setSelectedVehicle: (v: string) => void;
  selectedStatus: TransportStatus | ""; setSelectedStatus: (v: TransportStatus | "") => void;
};

export default function ShipmentsFilterBar(p: Props) {
  return (
    <div className="px-6 py-4 bg-gray-50 border-b">
      <div className="grid grid-cols-3 gap-4">
        <div className="relative">
          <select className="w-full p-2 border border-gray-300 rounded-md bg-white appearance-none pr-8"
                  value={p.selectedProduct} onChange={(e) => p.setSelectedProduct(e.target.value)}>
            <option value="">医薬品名</option>
            <option value="血液製剤">血液製剤</option>
            <option value="ワクチン">ワクチン</option>
            <option value="抗生物質">抗生物質</option>
            <option value="抗がん剤">抗がん剤</option>
          </select>
          <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-gray-400" />
        </div>

        <div className="relative">
          <select className="w-full p-2 border border-gray-300 rounded-md bg-white appearance-none pr-8"
                  value={p.selectedVehicle} onChange={(e) => p.setSelectedVehicle(e.target.value)}>
            <option value="">車両ID</option>
            {["TR-001","TR-002","TR-003","TR-004"].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
          <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-gray-400" />
        </div>

        <div className="relative">
          <select className="w-full p-2 border border-gray-300 rounded-md bg-white appearance-none pr-8"
                  value={p.selectedStatus} onChange={(e) => p.setSelectedStatus(e.target.value as TransportStatus | "")}>
            <option value="">輸送ステータス</option>
            <option value="transport">輸送中</option>
            <option value="completed">配送完了</option>
          </select>
          <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-gray-400" />
        </div>
      </div>
    </div>
  );
}
