export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

export function generateProducts(n: number): Product[] {
  const names = [
    'Phone X',
    'Phone XL',
    'Phone Mini',
    'Phone X Pro',
    'Phone X Pro Max',
    'Phone XX',
    'Phone S',
    'Phone M',
  ];
  const prices = [1000, 500, 548, 230, 300, 780, 1200, 2142, 120];
  const descriptions = [
    'A great phone with one of the best cameras',
    'Phone Standard',
    'A large phone with one of the best screens',
    'A great device with top-tier performance',
    'Built to last with premium materials',
    'Perfect for everyday use',
    'Packed with the latest features',
    'A fan favorite among reviewers',
    '',
  ];

  const random = (len: number): number =>
    Math.floor(Math.random() * len);

  const products: Product[] = [];
  for (let i = 0; i < n; i++) {
    products.push({
      name: names[random(names.length)],
      id: i,
      price: prices[random(prices.length)],
      description: descriptions[random(descriptions.length)],
    });
  }

  return products;
}

export const products = [
  {
    id: 1,
    name: 'Phone XL',
    price: 799,
    description: 'A large phone with one of the best screens'
  },
  {
    id: 2,
    name: 'Phone Mini',
    price: 699,
    description: 'A great phone with one of the best cameras'
  },
  {
    id: 3,
    name: 'Phone Standard',
    price: 299,
    description: ''
  }
];
