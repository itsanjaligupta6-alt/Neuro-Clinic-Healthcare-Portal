const services = [
  {
    title: "Neurological Consultation",
    description:
      "Expert evaluation and consultation by experienced pediatric neurologists for diagnosis and management of neurological disorders.",
    includes: [
      "Comprehensive assessment",
      "Seizure disorder evaluation",
      "Developmental delay assessment",
      "Behavioral evaluation",
    ],
  },
  {
    title: "Diagnostic Services",
    description:
      "State-of-the-art neurodiagnostic testing to accurately identify neurological conditions and guide treatment planning.",
    includes: [
      "EEG (Electroencephalography)",
      "EMG/NCS (Electromyography)",
      "Brain imaging coordination",
      "Sleep disorder studies",
    ],
  },
  {
    title: "Seizure Management",
    description:
      "Comprehensive seizure disorder management with medication optimization and specialized care for difficult-to-control epilepsy.",
    includes: [
      "Seizure medication management",
      "Epilepsy surgery consultation",
      "Status epilepticus management",
      "Ketogenic diet consultation",
    ],
  },
  {
    title: "Rehabilitation Services",
    description:
      "Comprehensive rehabilitation programs to enhance development, mobility, and functional independence in children.",
    includes: [
      "Physical therapy",
      "Occupational therapy",
      "Speech and language therapy",
      "Neurorehabilitation programs",
    ],
  },
  {
    title: "Developmental Services",
    description:
      "Specialized assessment and intervention for developmental delays, autism spectrum disorders, and learning disabilities.",
    includes: [
      "Developmental screening",
      "Autism spectrum evaluation",
      "Learning disability assessment",
      "Behavioral intervention programs",
    ],
  },
  {
    title: "Family Support",
    description:
      "Comprehensive family support services including counseling, education, and resources to help families manage their child's condition.",
    includes: [
      "Parent counseling and support",
      "Educational workshops",
      "Psychosocial support",
      "Community resources guidance",
    ],
  },
];

function Services() {
  return (
    <section className="services-section">
      <div className="container">
        <h2>Our Specialized Services</h2>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <h4>Services Include:</h4>

              <ul>
                {service.includes.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;