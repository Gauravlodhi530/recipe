import React from "react";
import PageShell from "../components/PageShell";
import { siteConfig } from "../data/siteConfig";

export default function PrivacyPolicy() {
  return (
    <PageShell
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      subtitle="Clear information about browser storage, cookies, advertising services and data handling on Foodie."
      path="/privacy-policy"
    >
      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          1. Information We Store Locally
        </h2>
        <p>
          Foodie does not require user accounts or login to read public recipes.
          If you bookmark recipes or save personal recipe drafts using our{" "}
          <em>Submit Recipe</em> form, that data is stored strictly inside your
          own browser&apos;s <code>localStorage</code> under{" "}
          <code>foodie_bookmarks</code> and <code>foodie_user_recipes</code>. It
          is not uploaded to a central server.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          2. Advertising &amp; Third-Party Cookies
        </h2>
        <p>
          Foodie currently keeps advertising scripts disabled in this build
          while site compliance updates are completed. If Google AdSense is
          enabled later by the publisher on eligible recipe and cooking guide
          pages, Google and its partners may use cookies to serve ads based on
          prior visits to this website or other sites. You may opt out of
          personalised advertising at{" "}
          <a
            href="https://adssettings.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2E7D32] underline"
          >
            Google Ad Settings
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          3. Analytics &amp; Hosting Logs
        </h2>
        <p>
          This website is hosted on Netlify. Like most web hosting providers,
          standard server access logs (such as IP address, browser type,
          referring page and request timestamp) may be processed briefly for
          security and reliability.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          4. Contact Form Submissions
        </h2>
        <p>
          Any details entered on our Contact page are validated in your browser.
          Once a verified form provider is linked by the site owner, messages
          will be used solely to respond to your enquiry.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          5. Publisher Contact
        </h2>
        <p>
          Publisher: <strong>{siteConfig.owner.publisherName}</strong>.{" "}
          {siteConfig.owner.contactEmail
            ? `Email: ${siteConfig.owner.contactEmail}`
            : "[Owner Action Required: Insert verified privacy contact email before enabling advertising.]"}
        </p>
      </section>
    </PageShell>
  );
}
