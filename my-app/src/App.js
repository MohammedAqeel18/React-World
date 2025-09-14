import { BrowserRouter,Routes,Route } from "react-router";
import Home from "./Home";
import Concepts from "./Concepts";
import About from "./About";
import Navbar from "./Navbar";
import Footer from "./Footer";

function App(){

  return ( 
  <BrowserRouter>
  <Navbar/>
  <Routes>
      <Route path="/" element={<Home/>} />

  <Route path="/Home" element={<Home/>} />
  <Route path="/Concepts" element={<Concepts/>}/>
  <Route path="/About" element={<About/>}/>  
  </Routes>
<Footer/>
  </BrowserRouter>

  )
}

export default App;