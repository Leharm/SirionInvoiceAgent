import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ChartDataPoint } from '../types';

interface ChartsProps {
  companiesData: ChartDataPoint[];
  regionsData: ChartDataPoint[];
  onVendorClick?: (vendorName: string) => void;
  chartTitles?: {
    companies: string;
    regions: string;
  };
}

const COLORS = ['#1da8a4', '#6bc7c4', '#a5e2e0', '#d4f1f0', '#e8f8f8'];

export const Charts: React.FC<ChartsProps> = ({
  companiesData,
  regionsData,
  onVendorClick,
  chartTitles,
}) => {
  const defaultTitles = {
    companies: 'Invoices by company',
    regions: 'Invoices by region',
  };
  
  const titles = chartTitles || defaultTitles;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50">
      <div className="grid grid-cols-2 gap-8">
        {/* Companies Chart */}
        <div>
          <h3 className="text-base font-semibold text-sirion-dark mb-4">
            {titles.companies}
          </h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={companiesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11 }}
                angle={-15}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                }}
              />
              <Bar 
                dataKey="value" 
                fill="#1da8a4" 
                radius={[8, 8, 0, 0]}
                onClick={(data) => onVendorClick?.(data.name)}
                cursor="pointer"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Regions Chart */}
        <div>
          <h3 className="text-base font-semibold text-sirion-dark mb-4">
            {titles.regions}
          </h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={regionsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {regionsData.map((_entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

