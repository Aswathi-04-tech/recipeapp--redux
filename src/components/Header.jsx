import React from 'react'
import { Link } from 'react-router-dom'
import { PiChefHatFill } from "react-icons/pi";
import { useDispatch, useSelector } from "react-redux";


const Header = () => {
  const userFvrt = useSelector((state) => state.fvrtReducer.favorites);
 
  return (
    <nav className='flex bg-red-700 fixed w-full p-5 text-white'>
        <Link className='text-2xl font-bold' to={'/'}><PiChefHatFill />
Recipe Book</Link>
        <ul className='flex-1 text-right'>
          
            
            <li className='list-none inline-block px-5'><Link to={'/fvrt'}><i className=' fa-solid fa-heart text-red-600'></i>Fvorate <span className='bg-black text-white rounded p-2'>{userFvrt?.length}</span></Link></li>
        </ul>
    </nav>
  )
}

export default Header