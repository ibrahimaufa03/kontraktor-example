import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
export const metadata: Metadata = { title: "Contact", description: "Start a project with AKSARA. Send us your brief and timeline." };
export default function Contact() {
  return (
    <div className="wrap pt-12 pb-24 grid gap-16 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="label !text-azure">Contact</p>
        <h1 className="mt-6 text-[clamp(3.5rem,8vw,7rem)] h-bold">Start a <span className="h-italic">project.</span></h1>
        <dl className="mt-12 space-y-6 rule pt-8">
          <div><dt className="label">Email</dt><dd className="mt-2 text-lg"><a className="underline" href="mailto:hello@aksara.example">hello@aksara.example</a></dd></div>
          <div><dt className="label">Telephone</dt><dd className="mt-2 text-lg"><a className="underline" href="tel:+620000000000">+62 000 0000 0000</a></dd></div>
          <div><dt className="label">Office</dt><dd className="mt-2 text-lg">Jakarta, Indonesia<br /><span className="text-muted">Street address to be confirmed</span></dd></div>
        </dl>
      </div>
      <div className="lg:col-span-6 lg:col-start-7"><InquiryForm /></div>
    </div>
  );
}
