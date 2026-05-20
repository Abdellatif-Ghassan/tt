
import { useState } from "react";
import axios from "axios";

export default function ReservationForm() {
  const [form, setForm] = useState({
    customerName: "",
    date: "",
    time: "",
    guests: 1
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/reservations",
        form
      );

      alert("Reservation confirmed!");
      console.log(res.data);
    } catch (err) {
      alert("Reservation failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        onChange={(e) =>
          setForm({ ...form, customerName: e.target.value })
        }
      />

      <input
        type="date"
        onChange={(e) =>
          setForm({ ...form, date: e.target.value })
        }
      />

      <input
        type="time"
        onChange={(e) =>
          setForm({ ...form, time: e.target.value })
        }
      />

      <input
        type="number"
        min="1"
        onChange={(e) =>
          setForm({ ...form, guests: e.target.value })
        }
      />

      <button type="submit">Reserve</button>
    </form>
  );
}
