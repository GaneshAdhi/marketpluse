// components/dashboard/DashboardTokenView.tsx

import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import AssetPriceChart from "../trading/AssetPriceChart";
import AssetRsiChart from "../trading/AssetRsiChart";

const DashboardTokenView: React.FC = () => {
  const { assets } = useAppContext();
  const [selectedAssetId, setSelectedAssetId] = useState<string>(
    assets[0]?.id || ""
  );

  const selectedAsset = assets.find((a) => a.id === selectedAssetId);

  const handleAssetChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedAssetId(event.target.value);
  };

  if (!selectedAsset) {
    return (
      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-100">Market QuickView</h2>
        <p className="text-gray-400 mt-4">
          No asset data available to display.
        </p>
      </div>
    );
  }

  const assetColorMap: { [key: string]: string } = {
    btc: "#F7931A",
    eth: "#627EEA",
    sol: "#9945FF",
    tsla: "#E82127",
    link: "#375BD2",
  };
  const assetColor = assetColorMap[selectedAsset.id] || "#32D777";

  // --- RSI Status and Color Logic ---
  const getRsiStatus = () => {
    if (selectedAsset.currentRsi > 70)
      return { text: "Overbought", color: "text-red-400" };
    if (selectedAsset.currentRsi < 30)
      return { text: "Oversold", color: "text-green-400" };
    return { text: "Normal", color: "text-gray-300" };
  };
  const rsiStatus = getRsiStatus();

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-4">
        <h2 className="text-xl font-bold text-gray-100">Market QuickView</h2>
        <div className="flex items-center gap-4">
          <label
            htmlFor="token-select"
            className="text-sm font-medium text-gray-300"
          >
            Select Token:
          </label>
          <select
            id="token-select"
            value={selectedAssetId}
            onChange={handleAssetChange}
            className="bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:ring-indigo-500 focus:border-indigo-500"
          >
            {assets.map((asset) => (
              <option key={asset.id} value={asset.id}>
                {asset.name} ({asset.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-gray-900/50 p-4 rounded-lg">
        <div>
          <p className="text-sm text-gray-400">
            Current Price ({selectedAsset.symbol})
          </p>
          <p className="text-2xl font-bold text-white">
            ${selectedAsset.currentPrice.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Current RSI (14)</p>
          <p className="text-2xl font-bold text-white">
            {selectedAsset.currentRsi.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-400">RSI Status</p>
          <p className={`text-2xl font-bold ${rsiStatus.color}`}>
            {rsiStatus.text}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-80">
          <AssetPriceChart asset={selectedAsset} color={assetColor} />
        </div>
        <div className="h-80">
          <AssetRsiChart asset={selectedAsset} />
        </div>
      </div>
    </div>
  );
};

export default DashboardTokenView;
