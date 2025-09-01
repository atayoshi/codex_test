import type { TemperatureStatus } from "../../types/shipment";

export default function TemperatureStatusBadge({ status }: { status: TemperatureStatus }) {
  if (status === "正常") {
    return <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">✓ 正常</span>;
  }
  if (status === "異常") {
    return <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">⚠ 異常</span>;
  }
  return <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">-</span>;
}
