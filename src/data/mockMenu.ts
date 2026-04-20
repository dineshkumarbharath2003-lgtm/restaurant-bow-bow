export type MenuCategory = 'All' | 'Burgers' | 'Chicken' | 'Sides' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: MenuCategory;
  image: string;
  description: string;
  dietary?: ('Vegetarian' | 'Vegan' | 'Gluten-Free')[];
  popular?: boolean;
}

export const CATEGORIES: MenuCategory[] = ['All', 'Burgers', 'Chicken', 'Sides', 'Drinks'];

export const MOCK_MENU: MenuItem[] = [
  {
    id: "1",
    name: "The Original BOW",
    price: "$14",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    description: "Our signature messy masterpiece. Double smash patties, melted cheddar, crispy bacon, and secret BOW sauce.",
    popular: true
  },
  {
    id: "2",
    name: "Spicy Crunch Wings",
    price: "$12",
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80",
    description: "Crispy golden fried chicken wings tossed in our house-made spicy orange glaze. Served with cooling ranch.",
    popular: true
  },
  {
    id: "3",
    name: "Loaded Truffle Fries",
    price: "$9",
    category: "Sides",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?w=800&q=80",
    description: "Rustic cut french fries smothered in melted cheddar, truffle oil, and topped with fresh green onions.",
    dietary: ["Vegetarian"],
    popular: true
  },
  {
    id: "4",
    name: "Classic Smash",
    price: "$11",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80",
    description: "Single smash patty, American cheese, house pickles, diced onions, ketchup, and mustard."
  },
  {
    id: "5",
    name: "Shroom Truffle Burger",
    price: "$15",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=800&q=80",
    description: "Grilled Portobello mushroom, vegan cheese, caramelized onions, wild arugula, vegan truffle mayo.",
    dietary: ["Vegan", "Vegetarian"]
  },
  {
    id: "6",
    name: "Crispy Chicken Sando",
    price: "$13",
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80",
    description: "Buttermilk fried chicken breast, spicy slaw, house pickles, garlic aioli on a toasted brioche bun."
  },
  {
    id: "7",
    name: "Golden Onion Rings",
    price: "$6",
    category: "Sides",
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=800&q=80",
    description: "Thick cut beer-battered onion rings served with our zesty signature dipping sauce.",
    dietary: ["Vegetarian"]
  },
  {
    id: "8",
    name: "Artisanal Cola",
    price: "$4",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&q=80",
    description: "Craft cola made with real cane sugar and natural vanilla.",
    dietary: ["Vegan", "Vegetarian", "Gluten-Free"]
  },
  {
    id: "9",
    name: "Vanilla Bean Shake",
    price: "$7",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80",
    description: "Ultra-thick milkshake made with premium vanilla bean ice cream and whole milk.",
    dietary: ["Vegetarian", "Gluten-Free"]
  }
];
