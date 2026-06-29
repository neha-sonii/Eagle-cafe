import React from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import bgImage from '@assets/657807935_1509158821093348_1618851255125327210_n_1782749043060.jpg';

const menuData = {
  breakfast: [
    { name: "Breakfast Set A", desc: "Bacon, Sausage, Egg, Black Pudding, Mushrooms, Toast with Beans or Tomato", price: null },
    { name: "The Full Monty", desc: "Bacon, Sausage, Egg, Hash Brown, Mushrooms, Fried Bread, Toast with Beans or Tomato", price: null },
    { name: "The Highlander", desc: "Bacon, Sausage, Egg, Tattie Scone, Haggis, Beans, Toast", price: null },
    { name: "Veggie Breakfast", desc: "Vegetarian Sausage, Egg, Hash Brown, Mushrooms, Tomato, Toast", price: "4.30" },
    { name: "Omelette", desc: "Plain omelette. Add Cheese, Ham (+1.00 each)", price: "4.00" },
    { name: "Pancakes", desc: "Choose from: Syrup, Banana, Mixed Berry, or Sauce & Cream", price: null },
    { name: "Baguettes", desc: "Served with side of crisps. Tuna Mayo, Chicken Salad, Steak & Onion, Philly Cheesesteak", price: "5.90 - 8.00" }
  ],
  lunch: [
    { name: "Chicken Caesar Salad", desc: "Chicken, Lettuce, Parmesan Cheese & Croutons with Caesar Dressing", price: "9.90" },
    { name: "Eagle Salad", desc: "Mixed Leaf, Feta Cheese, Beetroot, Tomato, Red Onion, Cucumber & Croutons with Balsamic", price: "9.00" },
    { name: "Jacket Potatoes", desc: "Beans, Cheese, Tuna Mayo, Chilli, Pulled Pork, or Coronation Chicken", price: "5.50 - 7.80" },
    { name: "Kids Menu", desc: "Fish Fingers, Chicken Nuggets, or Sausages. Served with Chips & Beans", price: "6.00" }
  ],
  wraps: [
    { name: "BBQ Pulled Pork", desc: "With crispy onions. Served with Chips & Salad", price: "8.90" },
    { name: "Southern Fried Goujon", desc: "With cheese & BBQ sauce. Served with Chips & Salad", price: "8.90" },
    { name: "Crispy Salt & Chilli Chicken", desc: "With sweet chilli sauce. Served with Chips & Salad", price: "8.50" },
    { name: "Coronation Chicken", desc: "Served with Chips & Salad", price: "9.00" },
    { name: "Steak & Pepper", desc: "With crispy onions. Served with Chips & Salad", price: "9.90" },
    { name: "Falafel", desc: "With yogurt dressing. Served with Chips & Salad", price: "8.70" }
  ],
  glutenFree: [
    { name: "Classic Beef Burger", desc: "Plain Burger with Grilled Onions or Cheese", price: "7.00" },
    { name: "Lamb Burger", desc: "Lamb Burger with Tomato, Lettuce & Yogurt Sauce", price: "8.50" },
    { name: "Pulled Pork Burger", desc: "Plain Burger with BBQ Pulled Pork & Grilled Onions", price: "8.50" },
    { name: "XL Bacon Dbl Cheese", desc: "2x Burgers, 2x Bacon, 2x Cheese & Burger Sauce", price: "11.00" },
    { name: "GF Jacket Potatoes", desc: "Beans, Cheese, Tuna Mayo, Chilli, Pulled Pork, or Coronation Chicken", price: "5.50 - 7.80" }
  ]
};

function MenuList({ items }: { items: any[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mt-8">
      {items.map((item, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="flex flex-col border-b border-[#0D1B2A]/10 pb-4"
        >
          <div className="flex justify-between items-baseline mb-1">
            <h4 className="font-sans font-bold text-lg text-[#0D1B2A]">{item.name}</h4>
            {item.price && (
              <span className="font-mono text-[#7B3F1E] font-medium ml-4">
                &euro;{item.price}
              </span>
            )}
          </div>
          <p className="font-sans text-sm text-[#0D1B2A]/60 leading-relaxed">
            {item.desc}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

export function MenuSection() {
  const scrollToVisit = () => {
    const el = document.getElementById('visit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-[#FDFAF3] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none hidden lg:block">
        <img src={bgImage} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-bold text-[#0D1B2A] mb-4"
          >
            What's good today
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-24 bg-[#F4A822] mx-auto rounded-full"
          />
        </div>

        <Tabs defaultValue="breakfast" className="w-full">
          <TabsList className="w-full h-auto flex flex-wrap justify-center bg-transparent gap-2 mb-12">
            <TabsTrigger 
              value="breakfast"
              className="px-6 py-3 rounded-full text-base font-medium data-[state=active]:bg-[#0D1B2A] data-[state=active]:text-[#F4A822] bg-black/5 text-[#0D1B2A]"
            >
              Breakfast
            </TabsTrigger>
            <TabsTrigger 
              value="lunch"
              className="px-6 py-3 rounded-full text-base font-medium data-[state=active]:bg-[#0D1B2A] data-[state=active]:text-[#F4A822] bg-black/5 text-[#0D1B2A]"
            >
              Lunch
            </TabsTrigger>
            <TabsTrigger 
              value="wraps"
              className="px-6 py-3 rounded-full text-base font-medium data-[state=active]:bg-[#0D1B2A] data-[state=active]:text-[#F4A822] bg-black/5 text-[#0D1B2A]"
            >
              Wraps
            </TabsTrigger>
            <TabsTrigger 
              value="glutenFree"
              className="px-6 py-3 rounded-full text-base font-medium data-[state=active]:bg-[#0D1B2A] data-[state=active]:text-[#F4A822] bg-black/5 text-[#0D1B2A]"
            >
              Gluten Free
            </TabsTrigger>
          </TabsList>

          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-black/5">
            <TabsContent value="breakfast" className="mt-0 outline-none">
              <div className="mb-6 inline-block bg-[#2E6B3E]/10 text-[#2E6B3E] px-3 py-1 rounded-md text-sm font-semibold">
                Served all day until close
              </div>
              <MenuList items={menuData.breakfast} />
            </TabsContent>

            <TabsContent value="lunch" className="mt-0 outline-none">
              <div className="mb-6 inline-block bg-[#2E6B3E]/10 text-[#2E6B3E] px-3 py-1 rounded-md text-sm font-semibold">
                Served 1:00 PM – 5:00 PM
              </div>
              <MenuList items={menuData.lunch} />
            </TabsContent>

            <TabsContent value="wraps" className="mt-0 outline-none">
              <div className="mb-6 inline-block bg-[#2E6B3E]/10 text-[#2E6B3E] px-3 py-1 rounded-md text-sm font-semibold">
                Served 1:00 PM – 5:00 PM
              </div>
              <MenuList items={menuData.wraps} />
            </TabsContent>

            <TabsContent value="glutenFree" className="mt-0 outline-none">
              <div className="mb-6 inline-block bg-[#2E6B3E]/10 text-[#2E6B3E] px-3 py-1 rounded-md text-sm font-semibold">
                Served 1:00 PM – 5:00 PM
              </div>
              <MenuList items={menuData.glutenFree} />
            </TabsContent>
          </div>
        </Tabs>

        <div className="mt-16 text-center">
          <p className="font-serif italic text-xl text-[#7B3F1E] mb-8">
            Full menu on the terrace. Something for every hour between 9 and 5.
          </p>
          <Button 
            onClick={scrollToVisit}
            size="lg"
            className="bg-[#F4A822] text-[#0D1B2A] hover:bg-[#F4A822]/90 font-bold text-lg px-8 rounded-full h-14 shadow-md transition-transform hover:scale-105"
          >
            We're Open &mdash; Come Try It &rarr;
          </Button>
        </div>
      </div>
    </section>
  );
}
