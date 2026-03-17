import React from 'react';
import './NoFound.module.css';
import axios from 'axios';
import { useState, useEffect } from 'react';

export default function NoFound() {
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
    <div>
      <h1 className='text-center text-green-500'>NoFound</h1>
      <p>lorem NoFound Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe doloremque fugiat, quaerat consectetur, adipisci quia sequi sint ad minus praesentium sit animi quasi cum quam vitae reprehenderit omnis ipsa. Beatae?</p>
    </div>
  )
}
