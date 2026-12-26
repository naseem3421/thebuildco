import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { Logo } from "@/components/ui/Logo";
import { CallLink, WhatsAppLink } from "./LandingActions";

export const metadata: Metadata = {
  title: "House Construction Cost in Chennai | Free Estimate",
  description:
    "Own a plot in Chennai? Compare per sq.ft construction packages and request a free estimate from The Build Company.",
  alternates: { canonical: "/lp" },
  // Ad traffic only: keep it out of search so it does not compete with the homepage.
  robots: { index: false, follow: true },
};

const lakh = (rate: number, area: number) => `₹${((rate * area) / 100000).toFixed(1)} L`;

const steps = [
  ["Free consultation", "Tell us about your plot, floors and budget on a call or WhatsApp."],
  ["Site visit", "An engineer looks at the plot, access and ground conditions."],
  ["Design and estimate", "You get a plan and a written specification with the price."],
  ["Build and handover", "Payments follow construction stages, with a site supervisor assigned."],
];

const faqs = [
  ["Do I need to own the land already?", "Yes. We build on land you own. We do not sell plots."],
  ["Is the per sq.ft price the final price?", "It is the starting rate before GST. Your final quote depends on design, soil, floors and the specification you choose."],
  ["Can I pay in stages?", "Yes. Payments are linked to construction milestones and agreed before work starts."],
  ["Do you handle drawings as well?", "Yes. Architectural planning and structural design are part of the turnkey scope."],
];

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 h-12 font-semibold text-sm transition-colors";

export default function LandingPage() {
  return (
    <div className="bg-[#F4F0E8] text-[#183B35] pb-6 lg:pb-0">
      <div className="bg-white border-b border-[#D9D2C5]">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <Logo variant="header" size="md" priority className="h-12" />
          <CallLink label="Call now" className={`${primaryButton} border border-[#183B35] h-10`} />
        </div>
      </div>

      <section className="max-w-6xl mx-auto px-4 pt-7 pb-10 grid gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p lang="ta" className="text-base font-semibold text-[#9D5C42]">
            சென்னையில் உங்கள் மனையில் வீடு கட்ட வேண்டுமா?
          </p>
          <h1 className="font-display mt-2 text-4xl sm:text-5xl font-semibold leading-[1.08]">
            Own a plot in Chennai? Know your house construction cost before you build.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#52655E]">
            Turnkey home construction from {siteConfig.pricing.formattedStartingPrice}. Design, materials,
            construction and handover with one team.
          </p>
          <ul className="mt-5 space-y-2 text-sm font-semibold">
            <li>✓ Written specification before work starts</li>
            <li>✓ Stage-wise payments linked to progress</li>
            <li>✓ Site supervisor assigned to your home</li>
          </ul>
          <WhatsAppLink className={`${primaryButton} mt-6 bg-[#1E7E34] text-white w-full sm:w-auto`} />
        </div>

        <div id="quote" className="scroll-mt-4 bg-white rounded-2xl border border-[#D9D2C5] p-5 sm:p-6 shadow-sm">
          <h2 className="font-display text-2xl font-semibold">Get your free estimate</h2>
          <p className="text-sm text-[#52655E] mt-1 mb-4">Name, mobile and plot area are enough to start.</p>
          <LeadForm source="landing_lp" buttonLabel="Get my free estimate" variant="compact" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-8" aria-labelledby="packages">
        <h2 id="packages" className="font-display text-3xl font-semibold">Choose your package</h2>
        <p className="text-sm text-[#52655E] mt-1">Per sq.ft of built-up area, excluding GST.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {siteConfig.packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-2xl p-5 border flex flex-col ${pkg.popular ? "border-[#B86F50] border-2" : "border-[#D9D2C5]"}`}
            >
              <h3 className="font-semibold text-lg">
                {pkg.name}
                {pkg.popular && <span className="ml-2 text-xs text-[#9D5C42]">Recommended</span>}
              </h3>
              <p className="mt-1 text-3xl font-bold">
                ₹{pkg.pricePerSqft.toLocaleString("en-IN")}
                <span className="text-sm font-medium text-[#52655E]"> /sq.ft</span>
              </p>
              <p className="text-sm text-[#52655E] mt-1">
                1,500 sq.ft is about {lakh(pkg.pricePerSqft, 1500)} before GST
              </p>
              <ul className="mt-4 space-y-2 text-sm flex-1">
                {pkg.features.slice(0, 4).map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>
              <WhatsAppLink
                label={`Ask about ${pkg.name}`}
                message={siteConfig.whatsappMessages.packageInquiry(pkg.name, pkg.formattedPrice)}
                className={`${primaryButton} mt-5 border border-[#183B35]`}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-8" aria-labelledby="steps">
        <h2 id="steps" className="font-display text-3xl font-semibold">How it works</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], index) => (
            <li key={title} className="bg-white rounded-2xl border border-[#D9D2C5] p-5">
              <span className="text-[#9D5C42] font-bold">{index + 1}</span>
              <h3 className="font-semibold mt-1">{title}</h3>
              <p className="text-sm text-[#52655E] mt-1">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-8" aria-labelledby="faq">
        <h2 id="faq" className="font-display text-3xl font-semibold">Common questions</h2>
        <div className="mt-4 space-y-2">
          {faqs.map(([q, a]) => (
            <details key={q} className="bg-white rounded-xl border border-[#D9D2C5] px-4 py-3">
              <summary className="font-semibold text-sm cursor-pointer">{q}</summary>
              <p className="text-sm text-[#52655E] mt-2">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#183B35] text-white px-4 py-10 text-center">
        <h2 className="font-display text-3xl font-semibold">Planning to build this year?</h2>
        <p className="mt-2 text-sm text-white/80">Share your plot details and get a clear starting budget.</p>
        <a href="#quote" className={`${primaryButton} mt-5 bg-white text-[#183B35]`}>Get my free estimate</a>
        <p className="mt-8 text-xs text-white/70">
          {siteConfig.name} · {siteConfig.location.address}
        </p>
      </section>

      <nav aria-label="Quick contact" className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#D9D2C5] p-2 flex gap-2">
        <CallLink className={`${primaryButton} border border-[#183B35] flex-1 px-2`} />
        <WhatsAppLink label="WhatsApp" className={`${primaryButton} bg-[#1E7E34] text-white flex-1 px-2`} />
        <a href="#quote" className={`${primaryButton} bg-[#183B35] text-white flex-1 px-2`}>Estimate</a>
      </nav>
    </div>
  );
}
