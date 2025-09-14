import Heading from "./Heading";
function Home(){
    return( 
        <div className="flex flex-col md:flex-row max-w-6xl mx-auto p-6 gap-8" >
   <aside className="md:w-1/4 sticky top-6 slef-start bg-wgreen-300 shadow-lg p-4">
   <h2 className="text-xl font-bold text-gray-700 mb-4"> Core React Concepts</h2>
   <ul>
   {[
    {id:"Intro" , label:" what is React.js? " },
    {id:"DOM" , label:"What is DOM ? "},
    {id:"Virtudal Dom" , label:" What is Virtual DOM?"},
    {id:"JSX" , label:"What is JSX in React.js?"},
    {id:"Component" , label:" What is Component in React.js?"},
    {id:"Hooks" , label:"What is Hooks in React.js?"},
    {id:"UseState" ,label:" What is UseState in React.js?"},
    {id:"UseEffect" , label:"What is UseEffect in React.js?"}
   ] .map((item)=> (
    <li key={item.id}>
    <a href={`#${item.id}`} className="relative block text-blue-700 font-medium hover:text-red-700 transition duration-300
                after:content-[''] after:absolute after:w-0 after:h-[2px] after:left-0 after:-bottom-1 
                after:bg-red-700 after:transition-all after:duration-300 hover:after:w-full"> {item.label}</a>  
    </li>
   ))} 
   </ul>

   </aside>

 <main className="max:w-3/4 space-y-12 scroll-smooth mb-10" > 
       <div id="Intro" className="mt-5  p-6  shadow-md bg-green-200"> 
        <Heading name={"What is React ?"} definition={"React.js is a java script library for building intractive user interfaces"}/>

       </div>
       <div id="DOM" className="mt-10 p-6  shadow-md bg-green-200">
        <Heading name={"Virtual DOM"} definition={""}/>
       </div>

     <div id="jsx" className="mt-10 p-6  shadow-md bg-green-200">
        <Heading name={"What is JSX in React"} definition={""}/>
       </div>

       <div id="Component" className="mt-10 p-6  shadow-md bg-green-200">
        <Heading name={"What is Components in React"} definition={""}/>
       </div>

      <div id="Props" className="mt-10 p-6  shadow-md bg-green-200">
        <Heading name={"What is Props in React"} definition={""}/>
      </div>

      <div id="Hooks" className="mt-10 p-6  shadow-md bg-green-200">
        <Heading name={"What is Hooks in React"} definition={""}/>
      </div>

 <div id="UseState" className="mt-10 p-6  shadow-md bg-green-200">
        <Heading name={"What is UseState in React"} definition={""}/>
      </div>
 <div id="UseEffect" className="mt-10 p-6 shadow-md bg-green-200 ">
        <Heading name={"What is UseEffect in React"} definition={""}/>
      </div>
      
</main>
        </div> 
    )
}

export default Home;