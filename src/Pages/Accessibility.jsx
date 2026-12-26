import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";

export default function AccessibilityStatement() {
  return (
    <PageShell
      eyebrow="Inclusivity"
      title="Accessibility Statement"
      subtitle="Our ongoing effort to keep vegetarian recipes easy to read and navigate for every visitor."
      path="/accessibility"
    >
      <p>
        Foodie aims to present recipes and cooking guides cleanly across mobile,
        tablet and desktop devices, including keyboard and screen-reader users.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Semantic headings, landmarks and descriptive link text.</li>
        <li>A skip-to-content link and visible keyboard focus outlines.</li>
        <li>High-contrast dark charcoal typography on warm ivory backgrounds.</li>
        <li>Descriptive alternative text for recipe photographs.</li>
        <li>Print-friendly recipe cards that hide navigation and side chrome.</li>
      </ul>
      <p>
        If you encounter any accessibility barrier on this website, please let
        us know through our{" "}
        <Link to="/contact" className="text-[#2E7D32] font-semibold underline">
          Contact page
        </Link>
        .
      </p>
    </PageShell>
  );
}
