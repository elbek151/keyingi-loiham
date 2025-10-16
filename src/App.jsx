import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import SingleRoute from "./pages/singleRoute/SingleRoute";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/product/:id' element={<SingleRoute/>}/>
      </Routes>
    </div>
  );
}

export default App;
