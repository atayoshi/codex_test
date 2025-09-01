import { Package, Truck, CheckCircle } from "lucide-react";
import type { TransportStatus } from "../../types/shipment";

export default function StatusIcon({ status }: { status: TransportStatus }) {
  if (status === "transport") return <Truck className="w-4 h-4 text-blue-500" />;
  if (status === "completed") return <CheckCircle className="w-4 h-4 text-green-500" />;
  return <Package className="w-4 h-4 text-gray-500" />;
}
