import ContactForm from "@/Components/Pages/ContactPage/ContactForm";
import ContactInfoCards from "@/Components/Pages/ContactPage/ContactInfoCards";
import OfficeMap from "@/Components/Pages/ContactPage/OfficeMap";
import QuickHelp from "@/Components/Pages/ContactPage/QuickHelp";
import CTABanner from "@/Components/UI/CTABanner";
import PageHero from "@/Components/UI/PageHero";
import { ctaConfigs } from "@/config/ctaConfig";
import { heroConfigs } from "@/config/heroConfig";

export const metadata = {
  title: "Contact Us - Fastnet BD",
  description:
    "Get in touch with Fastnet BD for ultrafast connectivity solutions.",
};

const page = () => {
  return (
    <main>
      <PageHero config={heroConfigs.contact} />
      {/* Info Cards */}
      <ContactInfoCards />

      {/* Form + Map */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-6 lg:gap-8">
          <ContactForm />
          <OfficeMap />
        </div>
      </section>

      {/* Quick Help */}
      <QuickHelp />

      <CTABanner {...ctaConfigs.about} />
    </main>
  );
};

export default page;
