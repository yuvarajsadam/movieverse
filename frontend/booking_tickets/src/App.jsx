 import { BrowserRouter, Routes, Route } from "react-router-dom";
import Movies from "./components/Movies/index";
import Location from "./components/Location/index";
import Threaters from "./components/Threaters/index";
import  Header from "./components/header"
import Sign_in from "./components/sign_in";

function App() {
  return (
    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path="/" element={<Sign_in/>}/>
        <Route path="/home" element={<Movies />} />
        <Route path="/location/:id" element={<Location />} />
        <Route path="/theater/:theaterName/:id" element={<Threaters />} />
        <Route path="/signin" element={<Sign_in/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
