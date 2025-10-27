import React from 'react'
import { BsClock } from 'react-icons/bs'

const ActivitesFeed = [
    {
        id: 1,
        type: 'user',
        icon: BsClock,
        title: 'New user registerd',
        description: 'John Smith created an account',
        time: 'w minutes ago',
        color: 'text-blue-500',
        bgColor: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
        id: 2,
        type: 'order',
        icon: BsClock,
        title: 'New order received',
        description: 'Order #3847 for $2,399',
        time: '5 minutes ago',
        color: 'text-emerald-500',
        bgColor: 'bg-emerald-100 dark:bg-emerald-900/30'
    },
    {
        id: 3,
        type: 'payment',
        icon: BsClock,
        title: 'Payment processed',
        description: 'Payment of $1,199 completed',
        time: '12 minutes ago',
        color: 'text-purple-500',
        bgColor: 'bg-purple-100 dark:bg-purple-900/30'
    },
    {
        id: 4,
        type: 'system',
        icon: BsClock,
        title: 'System update',
        description: 'Database backup completed',
        time: '1 hour ago',
        color: 'text-orange-500',
        bgColor: 'bg-orange-100 dark:bg-orange-900/30'
    },
    {
        id: 5,
        type: 'notification',
        icon: BsClock,
        title: 'Low stock alert',
        description: 'iPhone 15 Pro stock is low',
        time: '2 hours ago',
        color: 'text-red-500',
        bgColor: 'bg-red-100 dark:bg-red-900/30'
    },
]



const ActiveFeed = () => {
  return (
       <div className="bg-white pb-4 dark:bg-slate-900/80 border border-slate-200 dark:border-sky-700/50 rounded-b-2xl">
      <div className="flex items-center justify-between flex-wrap gap-6 border-b pb-10 p-6">
        <div>
          <h3 className="text-xl dark:text-white  text-slate-800 font-bold">Activity Feed</h3>
           <p className="text-sm text-slate-500 dark:text-slate-400">
                            Recent System Activites
                        </p>
          </div>
          <p className="text-sm text-blue-600 dark:text-blue-700 hover:opacity-80 font-semibold cursor-pointer">
            View All
          </p>
    </div>



<div className='p-6 space-y-3 '>
    {
        ActivitesFeed.map((item) => {
            return (
<div className={`p-2  rounded-lg  ${item.bgColor}`} key={item.id}>
        <p className='text-sm font-medium text-slate-800 dark:text-white'>{item.title}</p>
        <p className='text-sm dark:text-slate-400 truncate font-normal text-slate-500'>{item.description}</p>
        <p className='text-xs mt-0.5 font-normal dark:text-slate-400 text-slate-500 flex items-center gap-2'><item.icon /> {item.time}</p>
    </div>
            )
        })
    }
    
</div>

      
    </div>
  )
}

export default ActiveFeed
