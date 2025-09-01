export type TransportStatus = "transport" | "completed";
export type TransportStatusLabel = "輸送中" | "配送完了";
export type TemperatureStatus = "正常" | "異常";

export interface Shipment {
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
