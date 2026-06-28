export const initialProducts = [
  // Indoor Plants
  {
    id: 'p1',
    name: 'Swiss Cheese Plant (Monstera)',
    category: 'plants-indoor',
    price: 29.99,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=600',
    description: 'Monstera Deliciosa is a popular indoor plant known for its iconic leaf splits. It brings a tropical vibe to any living room and is highly adaptable.',
    difficulty: 'Easy',
    sunlight: 'Bright indirect',
    water: 'Every 1-2 weeks',
    size: 'Medium'
  },
  {
    id: 'p2',
    name: 'Snake Plant (Sansevieria)',
    category: 'plants-indoor',
    price: 19.99,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=600',
    description: 'Perfect for beginners, the Snake Plant filters indoor air and thrives on neglect. It can survive in low light conditions and needs minimal watering.',
    difficulty: 'Easy',
    sunlight: 'Low to bright',
    water: 'Every 3-4 weeks',
    size: 'Small'
  },
  {
    id: 'p3',
    name: 'Fiddle Leaf Fig',
    category: 'plants-indoor',
    price: 49.99,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1597055181300-e3633a207518?auto=format&fit=crop&q=80&w=600',
    description: 'A striking statement plant with large, glossy violin-shaped leaves. Needs consistent light and moderate care to truly show its beauty.',
    difficulty: 'Hard',
    sunlight: 'Bright filtered',
    water: 'Weekly',
    size: 'Large'
  },
  {
    id: 'p4',
    name: 'Pothos (Devil\'s Ivy)',
    category: 'plants-indoor',
    price: 14.99,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=600',
    description: 'Featuring trailing leafy vines, Pothos is extremely easy to grow. Ideal for hanging baskets or bookshelves where vines can cascade gracefully.',
    difficulty: 'Easy',
    sunlight: 'Low to moderate',
    water: 'Every 1-2 weeks',
    size: 'Small'
  },

  // Outdoor Plants
  {
    id: 'p5',
    name: 'Bougainvillea (Spectabilis)',
    category: 'plants-outdoor',
    price: 34.99,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1525286134543-98f58b0f19c9?auto=format&fit=crop&q=80&w=600',
    description: 'A gorgeous climbing thorny vine with vibrant paper-like bracts. Thrives in full sun and heat, adding a stunning splash of pink or purple to garden walls.',
    difficulty: 'Medium',
    sunlight: 'Full Sun',
    water: 'When dry',
    size: 'Large'
  },
  {
    id: 'p6',
    name: 'English Lavender',
    category: 'plants-outdoor',
    price: 12.99,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&q=80&w=600',
    description: 'Lavender is prized for its aromatic violet spikes and therapeutic scent. Excellent for patio containers, paths, and attracting beneficial pollinators.',
    difficulty: 'Easy',
    sunlight: 'Full Sun',
    water: 'Low water usage',
    size: 'Small'
  },
  {
    id: 'p7',
    name: 'Japanese Maple (Acer Palmatum)',
    category: 'plants-outdoor',
    price: 89.99,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600',
    description: 'An elegant ornamental tree with hand-shaped crimson foliage. Ideal for garden beds, offering architectural focus and brilliant autumn displays.',
    difficulty: 'Medium',
    sunlight: 'Partial shade',
    water: 'Regularly',
    size: 'Large'
  },

  // Seeds
  {
    id: 'p8',
    name: 'Organic Heirloom Tomato Seeds',
    category: 'seeds',
    price: 3.49,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1592841200221-a6898f307bac?auto=format&fit=crop&q=80&w=600',
    description: 'Non-GMO organic seeds for growing rich, juicy, and delicious heirloom tomatoes. High germination rate guaranteed for home gardens.',
    difficulty: 'Easy',
    sunlight: 'Full Sun',
    water: 'Keep moist',
    size: 'Seed Pack'
  },
  {
    id: 'p9',
    name: 'Wildflower Bee Meadow Mix',
    category: 'seeds',
    price: 6.99,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=600',
    description: 'A premium seed mix of annual and perennial wildflowers designed specifically to feed and support native bees, butterflies, and insects.',
    difficulty: 'Easy',
    sunlight: 'Full Sun',
    water: 'Moderate',
    size: 'Seed Pack'
  },
  {
    id: 'p10',
    name: 'Sweet Basil Seeds',
    category: 'seeds',
    price: 2.99,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1596701062351-df1f8d4cf0f3?auto=format&fit=crop&q=80&w=600',
    description: 'Grow fresh aromatic sweet basil right in your kitchen window or backyard. Perfect companion plant for tomatoes and culinary masterpieces.',
    difficulty: 'Easy',
    sunlight: 'Bright indirect',
    water: 'Regularly',
    size: 'Seed Pack'
  },

  // Nursery Supplies
  {
    id: 'p11',
    name: 'Handcrafted Ceramic Planter',
    category: 'nursery',
    price: 24.99,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=600',
    description: 'Stunning minimalist design crafted with high-temperature clay. Includes a drainage hole and wooden saucer to keep your surfaces dry.',
    difficulty: 'N/A',
    sunlight: 'N/A',
    water: 'N/A',
    size: '8-inch diameter'
  },
  {
    id: 'p12',
    name: 'Organic Plant Food & Fertilizer',
    category: 'nursery',
    price: 15.99,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&q=80&w=600',
    description: 'Slow-release biological nutrients to boost root establishment, promote leaf growth, and intensify natural plant blossoms.',
    difficulty: 'N/A',
    sunlight: 'N/A',
    water: 'N/A',
    size: '500g Pack'
  },
  {
    id: 'p13',
    name: 'Ergonomic Premium Bypass Pruner',
    category: 'nursery',
    price: 21.50,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=600',
    description: 'High-strength steel blades coated in non-stick protective layers. Reduces palm strain during gardening sessions with spring tension.',
    difficulty: 'N/A',
    sunlight: 'N/A',
    water: 'N/A',
    size: 'Standard'
  }
];
