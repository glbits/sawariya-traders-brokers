import React from 'react';
import { PERFORMANCE_DATA } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle } from 'lucide-react';

export const Performance: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
       <div className="bg-brand-navy py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Performance Report</h1>
        <p className="mt-4 text-slate-300">Transparent historical data. No manipulation.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Warning Banner */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-12">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-yellow-400" aria-hidden="true" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong>Compliance Note:</strong> Past performance is not indicative of future results. The data below represents past calls given to clients. We do not claim 100% accuracy.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 text-center">
                <h3 className="text-slate-500 text-sm font-medium uppercase">Avg Accuracy (Last 6M)</h3>
                <p className="text-4xl font-bold text-brand-navy mt-2">78.3%</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 text-center">
                <h3 className="text-slate-500 text-sm font-medium uppercase">Risk:Reward Maintained</h3>
                <p className="text-4xl font-bold text-brand-navy mt-2">1 : 2.1</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 text-center">
                <h3 className="text-slate-500 text-sm font-medium uppercase">Total Calls Given</h3>
                <p className="text-4xl font-bold text-brand-navy mt-2">280</p>
            </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 mb-12">
            <h3 className="text-xl font-bold text-brand-navy mb-6">Monthly ROI %</h3>
            <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={PERFORMANCE_DATA}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '8px', color: '#fff' }}
                            itemStyle={{ color: '#fbbf24' }}
                        />
                        <Bar dataKey="roi" fill="#0f172a" radius={[4, 4, 0, 0]} name="ROI %" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Detailed Table */}
        {/* <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-brand-navy">Month-wise Breakdown</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Month</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Total Calls</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Accuracy %</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Net ROI</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {PERFORMANCE_DATA.map((row) => (
                            <tr key={row.month}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-navy">{row.month} 2023</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{row.calls}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${row.accuracy > 80 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {row.accuracy}%
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-brand-navy">+{row.roi}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div> */}
      </div>
    </div>
  );
};
