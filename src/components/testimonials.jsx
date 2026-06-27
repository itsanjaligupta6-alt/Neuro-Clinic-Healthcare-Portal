import React from "react";

function Testimonials() {

  const testimonials = [
    {
      name: "Priya Kumari",
      review:
        "Excellent care and treatment. The doctors explained everything clearly and made us feel comfortable throughout the process."
    },

    {
      name: "Rahul Kumar",
      review:
        "Highly professional team. My child received the best neurological care and support."
    },

    {
      name: "Neha Singh",
      review:
        "Very satisfied with the diagnosis and treatment. The staff is friendly and helpful."
    },

    {
      name: "Amit Verma",
      review:
        "One of the best child neuro centres in Patna. Great experience and excellent facilities."
    },

    {
      name: "Pooja Sharma",
      review:
        "The doctors are extremely knowledgeable and caring. Highly recommended for pediatric neurology."
    },

    {
      name: "Vikash Gupta",
      review:
        "Outstanding service and patient care. The appointment process was smooth and convenient."
    }
  ];

  return (
    <section id="testimonials" className="testimonials-section">

      <h2>What Our Patients Say</h2>

      <div className="testimonial-container">

        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>

            <div className="stars">
              ⭐⭐⭐⭐⭐
            </div>

            <p>"{item.review}"</p>

            <h4>- {item.name}</h4>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Testimonials;