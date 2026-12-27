"use client";
import { useState } from "react";

export default function BookingForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <p role="status">This is a demo, so nothing was sent. On your live site, this request goes to your front desk.</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label>Name<input required autoComplete="name" /></label>
      <label>Phone<input required type="tel" autoComplete="tel" /></label>
      <label>Preferred time<select><option>Morning</option><option>Afternoon</option></select></label>
      <button className="btn">Request appointment</button>
    </form>
  );
}
