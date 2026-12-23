"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { inquirySchema, type InquiryInput } from "@/lib/validations";
import { services } from "@/data/services";

const field = "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-azure";
export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const { register, handleSubmit, reset, formState: { errors } } = useForm<InquiryInput>({ resolver: zodResolver(inquirySchema) });
  const err = (k: keyof InquiryInput) => errors[k] && <span role="alert" className="mt-1 block text-sm text-red-700">{errors[k]?.message}</span>;
  const submit = async (d: InquiryInput) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (!res.ok) throw new Error();
      setStatus("success"); reset();
    } catch { setStatus("error"); }
  };
  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block font-semibold">Name<input autoComplete="name" aria-invalid={!!errors.name} {...register("name")} className={field} />{err("name")}</label>
        <label className="block font-semibold">Work email<input type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} className={field} />{err("email")}</label>
        <label className="block font-semibold">Company (optional)<input autoComplete="organization" {...register("company")} className={field} /></label>
        <label className="block font-semibold">Service
          <select aria-invalid={!!errors.service} {...register("service")} className={field}>
            <option value="">Select a service</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}
          </select>{err("service")}
        </label>
      </div>
      <label className="block font-semibold">Project details<textarea rows={5} aria-invalid={!!errors.details} {...register("details")} className={field} />{err("details")}</label>
      <button type="submit" disabled={status === "loading"} className="btn disabled:opacity-60">{status === "loading" ? "Sending…" : "Send inquiry"}</button>
      <p role="status" className="min-h-6 text-sm">
        {status === "success" && <span className="text-emerald-800">Thank you. Your inquiry has been received.</span>}
        {status === "error" && <span className="text-red-700">Something went wrong. Please try again.</span>}
      </p>
    </form>
  );
}
