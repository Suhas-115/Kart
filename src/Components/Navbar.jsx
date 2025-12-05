import React from 'react'
import Logo from "../assets/Logo.jpg";
const Navbar = () => {
  return (
    <div>
       <nav className='fixed top-0 left-0 w-full h-12 bg-white shadow z-50 flex justify-between'>
        <div>
            <img src={Logo} alt="Logo" className='h-10 lg:h-12 md:h-16 p-2 rounded-xl px-2' />
        </div>
          <div className='p-2'>
             <a href="/explore" className="flex items-center text-blue-400 hover:text-blue-700">
              <span className="mr-2 text-md">&#8592;</span>
                 Back to Explore
             </a>
          </div>
       </nav>
    </div>
  )
}

export default Navbar