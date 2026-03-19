import React from 'react'
import {Settings,Bell,LayoutDashboard ,ChartColumnDecreasing,Wallet,ArrowLeftRight,Mail} from "lucide-react"

function Header() {
  return (
    <div>
      <div className=''>
        <div className='h-[100px] w-[100%] bg-purple-400 flex  '>
        <ul className=' flex items-center justify-between mr-[300px] text-3xl gap-20'>
            <li><img className='h-[60px] w-[60px] rounded-3xl' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPAEW8TUS6LR01r6CrPf9gdrS9eQS7zhuNjw&s" alt="" /></li>
           <div className='flex '> <li><a className='flex gap-2 ' href=""> <LayoutDashboard className='h-[40px] w-[30px]  '/>  Dasboard</a></li></div>
            <li><a className='flex gap-2' href=""> <ChartColumnDecreasing className='h-[40px] w-[30px]'/> Investments</a></li>
            <li><a className='flex gap-2' href=""> <Wallet className='h-[40px] w-[30px]'/> Wallet</a></li>
            <li><a className='flex gap-2' href=""> <ArrowLeftRight className='h-[40px] w-[30px]'/> Transaction</a></li>
            <li><a className='flex gap-2' href=""> <Mail className='h-[40px] w-[30px]'/> Messages</a></li>
        </ul>

        <ul className='text-center pt-[30px] text-3xl flex gap-3'>
            <Settings className='h-[40px] w-[40px]'/>
            <Bell className='h-[40px] w-[40px]'/>
            <li><a href="">Lakshya</a></li>
            <li><a href=""><img className='h-[50px] w-[50px] rounded-[50%]' src="Screenshot_2025-02-22-20-46-16-49_99c04817c0de5652397fc8b56c3b3817.jpg" alt="" /></a></li>
        </ul>
        </div>
      </div>
    </div>
  )
}

export default Header