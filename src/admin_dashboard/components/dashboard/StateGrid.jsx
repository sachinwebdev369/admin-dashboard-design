import React from 'react'

import { BiArrowBack, BiArrowFromTop, BiUpArrow } from 'react-icons/bi'
import { TbTrendingDown, TbTrendingUp } from 'react-icons/tb'
import { BsArrowRight } from 'react-icons/bs'

const stats = [
    {
        title: 'Total Revenue',
        value: '123,567',
        change: '+12.5%',
        trend: 'up',
        icon: BsArrowRight,
        color: 'from-emerald-500 to-teal-600',
        bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
        textColor: 'text-emerald-600 dark:text-emerald-400'
    },
    {
        title: 'Active Users',
        value: '8,549',
        change: '+8.2%',
        trend: 'up',
        icon: BsArrowRight,
        color: 'from-blue-500 to-indigo-600',
        bgColor: 'bg-blue-50 dark:bg-blue-900/20',
        textColor: 'text-blue-600 dark:text-blue-400'
    },
    {
        title: 'Total Orders',
        value: '2,847',
        change: '+15.3%',
        trend: 'up',
        icon: BsArrowRight,
        color: 'from-purple-500 to-pink-600',
        bgColor: 'bg-puple-50 dark:bg-purple-900/20',
        textColor: 'text-purple-600 dark:text-purple-400'
    },
    {
        title: 'Page Views',
        value: '45,092',
        change: '-2.1%',
        trend: 'down',
        icon: BsArrowRight,
        color: 'from-orange-500 to-red-600',
        bgColor: 'bg-orange-50 dark:bg-orange-900/20',
        textColor: 'text-orange-600 dark:text-orange-400'
    },
]


const StateGrid = () => {
  return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      
{
    stats.map((item, index) => <StateBox key={index} item={item} />   )
}
      
    </div>
  )
}

const StateBox = ({item}) => {
    const {title,
value,
change,
trend,
icon,
color,
bgColor,
textColor} = item;

    return (
        <div className='bg-white/80 dark:bg-slate-900/80 border border-slate-200/50 dark:border-sky-200/30 hover:shadow-xl hover:shadow-slate-200/20 dark:hover:shadow-slate-900/20 p-6 rounded-2xl flex gap-3 group'>
            <div className='flex-1'>
<p className='text-slate-600 dark:text-slate-400 font-semibold'>{title}</p>
<p className=" text-3xl mt-1 text-slate-800 dark:text-white font-bold" >${value}</p>
<div className='flex items-center text-base gap-2 mt-4'>
    <i className={`${trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
      {
        trend === 'up' ? 
        <TbTrendingUp/>
        :
        <TbTrendingDown/>

      } 
        </i>
    <span className={`${trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>{change}</span>
    <p className='text-slate-500 dark:text-slate-400'>vs Las Month</p>
</div>
<div className='w-full h-2 bg-gray-200/80 rounded-xl mt-3 relative'>
<div className={`absolute w-[60%] h-full  bg-gradient-to-r  rounded-xl  ${color}`}></div>
</div>

            </div>
            <div className={`text-2xl w-10 h-10  ${bgColor} rounded-lg ${textColor} flex items-center group-hover:scale-110 transition-all duration-300 justify-center`}> 
                <BiArrowBack/>
            </div>
        </div> 
    )
}

export default StateGrid
