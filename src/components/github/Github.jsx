import { use } from 'framer-motion/m'
import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data= useLoaderData();
    // const [data,setData]= useState([])
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/Tannzz10').then(res=>res.json()).then(data=>{
    //         console.log(data);
    //         setData(data)
    //     })
    // },[])
    
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>Github followers:{data.followers}
    <img src={data.avatar_url}alt="" width={300} />
    </div>
  )
}
export default Github

export const githubLoader= async()=>{
    const response = await
    fetch('https://api.github.com/users/Tannzz10')
    return response.json();
}