import { useState } from "react";

function App(){
  const [name,setName] = useState("");
  function handleName(e){
   setName(e.target.value);
  }
  return(
    <>
       <div id="main">
        <div>
          <label htmlFor="name">Enter your name: </label>
        </div>
        <input type="text" id="name" value={name} onChange={handleName}/>
        {
          name && <p>Hello, {name}!</p>
        }
       </div>
    </>
  )
}
export default App;