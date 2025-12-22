"use client";
import { useState } from "react";

export default function ContactClient() {
  const [smsOptIn, setSmsOptIn] = useState(false);

  return (
    <section className="mx-auto max-w-6xl sm:px-6 lg:px-8 py-10 pt-[72px] md:pt-[88px]">
      <h1 className="text-3xl font-semibold">Contact</h1>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {/* Left: details, hours, CTAs */}
        <div className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-medium">Vista Kids Dental</h2>
            <div className="text-slate-700">
              1235 W Vista Way Ste. F<br />
              Vista, CA 92083
            </div>
            <div className="pt-1 space-x-3">
              <a className="underline" href="tel:+17605551234">(760) 330-5995</a>
            </div>
          </div>

          <div>
            <h3 className="font-medium">Business Hours</h3>
            <ul className="mt-2 grid grid-cols-2 gap-y-1 text-slate-700">
              <li>Monday</li><li>8:00 AM - 5:00 PM</li>
              <li>Tuesday</li><li>8:00 AM - 5:00 PM</li>
              <li>Wednesday</li><li>8:00 AM - 5:00 PM</li>
              <li>Thursday</li><li>8:00 AM - 5:00 PM</li>
              <li>Friday</li><li>8:00 AM - 5:00 PM</li>
              <li>Saturday</li><li>Closed</li>
              <li>Sunday</li><li>Closed</li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href="/appointments" className="rounded-lg bg-sky-600 px-4 py-2 text-white font-medium hover:bg-orange-400">
              Request Appointment
            </a>
            <a href="tel:+17605551234" className="rounded-lg border px-4 py-2 text-slate-600 font-medium hover:text-orange-400">Call</a>
          </div>
        </div>

        {/* Right: simple contact form */}
        <div className="rounded-xl border p-6">
          <h2 className="text-lg font-medium">Send Us a Message</h2>
          <p className="mt-1 text-sm text-slate-600">
            Please use this form for general information only. Do not send personal health information.
          </p>

          <form action="/api/contact" method="POST" className="mt-4 grid gap-4">
            {/* honeypot anti-spam */}
            <input name="nickname" className="hidden" autoComplete="off" />
            <label className="grid gap-1">
              <span className="text-sm">Name*</span>
              <input name="name" required className="rounded-md border px-3 py-2" />
            </label>
            <label className="grid gap-1">
              <div className="flex items-center justify-between">
                <span className="text-sm">Phone</span>

                <label className="inline-flex items-center gap-2 text-xs text-slate-600">
                  <input type="checkbox" name="smsOptIn" value="yes" checked={smsOptIn} onChange={(e) => setSmsOptIn(e.target.checked)} />
                  <span>Sign up for texts!</span>
                </label>
              </div>

              <input type="tel" name="phone" disabled={!smsOptIn} className="rounded-md border px-3 py-2 disabled:bg-slate-300 disabled:cursor-not-allowed"  />
            </label>
            <label className="grid gap-1">
              <span className="text-sm">Email*</span>
              <input type="email" name="email" required className="rounded-md border px-3 py-2" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm">Message*</span>
              <textarea name="message" rows={5} required className="rounded-md border px-3 py-2" />
            </label>
            <button className="rounded-lg bg-sky-600 px-4 py-2 text-white font-medium hover:bg-orange-400">
              Send
            </button>
          </form>
          <p className="text-xs mt-3">
            By submitting this form and signing up for texts, you consent to receive customer care text messages (e.g. appointment reminders) from Vista Kids Dental at the number provided, including messages sent by autodialer.
            Consent is not a condition of purchase. Msg & data rates may apply. Msg frequency varies. Unsubscribe at any time by replying STOP. 
            Reply HELP for help. Visit our <a href="/privacy-policy" className=" text-sky-600 font-medium hover:text-orange-400">Privacy Policy</a> for more information.
          </p>
        </div>
      </div>

      {/* Map */}
      <div className="mt-10 aspect-[16/9] overflow-hidden rounded-lg border">
        <iframe
          title="Map"
          width="100%"
          height="100%"
          loading="lazy"
          className="h-full w-full"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3338.7675034123254!2d-117.26793310000001!3d33.1939697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dc71219be9c465%3A0x62ae21e094f4d06c!2sVista%20Kids%20Dental!5e0!3m2!1sen!2sus!4v1760423298545!5m2!1sen!2sus"
        />
      </div>
    </section>
  );
}
