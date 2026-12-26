import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import { siteConfig } from "../data/siteConfig";

const PressMedia = () => (
  <PageShell
    eyebrow="Publisher Notes"
    title="Press & Media"
    subtitle="Official information for editorial references and media enquiries."
    path="/press-media"
  >
    <p>
      <strong>{siteConfig.name}</strong> publishes vegetarian Indian recipes,
      step-by-step kitchen guides and everyday meal-planning resources.
    </p>
    <p>
      {siteConfig.owner.contactEmail ? (
        <>
          For media enquiries, email{" "}
          <a
            href={`mailto:${siteConfig.owner.contactEmail}`}
            className="text-[#2E7D32] underline font-semibold"
          >
            {siteConfig.owner.contactEmail}
          </a>
          .
        </>
      ) : (
        <>
          Owner Action Required: Add a verified press email address in{" "}
          <code>src/data/siteConfig.js</code>. Meanwhile, visitors may use the{" "}
          <Link to="/contact" className="text-[#2E7D32] underline font-semibold">
            Contact form
          </Link>
          .
        </>
      )}
    </p>
  </PageShell>
);

export default PressMedia;
