function NoticeBoard() {
    const notices = [
  {
    title: "EEG Diagnostics Available",
    desc: "Advanced neurological testing now available.",
    date: "15 June 2026",
    type: "🆕 NEW"
  },

  {
    title: "Sunday Clinic Open",
    desc: "Consultation available every Sunday.",
    date: "10 June 2026",
    type: "📢 UPDATE"
  },

  {
    title: "Free Health Camp",
    desc: "Free consultation this weekend.",
    date: "05 June 2026",
    type: "🎉 EVENT"
  },

  {
    title: "New Pediatric Neurologist Joined",
    desc: "Dr. Priya Sharma has joined our specialist team.",
    date: "02 June 2026",
    type: "👨‍⚕️ DOCTOR"
  },

  {
    title: "Online Appointment Booking",
    desc: "Patients can now book appointments online.",
    date: "30 May 2026",
    type: "🏥 SERVICE"
  },

  {
    title: "Vaccination Awareness Program",
    desc: "Special awareness session for parents.",
    date: "25 May 2026",
    type: "🎓 PROGRAM"
  },

  {
    title: "Extended OPD Hours",
    desc: "Clinic now open till 8 PM on weekdays.",
    date: "20 May 2026",
    type: "📢 UPDATE"
  },

  {
    title: "Sleep Disorder Clinic",
    desc: "Dedicated pediatric sleep disorder services launched.",
    date: "15 May 2026",
    type: "🧠 NEW"
  },

  {
    title: "Emergency Consultation Available",
    desc: "Emergency neurological consultations available.",
    date: "10 May 2026",
    type: "🚑 SERVICE"
  }
];

  return (
    <section className="notice-board">
      <h2>Latest Updates</h2>

      <div className="notice-container">

        {notices.map((notice,index)=>(
          <div className="notice-card" key={index}>

            <span className="notice-tag">
              {notice.type}
            </span>

            <h3>{notice.title}</h3>

            <p>{notice.desc}</p>

            <small>{notice.date}</small>

          </div>
        ))}

      </div>
  <>
    <section className="notice-board">
      {/* Your notice board code */}
    </section>

    <section className="photo-section">
      <div className="photo-container">

        <div className="photo-image">
          <img
            src="https://www.drshankarchildneuro.com/about-dr.jpg"
            alt="Hospital"
          />
        </div>

        <div className="photo-content">
          <h2>Why Choose Shankar Child Neuro Centre?</h2>

          <h3>
           Expert Pediatric Neurological Care</h3>
           <p>
Comprehensive diagnosis, treatment, and rehabilitation services for children with neurological disorders.
          </p>
          <button className="appointment-btn">Learn More</button>
        </div>

      </div>
    </section>
  </>

    </section>
    
  );

}

export default NoticeBoard;