import React, { useState } from 'react'
import axios from 'axios';

function FetchAxios() {
  const [data,setdata]=useState(0);
  // By using Axios to get data
  axios.get('https://jsonplaceholder.typicode.com/users')
  .then(response=>setdata(response.data))
  .catch(error=>console.log('Axios error',error));
  // By using Fetch to retrive data
//   fetch('https://jsonplaceholder.typicode.com/users')
//   .then(res=>res.json())
//   .then(json=>setdata(json))
//   .catch(error=>console.log('Fetch error',error));

  return (
    <div>
      {
        data ? (data.map((post,key)=>(
          <p key={post.id}>{post.id}.{post.name}</p>
        ))):
        (
          <p>Loading..</p>
        )
      }
    </div>
  )
}

export default FetchAxios


// It give you First 10 data from api
// import React, { useEffect, useState } from 'react'
// import axios from 'axios';

// function FetchAxios() {
//   const [data,setdata]=useState(0);
//   useEffect(()=>{
//         axios.get('https://jsonplaceholder.typicode.com/posts')
//         .then(res=>setdata(res.data))
//         // .then(res=>res.json())
//         // .then(json=>setdata(json))
//         .catch(error=>console.log("Axios Error",error));

//   },[])
//   return (
//     <div>
//       <ul>
//         {
//           data ? (data.slice(0,10).map((newdata,index)=>
//             <li>{newdata.title}</li>
//           )):
//           (
//             <p>Loading..</p>
//           )
//         }

//       </ul>
      

//     </div>
//   )
// }

// export default FetchAxios