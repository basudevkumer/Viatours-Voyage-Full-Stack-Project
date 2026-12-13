import Container from "../shared/Container";
import { footerData } from "@/components/helper/projectsData";
import Link from "next/link";
import NewsletterForm from "@/components/shared/NewsletterForm";
import PaymentMethods from "@/components/shared/PaymentMethods";
import { SITE_CONFIG } from "@/lib/site";

const Footer = ({ variant = "home" }) => {
  const isInner = variant === "inner";

  return (
    <footer className={isInner ? "border-t border-gray6 bg-bg-grey" : ""}>
      {/* ─── Main Footer Body ─── */}
      <div
        className={
          isInner
            ? "bg-bg-cream"
            : "bg-commonbg rounded-[16px] sm:rounded-[20px] lg:rounded-[24px] mx-3 sm:mx-4 lg:mx-[30px]"
        }
      >
        <Container>
          {/* ─── Top CTA Bar ─── */}
          <div className="pt-10 sm:pt-14 lg:pt-[95px] pb-6 sm:pb-8 lg:pb-[64px] flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 border-b border-accent/25">
            <p className="title2 sm:title1 !font-medium text-dark">
              Speak to our expert at{" "}
              <a href={`tel:${SITE_CONFIG.phoneTel}`} className="text-accent hover:underline block sm:inline">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
            <button className="self-start sm:self-auto title4 sm:title1 !font-medium text-dark border border-accent/30 rounded-full px-5 py-2 hover:bg-accent hover:text-white transition duration-300">
              Follow Us
            </button>
          </div>

          {/* ─── Grid Section ─── */}
          <div className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-6 lg:gap-x-[100px] gap-y-8 sm:gap-y-10 lg:gap-y-[50px]">

            {/* Contact */}
            <div className="sm:col-span-1 lg:col-span-2">
              <p className="title2 sm:title1 !font-medium mb-4 sm:mb-[30px] text-dark">
                Contact
              </p>
              <p className="body4 text-dark max-w-[260px]">
                {SITE_CONFIG.address.formatted}
              </p>
              <p className="mt-4 sm:mt-[18px] title4 text-dark">
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-accent transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>

            {/* Company */}
            <div className="sm:col-span-1 lg:col-span-1">
              <p className="title2 sm:title1 !font-medium mb-4 sm:mb-[30px] text-dark">
                Company
              </p>
              <ul className="space-y-3 sm:space-y-[18px]">
                {footerData[0].links.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.path}
                      className="transition duration-300 ease-in-out hover:text-accent title4 text-dark"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className="sm:col-span-1 lg:col-span-1">
              <p className="title2 sm:title1 !font-medium mb-4 sm:mb-[30px] text-dark">
                Support
              </p>
              <ul className="space-y-3 sm:space-y-[18px]">
                {footerData[1].links.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.path}
                      className="transition duration-300 ease-in-out hover:text-accent title4 text-dark"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter + Apps */}
            <div className="sm:col-span-2 lg:col-span-2">
              <p className="title2 sm:title1 !font-medium mb-4 sm:mb-[30px] text-dark">
                Newsletter
              </p>
              <p className="text-dark mb-3 sm:mb-[14px] body4">
                Subscribe to the free newsletter and stay up to date
              </p>

              <NewsletterForm layout="stacked" submitLabel="Send" />

              {/* Mobile Apps */}
              <p className="title2 sm:title1 !font-medium mt-6 sm:mt-[30px] mb-2 sm:mb-[10px] text-dark">
                Mobile Apps
              </p>
              <div className="flex gap-3 sm:flex-col sm:items-start sm:gap-[10px] sm:ml-[10px]">
                <button className="body4 text-dark border border-accent/30 rounded-full px-4 py-1.5 hover:bg-accent hover:text-white transition duration-300">
                  iOS App
                </button>
                <button className="body4 text-dark border border-accent/30 rounded-full px-4 py-1.5 hover:bg-accent hover:text-white transition duration-300">
                  Android App
                </button>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* ─── Bottom Bar ─── */}
      <div>
        <Container>
          <div className="py-4 sm:py-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-3 sm:gap-0">
            <p className="text-dark body4 text-center sm:text-left">
              © Copyright {SITE_CONFIG.name} {new Date().getFullYear()}
            </p>
            <PaymentMethods />
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
