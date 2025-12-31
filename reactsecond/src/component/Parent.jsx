import React from 'react'
import Child from './Child';

function Parent(props) {
    let name = "Nandani";
  return (
    <>
     <Child code={props.code}/>
    </>
  )
}


export default Parent