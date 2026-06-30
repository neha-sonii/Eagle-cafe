import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import menuHeroImg from '@/assets/menu-hero.jpg';
import breakfastImg from '@/assets/menu-breakfast.jpg';
import lunchImg from '@/assets/menu-lunch.jpg';
import wrapsImg from '@/assets/menu-wraps.jpg';
import burgersImg from '@/assets/menu-burgers.jpg';
import jacketImg from '@/assets/menu-jacket.jpg';
import kidsImg from '@/assets/menu-kids.jpg';

const categories = [
  { id: 'breakfast', label: 'Breakfast', img: breakfastImg, note: "Served all day" },
  { id: 'lunch', label: 'Lunch & Salads', img: lunchImg, note: "Served 1pm - 5pm" },
  { id: 'wraps', label: 'Wraps', img: wrapsImg, note: "Served with chips & salad" },
  { id: 'burgers', label: 'Gluten Free Burgers', img: burgersImg, note: "Served 1pm - 5pm" },
  { id: 'jackets', label: 'Jacket Potatoes', img: jacketImg, note: "Generous fillings" },
  { id: 'kids', label: 'Kids Menu', img: kidsImg, note: "All £6.00" }
];

const menuData = {
  breakfast: [
    { name: "Breakfast Set A", desc: "Bacon, sausage, egg, black pudding, mushrooms, toast with beans or tomato", price: "£6.50" },
    { name: "Breakfast Set B", desc: "Bacon, sausage, egg, black pudding, mushrooms, fried bread, toast with beans or tomato", price: "£7.00" },
    { name: "Veggie Breakfast", desc: "Veggie sausage, egg, hash brown, mushrooms, tomato, toast", price: "£4.30" },
    { name: "The Full Monty", desc: "Bacon, sausage, egg, hash brown, mushrooms, fried bread, toast", price: "£9.50" },
    { name: "The Highlander", desc: "Bacon, sausage, egg, tattie scone, haggis, beans, toast", price: "£8.50" },
    { name: "Omelette", desc: "Plain omelette. Add cheese or ham (+£1.00)", price: "£4.00" },
    { name: "Pancakes", desc: "with syrup | Banana | Mixed Berry | Sauce & Cream", price: "£7.00" },
    { name: "Sandwiches", desc: "Tuna Mayo £4.90 | Ham & Cheese £4.60 | Fish Finger £4.50 | BLT £4.90 | Chicken Mayo £5.90 (+50p for toastie)", price: "from £4.50" },
    { name: "Baguettes", desc: "Tuna Mayo £5.90 | Chicken Salad £6.90 | Steak & Onion £8.00 | Philly Cheesesteak £8.00", price: "from £5.90" }
  ],
  lunch: [
    { name: "Chicken Caesar Salad", desc: "Chicken, lettuce, parmesan, croutons & Caesar dressing", price: "£9.90" },
    { name: "Eagle Salad", desc: "Mixed leaf, feta, beetroot, tomato, red onion, cucumber & balsamic", price: "£9.00" }
  ],
  wraps: [
    { name: "BBQ Pulled Pork", desc: "With crispy onions", price: "£8.90" },
    { name: "Southern Fried Goujon", desc: "With cheese & BBQ sauce", price: "£8.90" },
    { name: "Crispy Salt & Chilli Chicken", desc: "With sweet chilli sauce", price: "£8.50" },
    { name: "Coronation Chicken", desc: "House made coronation chicken mix", price: "£9.00" },
    { name: "Steak & Pepper", desc: "With crispy onions", price: "£9.90" },
    { name: "Falafel", desc: "With yogurt dressing", price: "£8.70" }
  ],
  burgers: [
    { name: "Classic Beef", desc: "Plain burger with grilled onions or cheese", price: "£7.00" },
    { name: "Lamb Burger", desc: "With tomato, lettuce & yogurt sauce", price: "£8.50" },
    { name: "Pulled Pork Burger", desc: "With BBQ pulled pork & grilled onions", price: "£8.50" },
    { name: "XL Bacon Dbl Cheese", desc: "2x burgers, 2x bacon, 2x cheese & burger sauce", price: "£11.00" },
    { name: "BBQ Bacon Burger", desc: "Bacon, cheese & BBQ sauce", price: "£7.50" }
  ],
  jackets: [
    { name: "Beans", desc: "", price: "£5.50" },
    { name: "Cheese", desc: "", price: "£5.50" },
    { name: "Beans & Cheese", desc: "", price: "£6.50" },
    { name: "Tuna Mayo", desc: "", price: "£7.00" },
    { name: "Chilli", desc: "", price: "£7.50" },
    { name: "Pulled Pork", desc: "", price: "£7.80" },
    { name: "Coronation Chicken", desc: "", price: "£7.50" }
  ],
  kids: [
    { name: "Fish Fingers", desc: "Served with chips and beans", price: "£6.00" },
    { name: "Chicken Nuggets", desc: "Served with chips and beans", price: "£6.00" },
    { name: "Sausages", desc: "Served with chips and beans", price: "£6.00" }
  ]
};

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState(categories[0].id);

  const scrollToCategory = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(`category-${id}`);
    if (element) {
      const yOffset = -120; // Account for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-limestone min-h-screen font-sans text-navy flex flex-col">
      <Navbar />
      
      {/* Menu Hero */}
      <section className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={menuHeroImg} 
            alt="Eagle Cafe Bar Food" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/60"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-7xl font-bold text-limestone mb-3 md:mb-4 tracking-tight"
          >
            Our Menu
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-serif italic text-lg md:text-2xl text-gold"
          >
            Fresh, honest, and made to order
          </motion.p>
        </div>
      </section>

      {/* Sticky Tab Navigation */}
      <div className="sticky top-0 z-40 bg-limestone/95 backdrop-blur-md border-b border-navy/10 shadow-sm py-4 mt-[-1px]">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex overflow-x-auto hide-scrollbar gap-2 md:justify-center px-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-bold tracking-widest uppercase transition-all flex-shrink-0 ${
                  activeTab === cat.id 
                    ? 'bg-navy text-limestone shadow-md' 
                    : 'bg-transparent text-navy/60 hover:bg-navy/5 hover:text-navy'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Categories */}
      <div className="container mx-auto px-4 max-w-5xl py-12 md:py-24 space-y-24 md:space-y-32 flex-grow">
        {categories.map((category) => (
          <section key={category.id} id={`category-${category.id}`} className="scroll-mt-32">
            {/* Category Header */}
            <div className="mb-12 md:mb-16">
              <div className="relative h-[250px] md:h-[350px] w-full rounded-2xl overflow-hidden mb-8">
                <img 
                  src={category.img} 
                  alt={category.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-navy/30"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <h2 className="font-display text-3xl md:text-5xl font-bold text-limestone mb-2">{category.label}</h2>
                  {category.note && (
                    <span className="font-serif italic text-base md:text-xl text-gold">{category.note}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {menuData[category.id as keyof typeof menuData].map((item, idx) => (
                <div key={idx} className="flex flex-col border-b border-navy/10 pb-6 group">
                  <div className="flex justify-between items-baseline mb-2 gap-4">
                    <h3 className="font-sans font-bold text-lg md:text-xl text-navy group-hover:text-terracotta transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex-grow border-b-2 border-dotted border-navy/20 mx-2 hidden sm:block relative top-[-6px]"></div>
                    <span className="font-mono font-medium text-gold text-lg whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                  {item.desc && (
                    <p className="font-sans text-navy/60 leading-relaxed text-sm">
                      {item.desc}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Footer />
    </div>
  );
}
