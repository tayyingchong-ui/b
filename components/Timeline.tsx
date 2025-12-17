import React from 'react';
import { DaySchedule } from '../types';

interface TimelineProps {
  schedule: DaySchedule;
}

const Timeline: React.FC<TimelineProps> = ({ schedule }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Day {schedule.day}</h2>
          <p className="text-slate-500 text-sm">{schedule.date}</p>
        </div>
        <span className="mt-2 md:mt-0 px-4 py-1 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-full">
          {schedule.theme}
        </span>
      </div>

      <div className="relative border-l-2 border-slate-200 ml-3 space-y-8">
        {schedule.items.map((item, index) => (
          <div key={index} className="mb-8 ml-6 relative group">
            {/* Timeline Dot */}
            <span className={`absolute -left-[33px] flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-white ${
              item.type === 'transport' ? 'bg-orange-400' :
              item.type === 'food' ? 'bg-emerald-400' : 'bg-blue-500'
            }`}>
            </span>

            <div className="flex flex-col sm:flex-row sm:items-start justify-between bg-slate-50 hover:bg-slate-100 transition-colors p-4 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-sm font-semibold text-slate-500">{item.time}</span>
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                </div>
                <p className="text-slate-600 text-sm mb-3">{item.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {item.duration && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                      ⏱ {item.duration}
                    </span>
                  )}
                  {item.cost && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                      💰 {item.cost}
                    </span>
                  )}
                  {item.type === 'transport' && (
                     <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-800">
                      🚌 Transport
                    </span>
                  )}
                </div>
              </div>

              {item.locationLink && (
                <a 
                  href={item.locationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 sm:mt-0 sm:ml-4 inline-flex items-center justify-center px-4 py-2 border border-indigo-200 text-sm font-medium rounded-md text-indigo-700 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm"
                >
                  Start Nav 📍
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;