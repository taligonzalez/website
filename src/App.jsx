import "./App.css"
import "./Prog.css"
import Home from "./Home";
import Programming from "./Programming";
import { Routes, Route, Navigate } from "react-router";
import Navbar from "./Navbar";
import ErrorPage from "./ErrorPage";
import VisualArt from "./VisualArt";

function App() {
  return (
    <div>
      {/* <Navbar/> */}
      <Routes>
        <Route element={<Navbar />}> {/* This is layout  */}
          <Route path="/" element={<Home />} />
          <Route path="/programming" element={<Programming />} />
          <Route path="/*" element={<ErrorPage />} />
          <Route path="/visualart" element={<VisualArt />}/>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
