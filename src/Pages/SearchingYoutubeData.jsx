import React from 'react'


const SearchingYoutubeData = ({item}) => {
 
  return (
    <div className='cursor-pointer '>
      <div className='relative'>

     <img
        src={item.thumbnail}
        className="rounded-xl w-full"
        alt={item.title}
      /><span className="absolute right-4 bottom-4 text-white bg-gray-900 opacity-75 px-1 rounded-xs">
      {item.duration}
    </span>
      </div>

      <div className="flex gap-3 mt-3">
        <img
          src={item.channelLogo}
          className="w-10 h-10 rounded-full"
          alt={item.channel}
        />

        <div>
          <h3 className="font-semibold text-sm line-clamp-2">
            {item.title}
          </h3>
          <p className="text-gray-500 text-sm">{item.channel}</p>
          <p className="text-gray-500 text-xs">
            {item.views} • {item.uploadTime}
          </p>
        </div>
      </div>
    </div>
  )
}

export default SearchingYoutubeData
