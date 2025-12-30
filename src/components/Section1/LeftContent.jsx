import React from 'react'

const LeftContent = () => {
  return (
    <div className="h-full w-1/3 flex flex-col justify-betweeen ">
        <div className="p-6">  
            <h3 className="mb-7 text-7xl leading-[1.1] font-bold ">Prospective <br/><span className="text-gray-600" >customer</span><br/>segmentation</h3>
            <p className="text-xl font-medium text-gray-600">Discover tailored solutions designed to guide prospective customers from first contact to confident decision, with support, clarity, and measurable results.
</p>

        </div>
        <div className="text-9xl">
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
        </div>


    </div>
  )
}
    
export default LeftContent