import React from 'react'
import {CircleFadingPlus} from "lucide-react"

function First() {
  return (
    <div className='row-span-2 rounded-lg border-4 bg-white'>

      <div className='pl-6 grid grid-cols grid-row-3 pt-[30px] px-2a '>
        <div className='col-span-2  w-full flex items-center justify-between'>
<div className=''> 
        <h1 className='text-5xl '>My Card</h1>
        <p className='text-3xl'>three active card</p>
        </div>
        < CircleFadingPlus className='h-[100px] w-[100px] text-gray-600'/>
        </div>
        </div>

        <div className=' grid grid-cols-2 pt-[50px] pl-[20px]'>
<div className='text-3xl gap-[70px]'>      
  
    <h1 className='text-3xl text-gray-400'>Your total balance</h1>
        <h1 className='text-5xl'>$5,600</h1>

        <h1 className='text-3xl  text-gray-400'> Your total limit</h1>
        <p className='text-5xl'>$9,000</p>
        </div>

        <div className='text-3xl'>
          <h1 className=' text-gray-400'>income</h1>
          <p className='text-5xl'>$4,000</p>

          <h1 className=' text-gray-400'>spending</h1>
          <p className='text-5xl'>$1,546</p>
        </div>

        </div>

       <div className=''>
       <div class="absolute h-[130px] w-[600px]  mt-[220px] bg-white/60 backdrop-blur-lg "><pre className='text-center font-bold text-white text-3xl '>1234  XXXX XXXX XXXX</pre> <pre className=' pl-[10px] font-bold text-white text-2xl' >       Valid upto  08/2027</pre> </div>
       <img className='h-[400px] w-[2400px]  bg-white' src="world-debit-card.png  " alt="" />
       <div class="absolute h-[160px] w-[600px] mt-[180px]  bg-gray-200/60 backdrop-blur-lg "><pre className='text-center font-bold text-white text-4xl '>1234 XXXX XXXX XXXX</pre> <pre className=' pl-[90px] font-bold text-white text-2xl' >Valid upto  08/2027</pre> </div>
       <img className='h-[330px] w-[1300px]' src="in-visa-platinum-card-498x280.webp" alt="" />
       </div>

        

    </div>
  )
}

export default First