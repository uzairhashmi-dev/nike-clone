import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import Kids from "./Pages/Kids";
import Sports from "./Pages/Sports";
import Sale from "./Pages/Sale";
import NavBottom from "./components/NavBottom";
import TopBar from "./components/TopBar";
import Help from "./Pages/Help";
import Login from "./Pages/Login";
import Join from "./Pages/Join";
import NikeFooter from "./Pages/NikeFooter";
const App = () => {
  return (
    <BrowserRouter>
      <TopBar />
      <Navbar />
      <NavBottom />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/help" element={<Help />} />
        <Route path="/login" element={<Login />} />
        <Route path="/join" element={<Join />} />
      </Routes>
      <NikeFooter />

    </BrowserRouter>
  );
};

export default App;
