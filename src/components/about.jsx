import "./about.css";
function About() {
  const users = [
  { id: 1, name: "John Doe", grade: "A" },
  { id: 2, name: "Jane Smith", grade: "B" },
  { id: 3, name: "Bob Johnson", grade: "C" }
];
  return (
    <section className="about-section">

      <div className="about-container">

        <div className="about-text">
            <h2>About Us</h2>
             <p>
           Dedicated to providing expert neurological
            care and comprehensive support for children. At Shankar Child Neuro Centre, we combine advanced diagnostics with compassionate treatment to help your child thrive.
          </p>

          <p>
            We are committed to providing exceptional neurological care for children of all ages. Our experienced team offers comprehensive diagnosis, treatment, and
             management of pediatric neurological disorders, ensuring each child receives personalized care tailored to their unique needs.
          </p>

        </div>

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800"
            alt="Hospital"
          />
        </div>
</div>
{/* Vision Section */}
<div className="vision-card">
  <h3>🎯 Our Vision</h3>
  <p>
    To be India's leading center of excellence in pediatric neurology,
    recognized for delivering world-class diagnostic and therapeutic
    services for children with neurological disorders.
  </p>
</div>

{/* Highlights Section */}
<h2 className="section-heading">Why Parents Trust Us</h2>

<div className="highlights-grid">

  <div className="highlight-card">
    <span>🧠</span>
    <h4>Expert Neurologists</h4>
    <p>Highly experienced pediatric neurology specialists.</p>
  </div>

  <div className="highlight-card">
    <span>⚕️</span>
    <h4>Advanced Diagnostics</h4>
    <p>Modern technology for accurate diagnosis and treatment.</p>
  </div>

  <div className="highlight-card">
    <span>🏥</span>
    <h4>Comprehensive Care</h4>
    <p>Complete neurological assessment and management.</p>
  </div>

  <div className="highlight-card">
    <span>❤️</span>
    <h4>Family-Centered Support</h4>
    <p>Compassionate care focused on children and families.</p>
  </div>

  <div className="highlight-card">
    <span>🌱</span>
    <h4>Developmental Care</h4>
    <p>Support for developmental delays and autism spectrum disorders.</p>
  </div>

  <div className="highlight-card">
    <span>✨</span>
    <h4>Holistic Growth</h4>
    <p>Helping children achieve their fullest potential.</p>
  </div>

</div>

{/* Commitment Section */}
<div className="commitment-card">
  <h3>🤝 Our Commitment</h3>

  <p>
    We offer a complete range of services including Neurological
    Consultation, Diagnostic Services, Seizure Management,
    Rehabilitation Services, and Family Support Programs.
  </p>

  <div className="commitment-points">
    <div>✓ Early Diagnosis & Intervention</div>
    <div>✓ Seizure Disorder Management</div>
    <div>✓ Developmental Delay Assessment</div>
    <div>✓ Autism Spectrum Evaluation</div>
    <div>✓ Comprehensive Rehabilitation</div>
  </div>
</div>
<div className="about-card mt-5">
    <h2 className="about-title">Student List</h2>

    <table className="student-table">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Grade</th>
            </tr>
        </thead>

        <tbody>
            {users.map((user) => (
                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.grade}</td>
                </tr>
            ))}
        </tbody>
    </table>
</div>
 </section>
  );
}

export default About;