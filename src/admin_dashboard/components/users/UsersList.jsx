import React from "react";
import { CgAdd } from "react-icons/cg";
import { FaGreaterThan, FaLessThan } from "react-icons/fa";
import { FiMoreHorizontal } from "react-icons/fi";
 
const UsersList = () => {
  return (
    <div className="">
      <div className="flex items-center justify-between flex-wrap gap-6 p-6">
        <h3 className="text-xl text-slate-800 font-semibold">Users List</h3>
        <div className="text-base flex items-center gap-3 border border-neutral-400 py-2 px-6 rounded-xl bg-blue-300">
          <i>
            <CgAdd />
          </i>{" "}
          Add user
        </div>
      </div>
      <div className="p-6">
        <div className=" bg-white rounded-xl">
          <Table />
          <div className="flex items-center gap-6 justify-between p-6">
            <div className=" space-x-6 font-semibold text-slate-400">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <span
                  className={`${
                    item === 2 ? "text-slate-800 " : ""
                  } hover:text-slate-800/80  cursor-pointer`}
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-sm">
              <i className="hover:opacity-80 p-2.5 hover:bg-slate-100 cursor-pointer text-neutral-700/80 hover:text-neutral-700 rounded-md">
                <FaLessThan />
              </i>
              <i className="hover:opacity-80 p-2.5 rounded-md cursor-pointer hover:bg-slate-100 text-neutral-700/80 hover:text-neutral-700">
                <FaGreaterThan />
              </i>
            </div>
          </div>
        </div>
      </div>
      {/* <Table1/> */}
    </div>
  );
};

const Table = () => {
  return (
    <div className="overflow-x-auto pb-2 ">
      <table className="min-w-[700px] w-full ">
        <thead>
          <tr className="">
            <th className="p-4  text-sm text-slate-800 text-left">User ID</th>
            <th className="p-4  text-sm text-slate-800 text-left">Name</th>
            <th className="p-4  text-sm text-slate-800 text-left">Email</th>
            <th className="p-4  text-sm text-slate-800 text-left">isUser</th>
            <th className="p-4  text-sm text-slate-800 text-left"></th>
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3, 4, 5].map((item) => {
            return (
              <tr className="border-b last:border-0 border-slate-200 hover:bg-slate-50">
                <th className="p-4 font-medium text-sm text-slate-600 text-left">
                  {" "}
                  <span>343 </span>
                </th>
                <th className="p-4 font-medium text-sm text-slate-600 text-left">
                  {" "}
                  <span>Sachin kumar </span>
                </th>
                <th className="p-4 font-medium text-sm text-slate-600 text-left">
                  {" "}
                  <span>Email@Email.com </span>
                </th>
                <th className="p-4 font-medium text-sm text-slate-600 text-left">
                  {" "}
                  <span>isUser </span>
                </th>
                <th className="p-4 font-medium text-sm text-slate-600 text-left">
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

export default UsersList;
