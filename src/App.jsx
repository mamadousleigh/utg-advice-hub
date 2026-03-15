import React, { useState } from 'react'

const App = () => {
  const [advice,setAdvice]=useState('pray for your parents and never disrespect them !!');
  const [count,setCount]=useState(0)

  async function getAdvices() {
    const res=await fetch('https://api.adviceslip.com/advice');
    const data=await res.json()
    setAdvice(data.slip.advice);
    setCount(c=>c+1);
  }
  return (
    <div className='advice'>
      <h1>{advice}</h1>
      <button onClick={getAdvices}>get advice</button>
      <Messages count={count}/>
    </div>
  )
}

export default App

const Messages=(props)=>{
  return(
    <p>you have recieve <span>{props.count}</span> advices !!</p>
  )
}