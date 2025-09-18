import React, { useState } from 'react'
import { FaChevronDown } from "react-icons/fa";
import { FaChevronUp } from "react-icons/fa";

export const Question = ({id, title, info}) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className='border border-amber-400 rounded-xl shadow-sm'>
        <div className={!isOpen?'flex justify-between p-4 items-center cursor-pointer hover:bg-amber-100 rounded-xl':'flex justify-between p-4 items-center cursor-pointer hover:bg-amber-100 rounded-b-none rounded-xl'}
        onClick={()=>setIsOpen(!isOpen)}>
        
          <span className='font-medium text-gray-800'>{title}</span>
          <span className='text-amber-500'>{!isOpen?<FaChevronDown/>:<FaChevronUp/>}</span>
        </div>
        {isOpen && <div className='p-4 border-t border-amber-600'>{info}</div>}
    </div>
    
  )
  
}
