import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { VideoPlayer } from '../components/VideoPlayer';
import { getMonumentById } from '../data/monuments';
import { getVideoByMonumentId } from '../data/videos';

const MonumentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [showFullHistory, setShowFullHistory] = useState(false);
  
  const monument = id ? getMonumentById(id) : undefined;
  const video = id ? getVideoByMonumentId(id) : undefined;

  if (!monument) {
    return <Navigate to="/explore" replace />;
  }

  const historyPreview = monument.history.slice(0, 300);
  const hasLongHistory = monument.history.length > 300;

  return (
    <div className="px-6 md:px-10 lg:px-40 py-8 md:py-12">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-text-sub dark:text-gray-400">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <Link to="/explore" className="hover:text-primary transition-colors">Explore</Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="text-text-main dark:text-white font-medium truncate">{monument.title}</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-primary/10 pb-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-primary/10 dark:bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {monument.category}
              </span>
              {monument.unescoStatus && (
                <span className="bg-yellow-500/10 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  UNESCO Site
                </span>
              )}
            </div>
            <h1 className="font-serif text-primary dark:text-red-100 text-4xl md:text-5xl font-bold leading-tight tracking-tight">
              {monument.title}
            </h1>
            <p className="text-primary/70 dark:text-red-200/70 text-lg font-normal flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">location_on</span>
              {monument.location}, {monument.country}
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => navigator.share?.({
                title: monument.title,
                text: monument.description,
                url: window.location.href
              }).catch(() => {})}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-sm font-medium hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors shadow-sm"
            >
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
          <div className="lg:col-span-8 flex flex-col gap-4">
            {video ? (
              <VideoPlayer video={video} />
            ) : (
              <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center">
                <img 
                  src={monument.image} 
                  alt={monument.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="text-center text-white">
                    <span className="material-symbols-outlined text-5xl mb-2">videocam_off</span>
                    <p className="text-lg font-medium">Video coming soon</p>
                  </div>
                </div>
              </div>
            )}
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
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs font-semibold uppercase tracking-wider">Built</p>
                  <p className="text-neutral-900 dark:text-white text-base font-medium">{monument.builtDate}</p>
                </div>
                <div className="flex flex-col gap-1 border-b border-dashed border-neutral-200 dark:border-neutral-700 pb-4 last:border-0">
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs font-semibold uppercase tracking-wider">Architectural Style</p>
                  <p className="text-neutral-900 dark:text-white text-base font-medium">{monument.architecturalStyle}</p>
                </div>
                <div className="flex flex-col gap-1 border-b border-dashed border-neutral-200 dark:border-neutral-700 pb-4 last:border-0">
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs font-semibold uppercase tracking-wider">Commissioned By</p>
                  <p className="text-neutral-900 dark:text-white text-base font-medium">{monument.commissionedBy}</p>
                </div>
                <div className="flex flex-col gap-1 border-b border-dashed border-neutral-200 dark:border-neutral-700 pb-4 last:border-0">
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs font-semibold uppercase tracking-wider">UNESCO Status</p>
                  <div className="flex items-center gap-2">
                    {monument.unescoStatus ? (
                      <>
                        <span className="material-symbols-outlined text-yellow-600 text-lg">verified</span>
                        <p className="text-neutral-900 dark:text-white text-base font-medium">World Heritage Site</p>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-neutral-400 text-lg">schedule</span>
                        <p className="text-neutral-600 dark:text-neutral-400 text-base font-medium">Not yet designated</p>
                      </>
                    )}
                  </div>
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
                  {showFullHistory ? monument.history : historyPreview + (hasLongHistory ? '...' : '')}
                </p>
                {hasLongHistory && (
                  <button
                    onClick={() => setShowFullHistory(!showFullHistory)}
                    className="mt-4 text-primary font-bold flex items-center gap-1 hover:underline"
                  >
                    {showFullHistory ? (
                      <>
                        Show Less <span className="material-symbols-outlined">expand_less</span>
                      </>
                    ) : (
                      <>
                        Read More <span className="material-symbols-outlined">expand_more</span>
                      </>
                    )}
                  </button>
                )}
              </div>
              
              {/* Quote Block */}
              {monument.quote && (
                <div className="my-8 relative p-8 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
                  <span className="material-symbols-outlined absolute top-4 left-4 text-4xl text-primary/20 dark:text-primary/40">format_quote</span>
                  <p className="font-serif text-xl italic text-center text-neutral-800 dark:text-neutral-200 relative z-10">
                    "{monument.quote.text}"
                  </p>
                  <p className="text-center mt-4 text-sm font-bold text-primary dark:text-red-300">— {monument.quote.author}</p>
                </div>
              )}
            </div>
          </div>

          {/* Map Widget (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="sticky top-24">
              <h3 className="text-neutral-900 dark:text-white text-lg font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">map</span>
                Location
              </h3>
              {/* Interactive Map Widget */}
              <div className="rounded-xl overflow-hidden shadow-md bg-neutral-200 dark:bg-neutral-700 relative aspect-square w-full group">
                <iframe
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${(monument.coordinates?.lng || 0) - 0.01},${(monument.coordinates?.lat || 0) - 0.01},${(monument.coordinates?.lng || 0) + 0.01},${(monument.coordinates?.lat || 0) + 0.01}&layer=mapnik&marker=${monument.coordinates?.lat || 0},${monument.coordinates?.lng || 0}`}
                  className="w-full h-full border-0"
                  title={`Map of ${monument.title}`}
                />
                {/* Map Pin Overlay */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
                  <span className="material-symbols-outlined text-primary text-5xl drop-shadow-lg">location_on</span>
                </div>
              </div>
              <p className="text-xs text-neutral-500 mt-2 text-center">
                Coordinates: {monument.coordinates?.lat.toFixed(4)}, {monument.coordinates?.lng.toFixed(4)}
              </p>

              {/* Nearby Monuments */}
              {monument.nearbyMonuments && monument.nearbyMonuments.length > 0 && (
                <div className="mt-6 bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-700">
                  <h4 className="text-sm font-bold text-neutral-500 dark:text-neutral-400 uppercase mb-3">Nearby Monuments</h4>
                  <ul className="space-y-3">
                    {monument.nearbyMonuments.map((nearby) => (
                      <li key={nearby.id}>
                        <Link 
                          to={`/monument/${nearby.id}`}
                          className="flex items-center gap-3 group cursor-pointer"
                        >
                          <div
                            className="size-10 rounded bg-neutral-200 bg-cover bg-center"
                            style={{ backgroundImage: `url("${nearby.image}")` }}
                          ></div>
                          <div>
                            <p className="text-sm font-semibold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">{nearby.title}</p>
                            <p className="text-xs text-neutral-500">{nearby.distance}</p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonumentDetail;
