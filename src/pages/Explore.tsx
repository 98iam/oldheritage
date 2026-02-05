import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const filters = ['All', 'Stepwells', 'Mosques', 'Temples', 'Ancient Gates'];

const galleryItems = [
  {
    id: 'rani-ki-vav',
    title: 'Rani ki Vav',
    category: 'Stepwell',
    description: 'A UNESCO World Heritage site, this stepwell is located on the banks of Saraswati River. It was built as a memorial to an 11th-century king Bhimdev I, showcasing Maru-Gurjara architectural style with intricate sculptures.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdFcuxUKEzb_GZH3s0btBobHPIsK51OofsTqACYVE0yf_vpWTP6pwDy0vf85119l_z2RIPJ19GT2GUfdS1i4-Fmwf12jCpg0Hvp4RBVI74zB9aMHt7S5k4h6Ev9vR4U8xPxA_gsiAqRsbx1gtlZDSwxxdIxiQOCZrwxL87z72kpcWPbpBaUpm_Mususfay9HYZraxK5f3ryq84CZ_YCPmPcuulEtZ3KgCs7GcEfgEfOL5ExYLRX6hM9-5Sude-x_CrgF1Wb8BEnxzP'
  },
  {
    id: 'jama-masjid',
    title: 'Jama Masjid',
    category: 'Mosque',
    description: 'One of the largest mosques in India, built by Mughal Emperor Shah Jahan between 1650 and 1656. The courtyard can accommodate more than 25,000 people and remains a central landmark of Old Delhi.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzO13yBBedUtEisEfmwbNadDrJ_tYr9a9_li0HNCcZhuavq-fv0SHcJagHuuRVU5hGbdOXbcRVsWkwrrgRHUA3uGeSd4F1g48uU3EwdbjyL55McsGX2LZ4JgmmaZ0F6W5ymWKj_LfJ5iUndMOyd_9r_KUrlOwFLo0cQkjyrz2cUm-1xHvH56gI6ahQ5ajCwtLvjhJWhBWZ4oshKkzwsdx4GG28oNMzp6U6qfeXp9sUFOtyJWv5apZCQTCCCnMgnuLZMxi8HCOe8b-L'
  },
  {
    id: 'sun-temple',
    title: 'Sun Temple, Konark',
    category: 'Temple',
    description: 'Dedicated to the Hindu Sun God Surya, what remains of the temple complex has the appearance of a 100-foot high chariot with immense wheels and horses, all carved from stone in the 13th century.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDB1dGmNEMdsWfnB1p6b9z2_nGHp2i7--awjH2DMEvhqNyQ0rf05foQemN-d5B1_6f5MiZOX00nRMOY8ryv0jNlzLpciFJVqYFUv42-vqk8as4-9gILV95gftoNhp_ITqASQZPbLZ4hUMaguctGTON27AWMLlVU2-AVfrR4siVj6FBs3GAdWIUmPnroxErSFwHH2m1TYTwGFmZkzRZRudAGMzmtbq84gV19QR-2-rwvoaDTJV_AX3iEo7ZuAYSERtZJiENgmb_Z3kH3'
  },
  {
    id: 'gateway-of-india',
    title: 'Gateway of India',
    category: 'Monument',
    description: 'An arch-monument built in the 20th century in Mumbai. The monument was erected to commemorate the landing of King-Emperor George V and Queen-Empress Mary at Apollo Bunder on their visit to India.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeJafmzKiIjfDh2A0aZ5FUat_S-Nf_WVChHYeX3EZ6-QtYA_1JZNjU_MJ9zBDZPP5Y09aYP_l40FauRjH-FG6pvEnFVceg_jksQN3dHLTN16Qso2XCNViyJFqCWvCVeE1MhjKpswHbFgGA4Sxn_pDMoHtRkH_4xYzGHR2K0BSu8t7S1cRvk8QGzoRtZ4qeljFTqlKNu1_xUeFoKO-Pn-zjq3FAzB4x3sOxQG4kb6gwY30WQDWkHbiOJvCN4Y0rdjsaj8tBufLbPPPe'
  },
  {
    id: 'adalaj-stepwell',
    title: 'Adalaj Stepwell',
    category: 'Stepwell',
    description: "A unique Hindu 'water building' in the village of Adalaj. It features a stunning octagonal shape and five stories of intricate carving. Legend says it was built to commemorate a tragic love story.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQDosoiYFrMLEEZfsFIr8IvQDj0qs8Dol29uNeuvI8rW14PP85lv1AySDUeRuF0VVsg1GJvD_WtV_DbRDXBPGduGwDzVyyQYeREW5dY4jKdT1rNgOHZUeUCoQBVZjxZ7lIDBYA_G85kldI6MFeFglzZYdEmLJVKUdIZXlcIum1iFmUZ6G5LyEKYlNE62Q10NDGJRP-cW7jqSVb7DYCkOM5Q0vmgzxjDTzQX9WAUqupIIWY6WcPdQNWWLy0c6RNTKgbJnuApL5unyBy'
  },
  {
    id: 'golden-temple',
    title: 'Golden Temple',
    category: 'Temple',
    description: 'Sri Harmandir Sahib, also known as the Golden Temple, is the holiest Gurdwara of Sikhism. It is located in the city of Amritsar and is famous for its fully golden dome and serene water tank.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlxicK3qW_W6xKaVBJvLRM5-mg5FdcEhRr9V6m5aEdPn7RKKMWWyOPEwr2ewiewLHEVO4bzpE9a1npJwc6_j3MpJQO6Ol9ZAMEI7arWJBCNqDt-JOlo04uK5lTGeuUXjAe9h6PC9xYBzdQuieBZZb6BjZSNChp46YU5QB36xw2iqZa48AbSMJoLgJNz0-s9HYONFmLMFzfKm1nremmAxxQXPTO5mj-aWLsO7QijQUat6zHEgAg202Q3IeLle-mvGVJVaBlYf0m0pUI'
  }
];

const Explore: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const getFilteredItems = () => {
    if (activeFilter === 'All') return galleryItems;
    if (activeFilter === 'Ancient Gates') return galleryItems.filter(i => i.category === 'Monument'); // Gateway of India
    // Remove 's' from filter to match category
    const singular = activeFilter.slice(0, -1);
    return galleryItems.filter(i => i.category === singular);
  };

  const itemsToDisplay = getFilteredItems();

  return (
    <div className="flex flex-col items-center w-full">
      <div className="w-full max-w-7xl px-4 md:px-10 py-8 flex flex-col gap-6">
        {/* Page Header */}
        <div className="flex flex-col gap-2 pb-4">
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#181010] dark:text-white">Explore the Archives</h1>
          <p className="text-[#8d5e5e] dark:text-gray-400 max-w-2xl">Discover the rich tapestry of Indian history through our curated collection of digital artifacts, ancient monuments, and architectural marvels.</p>
        </div>

        {/* Sticky Filter Bar */}
        <div className="sticky top-[65px] z-40 -mx-4 px-4 md:-mx-10 md:px-10 py-4 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-[#e6dddd]/50 dark:border-[#3a2a2a]/50">
          <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar mask-gradient">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full pl-5 pr-5 shadow-sm transition-all active:scale-95 ${
                  activeFilter === filter
                    ? 'bg-primary text-white'
                    : 'bg-white dark:bg-[#332222] border border-[#e6dddd] dark:border-[#443333] text-[#181010] dark:text-gray-200 hover:bg-[#eee] dark:hover:bg-[#443333]'
                }`}
              >
                <p className="text-sm font-medium leading-normal">{filter}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-10">
          {itemsToDisplay.map((item) => (
            <article key={item.id} className="group flex flex-col overflow-hidden rounded-xl bg-white dark:bg-[#2a1a1a] shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-shadow duration-300">
              <div className="relative h-60 w-full overflow-hidden">
                <div
                  className="w-full h-full bg-center bg-cover bg-no-repeat transform group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url("${item.image}")` }}
                ></div>
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/70 backdrop-blur px-2 py-1 rounded text-xs font-bold uppercase tracking-wider text-primary dark:text-red-300">
                  {item.category}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="text-[#181010] dark:text-white text-xl font-bold font-serif leading-tight">{item.title}</h3>
                  <p className="text-[#8d5e5e] dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
                <Link to="/monument/detail" className="mt-auto flex w-full items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold hover:bg-[#660000] transition-colors gap-2">
                  <span>View History</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Explore;
