import { useState } from "react";

function Appointment() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Book Appointment</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Hello {name}</h3>
    </div>
  );
}

export default Appointment;