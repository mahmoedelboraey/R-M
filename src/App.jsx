import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import Home from "./pages/Home";
import DetailPage from "./pages/DetailPage";

export default function App() {
  useEffect(() => {
    AOS.init({
      once: true,
      offset: 80,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <BrowserRouter>
      <div className="noise-bg">
        <Loader />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detail/:id" element={<DetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
