import Carousel  from "./carousel";

function Hero() {
  return (
    <> 
       <Carousel/>
       <div className="hero-content">
  <h1>Shankar Child Neuro Centre</h1>

  <p>
    Dedicated to providing comprehensive neurological care, diagnosis, treatement, and rehabilitation 
    services for children of all ages.
  </p>

  <button className="appointment-btn">Book Appointment</button>
  <br></br>
  <button className="appointment-btn">Our Services</button>
  
</div>
    </>
    
  );
}

export default Hero;