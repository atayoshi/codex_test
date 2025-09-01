import { ArrowLeft, Package, Truck, Thermometer, Video } from "lucide-react";
import TemperatureChart from "./TEmperatureChart";
import type { Shipment } from "../../types/shipment";

type Props = { shipment: Shipment; currentTime: Date; onBack: () => void; };

export default function ShipmentDetail({ shipment, currentTime, onBack }: Props) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-800 text-white px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button onClick={onBack} className="flex items-center text-blue-400 hover:text-blue-300">
              <ArrowLeft className="w-4 h-4 mr-1" /> 一覧に戻る
            </button>
            <h1 className="text-xl font-semibold">{shipment.product} - 詳細情報</h1>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-600 text-white">
              <Truck className="w-4 h-4 mr-1" /> {shipment.transportStatus}
            </span>
          </div>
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
        <div className="grid grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center mb-4">
                <Package className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="text-lg font-semibold">医薬品情報</h3>
              </div>
              <div className="space-y-3">
                <div><span className="text-sm text-gray-600">医薬品名</span><p className="font-medium">{shipment.product}</p></div>
                <div><span className="text-sm text-gray-600">製造番号</span><p className="font-medium">{shipment.lot}</p></div>
                <div><span className="text-sm text-gray-600">数量</span><p className="font-medium">{shipment.quantity}箱(1000個)</p></div>
                <div><span className="text-sm text-gray-600">有効期限</span><p className="font-medium">{shipment.expiryDate}</p></div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center mb-4">
                <Truck className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="text-lg font-semibold">配送情報</h3>
              </div>
              <div className="space-y-3">
                <div><span className="text-sm text-gray-600">車両ID</span><p className="font-medium">{shipment.vehicleId}</p></div>
                <div><span className="text-sm text-gray-600">運転手</span><p className="font-medium">{shipment.driver}</p></div>
                <div><span className="text-sm text-gray-600">出荷元</span><p className="font-medium">{shipment.originFull}</p></div>
                <div><span className="text-sm text-gray-600">出荷先</span><p className="font-medium">{shipment.destinationFull}</p></div>
              </div>
            </div>
          </div>

          <div className="space-y-6 col-span-2">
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

              <TemperatureChart />
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center mb-4">
                <Video className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="text-lg font-semibold">トラック内モニタリング映像</h3>
              </div>
              <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
                <div className="relative z-10 text-center text-gray-300">ライブ映像配信中</div>
                <div className="absolute top-4 left-4 bg-black/60 text-white px-2 py-1 rounded text-xs">車両ID: {shipment.vehicleId}</div>
                <div className="absolute top-4 right-4 bg-black/60 text-white px-2 py-1 rounded text-xs">{currentTime.toLocaleTimeString("ja-JP")}</div>
                <div className="absolute bottom-4 left-4 bg-black/60 text-white px-2 py-1 rounded text-xs">温度: 4.2°C | 湿度: 65%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
