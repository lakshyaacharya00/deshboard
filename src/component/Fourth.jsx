import React from 'react'

function Fourth() {
  return (
    <div className='border-4 rounded-lg bg-white col-span-2'>

      <div className='flex gap-[900px] pt-[30px] pl-4'>
        <div className='text-4xl font-bold'>My transition</div>
        <select name="" id="">
  <option className='text-4xl' value="">Weekly</option>
 </select>
      </div>

      <div className='flex text-3xl text-gray-500 gap-44 pt-[30px] pl-[20px]' >
        <p>transition details</p>
        <p>transition </p>
        <p>Date</p>
        <p className='flex pl-8'>Amount </p>
      </div>

      <div>
      </div>

      <div className='flex gap-40 pt-10'>
        <div className='flex gap-5'>
          <img className='h-[50px] w-[50px] pt-2 pl-3' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPAEW8TUS6LR01r6CrPf9gdrS9eQS7zhuNjw&s" alt="" />
          <div className='flex-col '>
            <h1 className='text-3xl'>investment</h1>
            <p className='text-2xl text-gray-300'>----</p>
          </div>

        </div>
        <h3 className='text-3xl pl-6'>#000013</h3>
        <div className='flex-col'>
        <h3 className='text-3xl'>01 jan 2025</h3>
        <p className='text-gray-400'>04:50PM</p>
        </div>

        <h1 className='text-red-400 text-3xl'>-$95.45</h1>

      </div>



      <div className='flex gap-24 pt-12'>
        <div className='flex gap-5'>
          <img className='h-[50px] w-[50px] pt-2 pl-3' src="https://t4.ftcdn.net/jpg/02/86/20/27/360_F_286202792_yLD4HEmCF2YpIgevD2sNnOQ8PambyfZn.jpg" alt="" />
          <div className='flex-col '>
            <h1 className='text-3xl'>online shopping</h1>
            <p className='text-2xl text-gray-300'>----</p>
          </div>

        </div>

        <h3 className='text-3xl pl-7'>#000075</h3>
        <div className='flex-col pl-14'>
        <h3 className='text-3xl pl-2'>22 mar 2025</h3>
        <p className='text-gray-400 pl-2'>09:50PM</p>
        </div>

        <h1 className='text-red-400 text-3xl pl-12'>-$56.95</h1>

      </div>
      <div className='flex gap-24 pt-12'>
        <div className='flex gap-5'>
          <img className='h-[50px] w-[50px] pt-2 pl-3' src="https://static.vecteezy.com/system/resources/previews/004/204/924/non_2x/food-logo-template-design-icon-illustration-vector.jpg" alt="" />
          <div className='flex-col '>
            <h1 className='text-3xl'>online shopping</h1>
            <p className='text-2xl text-gray-300'>----</p>
          </div>

        </div>

        <h3 className='text-3xl pl-7'>#000054</h3>
        <div className='flex-col pl-14'>
        <h3 className='text-3xl pl-1'>02 mar 2025</h3>
        <p className='text-gray-400 pl-2'>07:50PM</p>
        </div>

        <h1 className='text-red-400 text-3xl pl-12'>-$90.95</h1>

      </div>



    </div>
    
  )
}

export default Fourth