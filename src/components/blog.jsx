import React from "react";

function Blog() {
  const blogs = [
  {
    title: "Understanding Childhood Epilepsy",
    image:  "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80",
  desc: "Learn about the symptoms, causes, and treatment options for childhood epilepsy."
},

  {
    title: "Early Signs of Developmental Delay",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800",
    desc: "Recognizing developmental delays early can help children receive timely intervention."
  },

  {
    title: "When Should You Visit a Pediatric Neurologist?",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800",
    desc: "Know when neurological symptoms require specialist consultation."
  },

  {
    title: "Autism Spectrum Disorder: Early Detection",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800",
    desc: "Understanding the early signs of autism and the importance of intervention."
  },

  {
    title: "Managing Cerebral Palsy in Children",
    image: "https://images.unsplash.com/photo-1550831107-1553da8c8464?w=800",
    desc: "Therapies and treatments that improve quality of life for children with cerebral palsy."
  },

  {
    title: "Importance of EEG Testing",
    image: "https://images.unsplash.com/photo-1581595219315-a187dd40c322?w=800",
    desc: "How EEG helps diagnose neurological disorders accurately and effectively."
  },

  {
    title: "Tips for Parents of Special Needs Children",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800",
    desc: "Practical advice for supporting children with developmental and neurological challenges."
  },

  {
    title: "Healthy Brain Development in Children",
    image: "https://images.unsplash.com/photo-1576765608866-5b51046452be?w=800",
    desc: "Simple habits and activities that promote healthy neurological development."
  }
];
  return (
    <section id="blog" className="blog-section">

      <h2>Latest Health Articles</h2>
      <p className="blog-subtitle">
        Expert insights and guidance for parents and caregivers.
      </p>

      <div className="blog-container">

        {blogs.map((blog, index) => (
          <div className="blog-card" key={index}>

            <img
              src={blog.image}
              alt={blog.title}
              className="blog-image"
            />

            <div className="blog-content">
              <h3>{blog.title}</h3>

              <p>{blog.desc}</p>

              <button>Read More</button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Blog;