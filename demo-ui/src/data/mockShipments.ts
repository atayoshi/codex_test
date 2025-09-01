import type { Shipment } from "../types/shipment";

export const MOCK_SHIPMENTS: Shipment[] = [
  {
    id: 1, product: "血液製剤", lot: "BLD-2024-004", quantity: 11,
    vehicleId: "TR-001", origin: "○○ロジ", destination: "○○病院",
    logistics: "○○運輸", transportStatus: "輸送中", temperatureStatus: "正常",
    shipmentTime: "2025/8/20 10:00", status: "transport", driver: "田中一郎",
    originFull: "○○ロジ 東京工場", destinationFull: "○○病院", expiryDate: "2028/10/31",
  },
  {
    id: 2, product: "ワクチン", lot: "BLD-2024-004", quantity: 11,
    vehicleId: "TR-001", origin: "○○ロジ", destination: "○○病院",
    logistics: "○○運輸", transportStatus: "輸送中", temperatureStatus: "正常",
    shipmentTime: "2025/8/20 10:03", status: "transport", driver: "田中一郎",
    originFull: "○○ロジ 東京工場", destinationFull: "○○病院", expiryDate: "2028/10/31",
  },
  {
    id: 3, product: "抗生物質", lot: "BLD-2024-004", quantity: 11,
    vehicleId: "TR-004", origin: "△△ロジ", destination: "△△運輸",
    logistics: "△△運輸", transportStatus: "配送完了", temperatureStatus: "異常",
    shipmentTime: "2025/8/20 9:00", status: "completed", driver: "鈴木一郎",
    originFull: "△△ロジ 大阪工場", destinationFull: "△△病院", expiryDate: "2028/10/31",
  },
  {
    id: 4, product: "抗がん剤", lot: "BLD-2024-004", quantity: 11,
    vehicleId: "TR-002", origin: "□□ロジ", destination: "□□病院",
    logistics: "□□運輸", transportStatus: "輸送中", temperatureStatus: "正常",
    shipmentTime: "2025/8/20 13:00", status: "transport", driver: "佐藤次郎",
    originFull: "□□ロジ 名古屋工場", destinationFull: "□□病院", expiryDate: "2028/10/31",
  },
  {
    id: 5, product: "抗がん剤", lot: "BLD-2024-004", quantity: 11,
    vehicleId: "TR-003", origin: "□□ロジ", destination: "□□運輸",
    logistics: "□□運輸", transportStatus: "配送完了", temperatureStatus: "正常",
    shipmentTime: "2025/8/20 13:00", status: "completed", driver: "高橋三郎",
    originFull: "□□ロジ 名古屋工場", destinationFull: "□□運輸", expiryDate: "2028/10/31",
  },
];
