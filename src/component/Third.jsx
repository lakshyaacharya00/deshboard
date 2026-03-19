import React from 'react'

function Third() {
  return (
       <div className='rounded-lg bg-white border-4'>

        <div className='flex gap-[200px] pl-[70px] pt-[50px] '>
          <h1 className='text-5xl'>Expenses</h1>
 {/* <button className='text-3xl border-4'>Modify</button> */}
 <select name="" id="">
  <option className='text-4xl' value="">Modify</option>
 </select>
        </div>

        <div className='flex gap-20 pl-9 pt-5'>
          <div className=''>
            <p className='text-3xl text-gray-400'>Daily</p>
            <h4 className='text-4xl text-red-400'>$45.00</h4>
          </div>
          <div className=''>
            <p className='text-3xl text-gray-400'>Weekly</p>
            <h4 className='text-4xl text-red-400'>$105.00</h4>
          </div>
          <div className=''>
            <p className='text-3xl text-gray-400'>Monthly</p>
            <h4 className='text-4xl text-red-400'>$110.00</h4>
          </div>
        </div>


        <div className='pt-[40px]'>
          <img className='h-[300px] w-[500px]' src="https://www.thoughtco.com/thmb/5ZNoiiikSbzhLt7V4wQqV5qSOdg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/circlegraphcolor-56a602c13df78cf7728ae42f.jpg" alt="" />
        </div>

      </div>
  )
}

export default Third