import { Link } from "react-router";

function Navbar(){
    return(
        <nav className="p-4 bg-green-300 flex items-center justify-between shadow-md ">
        <h1 className="font-bold "> React Practice </h1>
        <div className="flex space-x-6"> 
        <Link to='/Home' className="font-bold hover:text-blue-600 transition"> Home</Link>
        <Link to='/Concepts' className="font-bold hover:text-blue-600 transition"> Concepts</Link> 
        <Link to='/About' className="font-bold hover:text-blue-600 transition"> About</Link>
        </div>
        </nav>
    )
}

export default Navbar;