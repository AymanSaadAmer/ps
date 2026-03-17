import React from 'react';
import './Navbar.module.css';
import axios from 'axios';
import logo from '../../assets/Logo.jpeg';
import { NavLink } from 'react-router-dom';
import BlurText from '../BlurText/BlurText';
import { useState, useEffect } from 'react';

export default function Navbar() {
    let [data, setData] = useState([]);
    useEffect(() => {
        axios.get('')
            .then((res) => {    
                console.log(res);
                ;
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);
  return (
    <>
   <nav className='bg-gray-200 static  top-0 right-0 left-0 mb-5'>
  <div className='container m-auto flex items-center justify-between py-5'>

    <img width={90} src={logo} alt="Fresh card logo" />
<BlurText
  text="Welcome to P-S GOAT System"
  delay={250}
  animateBy="words"
  direction="top"
  className="text-2xl font-bold pl-10 text-green-900"
/>
    <ul className='flex lg:flex-row flex-col items-center'>
      <li className='px-2'>
        <NavLink className='text-lg mx-2 text-green-900 font-light' to=''>
          Playstaion
        </NavLink>
      </li>

      <li className='px-2'>
        <NavLink className='text-lg mx-2 text-green-900 font-light' to='Drinks'>
          Drinks
        </NavLink>
      </li>

      <li className='px-2'>
        <NavLink className='text-lg mx-2 text-green-900 font-light' to='Chipsy'>
          Chipsy
        </NavLink>
      </li>
    </ul>

  </div>
</nav>


      </>
  )
}
