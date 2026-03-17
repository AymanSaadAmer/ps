import React from 'react';
import './Layout.module.css';
import axios from 'axios';
import { useState, useEffect } from 'react';
import Footer from './../Footer/Footer';
import Navbar from '../Navbar/Navbar';
import { Link, NavLink, Outlet } from "react-router-dom";
export default function Layout() {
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
    <Navbar/>
    <Outlet></Outlet>
    <Footer/>
    </>

  )
}
