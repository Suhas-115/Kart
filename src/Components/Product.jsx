import React from 'react'
import BgImage from "/src/assets/Bg.jpg";
import "./Product.css";
const Product = () => {
  return (

    <div className='flex h-screen'>
   
        <div className='Product w-[75%] h-[100%] border border-black'>
           <div  className="h-[300px] w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${BgImage})` }}>
           </div>
           <div className='container'>
                <div className='row grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                   <div className='h-[230px] w-[180px] border border-black text-center'>
                         Bengaluru
                   </div>
                    <div className='h-[230px] w-[180px] border border-black text-center'>
                         Bengaluru
                   </div>
                    <div className='h-[230px] w-[180px] border border-black text-center'>
                         Bengaluru
                   </div>
                    <div className='h-[230px] w-[180px] border border-black text-center'>
                         Bengaluru
                   </div>
                    <div className='h-[230px] w-[180px] border border-black text-center'>
                         Bengaluru
                   </div>
                   <div className='h-[230px] w-[180px] border border-black text-center'>
                         Bengaluru
                   </div>
                   <div className='h-[230px] w-[180px] border border-black text-center'>
                         Bengaluru
                   </div>
                   <div className='h-[230px] w-[180px] border border-black text-center'>
                         Bengaluru
                   </div>
                </div>
           </div>
        </div>
        <div className='Cart w-[25%] h-full border border-black'>

        </div>
    </div>
  )
}

export default Product