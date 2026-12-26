import React from "react";
import PageShell from "../components/PageShell";

const Disclaimer = () => (
  <PageShell
    eyebrow="Legal"
    title="Disclaimer"
    subtitle="Important notes regarding recipes, food allergies, dietary needs and general kitchen information."
    path="/disclaimer"
  >
    <section>
      <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        General Culinary Information
      </h2>
      <p>
        Recipes and guides on Foodie are intended for general informational and
        everyday cooking purposes. Results may vary depending on ingredient
        brands, altitude, cookware thickness and stove temperature.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        Allergies &amp; Dietary Advice
      </h2>
      <p>
        Always check individual ingredient labels for potential allergens such
        as dairy, nuts, gluten, soy or sesame. Foodie does not provide medical
        or professional nutritionist advice.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        Nutrition Information
      </h2>
      <p>
        We intentionally omit estimated calorie or macro tables unless reliably
        calculated from verified ingredient databases.
      </p>
    </section>
  </PageShell>
);

export default Disclaimer;
