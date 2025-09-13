import Heading from "./Heading";
function Home(){
    return( 
        <div className="p-4" >
       <div >
      <h1> <a href="#Intro" className="text-blue-600 hover:text-red-900 cursor-pointer font-bold" > What is React.js ?  </a> </h1>
      <h1> <a href="#DOM" className="text-blue-600 hover:text-red-900 cursor-pointer font-bold"> What is Virtual DOM</a></h1>
      <h1> <a href="#jsx" className="text-blue-600 hover:text-red-900 cursor-pointer font-bold"> What is JSX ? </a></h1>
    <h1> <a href="#Component" className="text-blue-600 hover:text-red-900 cursor-pointer font-bold"> What is Component in React ?</a></h1>
    <h1> <a href="#Props" className="text-blue-600 hover:text-red-900 cursor-pointer font-bold"> What is Props in React ?</a></h1>
    <h1> <a href="#Hooks" className="text-blue-600 hover:text-red-900 cursor-pointer font-bold"> What is React Hooks ?</a></h1>
    <h1> <a href="#UseState" className="text-blue-600 hover:text-red-900 cursor-pointer font-bold"> What is UseState in React ? </a></h1>
        <h1> <a href="#UseEffect" className="text-blue-600 hover:text-red-900 cursor-pointer font-bold"> What is UseEffect in React ? </a></h1>

       </div>


       <div id="Intro" className="mt-10 mb-10"> 
        <Heading name={"What is React ?"} definition={"React.js is a java script library for building intractive user interfaces"}/>

       </div>
       <div id="DOM" className="mt-10">
        <Heading name={"Virtual DOM"} definition={""}/>
       </div>

     <div id="jsx" className="mt-10">
        <Heading name={"What is JSX in React"} definition={""}/>
       </div>

       <div id="Component" className="mt-10">
        <Heading name={"What is Components in React"} definition={""}/>
       </div>

      <div id="Props" className="mt-10">
        <Heading name={"What is Props in React"} definition={""}/>
      </div>

      <div id="Hooks" className="mt-10">
        <Heading name={"What is Hooks in React"} definition={""}/>
      </div>

 <div id="UseState" className="mt-10">
        <Heading name={"What is UseState in React"} definition={""}/>
      </div>
 <div id="UseEffect" className="mt-10 mb-10">
        <Heading name={"What is UseEffect in React"} definition={""}/>
      </div>

        </div> 
    )
}

export default Home;