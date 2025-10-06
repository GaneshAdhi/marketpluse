
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import ContactList from './ContactList';
import ContactDetail from './ContactDetail';
import type { Contact } from '../../types';

const CrmView: React.FC = () => {
  const { contacts } = useAppContext();
  const [selectedContact, setSelectedContact] = useState<Contact | null>(contacts[0] || null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6 h-full">
      <div className="md:col-span-1 xl:col-span-1">
        <ContactList 
          contacts={contacts} 
          selectedContact={selectedContact}
          onSelectContact={setSelectedContact}
        />
      </div>
      <div className="md:col-span-2 xl:col-span-3">
        {selectedContact ? (
          <ContactDetail contact={selectedContact} />
        ) : (
          <div className="flex items-center justify-center h-full bg-gray-800 rounded-lg shadow-lg">
            <p className="text-gray-400">Select a contact to view details.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CrmView;
