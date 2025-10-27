import React from 'react'
import { BiHorizontalCenter } from 'react-icons/bi'
import { FiMoreHorizontal } from 'react-icons/fi'
import { PiTrendDown, PiTrendUp } from 'react-icons/pi'

const recentOrders = [
    {
        id: "#3847",
        customer: "John Smith",
        product: "MacBook Pro 16",
        amount: "$2,399",
        status: "completed",
        date: "2024-01-15"
    },
    {
        id: "#3848",
        customer: "Sarah Johnson",
        product: "iPhone 15 Pro",
        amount: "$1,199",
        status: "pending",
        date: "2024-01-15"
    },
    {
        id: "#3849",
        customer: "Mike Wilson",
        product: "AirPods Pro",
        amount: "$249",
        status: "completed",
        date: "2024-02-12"
    },
    {
        id: "#3850",
        customer: "Emily Davis",
        product: "iPad Air",
        amount: "$499",
        status: "cancelled",
        date: "2024-01-14"
    },
]



const topProducts = [
  {
    name:"MacBook Pro 16*",
    sales:1247,
    revenue:"$2,987,530",
    trend:"up",
    change:"+12%"
  },
  {
    name:"iPhone 15 pro",
    sales:2156,
    revenue:"$2,598,044",
    trend:"up",
    change:"+8%"
  },
  {
    name:"AirPods Pro",
    sales:3421,
    revenue:"$852,229",
    trend:"down",
    change:"-3%"
  },
  {
    name:"iPad Air",
    sales:987,
    revenue:"$591,213",
    trend:"up",
    change:"+14%"
  },
]


const TableSection = () => {
  return (
    <div>
     <div className="bg-white dark:bg-slate-900/80 pb-4 rounded-b-2xl border border-slate-200/50 dark:border-sky-700/50 overflow-hidden">
      <div className="flex items-center justify-between flex-wrap gap-6 border-b pb-10 p-6 dark:border-slate-700/50">
      <div>

          <h3 className="text-xl text-slate-800 font-semibold dark:text-white">Recent Orders</h3>
          <p className="text-sm font-normal dark:text-slate-400 text-slate-500">
            Mostly Revenue and Expenses
          </p>
      </div>

          <button className="text-sm dark:text-blue-700 text-blue-600 hover:opacity-80 font-semibold cursor-pointer">
            View All
          </button>
    </div>
    <div className='overflow-x-auto pb-2 '>
        <table className='min-w-[700px] w-full '>
            <thead>
                <tr >
               {
                ['Order', 'Customer Name', 'Product', 'Amount', 'Status', 'Date', ''].map((item) =>     <th className='text-sm text-slate-600 dark:text-slate-500 text-left p-4'>{item}</th>)
               } 
                </tr>
            </thead>
            <tbody>
                {
                    recentOrders.map((item, index) => {
                        return (
<tr className='text-sm  text-slate-500 dark:text-white hover:bg-gray-50/80 border-b last:border-b-0 border-slate-200/80 dark:border-slate-700/50 dark:hover:bg-slate-800/50' key={index}>
                    <th className='p-4 text-left'>
<span>{item.id}</span>
                    </th>
                    <th className='p-4 text-left'>
<span className='font-medium'>{item.customer}</span>
                    </th>
                    <th className='p-4 text-left'>
<span className='font-medium'>{item.product} </span>
                    </th>
                    <th className='p-4 text-left'>
<span className='font-medium'>{item.amount}</span>
                    </th>
                    <th className='p-4 text-left'>
<span className='font-medium'>{item.status}</span>
                    </th>
                    <th className='p-4 text-left'>
<span className='font-medium'>{item.date}</span>
                    </th>
                    <th className='text-center p-4 '>
                        <FiMoreHorizontal size={20}/>
                        </th>
                </tr>
                        )
                    })
                }
                
            </tbody>
        </table>
    </div>
    </div>

   <div className='mt-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-sky-700/50 overflow-hidden'>
      <div className="flex items-center justify-between flex-wrap gap-6 border-b pb-10 border-slate-200 dark:border-slate-700/50  p-6">
        <div>
          <h3 className="text-xl text-slate-800 font-semibold dark:text-white">Top Products</h3>
<p className='text-sm text-slate-500 dark:text-slate-400'>Best Perfoming Products</p>
        </div>
          <p className="text-sm text-blue-600 dark:text-blue-700 hover:opacity-80 font-semibold cursor-pointer">
            View All
          </p>
    </div>
<div >
{
topProducts.map((item,index) => {
    return (
<div className='flex  justify-between p-6 hover:bg-gray-50 dark:hover:bg-slate-800/50'>
    <div>
        <h5 className='text-sm dark:text-white text-slate-700 font-medium'>{item.name}</h5>
        <p className='text-xs text-slate-500 dark:text-slate-400  font-medium'>{item.sales}</p>
    </div>
    <div>
        <p className='text-sm text-slate-700 dark:text-white font-medium'>{item.revenue}</p>
        <p className={`text-xs flex items-center gap-2 ${item.trend === 'up' ? 'text-green-500':'text-red-500'}`}> <span className={``}>
          {
            item.trend === 'up' ?
            <PiTrendUp/>
          :  
            <PiTrendDown/>

          } 
            
            </span>  <span>{item.change} </span> </p>
    </div>
</div>

    )
})
}

</div>
<div>

</div>

    </div>

    </div>
  )
}

export default TableSection
