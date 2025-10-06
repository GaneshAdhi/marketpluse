
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import AssetPriceChart from './AssetPriceChart';
import AssetRsiChart from './AssetRsiChart';
import VolumeChart from './VolumeChart';
import MacdChart from './MacdChart';
import AiTradingInsights from './AiTradingInsights';

const TradingView: React.FC = () => {
  const { assets, selectedAssetId, setSelectedAssetId } = useAppContext();
  const selectedAsset = assets.find(a => a.id === selectedAssetId);

  if (!selectedAsset) {
    return <div className="text-center p-8 text-gray-400">Select an asset to begin.</div>;
  }
  
  const assetColor = selectedAsset.id === 'btc' ? '#F7931A' : selectedAsset.id === 'eth' ? '#627EEA' : selectedAsset.id === 'sol' ? '#9945FF' : '#32D777';

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-lg shadow-lg p-4">
        <div className="flex items-center space-x-4">
          <span className="font-bold text-lg text-gray-200">Select Asset:</span>
          {assets.map(asset => (
            <button
              key={asset.id}
              onClick={() => setSelectedAssetId(asset.id)}
              className={`px-4 py-2 rounded-md font-semibold transition-colors duration-200 ${
                selectedAsset.id === asset.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {asset.symbol}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
            <AssetPriceChart asset={selectedAsset} color={assetColor} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AssetRsiChart asset={selectedAsset} />
                <VolumeChart asset={selectedAsset} color={assetColor} />
            </div>
             <MacdChart asset={selectedAsset} />
        </div>
        <div className="xl:col-span-1">
            <AiTradingInsights asset={selectedAsset} />
        </div>
      </div>
    </div>
  );
};

export default TradingView;
