import type { Asset, Contact } from './types';

const generateInitialPriceData = (basePrice: number, points: number): { priceHistory: { time: number; price: number }[], currentPrice: number, priceChange: number, priceChangePercent: number } => {
  const history = [];
  let currentPrice = basePrice;
  const now = Date.now();

  for (let i = 0; i < points; i++) {
    history.push({ time: now - (points - i) * 60000, price: currentPrice });
    currentPrice += (Math.random() - 0.5) * (basePrice * 0.01);
    if (currentPrice < basePrice * 0.9) currentPrice = basePrice * 0.9;
    if (currentPrice > basePrice * 1.1) currentPrice = basePrice * 1.1;
  }
  
  const startPrice = history[0]?.price || basePrice;
  const priceChange = currentPrice - startPrice;
  const priceChangePercent = (priceChange / startPrice) * 100;

  return { priceHistory: history, currentPrice, priceChange, priceChangePercent };
};

export const INITIAL_ASSETS: Asset[] = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', ...generateInitialPriceData(68000, 100), rsiHistory: [], volumeHistory: [], macdHistory: [], currentRsi: 55 },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', ...generateInitialPriceData(3500, 100), rsiHistory: [], volumeHistory: [], macdHistory: [], currentRsi: 65 },
  { id: 'sol', name: 'Solana', symbol: 'SOL', ...generateInitialPriceData(150, 100), rsiHistory: [], volumeHistory: [], macdHistory: [], currentRsi: 75 },
  { id: 'tsla', name: 'Tesla, Inc.', symbol: 'TSLA', ...generateInitialPriceData(180, 100), rsiHistory: [], volumeHistory: [], macdHistory: [], currentRsi: 25 },
  { id: 'link', name: 'Chainlink', symbol: 'LINK', ...generateInitialPriceData(18, 100), rsiHistory: [], volumeHistory: [], macdHistory: [], currentRsi: 45 },
];

export const INITIAL_CONTACTS: Contact[] = [
  {
    id: '1', name: 'Alice Johnson', company: 'Innovate Corp', email: 'alice.j@innovate.com', phone: '123-456-7890', status: 'Client',
    tasks: [{ id: 't1', text: 'Follow up on Q3 report', completed: false }],
    interactions: [{ id: 'i1', type: 'Email', summary: 'Discussed Q3 earnings', date: '2023-10-25' }]
  },
  {
    id: '2', name: 'Bob Williams', company: 'Solutions Inc.', email: 'bob.w@solutions.com', phone: '234-567-8901', status: 'Lead',
    tasks: [{ id: 't2', text: 'Schedule initial demo', completed: false }],
    interactions: [{ id: 'i2', type: 'Call', summary: 'Initial discovery call', date: '2023-11-05' }]
  },
  {
    id: '3', name: 'Charlie Brown', company: 'Tech Gadgets', email: 'charlie.b@techgadgets.com', phone: '345-678-9012', status: 'Contact',
    tasks: [{ id: 't3', text: 'Send proposal document', completed: true }],
    interactions: [{ id: 'i3', type: 'Meeting', summary: 'Project kickoff meeting', date: '2023-11-10' }]
  },
];