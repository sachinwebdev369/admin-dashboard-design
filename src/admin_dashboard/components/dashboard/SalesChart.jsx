import React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const SalesChart = () => {
  const data = [
    { name: "Electronics", value: 45, color: "#3b82f6" },
    { name: "Clothing", value: 30, color: "#8b5cf6" },
    { name: "Books", value: 15, color: "#10b981" },
    { name: "Other", value: 10, color: "#f59e0b" },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-br-2xl border border-slate-200 dark:border-sky-700/50">
      <div className="mb-4">
        <h1 className="text-xl  dark:text-white text-slate-800 font-semibold">
          Sales By Category
        </h1>
        <p className="text-sm font-normal dark:text-slate-400 text-slate-500">
          Product Distribution
        </p>
      </div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height={"100%"}>
          <PieChart>
            <Pie data={data}
            cy={'50%'}
            cx={'50%'}
            innerRadius={40}
            outerRadius={80}
            paddingAngle={5}

            >
              {data.map((entry, index) => (
                <Cell key={index} datakey="value" fill={entry.color} />
              ))}
            </Pie>
            <Tooltip  
            contentStyle={{
                                backgroundColor: "rgba(255, 255, 255, 0.95)",
                                border: "none",
                                borderRadius: "12px",
                                boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)"
                            }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-3">
        {
            data.map((item, index) => {
                return (
                    <div className="flex items-center justify-between" key={index}>
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full" 
                            style={{backgroundColor: item.color}}
                            ></div>
                            <span className="text-sm text-slate-600 dark:text-slate-400">{item.name}</span>
                        </div>
                        <div className="text-sm font-semibold dark:text-white text-slate-800">{item.value}%</div>

                        </div>
                )
            })
        }
      </div>
    </div>
  );
};

export default SalesChart;
