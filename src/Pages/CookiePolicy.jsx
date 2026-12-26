import React from "react";
import PageShell from "../components/PageShell";

const CookiePolicy = () => (
  <PageShell
    eyebrow="Legal & Privacy"
    title="Cookie Policy"
    subtitle="How cookies and browser local storage are used on Foodie."
    path="/cookie-policy"
  >
    <section>
      <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        1. Essential Browser Storage (Active)
      </h2>
      <p>
        Foodie uses browser <code>localStorage</code> strictly to remember your
        saved recipe bookmarks (<code>foodie_bookmarks</code>) and private
        personal recipe drafts (<code>foodie_user_recipes</code>). This data
        stays on your device and can be cleared anytime through your browser
        settings.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        2. Advertising Cookies (Currently Disabled)
      </h2>
      <p>
        No advertising network cookies are loaded by this build. If Google
        AdSense is enabled later on eligible recipe and cooking guide pages,
        third-party cookies may be used to deliver and measure advertisements
        subject to applicable consent requirements in your region.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        3. Managing Cookies
      </h2>
      <p>
        You can block or delete cookies and site storage at any time inside
        your browser&apos;s privacy settings.
      </p>
    </section>
  </PageShell>
);

export default CookiePolicy;
