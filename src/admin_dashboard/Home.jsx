import React, { useState } from 'react'
import Sidebar from './components/layout/Sidebar'
import TopHeader from './components/layout/TopHeader'
import Dashboard from './components/layout/Dashboard'
import AddUser from './components/users/AddUser'
import UsersList from './components/users/UsersList'
import ProductList from './components/Product/ProductList'
import CreateProduct from './components/Product/CreateProduct'
import ProductDetails from './components/Product/ProductDetails'

const Home = () => {
  const [currentPage, setCurrentPage] = useState('dashboard')
      const [collapsed, setCollapsed] = useState(true)


      
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-neutral-200 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900  ms-20 sm:ms-0'>
    
    <div className='flex relative overflow-hidden h-screen'>
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage}
      collapsed={collapsed} onToggle={()=> setCollapsed(!collapsed)}
      
      /> 
      <div className='flex-1 bg-transparent overflow-y-auto'>
        <TopHeader onToggle={()=> setCollapsed(!collapsed)} />
        <main className='overflow-y-auto'>
          <div>
       {currentPage === 'dashboard' &&  <Dashboard/> }
       {currentPage === 'add-user' &&  <AddUser/> }
       {currentPage === 'all-users' &&  <UsersList/> }
       {currentPage === 'all-products' &&  <ProductList/> }
       {currentPage === 'create-porduct' &&  <CreateProduct/> }
       {currentPage === 'product-details' &&  <ProductDetails/> }
</div>
        </main>
      </div>
    </div>
    </div>
  )
}

export default Home
