import React from 'react';

export const SkeletonKPITiles: React.FC = () => {
  return (
    <div className="bg-gradient-to-b from-white to-gray-50/50 rounded-3xl p-5 border border-gray-100/50 shadow-sm">
      <div className="grid grid-cols-4 gap-4 divide-x divide-gray-100">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col gap-2 px-3 py-2">
            <div className="h-3 w-32 bg-gray-200 rounded animate-pulse" />
            <div className="h-9 w-20 bg-gray-200 rounded animate-pulse" />
            <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const SkeletonFilterBar: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center gap-3 p-3 bg-white rounded-2xl border border-gray-100 shadow-sm">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex flex-col gap-1">
          <div className="h-2 w-16 bg-gray-200 rounded animate-pulse" />
          <div className="h-6 w-24 bg-gray-200 rounded-lg animate-pulse" />
        </div>
      ))}
      <div className="ml-auto h-8 w-28 bg-gray-200 rounded-full animate-pulse" />
    </div>
  );
};

export const SkeletonCharts: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50">
      <div className="grid grid-cols-2 gap-8">
        {/* Chart 1 */}
        <div>
          <div className="h-5 w-48 bg-gray-200 rounded animate-pulse mb-4" />
          <div className="h-60 bg-gray-100 rounded-2xl animate-pulse flex items-end justify-around p-4 gap-2">
            {[60, 75, 50, 85, 40].map((height, i) => (
              <div
                key={i}
                className="bg-gray-200 rounded-t animate-pulse"
                style={{ width: '16%', height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        {/* Chart 2 */}
        <div>
          <div className="h-5 w-48 bg-gray-200 rounded animate-pulse mb-4" />
          <div className="h-60 flex items-center justify-center">
            <div className="w-40 h-40 rounded-full border-[20px] border-gray-200 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonTable: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50">
      <div className="flex items-center justify-between mb-4">
        <div className="h-6 w-48 bg-gray-200 rounded animate-pulse" />
        <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
      </div>

      <div className="space-y-3">
        {/* Header */}
        <div className="flex gap-4 pb-3 border-b border-gray-200">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="h-3 w-20 bg-gray-200 rounded animate-pulse" />
          ))}
        </div>

        {/* Rows */}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((row) => (
          <div key={row} className="flex gap-4 py-3 border-b border-gray-100">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((col) => (
              <div key={col} className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

