import { useState,useEffect } from "react";

function Concepts(){
const[count,setCount] = useState(2)
const reset = () => setCount(0)
const [form,setform] = useState("")
const [text , setText] = useState(true)
const [user,setUser] = useState([])
const [loading,setLoading] = useState(true)

useEffect(()=> {
    fetch("https://jsonplaceholder.typicode.com/users")

    .then(res=>res.json())
    .then(data => {

        setUser(data)
        setLoading(false)
    })
},[])

if(loading) return <p> Loading .. Please Wait1!!</p>

     return(
        <div className="shadow-lg p-6 flex-col  mt-10 mb-10 text-center max-w-xl">
            <h2 className="text-lg font-bold text-gray-800 mb-2"> 🔢 UseState Counter</h2>
            <p className="text-4xl font- bold text-indigo-600 tracking-tight mb-4 select-none "> {count}</p>
       <div className="fgrid grid-cols-1 md:grid-cols-2 gap-8 "> 

<button className="px-4 py-2 p-4 text-white bg-red-600  font-bold hover:bg-red-700  " onClick={()=> setCount(count- 2)} aria-label="Decrease"> Decrease  (-)</button>
<button className="px-4 py-2 p-4 text-white font-bold bg-blue-400 hover:bg-blue-700" onClick={()=> setCount(count+2)}> Increase (+) </button>
<button className="px-4 py-2 p-4 text-white font-bold bg-yellow-400 hover:bg-yellow-700" onClick={()=> setCount(count*2)}>  Multiply (×) </button> 
<button className="px-4 py-2 p-4 text-white font-bold bg-green-400 hover:bg-green-700" onClick={()=> setCount(reset)}> Reset</button>      
       </div>

<p className="text-xs font-bold text-gray-600"> This counter is powered by React's <code className="text-indigo-600">UseState</code> 
Hook. It Updated the values instantly through the <span className="text-indigo-600">  Virtual DOM</span>, ensuring smooth and efficient rendering before in the Real <span className="text-indigo-600"> DOM</span>
</p>



               </div> 
    )
}

export default Concepts;