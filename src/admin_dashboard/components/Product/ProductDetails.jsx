import React from "react";

const ProductDetails = () => {
  return (
    <div>
      <div className="  p-6 space-y-6">
        <h3 className="text-2xl text-slate-800 dark:text-white font-bold">Products List</h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="space-y-6 lg:col-span-2">
          <div>
            <div className="p-6 bg-white dark:bg-slate-900/80 rounded-2xl">
              <h4 className="text-lg text-slate-700 dark:text-white font-bold mb-6">
                Shipping Info
              </h4>

              <div className="space-y-1.5">
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-200 ">Name: </span>{" "}
                  <span className="text-slate-700 dark:text-slate-200">Lorem ipsum dolor sit.</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-200">Phone: </span>{" "}
                  <span className="text-slate-700 dark:text-slate-200">Lorem ipsum dolor sit.</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-200">email: </span>{" "}
                  <span className="text-slate-700 dark:text-slate-200">Lorem ipsum dolor sit.</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-200">Address: </span>{" "}
                  <span className="text-slate-700 dark:text-slate-200">Lorem ipsum dolor sit.</span>
                </div>
              </div>

              <h4 className="text-lg text-slate-700 dark:text-white font-bold mb-6 mt-10">
                Payment Details
              </h4>

              <div className="space-y-1.5">
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    Payment Status:{" "}
                  </span>{" "}
                  <span className="text-green-700">Pay on delivery</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-200">Amount: </span>{" "}
                  <span className="text-slate-700 dark:text-slate-200">$43</span>
                </div>
              </div>

              <h4 className="text-lg text-slate-700 dark:text-white font-bold mb-6 mt-10">
                Order Status
              </h4>

              <div className="space-y-1.5">
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    Order Status:{" "}
                  </span>{" "}
                  <span className="text-slate-700 dark:text-slate-200">Shipping</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-200">Address: </span>{" "}
                  <span className="text-slate-700 dark:text-slate-200">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 bg-white dark:bg-slate-900/80 rounded-2xl">
            <h4 className="text-lg text-slate-700 dark:text-white font-bold mb-6">
              Shipping Info
            </h4>
            <div className="overflow-x-auto ">
              <table className="min-w-[750px] pb-2 w-full">
                <thead>
                  <tr>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm text-left">Product ID</th>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm text-left">Product image</th>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm text-left">Product Name</th>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm text-left">Quantity</th>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm text-left">Price</th>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm text-left">Total Price</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    [1,2,423].map(item => {
                        return (
                            <tr  className="hover:bg-slate-100/80 border-b border-slate-300 last:border-0 dark:border-slate-700/50 dark:hover:bg-slate-800/50">
                    <th className="text-slate-700 dark:text-slate-200  p-4 text-sm font-medium text-left ">Product ID</th>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm font-medium text-left ">Product Name</th>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm font-medium text-left ">Product image roduct image</th>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm font-medium text-left ">2</th>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm font-medium text-left ">Price</th>
                    <th className="text-slate-700 dark:text-slate-200 p-4 text-sm font-medium text-left ">Total </th>
                  </tr>
                        )
                    })
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div>
<div className="p-6 bg-white dark:bg-slate-900/80 rounded-2xl">
      <h4 className="text-lg text-slate-700 dark:text-white font-bold mb-6">
              Handle Order Status
    </h4>
  <div className="flex flex-col gap-1 ">
                <label
                  htmlFor="role"
                  className="text-base text-slate-700 font-medium dark:text-slate-200"
                >
                  Product Category
                </label>

                <select
                  name=""
                  id="role"
                  className="bg-slate-50 border border-neutral-200 outline-none dark:bg-slate-800 dark:border-slate-700 dark:text-white  p-2 md:p-2.5 rounded-lg"
                >
                  <option value="tshirt">T-shirt</option>
                  <option value="shirt">shirt</option>
                </select>
              </div>

 <button className="text-base py-2.5 mt-6 w-full  px-6 rounded-xl bg-blue-700/80 text-white">
           
            save Product
          </button>
          </div>
</div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
