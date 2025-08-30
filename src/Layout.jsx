
import { Outlet } from 'react-router-dom'
import Navbar from './common/Navbar'
import Footer from './common/Footer'

const Layout = () => {
  return (
    <div className='w-full font-sans'>
        
         <Navbar/>

        <div className='min-h-screen  mt-10'>
            
            <Outlet/>
        </div>
         
        <Footer/>


    </div>
  )
}

export default Layout