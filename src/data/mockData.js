export const products = [
  {
    id: 1,
    name: "Royal Gold Kalla",
    price: 124999,
    category: "Gold",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
    description: "Handcrafted 22K gold bangle with intricate traditional patterns.",
    stock: 12
  },
  {
    id: 2,
    name: "Silver Filigree Bangle",
    price: 8999,
    category: "Silver",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1619119069152-a2b331eb392a?q=80&w=800&auto=format&fit=crop",
    description: "Delicate silver filigree work, perfect for everyday elegance.",
    stock: 25
  },
  {
    id: 3,
    name: "Diamond Studded Bangle",
    price: 499999,
    category: "Diamond",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=800&auto=format&fit=crop",
    description: "Pure gold bangle set with VVS clarity diamonds.",
    stock: 5
  },
  {
    id: 4,
    name: "Pearl Encrusted Bangle",
    price: 15499,
    category: "Bridal",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?q=80&w=800&auto=format&fit=crop",
    description: "Classic bridal bangle with seawater pearls.",
    stock: 18
  },
  {
    id: 5,
    name: "Brass Temple Bangle",
    price: 2499,
    category: "Brass",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop",
    description: "Traditional temple jewelry inspired design in brass.",
    stock: 40
  },
  {
    id: 6,
    name: "Platinum Solitaire Bangle",
    price: 650000,
    category: "Diamond",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
    description: "Elegant platinum band featuring a magnificent solitaire diamond.",
    stock: 2
  },
  {
    id: 7,
    name: "Rose Gold Minimalist Bangle",
    price: 35000,
    category: "Gold",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800&auto=format&fit=crop",
    description: "A sleek, modern 18K rose gold bangle for everyday wear.",
    stock: 30
  },
  {
    id: 8,
    name: "Kundan Bridal Set",
    price: 185000,
    category: "Bridal",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800&auto=format&fit=crop",
    description: "Heavy traditional Kundan bangle set with uncut diamonds and emeralds.",
    stock: 8
  },
  {
    id: 9,
    name: "Oxidized Silver Kada",
    price: 4500,
    category: "Silver",
    rating: 4.4,
    image: "/oxidized-kada.png",
    description: "Chunky oxidized silver kada with tribal motifs.",
    stock: 15
  },
  {
    id: 10,
    name: "Polki Diamond Chudi",
    price: 275000,
    category: "Diamond",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop",
    description: "Classic Polki uncut diamond chudi set in 22K yellow gold.",
    stock: 6
  }
];

export const users = [
  {
    id: "U001",
    name: "Priya Sharma",
    email: "priya@example.com",
    phone: "+91 9876543210",
    activities: {
      addedToCart: 3,
      wishlist: 5,
      reviews: 2
    },
    joinDate: "2024-01-15"
  },
  {
    id: "U002",
    name: "Ananya Patel",
    email: "ananya@example.com",
    phone: "+91 8765432109",
    activities: {
      addedToCart: 1,
      wishlist: 2,
      reviews: 0
    },
    joinDate: "2024-02-10"
  }
];

export const orders = [
  {
    id: "ORD-7234",
    customer: "Priya Sharma",
    total: 133998,
    status: "Delivered",
    date: "2024-03-10",
    items: [
      { id: 1, name: "Royal Gold Kalla", quantity: 1, price: 124999 },
      { id: 2, name: "Silver Filigree Bangle", quantity: 1, price: 8999 }
    ]
  },
  {
    id: "ORD-9128",
    customer: "Ananya Patel",
    total: 499999,
    status: "Shipped",
    date: "2024-03-15",
    items: [
      { id: 3, name: "Diamond Studded Bangle", quantity: 1, price: 499999 }
    ]
  },
  {
    id: "ORD-1102",
    customer: "Rahul Singh",
    total: 15499,
    status: "Pending",
    date: "2024-03-16",
    items: [
      { id: 4, name: "Pearl Encrusted Bangle", quantity: 1, price: 15499 }
    ]
  }
];

export const coupons = [
  { id: 1, code: "WELCOME10", discount: 10, type: "percentage", active: true },
  { id: 2, code: "GOLDEN20", discount: 20, type: "percentage", active: true }
];
