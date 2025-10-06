import React, { useState, useMemo } from 'react';
import type { Contact } from '../../types';

interface ContactListProps {
  contacts: Contact[];
  selectedContact: Contact | null;
  onSelectContact: (contact: Contact) => void;
}

const ContactList: React.FC<ContactListProps> = ({ contacts, selectedContact, onSelectContact }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredContacts = useMemo(() => {
    if (!searchTerm) return contacts;
    return contacts.filter(
      contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.company.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [contacts, searchTerm]);

  const statusColors: Record<Contact['status'], string> = {
    Lead: 'bg-yellow-500',
    Contact: 'bg-blue-500',
    Client: 'bg-green-500',
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4 h-full flex flex-col">
      <h2 className="text-lg font-bold text-gray-100 mb-4 border-b border-gray-700 pb-2">All Contacts</h2>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search contacts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      <ul className="space-y-2 overflow-y-auto flex-1">
        {filteredContacts.map(contact => (
          <li
            key={contact.id}
            onClick={() => onSelectContact(contact)}
            className={`p-3 rounded-md cursor-pointer transition-all duration-200 ${
              selectedContact?.id === contact.id ? 'bg-indigo-600 shadow-md' : 'hover:bg-gray-700'
            }`}
          >
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-bold text-gray-100">{contact.name}</p>
                    <p className="text-sm text-gray-400">{contact.company}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-semibold text-white rounded-full ${statusColors[contact.status]}`}>
                    {contact.status}
                </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContactList;