// app/appointments/page.tsx
import type { Metadata } from "next";
import AppointmentsClient from "./AppointmentsClient";

export const metadata: Metadata = {
  title: "Request an Appointment",
  description:
    "Request your child’s appointment—share your info, patient details, preferred day and time, and the reason for your visit.",
  alternates: { canonical: "/appointments" },
};

export default function Appointments() {
  return <AppointmentsClient />;
}

