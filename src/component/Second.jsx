import React from 'react'
import {CirclePlus,ArrowRight} from "lucide-react"


function Second() {
  return (
      <div className='border-4 bg-white rounded-lg'>

<div className='pt-11 pl-7'>
        <h1 className='text-5xl text-black '>Quick Transfer</h1>
        </div>

<div className='flex gap-8 pl-[30px] pt-[30px]'>
  <img className='h-[100px] w-[90px] rounded-[50%]' src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg" alt="" />
  <img className='h-[100px] w-[100px] rounded-[50%]'  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGh1bWFufGVufDB8fDB8fHww" alt="" />
  <img className='h-[100px] w-[100px] rounded-[50%]' src="https://t3.ftcdn.net/jpg/02/43/12/34/360_F_243123463_zTooub557xEWABDLk0jJklDyLSGl2jrr.jpg" alt="" />
 <CirclePlus className='h-[100px] w-[100px]  text-gray-600' />
 <ArrowRight className='h-[40px] w-[40px] mt-[30px]' />
</div>

<div className=' pl-[30px] pt-[40px]'>
  <p className='text-3xl tracking-[10px]'>Card number</p>
<div className='flex'> <input className='h-[50px] w-[500px] border-4 text-3xl items-center font-bold ' type="text" placeholder='XXXX   XXXX   XXXX   XXXX' /><p className='text-4xl font-bold'>Card</p></div>

</div>

<div className='pt-[50px] flex justify-center gap-28'>
  <button className=' bg-purple-400 h-[100px] w-[200px] rounded-3xl text-3xl'>Send Money</button>
  <button className='bg-gray-500 h-[100px] w-[200px] rounded-3xl text-3xl'>Save Draft</button>
</div>

      </div>
  )
}

export default Second