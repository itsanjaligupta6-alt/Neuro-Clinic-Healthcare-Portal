import doctor from"../assets/team.jpeg";
function Carousel() {
  return (
    <div
      id="carouselExample"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="3000"
    >
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="3"></button>
        <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="4"></button>
      </div>

      <div className="carousel-inner">

        <div className="carousel-item active">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200"
            className="d-block w-100"
            alt="Hospital"
          />
          <div className="carousel-caption d-none d-md-block">
            <h2>Welcome to My Clinic</h2>
            <p>Expert pediatric Neurological Care</p>
          </div>
        </div>

        <div className="carousel-item">
          <img src={doctor} className="d-block w-100" alt="Team"/>
          <div className="carousel-caption d-none d-md-block">
            <h2>Experienced Doctors</h2>
            <p>Dedicated To Your Health</p>
          </div>
        </div>

        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=1200"
            className="d-block w-100"
            alt="Medical Team"
          />
          <div className="carousel-caption d-none d-md-block">
            <h2>Professional Medical Team</h2>
            <p>Trusted Healthcare Experts</p>
          </div>
        </div>

        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=1200"
            className="d-block w-100"
            alt="Clinic"
          />
          <div className="carousel-caption d-none d-md-block">
            <h2>Modern Healthcare Facilities</h2>
            <p>Advanced Technology & Care</p>
          </div>
        </div>

        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1200"
            className="d-block w-100"
            alt="Healthcare"
          />
          <div className="carousel-caption d-none d-md-block">
            <h2>Your Health, Our Priority</h2>
            <p>Compassionate Care For Every Patient</p>
          </div>
        </div>

      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default Carousel;