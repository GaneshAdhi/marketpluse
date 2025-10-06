import type { Asset, Contact } from '../types';
import { INITIAL_ASSETS, INITIAL_CONTACTS } from '../constants';

// This file simulates fetching data from a real backend API.
// In a real application, you would replace the mock data with `fetch` calls.

/**
 * Fetches the initial list of assets from the backend.
 * @returns A promise that resolves to an array of Asset objects.
 */
export const fetchInitialAssets = async (): Promise<Asset[]> => {
  console.log('Fetching initial assets...');
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real app:
  // const response = await fetch('/api/assets');
  // if (!response.ok) {
  //   throw new Error('Failed to fetch assets');
  // }
  // return await response.json();

  console.log('Initial assets fetched.');
  return INITIAL_ASSETS;
};

/**
 * Fetches the initial list of contacts from the backend.
 * @returns A promise that resolves to an array of Contact objects.
 */
export const fetchInitialContacts = async (): Promise<Contact[]> => {
  console.log('Fetching initial contacts...');
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // In a real app:
  // const response = await fetch('/api/contacts');
  // if (!response.ok) {
  //   throw new Error('Failed to fetch contacts');
  // }
  // return await response.json();

  console.log('Initial contacts fetched.');
  return INITIAL_CONTACTS;
};
