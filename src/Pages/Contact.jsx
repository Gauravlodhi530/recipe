import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Info } from "lucide-react";
import PageShell from "../components/PageShell";
import { siteConfig } from "../data/siteConfig";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = () => {
    // No backend mail service is configured yet; validate cleanly and show honest status.
    setSubmitted(true);
    reset();
  };

  return (
    <PageShell
      eyebrow="Get in Touch"
      title="Contact Us"
      subtitle="Questions about a recipe, correction requests, accessibility feedback or general enquiries."
      path="/contact"
      noIndex={false}
    >
      <div className="bg-[#EDF5EC] border border-[#D7E6D5] rounded-xl p-4 text-sm text-[#1B5E20] flex items-start gap-3">
        <Info size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p>
            <strong>Publisher contact note:</strong>{" "}
            {siteConfig.owner.contactEmail ? (
              <>
                Direct email:{" "}
                <a
                  href={`mailto:${siteConfig.owner.contactEmail}`}
                  className="underline font-semibold"
                >
                  {siteConfig.owner.contactEmail}
                </a>
              </>
            ) : (
              <>
                A verified contact email address has not been configured yet.
                Please complete <code>siteConfig.owner.contactEmail</code> and
                connect a form backend (e.g., Netlify Forms) before launching to
                production.
              </>
            )}
          </p>
        </div>
      </div>

      {submitted ? (
        <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-6 text-center space-y-2">
          <CheckCircle2 size={32} className="mx-auto text-[#15803D]" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#166534]" style={{ fontFamily: "var(--font-heading)" }}>
            Message validated locally
          </h2>
          <p className="text-sm text-[#166534]">
            Thank you for reaching out. Note: This form is currently running in
            client-side preview mode until Netlify Forms or an email API is
            connected by the site owner.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-2 px-4 py-2 rounded-lg bg-[#2E7D32] text-white text-sm font-semibold"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
          noValidate
        >
          <input type="hidden" name="form-name" value="contact" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#1F2937] mb-1">
                Full Name *
              </label>
              <input
                {...register("name", {
                  required: "Please enter your name",
                  minLength: { value: 2, message: "Name must be at least 2 characters" },
                })}
                id="contact-name"
                type="text"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
              />
              {errors.name && <p className="text-xs text-[#B91C1C] mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-[#1F2937] mb-1">
                Email Address *
              </label>
              <input
                {...register("email", {
                  required: "Please enter your email address",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
                id="contact-email"
                type="email"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
              />
              {errors.email && <p className="text-xs text-[#B91C1C] mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="contact-topic" className="block text-sm font-medium text-[#1F2937] mb-1">
              Topic *
            </label>
            <select
              {...register("topic", { required: "Please select a topic" })}
              id="contact-topic"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm bg-white focus:border-[#2E7D32]"
            >
              <option value="">Choose a topic</option>
              <option value="recipe-question">Recipe Question</option>
              <option value="correction">Correction or Error Report</option>
              <option value="accessibility">Accessibility Feedback</option>
              <option value="editorial">Editorial / General Enquiry</option>
            </select>
            {errors.topic && <p className="text-xs text-[#B91C1C] mt-1">{errors.topic.message}</p>}
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#1F2937] mb-1">
              Message *
            </label>
            <textarea
              {...register("message", {
                required: "Please enter your message",
                minLength: { value: 15, message: "Please share at least 15 characters" },
              })}
              id="contact-message"
              rows="5"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
            />
            {errors.message && <p className="text-xs text-[#B91C1C] mt-1">{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-colors"
          >
            Submit Message
          </button>
        </form>
      )}
    </PageShell>
  );
};

export default Contact;
