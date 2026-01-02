import React from 'react'

const RestCard = ({name, dishes, rating,imgUrl, isVeg,discount }) => {
  return (
    <div className=' bg-[white] max-w-xs mx-auto rounded-tl-2xl rounded-tr-4xl pb-10 overflow-hidden mb-10 hover:shadow-xl transition-shadow '>
        <div className="relative">
      <img 
      src={imgUrl}
       alt={name} 
       className='w-full h-60  object-cover'/>

       <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/100 to-transparent p-6'>
       <h2 className="text-white text-xl font-extrabold tracking-tight uppercase">
            {discount}
          </h2>
       </div>
       </div>
     <div className='px-2 flex flex-row justify-between'>
        <h3 className='font-bold text-2xl text-[#634f36]'>{name}</h3>
         <p className='font-bold  text-2xl text-[#7d8d2a]'>{rating}</p>
     </div>
     <div>
<div className="flex items-center justify-between px-2 mt-2">
  <p className="text-md text-gray-600 font-semibold truncate">
    {dishes.slice(0, 2).join(', ')}
  </p>
  
  {dishes.length > 2 && (
    <span className="text-md text-gray-500 ml-2 flex-shrink-0">
   more
    </span>
  )}
</div>
 {isVeg}
     </div>
         
          

    </div>
  )
}

export default RestCard
