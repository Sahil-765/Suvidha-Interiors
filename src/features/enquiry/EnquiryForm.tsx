"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { SEED_SERVICES } from "@/data/site-data";
import { enquirySchema, type EnquiryFormValues } from "./schema";

interface EnquiryFormProps {
  defaultService?: string;
}

export function EnquiryForm({ defaultService = "Home Interiors" }: EnquiryFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: defaultService,
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: EnquiryFormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await res.json()) as { error?: string };
      if (!res.ok) {
        setServerError(payload.error ?? "Unable to send your enquiry. Please call us directly.");
        return;
      }

      setSubmitted(true);
      reset({
        name: "",
        phone: "",
        email: "",
        service: defaultService,
        message: "",
        website: "",
      });
    } catch {
      setServerError("Network error while sending your enquiry. Please try again or call our studio.");
    }
  }

  if (submitted) {
    return (
      <div role="status" className="border border-brass bg-linen p-6 sm:p-8">
        <p className="font-heading text-2xl text-ink">Thank you for your enquiry</p>
        <p className="mt-2 text-base leading-relaxed text-ink/80">
          We have received your project details. Our team will contact you shortly during studio hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex min-h-[44px] items-center border border-ink/25 bg-white px-5 text-sm font-medium text-ink transition-colors hover:border-brass"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-medium text-ink">
            Full name <span className="text-deep-brass">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            {...register("name")}
            className="mt-1.5 min-h-[44px] w-full border border-hairline bg-white px-3.5 text-base text-ink placeholder:text-ink/40 focus:border-deep-brass focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-700">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-sm font-medium text-ink">
            Phone / WhatsApp number <span className="text-deep-brass">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            pattern="\d{10}"
            autoComplete="tel-national"
            placeholder="9821289789"
            {...register("phone", {
              onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
              },
            })}
            className="mt-1.5 min-h-[44px] w-full border border-hairline bg-white px-3.5 text-base text-ink placeholder:text-ink/40 focus:border-deep-brass focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-700">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-medium text-ink">
            Email <span className="text-deep-brass">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            {...register("email")}
            className="mt-1.5 min-h-[44px] w-full border border-hairline bg-white px-3.5 text-base text-ink placeholder:text-ink/40 focus:border-deep-brass focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-700">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-service" className="block text-sm font-medium text-ink">
            Service needed <span className="text-deep-brass">*</span>
          </label>
          <select
            id="enquiry-service"
            {...register("service")}
            className="mt-1.5 min-h-[44px] w-full border border-hairline bg-white px-3.5 text-base text-ink focus:border-deep-brass focus:outline-none"
          >
            {SEED_SERVICES.map((srv) => (
              <option key={srv.slug} value={srv.name}>
                {srv.name}
              </option>
            ))}
            <option value="Commercial Interior">Commercial Interior</option>
          </select>
          {errors.service && (
            <p className="mt-1 text-sm text-red-700">{errors.service.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-medium text-ink">
          Project details (flat size, location, timeline)
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          placeholder="E.g. 2 BHK in Thane, modular kitchen and wardrobes, possession next month."
          {...register("message")}
          className="mt-1.5 w-full border border-hairline bg-white p-3.5 text-base text-ink placeholder:text-ink/40 focus:border-deep-brass focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-700">{errors.message.message}</p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {serverError}
        </p>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[48px] items-center justify-center bg-brass px-7 text-base font-medium text-ink transition-transform duration-150 hover:bg-sandstone active:scale-[0.99] disabled:opacity-60"
        >
          {isSubmitting ? "Sending..." : "Request a consultation"}
        </button>
        <p className="text-xs leading-relaxed text-ink/70 sm:max-w-xs">
          We use your contact details solely to respond to your interior enquiry. See our{" "}
          <a href="/privacy" className="underline hover:text-deep-brass">
            privacy notice
          </a>
          .
        </p>
      </div>
    </form>
  );
}
