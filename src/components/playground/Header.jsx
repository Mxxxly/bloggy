import React from 'react'

const Header = ({balance}) => {
  // balance=204000 props are immutable 
  return (
    <div className='row text-center'>
        <h1>Header</h1>
        <h3>Your Balance is: {balance}</h3>
    </div>
  )
}

export default Header
