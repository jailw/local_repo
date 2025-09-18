import React, { useReducer, useState } from 'react'

function UsingProp() {
  // const [count,setCount]=useState(0);
  const intialstate={count:0};
  function reducer(state,action){
    switch(action.type){
      case 'Increment':
        return {count:state.count+1};
      case 'Decrement':
        return {count:state.count-1};
      default:
        return state;
    }
  }
  const [state,dispatch]=useReducer(reducer,intialstate);
  return (
    <div>
    {/* //   <p>Number is {count}</p>
    //   <button onClick={()=>setCount(count+1)}>+</button>
    //   <button onClick={()=>setCount(count-1)}>-</button> */}
    <p>Number is :{state.count}</p>
    <button onClick={()=>dispatch({type:'Increment'})}>+</button>
    <button onClick={()=>dispatch({type:'Decrement'})}>-</button>


    </div>
  )
}

export default UsingProp
