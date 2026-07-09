"use client";

export default function ContactForm() {
  return (
    <form className="rounded-3xl border border-rose-100 bg-white p-8 shadow-xl space-y-5">
      <h2 className="font-serif text-3xl">Book Consultation</h2>

      <input
        type="text"
        placeholder="Your Name"
        className="w-full rounded-xl border p-4 outline-none focus:border-rose-400"
      />

      <input
        type="tel"
        placeholder="Phone Number"
        className="w-full rounded-xl border p-4 outline-none focus:border-rose-400"
      />

      <input
        type="email"
        placeholder="Email Address"
        className="w-full rounded-xl border p-4 outline-none focus:border-rose-400"
      />

      <select className="w-full rounded-xl border p-4 outline-none focus:border-rose-400">
        <option>Select Treatment</option>
        <option>Laser Hair Removal</option>
        <option>Hydra Facial</option>
        <option>Botox</option>
        <option>Lip Fillers</option>
        <option>Hair Treatment</option>
        <option>Skin Whitening</option>
      </select>

      <textarea
        placeholder="Your Message"
        rows={5}
        className="w-full rounded-xl border p-4 outline-none focus:border-rose-400"
      />

      <button
        type="submit"
        className="w-full rounded-full bg-rose-500 py-4 text-white transition hover:bg-rose-600"
      >
        Send Message
      </button>
    </form>
  );
}
