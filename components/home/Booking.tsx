"use client";

import {
  Calendar,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function Booking() {
  return (
    <section id="booking-form" className="relative overflow-hidden py-14">
      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-rose-50 via-white to-white" />

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-rose-200/20 blur-[150px]" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-pink-200/20 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-rose-500">
              Book Consultation
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Start Your
              <span className="block italic text-rose-500">Beauty Journey</span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
              Meet our certified aesthetic experts for a personalized
              consultation. Whether you&apos;re interested in Hydra Facial,
              Laser Hair Removal, Botox or Skin Treatments, we&apos;re here to
              help.
            </p>

            {/* Features */}

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <div className="rounded-xl bg-rose-100 p-3">
                  <Sparkles className="text-rose-500" />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    Personalized Treatment Plan
                  </h4>

                  <p className="text-neutral-600">
                    Every treatment is customized according to your skin and
                    beauty goals.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="rounded-xl bg-rose-100 p-3">
                  <ShieldCheck className="text-rose-500" />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">Safe & FDA Approved</h4>

                  <p className="text-neutral-600">
                    Latest equipment with international safety standards.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact */}

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="flex gap-3">
                <Phone className="mt-1 text-rose-500" />

                <div>
                  <p className="font-semibold">Call Us</p>
                  <p className="text-neutral-600">+92 300 1234567</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Calendar className="mt-1 text-rose-500" />

                <div>
                  <p className="font-semibold">Appointments</p>
                  <p className="text-neutral-600">Monday - Saturday</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock className="mt-1 text-rose-500" />

                <div>
                  <p className="font-semibold">Opening Hours</p>
                  <p className="text-neutral-600">11:00 AM - 8:00 PM</p>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin className="mt-1 text-rose-500" />

                <div>
                  <p className="font-semibold">Branches</p>
                  <p className="text-neutral-600">
                    Gujranwala • Sialkot • Lahore
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}

          <div className="rounded-[32px] border border-white/60 bg-white/80 p-4 shadow-2xl backdrop-blur-xl">
            <h3 className="mb-8 text-center font-serif text-3xl">
              Book Your Appointment
            </h3>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-xl border border-neutral-200 bg-white px-5 py-4 outline-none transition focus:border-rose-400"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-xl border border-neutral-200 bg-white px-5 py-4 outline-none transition focus:border-rose-400"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl border border-neutral-200 bg-white px-5 py-4 outline-none transition focus:border-rose-400"
              />

              <select className="w-full rounded-xl border border-neutral-200 bg-white px-5 py-4 outline-none cursor-pointer">
                <option>Select Treatment</option>
                <option>Hydra Facial</option>
                <option>Laser Hair Removal</option>
                <option>Botox</option>
                <option>Lip Fillers</option>
                <option>Hair Treatment</option>
                <option>Skin Whitening</option>
              </select>

              <select className="w-full rounded-xl border border-neutral-200 bg-white px-5 py-4 outline-none cursor-pointer">
                <option>Select Branch</option>
                <option>Gujranwala</option>
                <option>Sialkot</option>
                <option>Lahore</option>
                <option>Gujrat</option>
              </select>

              <textarea
                rows={4}
                placeholder="Tell us about your concern..."
                className="w-full rounded-xl border border-neutral-200 bg-white px-5 py-4 outline-none transition focus:border-rose-400"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 py-4 text-lg font-semibold text-white transition hover:scale-[1.02] cursor-pointer"
              >
                Book Free Consultation
              </button>

              <p className="text-center text-sm text-neutral-500">
                We usually respond within 15–30 minutes.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
