import React from 'react';
import './TemplateName.module.css';
import axios from 'axios';
import { useState, useEffect } from 'react';

export default function TemplateName() {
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
      <h1 className='text-center text-green-500'>TemplateName</h1>
      <p>lorem TemplateName Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe doloremque fugiat, quaerat consectetur, adipisci quia sequi sint ad minus praesentium sit animi quasi cum quam vitae reprehenderit omnis ipsa. Beatae?</p>
    </div>
  )
}
