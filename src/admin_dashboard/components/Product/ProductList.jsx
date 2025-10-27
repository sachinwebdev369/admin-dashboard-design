import React from 'react'

import { CgAdd } from "react-icons/cg";
import { FaGreaterThan, FaLessThan } from "react-icons/fa";
import { FiMoreHorizontal } from "react-icons/fi";
 

const ProductList = () => {
  return (
     <div className="">
         <div className="flex items-center justify-between flex-wrap gap-6 p-6">
           <h3 className="text-2xl text-slate-800 font-bold dark:text-white/90">Products List</h3>
           <div className="text-base flex items-center gap-2 py-2 px-6 rounded-xl bg-blue-600/90 text-neutral-50">
             <i>
               <CgAdd size={20} />
             </i>{" "}
             Add Products
           </div>
         </div>
         <div className="p-6">
           <div className=" bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-sky-700/50 rounded-xl">
             <Table />
             <div className="flex items-center gap-6 justify-between p-6 mt-6 border-t">
               <div className=" space-x-6 font-semibold text-slate-400 ">
                 {[1, 2, 3, 4, 5, 6].map((item) => (
                   <span
                     className={`${
                       item === 2 ? "text-slate-800 dark:text-sky-400 " : ""
                     } hover:text-slate-800/80  cursor-pointer`}
                   >
                     {item}
                   </span>
                 ))}
               </div>
   
               <div className="flex items-center gap-2 text-sm">
                 <i className="hover:opacity-80 p-2.5 hover:bg-slate-100 cursor-pointer text-neutral-700/80 hover:text-neutral-700 rounded-md dark:text-slate-200 dark:hover:bg-slate-800">
                   <FaLessThan />
                 </i>
                 <i className="hover:opacity-80 p-2.5 rounded-md cursor-pointer hover:bg-slate-100 text-neutral-700/80 hover:text-neutral-700 dark:text-slate-200 dark:hover:bg-slate-800">
                   <FaGreaterThan />
                 </i>
               </div>
             </div>
           </div>
         </div>
         {/* <Table1/> */}
       </div>
  )
}


const Table = () => {
  return (
    <div className="overflow-x-auto pb-2 ">
      <table className="min-w-[700px] w-full ">
        <thead>
          <tr className="">
            <th className="p-4  text-sm text-slate-800 dark:text-slate-400 text-left">Product ID</th>
            <th className="p-4  text-sm text-slate-800 dark:text-slate-400 text-left">Name</th>
            <th className="p-4  text-sm text-slate-800 dark:text-slate-400 text-left">Category</th>
            <th className="p-4  text-sm text-slate-800 dark:text-slate-400 text-left">rating</th>
            <th className="p-4  text-sm text-slate-800 dark:text-slate-400 text-left">Price</th>
            <th className="p-4  text-sm text-slate-800 dark:text-slate-400 text-left">Brand</th>
            <th className="p-4  text-sm text-slate-800 dark:text-slate-400 text-left">Stock</th>
            <th className="p-4  text-sm text-slate-800 dark:text-slate-400 text-left">actions</th>
          
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3, 4, 5].map((item, i) => {
            return (
              <tr key={i} className=' text-slate-500 dark:text-white hover:bg-gray-50/80 border-b last:border-b-0 border-slate-200/80 dark:border-slate-700/50 dark:hover:bg-slate-800/50'>
                <th className="p-4 font-medium text-sm text-left">
                  {" "}
                  <span>1 </span>
                </th>
                <th className="p-4 font-medium text-sm text-left">
                  {" "}
                  <span>Essence Mascara Lash Princess </span>
                </th>
                <th className="p-4 font-medium text-sm text-left">
                  {" "}
                  <span>beuty </span>
                </th>
                <th className="p-4 font-medium text-sm text-left">
                  {" "}
                  <span>3.53 </span>
                </th>
                <th className="p-4 font-medium text-sm text-left">
                  {" "}
                  <span>$999.4 </span>
                </th>
                <th className="p-4 font-medium text-sm text-left">
                  {" "}
                  <span>Essence </span>
                </th>
                <th className="p-4 font-medium text-sm text-left">
                  {" "}
                  <span>53 </span>
                </th>
                <th className="p-4 font-medium text-sm text-left">
                  {" "}
                  <span>
                    <FiMoreHorizontal />{" "}
                  </span>
                </th>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
export default ProductList
