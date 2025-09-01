import type { TransportStatus } from "../../types/shipment";

export default function StatusBadge({ status }: { status: TransportStatus }) {
  if (status === "transport") {
    return <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">輸送中</span>;
  }
  if (status === "completed") {
    return <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">配送完了</span>;
  }
  return <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">-</span>;
}
