import { BrowserRouter as Router, Routes,  Route } from "react-router-dom";
import "./App.css";
import Home from "./components/home";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import NoticeBoard from "./components/noticeboard";
import Footer from "./components/footer";
import About from "./components/about";
import Services from "./components/services";
import Blog from "./components/blog";
import Testimonials from "./components/testimonials";
import Contact from "./components/contact";
import AppointmentPopup from "./components/AppointmentPopup";


function App() {
    return (
      <Router>
        <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/testimonials" element={<Testimonials/>} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    <AppointmentPopup/>
    <Footer/>
    </Router>
);

}

export default App;
