import Hero from "./hero";
import About from "./about";
import Services from "./services";
import Doctors from "./blog";
import Testimonials from "./testimonials";
import NoticeBoard from "./noticeboard";
import Footer from "./footer";

function Home() {
  return (
    <>
      <Hero />
      <NoticeBoard />
      <About />
      <Services />
      <Doctors />
      <Testimonials />
    
    </>
  );
}

export default Home;