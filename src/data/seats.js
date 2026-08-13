// Procedural seat grid builder for 3D spatial aircraft cabin

export function generateSeatMap() {
  const seats = [];

  // 1. FIRST CLASS (Rows 1 - 3, 1-2-1 Layout: A, D, G, K)
  const firstRows = [1, 2, 3];
  const firstCols = [
    { code: 'A', offset: -2.2, isWindow: true },
    { code: 'D', offset: -0.75, isWindow: false },
    { code: 'G', offset: 0.75, isWindow: false },
    { code: 'K', offset: 2.2, isWindow: true }
  ];

  firstRows.forEach(row => {
    firstCols.forEach(col => {
      // Deterministically set some pre-occupied seats for realism
      const isOccupied = (row === 1 && col.code === 'D') || (row === 2 && col.code === 'K');
      seats.push({
        id: `${row}${col.code}`,
        row,
        col: col.code,
        class: 'first',
        status: isOccupied ? 'occupied' : 'available',
        priceAddon: 450,
        legroom: '82 inches (Private Lie-Flat Suite)',
        pitch: '82"',
        width: '24"',
        features: ['180° Lie-Flat Bed', 'Private Sliding Door', '32" 4K OLED Screen', 'Bulgari Amenity Kit', 'B&O Headphones'],
        position: [col.offset, 0.1, (row - 1) * -1.8 - 4.5] // 3D coordinates in cabin space
      });
    });
  });

  // 2. BUSINESS CLASS (Rows 4 - 8, 2-2-2 Layout: A, B, D, E, J, K)
  const busRows = [4, 5, 6, 7, 8];
  const busCols = [
    { code: 'A', offset: -2.4, isWindow: true },
    { code: 'B', offset: -1.5, isWindow: false },
    { code: 'D', offset: -0.6, isWindow: false },
    { code: 'E', offset: 0.6, isWindow: false },
    { code: 'J', offset: 1.5, isWindow: false },
    { code: 'K', offset: 2.4, isWindow: true }
  ];

  busRows.forEach(row => {
    busCols.forEach(col => {
      const isOccupied = (row === 4 && col.code === 'A') || (row === 5 && col.code === 'E') || (row === 7 && col.code === 'K') || (row === 8 && col.code === 'B');
      seats.push({
        id: `${row}${col.code}`,
        row,
        col: col.code,
        class: 'business',
        status: isOccupied ? 'occupied' : 'available',
        priceAddon: 220,
        legroom: '76 inches (Ergonomic Bed)',
        pitch: '76"',
        width: '21"',
        features: ['Full Recline Flat Bed', 'Direct Aisle Access', '24" HD Screen', 'AC Power & USB-C', 'Cocktail Table'],
        position: [col.offset, 0.05, (row - 4) * -1.4 - 10.5]
      });
    });
  });

  // 3. ECONOMY CLASS (Rows 10 - 20, 3-3-3 Layout: A, B, C, D, E, F, G, H, K)
  const ecoRows = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
  const ecoCols = [
    { code: 'A', offset: -2.6, isWindow: true },
    { code: 'B', offset: -2.0, isWindow: false },
    { code: 'C', offset: -1.4, isWindow: false },
    { code: 'D', offset: -0.6, isWindow: false },
    { code: 'E', offset: 0.0, isWindow: false },
    { code: 'F', offset: 0.6, isWindow: false },
    { code: 'G', offset: 1.4, isWindow: false },
    { code: 'H', offset: 2.0, isWindow: false },
    { code: 'K', offset: 2.6, isWindow: true }
  ];

  ecoRows.forEach(row => {
    ecoCols.forEach(col => {
      // Create some random pattern of occupied seats
      const seed = (row * 7 + col.code.charCodeAt(0)) % 11;
      const isOccupied = seed === 0 || seed === 3 || seed === 8;
      const isExtraLegroom = row === 10 || row === 15;

      seats.push({
        id: `${row}${col.code}`,
        row,
        col: col.code,
        class: 'economy',
        status: isOccupied ? 'occupied' : 'available',
        priceAddon: isExtraLegroom ? 50 : 0,
        legroom: isExtraLegroom ? '38 inches (Extra Legroom Row)' : '34 inches (Standard Pitch)',
        pitch: isExtraLegroom ? '38"' : '34"',
        width: '18"',
        features: [
          isExtraLegroom ? 'Extra Legroom (+4")' : 'Standard Ergonomic Cushion',
          col.isWindow ? 'Window View' : 'Aisle/Middle Comfort',
          '13" Touchscreen Display',
          'USB-A/C Charging Port',
          'Adjustable Headrest'
        ],
        position: [col.offset, 0, (row - 10) * -1.0 - 18.5]
      });
    });
  });

  return seats;
}
