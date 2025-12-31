  import React from 'react';
  import Hero ,{MyHead , MyFoot } from './Hero';
  // import Parent from './component/Parent';
  import Subchild from './component/Subchild';

  function App (){
    const name1 = {name : "nandani"}
    return(
      <> 
      {/* <Hero />
      <MyHead />
      <MyFoot /> */}
      <Subchild code = {name1}/>
    
      </>
    )
  }
  export default App