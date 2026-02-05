import React from 'react';
import { Link } from 'react-router-dom';

const heritageCards = [
  {
    id: 'konark',
    title: 'The Sun Temple',
    location: 'Konark, Odisha',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrhDSOb2T_nLr_d_FweBYdub1Qn_Vsm4Dv1W0EwGcnk0dp8CKF8WvasDBqY2WaV1L0Kw_6WV5cJ-0l55FunksXh1DUlNO5hRaCeEot5pav3JDztDHqOqLE3zeTUsHukORtHZ3LtBxBvfnRzRf4EMwhkEbBafHXkpUH8JKXAcA_wRpBHMALNAwu6Gss5hRuU-mkiXvb3T-YstHQdlDA73LFO-JW_T9WisWHmjYQtoR2okVI62Fx2bEQzIwR4WG0ukkbP7ZN0SuoUikV',
    tags: ['13th Century CE', 'Kalinga Arch.']
  },
  {
    id: 'hampi',
    title: 'Vijayanagara Empire',
    location: 'Hampi, Karnataka',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDC-sOMyrMZ1GX8IeePnfOutRQ6ge0w8ImKeG5jYxIkIEkJN8_ja5RGwNw9997pmeDVCh9P58Cc1-eoAy-38Xkw-m-jJvAmsntvxeMRdcGCVb3OHkNBdZx1tCpK8e43JW5qEw49qFhSmKontkNZrhmF_ApR8nIZhHlQhfQoCZO3IIYcsa2Ndn7jLBxpM7PwKDSbZJrDbVzi9EKRP6xXSnuZuBJAGM_iZ7J4ssrsP9HDDchgXeqI5HkknkHFxAGX4mo3N2FgnqtWi6oo',
    tags: ['14th Century CE', 'UNESCO']
  },
  {
    id: 'ajanta',
    title: 'Ajanta Caves',
    location: 'Aurangabad, Maharashtra',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2WYFHVE5vkX3rwZ4KS1Hc_dSKmnXLMazpSZT02l_3N6mEU2Xuo0E7aoQYbnjOEkgLRCj09kMUs47S1wuGKZeEtQ-xAoEMX-BC3CIOmDIZ8hqTsiu66NbD0s5rACNvuheMSZfdosWVAAXfxOHaWIkPASTxMpbs5e6Eop9aPOQUdkZG7s3spilIKT1b0df1FyE1WsgSXJVMDS6ord-z8P8Go0--xCgYWnpYUjk4GiCbEH5MGPs2QdICYvg0yXbbnYu1cl7NGGaZW4Jd',
    tags: ['2nd Century BCE', 'Buddhist Art']
  },
  {
    id: 'taj-mahal',
    title: 'The Taj Mahal',
    location: 'Agra, Uttar Pradesh',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeE0BgZE4conHNy2MiD958lvOVdhbpvivZBS1jyFRNc8hjelwWKUK8saKagc_1Aho_cbGOLQYfRIhtkx3KCocwqQ-oSkaKOcSLF8ZOh70dl5npovuIoRQLJvEDNKxJ_kzQILaZdi2YGSRBxeJ-hJbz1VeyM9pgjbfcXt0Jkp0iBhFqiYowFdH6fw26qkwyP3D_xObCY6ISWIu1E_69waS9yrSgOE7ICnrlK6t5481QllvyxWUWZssltKSUFNIiaeiGHAQ6ia-8UiH4',
    tags: ['17th Century CE', 'Mughal']
  }
];

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <div className="w-full max-w-[1280px] px-4 md:px-10 py-6">
        <div className="@container">
          <div
            className="flex min-h-[560px] flex-col gap-8 bg-cover bg-center bg-no-repeat rounded-2xl items-center justify-center p-8 relative overflow-hidden shadow-xl"
            style={{
              backgroundImage: 'linear-gradient(rgba(35, 15, 15, 0.6) 0%, rgba(35, 15, 15, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1kEKxFV2yCbnv3P2qR1WajWfWwr7tTERl4ijJe3SRINl8Q89TSdaMEuzs5AHiVode0FCGavzuoqRWTZg4w8LGmWaCL8DkGYt1DRgVRR10CM9eCzfO5nl5WQkzc8r9hqDPiITmeHpCuS0ueqdkgVbFEe4GrZm6eSD0ug5K1Z5pZeQosVOJJ4jqpD3Dow-zoHlUx6RRVewRqdmvsrayfji7SFT71fK5qaNTNLCmyTO-hGzvYI7olzdA6-BhJwYIorl8vxjMVaRz0k41")'
            }}
          >
            <div className="flex flex-col gap-4 text-center z-10 max-w-3xl">
              <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-serif font-black leading-tight tracking-tight drop-shadow-md">
                Rediscovering Ancient Bharat
              </h1>
              <h2 className="text-gray-200 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto">
                Journey through the timeless history of Indian civilization, from the Indus Valley to the height of the Vijayanagara Empire.
              </h2>
            </div>
            <div className="flex flex-col w-full max-w-[580px] z-10 mt-4">
              <div className="flex w-full items-stretch rounded-xl h-14 md:h-16 shadow-lg overflow-hidden ring-1 ring-white/20">
                <div className="flex items-center justify-center pl-5 bg-white border-r-0 text-primary">
                  <span className="material-symbols-outlined text-2xl">search</span>
                </div>
                <input
                  className="flex w-full flex-1 border-0 bg-white text-text-main placeholder:text-text-sub/60 h-full px-4 text-base focus:ring-0 focus:outline-none"
                  placeholder="Search by Era or City..."
                />
                <div className="flex items-center justify-center bg-white pr-2">
                  <button className="h-10 md:h-12 px-6 rounded-lg bg-primary text-white text-base font-bold tracking-wide hover:bg-primary/90 transition-colors">
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Header */}
      <div className="w-full max-w-[1280px] px-4 md:px-10 pt-10 pb-4">
        <div className="flex items-end justify-between border-b border-[#e7dada] dark:border-[#3a2a2a] pb-4">
          <div>
            <h2 className="text-text-main dark:text-white text-3xl font-bold font-serif leading-tight">Trending Heritage</h2>
            <p className="text-text-sub dark:text-gray-400 mt-1">Most visited digital archives this week</p>
          </div>
          <Link to="/explore" className="hidden md:flex items-center text-primary font-bold text-sm hover:underline gap-1">
            View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="w-full max-w-[1280px] px-4 md:px-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {heritageCards.map((card) => (
            <div key={card.id} className="@container h-full">
              <div className="flex flex-col items-stretch justify-start rounded-xl @xl:flex-row @xl:items-stretch shadow-md hover:shadow-lg transition-shadow bg-white dark:bg-[#2a1a1a] h-full overflow-hidden border border-[#e7dada] dark:border-[#3a2a2a]">
                <div
                  className="w-full @xl:w-2/5 bg-center bg-no-repeat bg-cover min-h-[200px]"
                  style={{ backgroundImage: `url("${card.image}")` }}
                ></div>
                <div className="flex w-full grow flex-col justify-between gap-3 p-5">
                  <div>
                    <div className="flex justify-between items-start">
                      <p className="text-text-main dark:text-white text-xl font-bold font-serif leading-tight">{card.title}</p>
                      <span className="material-symbols-outlined text-text-sub/50 cursor-pointer hover:text-primary">bookmark</span>
                    </div>
                    <p className="text-text-sub dark:text-gray-300 text-sm mt-1">{card.location}</p>
                    <div className="flex gap-2 mt-3">
                      {card.tags.map((tag, idx) => (
                        <span key={idx} className="px-2 py-1 bg-background-light dark:bg-white/10 text-xs font-medium text-text-sub dark:text-gray-300 rounded">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#f0e6e6] dark:border-white/10 flex items-center justify-between">
                    <span className="text-xs font-bold text-primary flex items-center gap-1">
                      <span className="material-symbols-outlined text-base">videocam</span> Documentary
                    </span>
                    <Link to="/monument/detail" className="cursor-pointer items-center justify-center rounded-lg h-9 px-4 bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors flex">
                      Watch Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 md:hidden flex justify-center">
          <Link to="/explore" className="flex items-center text-primary font-bold text-sm hover:underline gap-1">
            View All Archives <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
