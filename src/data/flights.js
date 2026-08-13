export const CURRENCIES = {
  USD: { symbol: '$', rate: 1.0, label: 'USD' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP' },
  JPY: { symbol: '¥', rate: 155.4, label: 'JPY' }
};

export const CITIES = {
  JFK: { code: 'JFK', name: 'New York', country: 'United States', lat: 40.6413, lng: -73.7781 },
  LHR: { code: 'LHR', name: 'London', country: 'United Kingdom', lat: 51.4700, lng: -0.4543 },
  TYO: { code: 'HND', name: 'Tokyo', country: 'Japan', lat: 35.5494, lng: 139.7798 },
  SFO: { code: 'SFO', name: 'San Francisco', country: 'United States', lat: 37.6213, lng: -122.3790 },
  CDG: { code: 'CDG', name: 'Paris', country: 'France', lat: 49.0097, lng: 2.5479 },
  DXB: { code: 'DXB', name: 'Dubai', country: 'UAE', lat: 25.2532, lng: 55.3657 },
  SYD: { code: 'SYD', name: 'Sydney', country: 'Australia', lat: -33.9399, lng: 151.1753 },
  SIN: { code: 'SIN', name: 'Singapore', country: 'Singapore', lat: 1.3644, lng: 103.9915 }
};

export const FLIGHTS_DATA = [
  {
    id: 'FL-701',
    flightNumber: 'AE-701',
    airline: 'AETHER AIRWAYS',
    aircraft: 'Aether X-900 Spatial',
    origin: CITIES.JFK,
    destination: CITIES.LHR,
    departureTime: '08:30 AM',
    arrivalTime: '08:45 PM',
    duration: '7h 15m',
    type: 'Non-stop',
    basePrice: 850,
    carbonOffset: '142 kg CO₂',
    onTimeRate: '98%',
    mealOptions: ['Gourmet Wagyu Steak', 'Pan-Seared Salmon', 'Truffle Mushroom Risotto (V)'],
    amenities: ['Ultra High-Speed Wi-Fi', 'Individual Climate Pod', 'Noise-Canceling Audio', '4K OLED Display']
  },
  {
    id: 'FL-904',
    flightNumber: 'AE-904',
    airline: 'AETHER AIRWAYS',
    aircraft: 'Boeing 787-10 Dreamliner',
    origin: CITIES.SFO,
    destination: CITIES.TYO,
    departureTime: '11:15 AM',
    arrivalTime: '03:30 PM (+1)',
    duration: '11h 15m',
    type: 'Non-stop',
    basePrice: 1240,
    carbonOffset: '210 kg CO₂',
    onTimeRate: '96%',
    mealOptions: ['Kyoto Kaiseki Bento', 'Grilled Miso Cod', 'Organic Matcha Bowl'],
    amenities: ['Full Flat Suite', 'Direct Aisle Access', 'Bang & Olufsen Audio', 'Wireless Charging']
  },
  {
    id: 'FL-308',
    flightNumber: 'AE-308',
    airline: 'AETHER AIRWAYS',
    aircraft: 'Airbus A350-1000 Neo',
    origin: CITIES.CDG,
    destination: CITIES.DXB,
    departureTime: '02:40 PM',
    arrivalTime: '11:20 PM',
    duration: '6h 40m',
    type: 'Non-stop',
    basePrice: 720,
    carbonOffset: '128 kg CO₂',
    onTimeRate: '99%',
    mealOptions: ['Duck Confit', 'Saffron Braised Lamb', 'French Artisan Cheese Board'],
    amenities: ['In-flight Lounge', 'Live Satellite TV', 'Hydrating Face Mist', 'Zero-G Recline']
  },
  {
    id: 'FL-502',
    flightNumber: 'AE-502',
    airline: 'AETHER AIRWAYS',
    aircraft: 'Aether X-900 Spatial',
    origin: CITIES.SFO,
    destination: CITIES.SYD,
    departureTime: '10:00 PM',
    arrivalTime: '06:30 AM (+2)',
    duration: '14h 30m',
    type: 'Non-stop',
    basePrice: 1580,
    carbonOffset: '290 kg CO₂',
    onTimeRate: '95%',
    mealOptions: ['Tasmanian Salmon', 'Grass-Fed Ribeye', 'Vegan Harvest Bowl'],
    amenities: ['Private Private Cabin Door', 'Sky Lounge Access', 'Custom Memory Foam Mattress']
  }
];
