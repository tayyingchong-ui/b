import React, { useState } from 'react';
import { Tab } from './types';
import { ITINERARY_DATA } from './constants';
import Timeline from './components/Timeline';
import FoodGallery from './components/FoodGallery';
import CostChart from './components/CostChart';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.OVERVIEW);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.OVERVIEW:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Rome: 3 Days on a Budget</h1>
              <p className="text-blue-100 text-lg max-w-2xl">
                Experience the Eternal City during Lunar New Year 2027. 
                Focus on famous landmarks, local street food, and smart public transport.
                Daily budget target: <span className="font-bold text-white bg-white/20 px-2 py-1 rounded">5000 TWD</span>.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                 <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <span className="block text-xs text-blue-200 uppercase tracking-wide">Date</span>
                    <span className="font-semibold">Feb 6-8, 2027</span>
                 </div>
                 <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <span className="block text-xs text-blue-200 uppercase tracking-wide">Travelers</span>
                    <span className="font-semibold">Friends (Group)</span>
                 </div>
              </div>
            </div>

            <CostChart />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-2">🏛 Culture</h3>
                <p className="text-sm text-slate-600">Ancient Rome, Vatican, Baroque Piazzas.</p>
              </div>
               <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-2">🍝 Food</h3>
                <p className="text-sm text-slate-600">Carbonara, Pizza al Taglio, Gelato.</p>
              </div>
               <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-2">🚍 Transport</h3>
                <p className="text-sm text-slate-600">Metro, Bus, Walking (Wear comfy shoes!).</p>
              </div>
            </div>
          </div>
        );

      case Tab.ITINERARY:
        return (
          <div className="space-y-6">
            {ITINERARY_DATA.map((day) => (
              <Timeline key={day.day} schedule={day} />
            ))}
          </div>
        );

      case Tab.FOOD:
        return <FoodGallery />;

      case Tab.TRANSPORT:
        return (
          <div className="space-y-6">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
               <h2 className="text-xl font-bold text-slate-800 mb-4">Accommodation Strategy</h2>
               <p className="text-slate-600 mb-4">
                 Targeting hostels or budget guesthouses near <strong>Termini Station</strong> or <strong>Esquilino</strong>. 
                 This offers the best connection to both airports and metro lines.
               </p>
               <ul className="list-disc list-inside space-y-2 text-slate-700 text-sm">
                 <li><strong>Budget:</strong> €40-50 per person/night.</li>
                 <li><strong>Recommendation:</strong> The Yellow Hostel, Generator Rome, or Free Hostels Roma.</li>
                 <li><strong>Booking:</strong> Book 4-5 months in advance for Lunar New Year.</li>
               </ul>
             </div>

             <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
               <h2 className="text-xl font-bold text-slate-800 mb-4">Public Transport Guide</h2>
               <div className="grid md:grid-cols-2 gap-4">
                 <div className="bg-slate-50 p-4 rounded-lg">
                   <h3 className="font-bold text-slate-900">BIT Ticket (Standard)</h3>
                   <p className="text-sm text-slate-600 mt-1">€1.50 for 100 minutes. Valid for one metro ride and unlimited bus transfers.</p>
                 </div>
                 <div className="bg-slate-50 p-4 rounded-lg">
                   <h3 className="font-bold text-slate-900">Roma Pass (48/72hr)</h3>
                   <p className="text-sm text-slate-600 mt-1">€32/€52. Includes transport + 1 or 2 museum entries. *Calculate if worth it based on updated 2027 prices.*</p>
                 </div>
               </div>
               <div className="mt-4 p-4 bg-yellow-50 text-yellow-800 text-sm rounded-lg border border-yellow-200">
                 ⚠️ <strong>Important:</strong> Always validate your ticket when entering buses or metro stations to avoid heavy fines.
               </div>
             </div>
          </div>
        );

      case Tab.PREP:
        return (
           <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Pre-Departure Checklist</h2>
              <div className="space-y-4">
                {[
                  "Book Colosseum Tickets (30 days prior)",
                  "Book Vatican Museums (60 days prior)",
                  "Buy Travel Insurance",
                  "Download 'Citymapper' or 'Google Maps' offline",
                  "Bring Type L / C / F power adapter",
                  "Pack comfortable walking shoes (15k+ steps/day)",
                  "Notify bank of overseas travel"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 cursor-pointer" />
                    <span className="text-slate-700 group-hover:text-slate-900">{item}</span>
                  </div>
                ))}
              </div>
           </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex overflow-x-auto no-scrollbar py-3 gap-1 md:gap-4 md:justify-center">
            {Object.values(Tab).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;