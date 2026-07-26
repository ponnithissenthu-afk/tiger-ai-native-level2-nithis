import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Current weather Hero Skeleton */}
      <div className="bg-slate-200 rounded-3xl h-72 w-full p-8 flex flex-col justify-between border border-slate-300/50">
        <div className="flex justify-between items-start">
          <div className="space-y-3">
            <div className="h-8 bg-slate-300 rounded-xl w-48" />
            <div className="h-4 bg-slate-300 rounded-lg w-32" />
          </div>
          <div className="h-10 bg-slate-300 rounded-xl w-24" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-slate-300 rounded-2xl" />
            <div className="space-y-2">
              <div className="h-16 bg-slate-300 rounded-xl w-36" />
              <div className="h-5 bg-slate-300 rounded-lg w-28" />
            </div>
          </div>
          <div className="bg-slate-300/60 rounded-2xl h-28 p-4" />
        </div>
      </div>

      {/* Grid Stats Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-3xl h-28 p-4 flex flex-col justify-between">
            <div className="h-3 bg-slate-200 rounded w-16" />
            <div className="h-8 bg-slate-200 rounded-lg w-24" />
          </div>
        ))}
      </div>

      {/* Planning Insights Skeleton */}
      <div className="bg-white border border-slate-200 rounded-3xl h-64 p-6 space-y-4">
        <div className="h-6 bg-slate-200 rounded-lg w-64" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-24 bg-slate-100 rounded-2xl border border-slate-200" />
          ))}
        </div>
      </div>

      {/* 7 Day Forecast Skeleton */}
      <div className="bg-white border border-slate-200 rounded-3xl h-80 p-6 space-y-3">
        <div className="h-6 bg-slate-200 rounded-lg w-48 mb-4" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-slate-100 rounded-xl border border-slate-200/80" />
        ))}
      </div>
    </div>
  );
};
