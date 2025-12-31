import React from 'react'
import Subchild from './Subchild'

function Child( props) {
  return (
    <>
    {/* <div>Child {props.code}</div> */}
    <Subchild code={props.code}/>
    </>
  )
}

export default Child