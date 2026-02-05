import React from 'react';

const MonumentDetail: React.FC = () => {
  return (
    <div className="px-6 md:px-10 lg:px-40 py-8 md:py-12">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
        {/* Page Heading */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-primary/10 pb-6">
          <div className="flex flex-col gap-2">
            <h1 className="font-serif text-primary dark:text-red-100 text-4xl md:text-5xl font-bold leading-tight tracking-tight">Taj Mahal</h1>
            <p className="text-primary/70 dark:text-red-200/70 text-lg font-normal flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">location_on</span>
              Agra, Uttar Pradesh, India
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-sm font-medium hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[18px]">share</span> Share
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-light transition-colors shadow-sm shadow-primary/20">
              <span className="material-symbols-outlined text-[18px]">bookmark</span> Save
            </button>
          </div>
        </div>

        {/* Top Section: Video Player & Quick Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Large Video Player (8 cols) */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg group cursor-pointer bg-black">
              {/* Video Thumbnail */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-80"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCpU5ajUwO8qxWbaDd6qEQSpwnPg2kP8ppFtxPxtIqczP3ww19UBdmyC3Q_Na9oiWX0FLVX4HBQZdoCV-1T-yQd9C4vb7N13uRVMypBfBtkBBG88iksrpMHDM3-2aanWksHz8yLhnaY6M9AfNUR6TvEZ9jtcqLZOJmxTkTh1MTfU_iMRk9HpZ0u8b6_QUpsqotUPUGHb_GUVS7L-Zwzso23NuDqgj9R0SS5BWqVGjyIqivS06HqjJZIP1uHsu_GkqrgIhMqSpIzHuz5")' }}
              ></div>
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="flex items-center justify-center rounded-full size-20 bg-primary/90 dark:bg-red-900/90 text-white backdrop-blur-sm shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-primary">
                  <span className="material-symbols-outlined text-[40px] ml-1">play_arrow</span>
                </button>
              </div>
              {/* Video Controls (Visual only) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end">
                <div>
                  <p className="text-white font-medium text-lg drop-shadow-md">Cinematic Tour: The Jewel of Muslim Art</p>
                  <p className="text-white/80 text-sm drop-shadow-md">Duration: 12:45</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Facts Card (4 cols) */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-md border-t-4 border-primary h-full">
              <h3 className="text-primary dark:text-red-200 text-lg font-bold mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined">info</span>
                Quick Facts
              </h3>
              <div className="space-y-6">
                <div className="flex flex-col gap-1 border-b border-dashed border-neutral-200 dark:border-neutral-700 pb-4 last:border-0">
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs font-semibold uppercase tracking-wider">Built Date</p>
                  <p className="text-neutral-900 dark:text-white text-base font-medium">1632 - 1653</p>
                </div>
                <div className="flex flex-col gap-1 border-b border-dashed border-neutral-200 dark:border-neutral-700 pb-4 last:border-0">
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs font-semibold uppercase tracking-wider">Architectural Style</p>
                  <p className="text-neutral-900 dark:text-white text-base font-medium">Mughal Architecture</p>
                </div>
                <div className="flex flex-col gap-1 border-b border-dashed border-neutral-200 dark:border-neutral-700 pb-4 last:border-0">
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs font-semibold uppercase tracking-wider">Location Status</p>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-yellow-600 text-lg">verified</span>
                    <p className="text-neutral-900 dark:text-white text-base font-medium">UNESCO World Heritage Site</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1 border-b border-dashed border-neutral-200 dark:border-neutral-700 pb-4 last:border-0">
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs font-semibold uppercase tracking-wider">Commissioned By</p>
                  <p className="text-neutral-900 dark:text-white text-base font-medium">Shah Jahan</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: History & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
          {/* Long Form Content (8 cols) */}
          <div className="lg:col-span-8 pr-0 lg:pr-8">
            <div className="flex flex-col gap-6">
              <div className="border-l-4 border-primary pl-6 py-1">
                <h2 className="font-serif text-primary dark:text-red-100 text-3xl font-bold leading-tight">Historical Significance</h2>
              </div>
              <div className="prose prose-lg dark:prose-invert prose-headings:font-serif prose-p:font-display prose-p:text-neutral-700 dark:prose-p:text-neutral-300 max-w-none">
                <p className="leading-relaxed">
                  The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in the Indian city of Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan (r. 1628–1658) to house the tomb of his favourite wife, Mumtaz Mahal; it also houses the tomb of Shah Jahan himself. The tomb is the centrepiece of a 17-hectare (42-acre) complex, which includes a mosque and a guest house, and is set in formal gardens bounded on three sides by a crenellated wall.
                </p>
                <p className="leading-relaxed mt-4">
                  Construction of the mausoleum was essentially completed in 1643, but work continued on other phases of the project for another 10 years. The Taj Mahal complex is believed to have been completed in its entirety in 1653 at a cost estimated at the time to be around 32 million rupees, which in 2020 would be approximately 70 billion rupees (about U.S. $1 billion).
                </p>
                <h3 className="font-serif text-2xl font-bold text-neutral-900 dark:text-white mt-8 mb-4">Architecture and Design</h3>
                <p className="leading-relaxed">
                  The Taj Mahal incorporates and expands on design traditions of Persian and earlier Mughal architecture. Specific inspiration came from successful Timurid and Mughal buildings including the Gur-e Amir (the tomb of Timur, progenitor of the Mughal dynasty, in Samarkand), Humayun's Tomb which inspired the Charbagh gardens and hasht-behesht (architecture) plan of the site, Itmad-Ud-Daulah's Tomb (sometimes called the Baby Taj), and Shah Jahan's own Jama Masjid in Delhi.
                </p>
              </div>
              {/* Quote Block */}
              <div className="my-8 relative p-8 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
                <span className="material-symbols-outlined absolute top-4 left-4 text-4xl text-primary/20 dark:text-primary/40">format_quote</span>
                <p className="font-serif text-xl italic text-center text-neutral-800 dark:text-neutral-200 relative z-10">
                  "Not a piece of architecture, as other buildings are, but the proud passion of an emperor's love wrought in living stones."
                </p>
                <p className="text-center mt-4 text-sm font-bold text-primary dark:text-red-300">— Sir Edwin Arnold</p>
              </div>
            </div>
          </div>

          {/* Map Widget (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="sticky top-24">
              <h3 className="text-neutral-900 dark:text-white text-lg font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">map</span>
                Location Context
              </h3>
              {/* Interactive Map Widget */}
              <div className="rounded-xl overflow-hidden shadow-md bg-neutral-200 dark:bg-neutral-700 relative aspect-square w-full group">
                <div
                  className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAeE0BgZE4conHNy2MiD958lvOVdhbpvivZBS1jyFRNc8hjelwWKUK8saKagc_1Aho_cbGOLQYfRIhtkx3KCocwqQ-oSkaKOcSLF8ZOh70dl5npovuIoRQLJvEDNKxJ_kzQILaZdi2YGSRBxeJ-hJbz1VeyM9pgjbfcXt0Jkp0iBhFqiYowFdH6fw26qkwyP3D_xObCY6ISWIu1E_69waS9yrSgOE7ICnrlK6t5481QllvyxWUWZssltKSUFNIiaeiGHAQ6ia-8UiH4")' }}
                ></div>
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply pointer-events-none"></div>
                {/* Map Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="material-symbols-outlined text-primary text-5xl drop-shadow-lg animate-bounce">location_on</span>
                  <div className="bg-white dark:bg-neutral-900 px-3 py-1 rounded-full shadow-lg mt-1">
                    <p className="text-xs font-bold text-primary dark:text-red-200 whitespace-nowrap">Agra, India</p>
                  </div>
                </div>
                {/* Map Controls */}
                <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                  <button className="size-8 bg-white dark:bg-neutral-800 rounded shadow-md flex items-center justify-center text-neutral-600 hover:text-primary">
                    <span className="material-symbols-outlined text-lg">add</span>
                  </button>
                  <button className="size-8 bg-white dark:bg-neutral-800 rounded shadow-md flex items-center justify-center text-neutral-600 hover:text-primary">
                    <span className="material-symbols-outlined text-lg">remove</span>
                  </button>
                </div>
              </div>

              {/* Nearby Monuments */}
              <div className="mt-6 bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-700">
                <h4 className="text-sm font-bold text-neutral-500 dark:text-neutral-400 uppercase mb-3">Nearby Monuments</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 group cursor-pointer">
                    <div
                      className="size-10 rounded bg-neutral-200 bg-cover bg-center"
                      style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAq7ZQkNAKHpwq6PfbaLKmN3BISZwBzYMl7ejCfa9VhYNOwR5FsaBfAuZCyvxKjkxIbVS0d_J0i3XpquOpFm2LXVmJQxBmO3E2FeNqxhY0MUyqoWpzXkJm1EQWr3kG6t2Thm3oeFnQeyh8HRAtGd4e9NCkOv2fDbh_bCFm6pgBl1BLQwL1HCt44wnjaVcey-Ze2NSn04DtF0tcK02IQFNomJ3dtpPcM6jch1xjZiABnlj48VsFIgQrLl3jGUToFM-6k4fLQjQZgaXEU")' }}
                    ></div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">Agra Fort</p>
                      <p className="text-xs text-neutral-500">2.5 km away</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3 group cursor-pointer">
                    <div
                      className="size-10 rounded bg-neutral-200 bg-cover bg-center"
                      style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC2wvTydl4C4A_ubuUnSgRyLMUGmjjQrL-9S7D511e8U9Py3bLy18tcCwqzbgI0dlW9nhiVhctBDFvdBeTupaGRad4gUQ9VPBdKvSZ-LWYFC2Z5gl4Z3DwY-g5WUybCnonRaJkVKgQuDmfbYusjhiTMVtqF0VOFJOx8bP7jepyvgRRLVEaO-GRSqdF0ef5_lyugCeRDGwQ2RJLsAjcs2EtUxxtEkgFCN_Ry6wyqkFt4n71eOiglmDrEu_Bclm0qVQib62QGHk6FRvEv")' }}
                    ></div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">Mehtab Bagh</p>
                      <p className="text-xs text-neutral-500">Across river</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonumentDetail;
