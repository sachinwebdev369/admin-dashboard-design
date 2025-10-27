import React from "react"; 
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

    const data = [
        {month:'Jan', revenue:44000, expenses:32000},
        {month:'Feb', revenue:52000, expenses:38000},
        {month:'Mar', revenue:48000, expenses:35000},
        {month:'Apr', revenue:61000, expenses:42000},
        {month:'May', revenue:55000, expenses:48000},
        {month:'Jun', revenue:67000, expenses:45000},
        {month:'Jul', revenue:72000, expenses:48000},
        {month:'Aug', revenue:69000, expenses:46000},
        {month:'Sep', revenue:78000, expenses:52000},
        {month:'Oct', revenue:74000, expenses:50000},
        {month:'Nov', revenue:82000, expenses:52000},
        {month:'Dec', revenue:89000, expenses:58000}
    ]


const RevenuChart = () => {
  return (
    <div className="bg-white dark:bg-slate-900/80 p-6 rounded-bl-2xl border border-slate-200 dark:border-sky-700/50">
      <div className="flex items-center justify-between flex-wrap gap-6">
        <div>
          <h1 className="text-xl text-slate-800 font-semibold dark:text-white">Revenu Chart</h1>
          <p className="text-sm font-normal dark:text-slate-400 text-slate-500">
            Mostly Revenue and Expenses
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <p className="dark:text-slate-400 text-slate-500">Revenue</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-xl bg-slate-500"></div>
            <p className="dark:text-slate-400 text-slate-500">Expenses</p>
          </div>
        </div>
      </div>

<div className="overflow-x-auto">
    <div className="h-80 min-w-[500px] w-full py-5 md:pr-8 md:pl-5 md:pb-1">
  
        <ResponsiveContainer width={"100%"} height={"100%"} >
            <BarChart data={data} >
    <CartesianGrid 
                    strokeDasharray="3 3"
                    stroke='#e2e8f0'
                    opacity={0.3}
                />
                <XAxis
                    dataKey={'month'}
                    stroke='#64748b'
                    fontSize={12}
                    // tickLine={false}
                    // axisLine={false}
                />
                <YAxis
                    stroke='#64748b'
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip
                    contentStyle={{
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        border: "none",
                        borderRadius: "12px",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.1)"
                    }}
                    formatter={(value) => [`$${value.toLocaleString()}`, ""]}
                />
                <Bar
                    dataKey={'revenue'}
                    fill='url(#revenueGradient)'

                    radius={[4,4,0,0]}
                    maxBarSize={40}
                />
                <Bar
                    dataKey={'expenses'}
                    fill='url(#expensesGradient)'
                    radius={[4,4,0,0]}
                    maxBarSize={40}
                />
 <defs>
    <linearGradient id="revenueGradient" x1='0' y1='0' x2='0' y2='1' >
        <stop offset={'0%'} stopColor="#3b82f6" />
        <stop offset={'100%'} stopColor="#8b5cf6" />
    </linearGradient>
    <linearGradient id="expensesGradient" x1='0' y1='0' x2='0' y2='1' >
        <stop offset={'0%'} stopColor="#94a3b8" />
        <stop offset={'100%'} stopColor="#64748b" />
    </linearGradient>
 </defs>
            </BarChart>

        </ResponsiveContainer>
    </div>
    </div>
    </div>
  );
};

export default RevenuChart;
