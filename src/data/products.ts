import { Product } from '../types';

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'hls-001',
    name: 'Royal Shewa Habesha Kemis',
    amharicName: 'የሸዋ ንግሥት ሀበሻ ቀሚስ',
    description: 'Handwoven from pure Grade-A Ethiopian cotton (Shemma), featuring intricate gold and emerald hand-embroidered Tibeb borders along the neckline, cuffs, and hemline. Includes a matching lightweight scarf (Netela). Perfect for weddings, Timkat, and high cultural ceremonies.',
    price: 38500,
    originalPrice: 45000,
    category: 'wedding',
    subCategory: 'Royal Kemis',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'Custom Tailored'],
    colors: [
      { name: 'Pure White & Gold Zari', hex: '#FFFFFF' },
      { name: 'Ivory Cream & Emerald', hex: '#F7F3E8' }
    ],
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    discountPercentage: 14,
    inStock: true,
    stockCount: 8,
    rating: 4.9,
    reviewCount: 34,
    fabric: '100% Handspun Ethiopian Cotton (Shemma)',
    embroideryType: 'Hand-woven Gold Zari Tibeb'
  },
  {
    id: 'hls-002',
    name: 'Gondar Heritage Traditional Men Outfit',
    amharicName: 'የጎንደር ባህላዊ የወንዶች ልብስ',
    description: 'Authentic 2-piece modern Ethiopian suit for gentlemen. Crafted with premium cotton-linen fabric and accented with golden shoulder and chest woven trim.',
    price: 18500,
    category: 'men',
    subCategory: 'Mens Suit',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Natural Off-White', hex: '#F5F5F0' },
      { name: 'Deep Onyx & Gold', hex: '#0F0F0F' }
    ],
    isFeatured: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 15,
    rating: 4.8,
    reviewCount: 22,
    fabric: 'Premium Ethiopian Linen-Cotton Blend',
    embroideryType: 'Traditional Ge\'ez Geometric Trim'
  },
  {
    id: 'hls-003',
    name: 'Axum Crown Luxury Silk & Shemma Dress',
    amharicName: 'የአክሱም ዘውድ ሀበሻ ቀሚስ',
    description: 'Contemporary high-fashion Ethiopian gown blending traditional woven raw silk panels with lightweight gold thread borders and tailored waist structure.',
    price: 29000,
    originalPrice: 32000,
    category: 'women',
    subCategory: 'Modern Habesha Dress',
    images: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'Custom Tailored'],
    colors: [
      { name: 'Cream & Antique Gold', hex: '#F7F3E8' },
      { name: 'Ruby Red & Gold', hex: '#8B0000' }
    ],
    isNewArrival: true,
    isFeatured: true,
    discountPercentage: 9,
    inStock: true,
    stockCount: 5,
    rating: 5.0,
    reviewCount: 18,
    fabric: 'Silk-Cotton Shemma Hybrid',
    embroideryType: 'Silk & Gold Metallic Weave'
  },
  {
    id: 'hls-004',
    name: 'Little Empress Ethiopian Girls Outfit',
    amharicName: 'የህፃናት የሴቶች ባህላዊ ልብስ',
    description: 'Delicate and comfortable traditional dress designed for young girls. Non-itchy soft cotton lining with handwoven vibrant floral pattern bands.',
    price: 9500,
    category: 'kids',
    subCategory: 'Girls Traditional',
    images: [
      'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['2-3 Yrs', '4-5 Yrs', '6-7 Yrs', '8-10 Yrs'],
    colors: [
      { name: 'White & Multi-Floral', hex: '#FFFFFF' }
    ],
    isBestSeller: true,
    inStock: true,
    stockCount: 12,
    rating: 4.7,
    reviewCount: 15,
    fabric: 'Soft Spun Organic Ethiopian Cotton',
    embroideryType: 'Colorful Floral Tibeb'
  },
  {
    id: 'hls-005',
    name: 'Wollo Raya Traditional Habesha Dress',
    amharicName: 'የወሎ ራያ ባህላዊ ቀሚስ',
    description: 'Iconic Northern Wollo design featuring dramatic black and colored cross-stitch embroidery panels with full volume Shemma skirts.',
    price: 26500,
    category: 'women',
    subCategory: 'Cultural Dress',
    images: [
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Traditional White & Black Trim', hex: '#FDFBF7' }
    ],
    isNewArrival: true,
    inStock: true,
    stockCount: 7,
    rating: 4.9,
    reviewCount: 29,
    fabric: 'Hand-loomed Cotton Shemma',
    embroideryType: 'Wollo Geometric Cross Tibeb'
  },
  {
    id: 'hls-006',
    name: 'Imperial Emperor Men\'s Kaba Cloak',
    amharicName: 'የክብር ወንዶች ካባ',
    description: 'Regal Ethiopian ceremonial Kaba cape crafted from heavy dark velvet with hand-stitched gold bullion metallic embroidery. Essential for grooms and elders.',
    price: 34000,
    originalPrice: 38000,
    category: 'wedding',
    subCategory: 'Ceremonial Kaba',
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['One Size Fits All', 'Custom Length'],
    colors: [
      { name: 'Royal Black Velvet & Gold', hex: '#0B0B0B' },
      { name: 'Deep Crimson & Gold', hex: '#4A0000' }
    ],
    isFeatured: true,
    discountPercentage: 10,
    inStock: true,
    stockCount: 4,
    rating: 5.0,
    reviewCount: 12,
    fabric: 'Luxury Ethiopian Silk Velvet',
    embroideryType: 'Hand Gold Bullion Embroidery'
  },
  {
    id: 'hls-007',
    name: 'Handcrafted Shemma Netela Scarf',
    amharicName: 'የእጅ ሥራ ነጠላ',
    description: 'Versatile, ethereal double-layered fine cotton Netela featuring double-sided gold and blue woven edge patterns. Lightweight and breathable.',
    price: 4500,
    category: 'accessories',
    subCategory: 'Scarves',
    images: [
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['Standard 2.5m'],
    colors: [
      { name: 'White & Azure Blue', hex: '#EBF4F6' },
      { name: 'White & Pure Gold', hex: '#FFFDF0' }
    ],
    isBestSeller: true,
    inStock: true,
    stockCount: 30,
    rating: 4.8,
    reviewCount: 45,
    fabric: '100% Fine Shemma Gauze Cotton',
    embroideryType: 'Woven Border Accent'
  },
  {
    id: 'hls-008',
    name: 'Prince Little Gondar Boys Suit',
    amharicName: 'የህፃናት ወንዶች ባህላዊ ልብስ',
    description: 'Matching shirt and drawstring trousers with gold Ge\'ez embroidery. Durable soft cotton for family celebrations and holiday events.',
    price: 8800,
    category: 'kids',
    subCategory: 'Boys Suit',
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['2-4 Yrs', '5-7 Yrs', '8-10 Yrs'],
    colors: [
      { name: 'Off-White & Gold', hex: '#F8F6F0' }
    ],
    inStock: true,
    stockCount: 10,
    rating: 4.6,
    reviewCount: 9,
    fabric: 'Organic Cotton Twill',
    embroideryType: 'Gold Ge\'ez Border'
  }
];

export const initialProducts: Product[] = SAMPLE_PRODUCTS;

export const getProducts = () => SAMPLE_PRODUCTS;
