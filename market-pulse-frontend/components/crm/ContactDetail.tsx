import React, { useState } from 'react';
import type { Contact, Task, Interaction } from '../../types';
import { useAppContext } from '../../context/AppContext';
import AiCrmActions from './AiCrmActions';
import { EnvelopeIcon, PhoneIcon, CheckCircleIcon, ChatBubbleLeftRightIcon, PencilIcon, TrashIcon } from '../shared/icons/Icons';

interface ContactDetailProps {
  contact: Contact;
}

const ContactDetail: React.FC<ContactDetailProps> = ({ contact }) => {
  const { toggleTaskCompletion, addTask, editTask, deleteTask } = useAppContext();
  const [newTaskText, setNewTaskText] = useState('');
  const [editingTask, setEditingTask] = useState<{ id: string; text: string } | null>(null);

  const statusColors: Record<Contact['status'], string> = {
    Lead: 'border-yellow-500 text-yellow-400',
    Contact: 'border-blue-500 text-blue-400',
    Client: 'border-green-500 text-green-400',
  };
  
  const handleAddTask = () => {
    if (newTaskText.trim()) {
      addTask(contact.id, newTaskText.trim());
      setNewTaskText('');
    }
  };

  const handleSaveEdit = () => {
    if (editingTask && editingTask.text.trim()) {
      editTask(contact.id, editingTask.id, editingTask.text.trim());
      setEditingTask(null);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6 h-full overflow-y-auto">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">{contact.name}</h2>
          <p className="text-gray-400">{contact.company}</p>
        </div>
        <span className={`px-3 py-1 text-sm font-semibold rounded-full border-2 ${statusColors[contact.status]}`}>
          {contact.status}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="space-y-4 mb-8">
            <h3 className="text-lg font-semibold text-gray-200 border-b border-gray-700 pb-2">Contact Information</h3>
            <p className="flex items-center text-gray-300"><EnvelopeIcon className="h-5 w-5 mr-3 text-gray-400" /> {contact.email}</p>
            <p className="flex items-center text-gray-300"><PhoneIcon className="h-5 w-5 mr-3 text-gray-400" /> {contact.phone}</p>
          </div>

          <div className="space-y-4 mb-8">
            <h3 className="text-lg font-semibold text-gray-200 border-b border-gray-700 pb-2 flex items-center">
              <CheckCircleIcon className="h-5 w-5 mr-3" />Tasks
            </h3>
            <div className="space-y-3">
              {contact.tasks.map((task: Task) => (
                <div key={task.id} className="flex items-center group">
                  <input type="checkbox" checked={task.completed} onChange={() => toggleTaskCompletion(contact.id, task.id)} className="h-5 w-5 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500 cursor-pointer flex-shrink-0" />
                  {editingTask?.id === task.id ? (
                     <div className="flex-grow flex items-center gap-2 ml-3">
                        <input
                            type="text"
                            value={editingTask.text}
                            onChange={(e) => setEditingTask({...editingTask, text: e.target.value})}
                            onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
                            className="w-full bg-gray-600 border border-gray-500 rounded-md py-1 px-2 text-gray-200 focus:ring-indigo-500 focus:border-indigo-500"
                            autoFocus
                        />
                         <button onClick={handleSaveEdit} className="text-green-400 hover:text-green-300"><CheckCircleIcon className="w-5 h-5"/></button>
                         <button onClick={() => setEditingTask(null)} className="text-red-400 hover:text-red-300">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                         </button>
                     </div>
                  ) : (
                    <div className="flex-grow flex items-center justify-between ml-3">
                      <span className={` ${task.completed ? 'line-through text-gray-500' : 'text-gray-300'}`}>{task.text}</span>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={() => setEditingTask({id: task.id, text: task.text})} className="text-gray-400 hover:text-white"><PencilIcon className="w-4 h-4"/></button>
                         <button onClick={() => deleteTask(contact.id, task.id)} className="text-gray-400 hover:text-red-400"><TrashIcon className="w-4 h-4"/></button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
             <div className="mt-4 flex gap-2">
                <input
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                    placeholder="Add a new task..."
                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:ring-indigo-500 focus:border-indigo-500"
                />
                <button onClick={handleAddTask} className="bg-indigo-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50" disabled={!newTaskText.trim()}>
                    Add
                </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-200 border-b border-gray-700 pb-2 flex items-center">
              <ChatBubbleLeftRightIcon className="h-5 w-5 mr-3" />Interaction History
            </h3>
            {contact.interactions.map((interaction: Interaction) => (
              <div key={interaction.id} className="bg-gray-700/50 p-3 rounded-md">
                <p className="font-bold text-gray-200">{interaction.type} on {interaction.date}</p>
                <p className="text-sm text-gray-400">{interaction.summary}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <AiCrmActions contact={contact} />
        </div>
      </div>
    </div>
  );
};

export default ContactDetail;