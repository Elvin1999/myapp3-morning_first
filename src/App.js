// import React from 'react'
// import Toolbar from './components/Toolbar';


// export default function App() {

//   const handleClick = () => {
//     alert("Button clicked");
//   }

//   const handleClickParams = (name) => {
//     alert("Button clicked " + name);
//   }

//   const onPlay = () => {
//     alert("You clicked Play");
//   }

//   const onUpload = () => {
//     alert("You uploaded image");
//   }

//   const onChangeStatus = (status) => {
//     alert(`Current status ${status}`);
//   }

//   return (
//     <div>
//       {/* <button onClick={handleClick}>I am new button</button>
//       <button onClick={()=>{
//         handleClickParams("Elvin");
//       }}>I am new button</button> */}

//       <Toolbar
//         onChangeStatus={onChangeStatus}
//         onPlayMovie={onPlay}
//         onUploadImage={onUpload}
//       />

//     </div>
//   )
// }


// import React, { useState } from 'react'

// export default function App() {
//   let data1 = 0;

//   const increment = () => {
//     data1++;
//     console.log(data1);
//   }



//   const [data,setData]=useState(0);

//   const incrementState=()=>{
//     setData(data+1);
//   }

//   return (
//     <div>
//       <h1>Counter : {data}</h1>
//       <button onClick={increment}>Increase</button>
//       <button onClick={incrementState}>Increase State</button>
//     </div>
//   )
// }


import React from 'react'
import Form from './components/Form'
import Gallery from './components/Gallery'
import Person from './components/Person'

export default function App() {
  return (
    <div>
      {/* <Form /> */}
      {/* <Gallery/> */}
      <Person />
    </div>
  )
}
