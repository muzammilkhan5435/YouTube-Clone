import React from 'react'
import { MdOutlineSubscriptions } from 'react-icons/md'
import { FaRegUserCircle } from 'react-icons/fa'

const Subscription = ({sidebarShow}) => {
  return (
    <div className='flex justify-center text-center '>
        
     
      <div className={`  sm:mt-40 mt-20     `}>
            <button className="mb-6">
            <MdOutlineSubscriptions size={120} />
            </button>
            <h1 className="font-medium text-2xl mb-6">
             Don't miss new videos
            </h1>
            <p className="mb-6">
            Sign in to see updates from your favorite YouTube channels
           
            </p>
            <div className="flex justify-center mt-2">
              <button className="flex items-center  gap-2 border border-gray-300 px-3 py-1.5 text-blue-500 font-semibold rounded-3xl cursor-pointer hover:border-white hover:bg-blue-100">
                <FaRegUserCircle size={30} />
                Sign In
              </button>
            </div>
          </div>
    </div>
  )
}

export default Subscription
