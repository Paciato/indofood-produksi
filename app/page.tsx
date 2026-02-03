"use client";
import React, { useMemo, useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle, CheckCircle, BarChart2 } from 'lucide-react';

const rawData = [
  { name: "Abdul", target: 1000000, output: 960000 },
  { name: "Budi", target: 1000000, output: 420000 },
  { name: "Beni", target: 1000000, output: 1100000 },
  { name: "Rian", target: 1000000, output: 950000 },
  { name: "Romi", target: 1000000, output: 1000500 },
  { name: "Farhan", target: 1000000, output: 550000 },
  { name: "Krisna", target: 1000000, output: 953000 },
  { name: "Fajar", target: 1000000, output: 1053000 },
  { name: "Heri", target: 1000000, output: 876300 },
  { name: "Nopri", target: 1000000, output: 300000 },
  { name: "Dermawan", target: 1000000, output: 989000 },
];

export default function AchievementDashboard() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const processedData = useMemo(() => {
    return rawData
      .map(item => {
        const rawPercentage = (item.output / item.target) * 100;
        return {
          ...item,
          // Limit persentase maksimal 100% sesuai instruksi
          percentage: Math.min(rawPercentage, 100),
          realValue: rawPercentage // Menyimpan nilai asli jika diperlukan untuk audit
        };
      })
      .sort((a, b) => b.percentage - a.percentage);
  }, []);

  const lowAchievers = processedData.filter(item => item.percentage <= 50);

  const formatNumber = (num: number) => {
    return isMounted ? num.toLocaleString('id-ID') : num.toString();
  };

  const sendWhatsAppNotification = () => {
    if (lowAchievers.length === 0) return;

    const header = "*LAPORAN PENCAPAIAN OPERATOR (≤ 50%)*\n";
    const subHeader = "*PT Indofood CBP - Divisi Food Ingredient*\n\n";
    const content = lowAchievers
      .map(k => `- *${k.name}*: ${k.percentage.toFixed(1)}%`)
      .join('\n');
    const footer = "\n\n_Sistem Monitoring Produksi TAA Palembang_";

    window.open(`https://wa.me/?text=${encodeURIComponent(header + subHeader + content + footer)}`, '_blank');
  };

  if (!isMounted) return null;

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen font-sans text-gray-800">
      <header className="mb-10 text-center">
        <h1 className="text-2xl md:text-3xl font-extrabold text-blue-900 uppercase tracking-tight">
          Indofood CBP Sukses Makmur
        </h1>
        <p className="text-gray-500 font-medium">Project Development - Food Ingredient TAA Palembang</p>
      </header>

      {/* Alert Section */}
      {lowAchievers.length > 0 && (
        <div className="mb-8 p-4 bg-white border-l-4 border-red-500 shadow-sm rounded-r-lg flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center">
            <AlertTriangle className="text-red-500 mr-3 shrink-0" />
            <span className="text-sm md:text-base">
              Terdapat <strong>{lowAchievers.length} operator</strong> dengan performa di bawah 50%.
            </span>
          </div>
          <button
            onClick={sendWhatsAppNotification}
            className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2"
          >
            Kirim Laporan WA
          </button>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Table View */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex items-center gap-2">
            <BarChart2 className="text-blue-600" size={20} />
            <h2 className="font-bold text-lg">Pencapaian Operator</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                <tr>
                  <th className="px-6 py-4">Nama</th>
                  <th className="px-6 py-4 text-right">Output</th>
                  <th className="px-6 py-4 text-right">Persen</th>
                  <th className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {processedData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-semibold">{row.name}</td>
                    <td className="px-6 py-4 text-right font-mono text-sm">{formatNumber(row.output)}</td>
                    <td className="px-6 py-4 text-right">
                      <span className={`font-bold ${row.percentage <= 50 ? 'text-red-500' : 'text-blue-600'}`}>
                        {row.percentage.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 flex justify-center">
                      {row.percentage > 50 ? 
                        <CheckCircle className="text-green-500" size={18} /> : 
                        <AlertTriangle className="text-red-400" size={18} />
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chart Views */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <h2 className="font-bold text-lg mb-6">Visualisasi Performa</h2>
          <div className="flex-1 min-h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={processedData} layout="vertical" margin={{ left: 0, right: 30 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 11, fontWeight: 500 }} />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  formatter={(val: any) => [`${Number(val).toFixed(1)}%`, 'Pencapaian']}
                />
                <Bar dataKey="percentage" radius={[0, 4, 4, 0]} barSize={20}>
                  {processedData.map((entry, index) => (
                    <Cell key={index} fill={entry.percentage <= 50 ? '#ef4444' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}