import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { KpiCard } from './KpiCard';
import AssetPerformanceChart from './AssetPerformanceChart';
import PortfolioDistributionChart from './PortfolioDistributionChart';
import CrmStatusChart from './CrmStatusChart';
import { ArrowTrendingUpIcon, BellAlertIcon, CheckCircleIcon, UsersIcon } from '../shared/icons/Icons';
import DashboardTokenView from './DashboardTokenView';

const Dashboard: React.FC = () => {
  const { assets, contacts, alerts } = useAppContext();

  // Assuming 1 unit of each asset for portfolio value calculation
  const totalPortfolioValue = assets.reduce((acc, asset) => acc + asset.currentPrice, 0);
  const openTasksCount = contacts.flatMap(c => c.tasks.filter(t => !t.completed)).length;
  const clientCount = contacts.filter(c => c.status === 'Client').length;
  const recentAlertsCount = alerts.length;

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard 
          title="Portfolio Value" 
          value={`$${totalPortfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={ArrowTrendingUpIcon} 
          color="green" 
        />
        <KpiCard 
          title="Active Clients" 
          value={clientCount.toString()} 
          icon={UsersIcon} 
          color="blue" 
        />
        <KpiCard 
          title="Open Tasks" 
          value={openTasksCount.toString()} 
          icon={CheckCircleIcon} 
          color="indigo" 
        />
        <KpiCard 
          title="Recent Alerts" 
          value={recentAlertsCount.toString()} 
          icon={BellAlertIcon} 
          color="red" 
        />
      </div>

      {/* New Token View */}
      <DashboardTokenView />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AssetPerformanceChart assets={assets} />
        <PortfolioDistributionChart assets={assets} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
        <CrmStatusChart contacts={contacts} />
      </div>
    </div>
  );
};

export default Dashboard;