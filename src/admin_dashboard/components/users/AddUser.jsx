import React from 'react'

const AddUser = () => {
  return (
   <div className="p-6  space-y-6 min-h-screen">
      <div className='  p-6 rounded-xl'>
        <h3 className="text-2xl text-slate-800 dark:text-white font-bold">Add Users</h3>
      </div>
      <div className=' bg-white dark:bg-slate-900/80  p-6 rounded-xl'>
<form >
    <h3 className="text-base dark:text-white text-slate-700 font-bold">General Information</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

    <div className='flex flex-col gap-1 '>
        <label htmlFor="fname" className="text-sm text-slate-500 dark:text-slate-200  font-medium " >First Name</label>
        <input type="text"  id='fname' className='bg-slate-50 border-neutral-200 border outline-none dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100 p-2 md:p-2.5 rounded-lg' />
    </div>
    <div className='flex flex-col gap-1 '>
        <label htmlFor="fname" className="text-sm text-slate-500 dark:text-slate-200  font-medium" >Last Name</label>
        <input type="text"  id='fname' className='bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100 border border-neutral-200 outline-none  p-2 md:p-2.5 rounded-lg' />
    </div>
    <div className='flex flex-col gap-1 '>
        <label htmlFor="fname" className="text-sm text-slate-500 dark:text-slate-200  font-medium" >Email Address</label>
        <input type="text"  id='fname' className='bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100 border border-neutral-200 outline-none  p-2 md:p-2.5 rounded-lg' />
    </div>
    <div className='flex flex-col gap-1 '>
        <label htmlFor="fname" className="text-sm text-slate-500 dark:text-slate-200  font-medium" >Phone</label>
        <input type="text"  id='fname' className='bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100 border border-neutral-200 outline-none  p-2 md:p-2.5 rounded-lg' />
    </div>

    </div>

    <h3 className="text-base  text-slate-700 dark:text-white font-bold mt-6">Security & Roles</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

    <div className='flex flex-col gap-1 '>
        <label htmlFor="fname" className="text-sm text-slate-500 dark:text-slate-200  font-medium" >Password</label>
        <input type="text"  id='fname' className='bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100  border-neutral-200 border outline-none  p-2 md:p-2.5 rounded-lg' />
    </div>
    <div className='flex flex-col gap-1 '>
        <label htmlFor="fname" className="text-sm text-slate-500 dark:text-slate-200  font-medium" >Confirm Password</label>
        <input type="text"  id='fname' className='bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100  border border-neutral-200 outline-none  p-2 md:p-2.5 rounded-lg' />
    </div>
    <div className='flex flex-col gap-1 '>
        <label htmlFor="role" className="text-sm text-slate-500 dark:text-slate-200  font-medium" >User Role</label>
        {/* <input type="text"  id='fname' className='bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100  border border-neutral-200 outline-none  p-2 md:p-2.5 rounded-lg' /> */}
        <select name="" id="role"  className='bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100  border border-neutral-200 outline-none  p-2 md:p-2.5 rounded-lg'>
            <option value="user">user</option>
            <option value="Admin">Admin</option>
        </select>
    </div>
    <div className='md:col-span-2 flex items-center justify-center gap-3 flex-col md:flex-row flex-wrap'>
        <button className='bg-blue-700/90 text-white flex-1 p-2.5 rounded-xl w-full md:w-auto'>Add User</button>
        <button className='border border-neutral-400 flex-1 p-2.5 rounded-xl dark:border-slate-700 dark:text-white w-full md:w-auto'>Cancel</button>
    </div>

    </div>
</form>
      </div>
    </div>
  )
}

export default AddUser
