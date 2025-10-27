import React from "react";
import { BiImageAdd, BiSave } from "react-icons/bi";
import { MdDrafts } from "react-icons/md";
import KeywordsInput from "./sub_component/KeywordsInput";

const CreateProduct = () => {
  return (
    <div className="  p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-6">
        <h3 className="text-2xl text-slate-800 dark:text-white font-bold">Products List</h3>
        <div className="flex items-center gap-3 flex-wrap">
          <button className="text-base flex items-center gap-3 border border-neutral-400 py-2 px-6 rounded-xl bg-blue-50 dark:bg-gray-500/80 dark:border-slate-500 dark:text-white">
            <i>
              <MdDrafts />
            </i>
            save Draft
          </button>
          <button className="text-base flex items-center gap-3 border border-blue-700/80 py-2 px-6 rounded-xl bg-blue-700/80 text-white">
            <i>
              <BiSave />
            </i>
            save Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="space-y-6">
            <div className="p-6 bg-white dark:bg-slate-900/80 rounded-2xl">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">
                General Information
              </h3>
              <div className="space-y-6">
                <div className="flex flex-col gap-1 ">
                  <label
                    htmlFor="pName"
                    className="text-base dark:text-slate-200 text-slate-700 font-medium"
                  >
                    Product Name
                  </label>

                  <input
                    type="text"
                    name=""
                    id="pName"
                    className="bg-slate-50 border border-neutral-200 outline-none  p-2 md:p-2.5 rounded-lg dark:bg-slate-800 dark:border-slate-700"
                  />
                </div>

                <div className="flex flex-col gap-1 ">
                  <label
                    htmlFor="pdec"
                    className="text-base dark:text-slate-200  text-slate-700 font-medium"
                  >
                    Product details
                  </label>
                  <textarea
                    name=""
                    rows={4}
                    id="pdec"
                    className="bg-slate-50 border border-neutral-200 outline-none  p-2 md:p-2.5 rounded-lg dark:bg-slate-800 dark:border-slate-700"
                  ></textarea>
                </div>

                <div className="flex flex-col gap-6 sm:flex-row">
                  {/* size */}
                  <div className="flex-1">
                    <p className="text-base dark:text-slate-200 text-slate-700 font-medium ">Size</p>
                    <span className="text-xs  text-slate-500 font-medium">
                      Pick Available Size
                    </span>
                    <div className="mt-2 flex items-center gap-3 justify-start flex-wrap">
                      {["xs", "s", "m", "xl", "xxl"].map((item) => (
                        <div
                          key={item}
                          className="w-10 h-10 border border-neutral-200 flex items-center justify-center text-base transition-all bg-slate-50/80 hover:bg-blue-300 rounded-md cursor-pointer text-slate-700 uppercase dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Gender */}
                  <div className="flex-1">
                    <p className="text-base dark:text-slate-200 text-slate-700 font-medium">
                      Gender
                    </p>
                    <span className="text-xs  text-slate-500 font-medium">
                      Pick Available Gender
                    </span>
                    <div className="mt-2 flex items-center gap-3  h-10 justify-between flex-wrap dark:text-slate-100">
                      <div className="space-x-1">
                        <input type="radio" name="gender" id="men" />
                        <label htmlFor="men">Men</label>
                      </div>
                      <div className="space-x-1">
                        <input type="radio" name="gender" id="wmen" />
                        <label htmlFor="wmen">women</label>
                      </div>
                      <div className="space-x-1">
                        <input type="radio" name="gender" id="other" />
                        <label htmlFor="men">Other</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 bg-white dark:bg-slate-900/80  rounded-2xl">
 <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">
                Product Details
              </h3>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <div className="flex flex-col gap-1 ">
                  <label
                    htmlFor="pName"
                    className="text-base text-slate-700 font-medium dark:text-slate-200 "
                  >
                    Base Pricing
                  </label>

                  <input
                    type="text"
                    name=""
                    id="pName"
                    className="bg-slate-50 border border-neutral-200 outline-none  p-2 md:p-2.5 rounded-lg dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100"
                  />
                </div>
                <div className="flex flex-col gap-1 ">
                  <label
                    htmlFor="pName"
                    className="text-base dark:text-slate-200  text-slate-700 font-medium"
                  >
                    Discount
                  </label>

                  <input
                    type="text"
                    name=""
                    id="pName"
                    className="bg-slate-50 border border-neutral-200 outline-none  p-2 md:p-2.5 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100 rounded-lg"
                  />
                </div>
                <div className="flex flex-col gap-1 ">
                  <label
                    htmlFor="pName"
                    className="text-base text-slate-700 dark:text-slate-200  font-medium"
                  >
                    Stack
                  </label>

                  <input
                    type="text"
                    name=""
                    id="pName"
                    className="bg-slate-50 border border-neutral-200 outline-none  p-2 md:p-2.5 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100 rounded-lg"
                  />
                </div>
                <div className="flex flex-col gap-1 ">
                  <label
                    htmlFor="bname"
                    className="text-base dark:text-slate-200  text-slate-700 font-medium"
                  >
                 Brand Name
                  </label>

                  <select
                  name=""
                  id="bname"
                  className="bg-slate-50 border border-neutral-200 outline-none  p-2 md:p-2.5 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100 rounded-lg"
                >
                  <option value="tshirt">T-shirt</option>
                  <option value="shirt">shirt</option>
                </select>
                </div>
</div>
          </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-white dark:bg-slate-900/80 rounded-2xl">
            <h3 className="text-lg font-bold dark:text-white text-slate-800 mb-6">
              {" "}
              Upload Images
            </h3>
            <div className="w-[250px] p-2 h-[200px] border  border-dashed border-slate-300 rounded-xl dark:bg-slate-800 dark:border-slate-500 bg-slate-50/80 flex items-center justify-center gap-3 flex-col">
              <BiImageAdd className="text-4xl text-slate-600" />
              <p className="text-sm text-slate-400 font-medium text-center">
                Drop your image here, or select{" "}
                <span className="text-blue-500 hover:opacity-80 cursor-pointer">
                  {" "}
                  Click to browser
                </span>
              </p>
            </div>
          </div>
          <div className="p-6 bg-white dark:bg-slate-900/80 rounded-2xl">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">
              {" "}
              Product Category and Keywords
            </h3>
            <div className="space-y-6">
              <div className="flex flex-col gap-1 ">
                <label
                  htmlFor="role"
                  className="text-base text-slate-700 dark:text-slate-200 font-medium"
                >
                  Product Category
                </label>

                <select
                  name=""
                  id="role"
                  className="bg-slate-50 border border-neutral-200 outline-none  p-2 md:p-2.5 rounded-lg dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100"
                >
                  <option value="tshirt">T-shirt</option>
                  <option value="shirt">shirt</option>
                </select>
              </div>
              <div className="flex flex-col gap-0 ">
                <label
                  htmlFor="role"
                  className="text-base dark:text-slate-200 text-slate-700 font-medium"
                >
                  Add Product's Keywords <br/>
                   <span className="text-xs  text-slate-500 font-medium">
                      Pick Available Gender
                    </span>
                </label>

                <KeywordsInput/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProduct;
