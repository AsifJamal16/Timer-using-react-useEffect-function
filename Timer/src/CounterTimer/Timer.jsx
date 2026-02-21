import React from 'react'
import './counter.css';
import { useState } from 'react';
import { useEffect } from 'react';
const Timer = () => {
  const[count,setCount]=useState(0);
  const[start,setStart]=useState(false);
  useEffect(()=>{
    let interval;
    if(start){
      interval=setInterval(()=>{
        setCount((prev)=>prev+1);
      },1000)
    }
    return ()=>{clearInterval(interval)};
  },[start])
  function incrementHandler(){
    setStart(true);
  }
  function PauseHandler(){
    
    setStart(false);
  }
  function resetHandler(){
    setStart(false);
    setCount(0);
  }
  return (
    <>
      <div className="container">
        <h2>Timer:{count}</h2>
        <div className="buttonSection">
          <button onClick={incrementHandler} disabled={start}>Increase</button>
          <button onClick={PauseHandler} disabled={!start}>Pause</button>
          <button onClick={resetHandler} disabled={count==0}>Reset</button>
        </div>
      </div>
    </>
  )
}

export default Timer
