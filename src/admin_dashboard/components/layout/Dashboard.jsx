import React from "react";
import StateGrid from "../dashboard/StateGrid";
import RevenuChart from "../dashboard/RevenuChart";
import SalesChart from "../dashboard/SalesChart";
import TableSection from "../dashboard/TableSection";
import ActiveFeed from "../dashboard/ActiveFeed";

const Dashboard = () => {
  return (
    <div className="p-6  space-y-6">
      <StateGrid />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RevenuChart />
        </div>
        <SalesChart />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
<TableSection/>
        </div>

        <div>
          <ActiveFeed />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
