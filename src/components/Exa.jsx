import React, { useEffect, useState } from 'react'

function Exa() {
      const[count,setCount]=useState(0);
      useEffect(()=>{
            console.log("Component did mount");
            
      },[])
      useEffect(()=>{
            console.log("Component did update",count);
            
      },[count])
      useEffect(()=>{
            return ()=>{
                  console.log("Component will mount");
                  
            }
            
      },[count])
  return (
    <div>
      <p>Count:{count}</p>
      <button onClick={()=>setCount(count+1)}>Increse</button>
      <button onClick={()=>setCount(count-1)}>Decrese</button>

    </div>
  )
}

export default Exa
