import {Link} from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar">
      <h1 className= "clinic-logo" >SHANKAR CHILD NEURO CENTRE</h1>

      <div className="nav-links">
<ul>
<li><Link to="/">Home</Link></li>
<li><Link to="/about">About Us</Link></li>
<li><Link to="/services">Services</Link></li>
<li><Link to="/blog">Blogs</Link></li>
<li><Link to="/testimonials">Testimonials</Link></li>
<li><Link to="/contact">Contact</Link></li>
</ul>

<button className="appointment-btn">Book Appintment</button>
</div>
    </nav>
  );
}

export default Navbar;