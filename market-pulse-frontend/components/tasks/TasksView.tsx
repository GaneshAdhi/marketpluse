import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { BellAlertIcon, CheckCircleIcon } from '../shared/icons/Icons';

const TasksView: React.FC = () => {
  const { contacts, alerts, toggleTaskCompletion } = useAppContext();

  const openTasks = contacts.flatMap(contact => 
    contact.tasks
      .filter(task => !task.completed)
      .map(task => ({ ...task, contactId: contact.id, contactName: contact.name }))
  );
  
  const completedTasks = contacts.flatMap(contact =>
    contact.tasks
      .filter(task => task.completed)
      .map(task => ({ ...task, contactId: contact.id, contactName: contact.name }))
  );


  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Open CRM Tasks */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 h-fit">
        <h2 className="text-xl font-bold text-gray-100 mb-4 flex items-center">
          <CheckCircleIcon className="h-6 w-6 mr-3 text-blue-400" />
          Open CRM Tasks
        </h2>
        {openTasks.length > 0 ? (
          <ul className="space-y-3">
            {openTasks.map(task => (
              <li key={task.id} className="flex items-center bg-gray-700/50 p-3 rounded-md">
                <input 
                  type="checkbox" 
                  checked={task.completed} 
                  onChange={() => toggleTaskCompletion(task.contactId, task.id)}
                  className="h-5 w-5 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500 cursor-pointer" 
                />
                <div className="ml-4">
                  <p className="font-semibold text-gray-200">{task.text}</p>
                  <p className="text-sm text-gray-400">For: {task.contactName}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 text-center py-4">No open tasks.</p>
        )}
      </div>

      {/* Recent RSI Alerts */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 h-fit">
        <h2 className="text-xl font-bold text-gray-100 mb-4 flex items-center">
          <BellAlertIcon className="h-6 w-6 mr-3 text-yellow-400" />
          All Recent Alerts
        </h2>
        {alerts.length > 0 ? (
          <ul className="space-y-3">
            {alerts.map(alert => (
              <li key={alert.id} className="flex justify-between items-center bg-gray-700/50 p-3 rounded-md">
                <div className="flex items-center">
                  <span className={`w-3 h-3 rounded-full mr-3 ${alert.condition === 'Overbought' ? 'bg-red-500' : 'bg-green-500'}`}></span>
                  <div>
                    <p className="font-semibold text-gray-200">{alert.assetName}</p>
                    <p className="text-xs text-gray-400">{new Date(alert.timestamp).toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${alert.condition === 'Overbought' ? 'text-red-400' : 'text-green-400'}`}>{alert.condition}</p>
                  <p className="text-sm text-gray-400">RSI: {alert.rsiValue}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 text-center py-4">No recent alerts.</p>
        )}
      </div>
      
      {/* Completed Tasks */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 h-fit lg:col-span-2">
         <h2 className="text-xl font-bold text-gray-100 mb-4 flex items-center">
          <CheckCircleIcon className="h-6 w-6 mr-3 text-green-400" />
          Completed Tasks
        </h2>
        {completedTasks.length > 0 ? (
          <ul className="space-y-3">
            {completedTasks.map(task => (
              <li key={task.id} className="flex items-center bg-gray-900/50 p-3 rounded-md">
                <input 
                  type="checkbox" 
                  checked={task.completed} 
                  onChange={() => toggleTaskCompletion(task.contactId, task.id)}
                  className="h-5 w-5 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500 cursor-pointer" 
                />
                <div className="ml-4">
                  <p className="font-semibold text-gray-500 line-through">{task.text}</p>
                  <p className="text-sm text-gray-500">For: {task.contactName}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
           <p className="text-gray-400 text-center py-4">No completed tasks.</p>
        )}
      </div>
    </div>
  );
};

export default TasksView;