import React from 'react'
import Header from "./component/Header";
import First from "./component/First";
import Second from "./component/Second";
import Third from "./component/Third";
import Fourth from "./component/Fourth";



function App() {
  return (
    <div>

      <body className=' bg-no-repeat bg-cover bg-[url(https://i.pinimg.com/736x/44/e4/c2/44e4c2af3ca9e2a2606d5d18a47f2923.jpg)] flex justify-center pt-[200px]'>

        <div className='h-[1300px] w-[2000px] rounded-4xl bg-white '>

          <div className=''>
            <Header />
          </div>
          
          <div className='grid grid-cols-3 grid-rows-2 h-[1200px] gap-4 p-8'>
            <First />
            <Second />
            <Third />
            <Fourth />
            {/* <MotherFather/> */}
            <div class="relative">
  
</div>
          </div>


        </div>



      </body>
    </div>
  )
}

export default App