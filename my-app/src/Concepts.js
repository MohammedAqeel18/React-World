import { useState } from "react";

function Concepts(){
const[count,setCount] = useState(0)
const [form,setform] = useState("")
const [text , setText] = useState(true)

    return(
        <div>
            <div> 
        <h1> Use State</h1>
        <h1> {count}</h1>
        <button onClick={()=> setCount(count+1)}> Increase + </button>
        
        <button onClick={()=> setCount(count-1)}> Decrease - </button>
      
      <div>
      <input
      type="text"
      placeholder="enter your name"
      onChange={(e)=> setform(e.target.value)}
      value={form}
      />  
      <h2> Hello , {form || "Stranger"}</h2>
      </div>

       

        <div>
        <button onClick={()=> setText(!text)}> {text? "Hide" : "Show"} Show Text </button>  
        {text && <p> This is Use State</p>}  
        </div>
        </div>
         </div> 
    )
}

export default Concepts;