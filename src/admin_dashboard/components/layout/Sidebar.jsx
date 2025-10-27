import React, { useState } from "react";
import { IoMdSettings } from "react-icons/io";
import { BiDownArrow, BiSolidDashboard } from "react-icons/bi";
import { FaChartBar, FaLessThan, FaLuggageCart, FaUsers, FaShoppingBag, FaCalendarAlt } from "react-icons/fa";
import { FiMessageSquare } from "react-icons/fi";
import imgUser  from '../img-user.jpg'

const menuItem = [
  {
    id: "dashboard",
    icon: BiSolidDashboard,
    label: "Dashboard",
    active: true,
    badge: "New",
  },
  {
    id: "analytics",
    icon: FaChartBar,
    label: "Analytics",
    submenu: [
      { id: "overview", label: "Overview" },
      { id: "reports", label: "Reports" },
      { id: "insites", label: "Insights" },
    ],
  },
  {
    id: "products",
    icon: FaLuggageCart,
    label: "Products",
    submenu: [
      { id: "all-products", label: "All Products" },
      { id: "create-porduct", label: "Create Product" },
      { id: "product-details", label: "Product Details" },
    ],
  },
  {
    id: "user",
    icon: FaUsers,
    label: "User",
    submenu: [
      { id: "all-users", label: "All Users" },
      { id: "roles", label: "Roles & permission" },
      { id: "add-user", label: "Add User " },
    ],
  }, 
  {
    id: "all-orders",
    icon: FaShoppingBag,
    label: "Orders",
  },
  {
    id: "message",
    icon: FiMessageSquare,
    label: "Message",
    badge: "12",
  },
  {
    id: "calender",
    icon: FaCalendarAlt,
    label: "Calender",
  }, 
  {
    id: "settings",
    icon: IoMdSettings,
    label: "Settings",
  },
];

const Sidebar = ({currentPage, setCurrentPage, collapsed, onToggle}) => {


  const [activeNav, setActiveNav] = useState("dashboard");
  const [expandedItems, setExpandedItems] = useState(new Set(["products"]));

  const handleToggleTab = (itemid) => {
    const newExpended = new Set(expandedItems);

    if (expandedItems.has(itemid)) {
      newExpended.delete(itemid);
    } else {
      newExpended.add(itemid);
    }

    setExpandedItems(newExpended);
  };

  return (
    <div className={`bg-white dark:bg-slate-900 z-[999] h-screen ${collapsed ? "w-20":"w-72"} flex flex-col fixed sm:static top-0 left-0`}>

        { !collapsed && <div className="w-10 sm:hidden h-10 bg-blue-500 hover:opacity-90 text-white flex items-center justify-center absolute -right-4 top-24 rounded-full text-base dark:bg-slate-600 dark:border-slate-700/50"
        onClick={onToggle}
        >
          <FaLessThan />
        </div>}
      <div className={`${collapsed? 'p-2':'p-4'}`}>
        <div className="bg-slate-200/50
        dark:bg-slate-800/80 dark:border-slate-800/70 w-full p-3 rounded-xl flex items-center gap-2">
          <i className="border rounded-lg bg-gradient-to-t from-blue-500 to-purple-600 w-10 h-10 flex items-center justify-center text-white ">
            <BiSolidDashboard className="text-2xl " />
          </i>
{ !collapsed &&          <div className="">
            <h1 className="text-xl font-bold text-slate-800 dark:text-white">
              Nexus
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Admin Panel
            </p>
          </div>
          }
        </div>
      </div>

      <div className="flex-1 overflow-y-auto border-t mt-10 border-neutral-300 p-4 ">
        <nav className=" space-y-2">
          {menuItem.map((item, index) => {
            return (
              <div
                key={index}
                className=" "
               
              >
                <div
 onClick={() => {
                  if (item.submenu) {
                    handleToggleTab(item.id);
                  } else {
                    setCurrentPage(item.id)
                    setActiveNav(item.id);
                  }
                }}

                  className={` ${
                    activeNav === item.id ? "bg-blue-700/80 text-white" : "hover:bg-blue-700/20 dark:text-slate-300 dark:bg-slate-800/50 text-slate-900"
                  } cursor-pointer p-3 rounded-xl flex items-center gap-3`}
                >
                  <item.icon className="text-xl " />
                 { !collapsed &&           <p className=" flex-1 ">{item.label}</p>}
                  {!collapsed && item.submenu && (
                    <i className="">
                      {" "}
                      <BiDownArrow />{" "}
                    </i>
                  )}
                </div>
                { !collapsed && expandedItems.has(item.id) && item.submenu && (
                  <div>
                    <div className="space-y-1 pt-2 pb-4 duration-300 h-40 overflow-hidden transition-all pl-9 pr-2 bg-gray-50/80 dark:bg-gray-800/50 rounded-b-xl ">
                      {item.submenu.map((subitem, i) => (
                        <button
                          key={i}
                          onClick={()=> {
                            setActiveNav(item.id)
                            setCurrentPage(subitem.id)
                          }}
                          className={`text-sm cursor-pointer font-medium text-neutral-700  dark:text-neutral-300 w-full rounded-lg text-left dark:hover:bg-gray-700/80 hover:bg-slate-200/60 p-2 ${subitem.id === currentPage && "dark:bg-slate-700 bg-slate-200/60"}`}
                        >
                          {subitem.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      <div className={`${collapsed? 'p-2':'p-4'}`}>  
        <div className="p-3 bg-gray-200 flex gap-3 rounded-xl  dark:bg-slate-800/80 ">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-red-500">
            <img src={imgUser} className="w-full h-full object-cover object-top" alt="" />
          </div>
         {!collapsed && <div>
            <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
              Alex Johnson
            </p>
            <p className="text-xs text-slate-50 dark:text-slate-400 truncate ">
              Administrator
            </p>
          </div>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
