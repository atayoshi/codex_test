import { Info } from "lucide-react";
import type { Shipment } from "../../types/shipment";
import StatusBadge from "../badges/StatusBadge";
import TemperatureStatusBadge from "../badges/TemperatureStatusBadge";
// import StatusIcon from "../icons/StatusIcon";

type Props = { shipments: Shipment[]; onShowDetail: (s: Shipment) => void; };

export default function ShipmentsTable({ shipments, onShowDetail }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr className="border-b">
            {["医薬品名","製造番号","数量","車両ID","出荷元","出荷先","物流会社","輸送ステータス","温度ステータス","出荷日時","詳細"]
              .map(h => <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {shipments.map((s) => (
            <tr key={s.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-4 text-sm text-gray-900">{s.product}</td>
              <td className="px-4 py-4 text-sm text-gray-600">{s.lot}</td>
              <td className="px-4 py-4 text-sm text-gray-600">{s.quantity}</td>
              <td className="px-4 py-4 text-sm text-gray-600">{s.vehicleId}</td>
              <td className="px-4 py-4 text-sm text-gray-600">{s.origin}</td>
              <td className="px-4 py-4 text-sm text-gray-600">{s.destination}</td>
              <td className="px-4 py-4 text-sm text-gray-600 flex items-center">
                {/* <StatusIcon status={s.status} /> */}
                <span className="ml-2">{s.logistics}</span>
              </td>
              <td className="px-4 py-4 text-sm"><StatusBadge status={s.status} /></td>
              <td className="px-4 py-4 text-sm"><TemperatureStatusBadge status={s.temperatureStatus} /></td>
              <td className="px-4 py-4 text-sm text-gray-600">{s.shipmentTime}</td>
              <td className="px-4 py-4 text-sm">
                <button className="text-blue-600 hover:text-blue-800 transition-colors"
                        onClick={() => onShowDetail(s)}>
                  <Info className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
