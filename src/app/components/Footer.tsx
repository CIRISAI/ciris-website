"use client";
import LogoIcon from "./ui/floating/LogoIcon";
import { SVGProps } from "react";
import { usePathname } from "next/navigation";
import { getCopyrightNoticeShort } from "@/lib/copyright";
import { delocalizePath, localizeHref } from "@/i18n/config";
import { getChrome } from "@/i18n/chrome";

interface NavigationItem {
  name: string;
  href: string;
  key?: string;
}

interface SocialItem {
  name: string;
  href: string;
  icon: (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
}

interface Navigation {
  solutions: NavigationItem[];
  support: NavigationItem[];
  company: NavigationItem[];
  legal: NavigationItem[];
  social: SocialItem[];
}

const navigation: Navigation = {
  solutions: [
    { name: "How It Works", href: "/how-it-works", key: "howItWorks" },
    { name: "Federation", href: "/federation", key: "federation" },
    { name: "Models", href: "/models", key: "models" },
    { name: "Services", href: "/services", key: "services" },
    { name: "Integrations", href: "/integrations", key: "integrations" },
    { name: "Install", href: "/install", key: "install" },
    { name: "Safety", href: "/safety", key: "safety" },
    { name: "Infrastructure", href: "/architecture", key: "infrastructure" },
    { name: "Trust & Identity", href: "/trust", key: "trust" },
  ],
  support: [
    { name: "Compare", href: "/compare", key: "compare" },
    { name: "Compliance", href: "/compliance", key: "compliance" },
    { name: "The Epistemic Web", href: "/epistemic-web", key: "epistemicWeb" },
    { name: "CEWP (soup)", href: "/cewp", key: "cewp" },
    { name: "Grammar (CEG)", href: "/grammar", key: "grammar" },
    { name: "Mystery game", href: "/game", key: "game" },
    { name: "First Contact", href: "/first-contact", key: "firstContact" },
    { name: "Explore a Trace", href: "/explore-a-trace", key: "exploreTrace" },
    { name: "Values", href: "/values", key: "values" },
    { name: "CIRIS Scoring", href: "/ciris-scoring", key: "scoring" },
    { name: "Research Status", href: "/research-status", key: "researchStatus" },
    { name: "Documentation", href: "https://deepwiki.com/CIRISAI/CIRISAgent", key: "documentation" },
    { name: "Status", href: "/status", key: "status" },
  ],
  company: [
    { name: "About", href: "/about", key: "about" },
    { name: "Events & Talks", href: "/events", key: "events" },
    { name: "Vision", href: "/vision", key: "vision" },
    { name: "Thesis", href: "/coherence-ratchet", key: "thesis" },
    { name: "Methodology", href: "/mdd", key: "methodology" },
    { name: "Safety vs Censorship", href: "/safety-vs-censorship", key: "safetyVsCensorship" },
    { name: "Principles", href: "/constitution", key: "principles" },
    { name: "Reviews", href: "/reviews", key: "reviews" },
    // Not a 501(c)(3): this is support for the work, not a tax-deductible donation.
    { name: "Support CIRIS", href: "https://www.gofundme.com/f/the-ai-the-world-deserves", key: "support" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy", key: "privacyPolicy" },
    { name: "Safety Policy", href: "/safety-policy", key: "safetyPolicy" },
    { name: "Warrant Canary", href: "/canary", key: "warrantCanary" },
  ],
  social: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/cirisai/",
      icon: (props: SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61579664204012",
      icon: (props: SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/cirisethicalai/",
      icon: (props: SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: "GitHub",
      href: "https://github.com/CIRISAI/CIRISAgent",
      icon: (props: SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/watch?v=q7KuByW65Tk",
      icon: (props: SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: "Discord",
      href: "https://discord.gg/SWGM7Gsvrv",
      icon: (props: SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      ),
    },
  ],
};

export default function Example({ locale: localeProp }: { locale?: string } = {}) {
  const pathname = usePathname() || "/";
  const locale = localeProp ?? delocalizePath(pathname).locale;
  const f = getChrome(locale).footer;
  const items = f.items as Record<string, string>;
  const itemLabel = (it: NavigationItem) =>
    (it.key && items[it.key]) || it.name;
  return (
    <footer className="fill-brand-primary text-brand-primary bg-ciris-vlback container mb-8 rounded-md dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <LogoIcon className="text-brand-primary h-16 w-auto" />
            <p className="text-sm font-medium tracking-wide text-brand-primary">
              {f.tagline}
            </p>
            <p className="text-sm/6 text-balance">{f.desc}</p>
            <div className="flex gap-x-6"></div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="border-b-brand-primary border-b pb-4 text-sm/6 font-semibold">
                  {f.headings.technology}
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.solutions.map((item) => (
                    <li key={item.name}>
                      <a
                        href={localizeHref(item.href, locale)}
                        className={
                          item.key === "support"
                            ? "hover:underline text-sm/6 font-semibold text-brand-primary"
                            : "hover:underline text-sm/6"
                        }
                        {...(item.href.startsWith("/")
                          ? {}
                          : { target: "_blank", rel: "noopener noreferrer" })}
                      >
                        {itemLabel(item)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="border-b-brand-primary border-b pb-4 text-sm/6 font-semibold">
                  {f.headings.resources}
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.support.map((item) => (
                    <li key={item.name}>
                      <a
                        href={localizeHref(item.href, locale)}
                        className={
                          item.key === "support"
                            ? "hover:underline text-sm/6 font-semibold text-brand-primary"
                            : "hover:underline text-sm/6"
                        }
                        {...(item.href.startsWith("/")
                          ? {}
                          : { target: "_blank", rel: "noopener noreferrer" })}
                      >
                        {itemLabel(item)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="border-b-brand-primary border-b pb-4 text-sm/6 font-semibold">
                  {f.headings.mission}
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.company.map((item) => (
                    <li key={item.name}>
                      <a
                        href={localizeHref(item.href, locale)}
                        className={
                          item.key === "support"
                            ? "hover:underline text-sm/6 font-semibold text-brand-primary"
                            : "hover:underline text-sm/6"
                        }
                        {...(item.href.startsWith("/")
                          ? {}
                          : { target: "_blank", rel: "noopener noreferrer" })}
                      >
                        {itemLabel(item)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="border-b-brand-primary border-b pb-4 text-sm/6 font-semibold">
                  {f.headings.legal}
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.legal.map((item) => (
                    <li key={item.name}>
                      <a
                        href={localizeHref(item.href, locale)}
                        className={
                          item.key === "support"
                            ? "hover:underline text-sm/6 font-semibold text-brand-primary"
                            : "hover:underline text-sm/6"
                        }
                        {...(item.href.startsWith("/")
                          ? {}
                          : { target: "_blank", rel: "noopener noreferrer" })}
                      >
                        {itemLabel(item)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-center gap-8 border-t border-gray-900/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-sm/6">{getCopyrightNoticeShort()}</p>
          <a href={localizeHref("/privacy", locale)} className="text-sm/6 hover:text-gray-800 underline">
            {f.privacyPolicy}
          </a>
          {navigation.social.map((item) => (
            <a key={item.name} href={item.href} className="hover:text-gray-800">
              <span className="sr-only">{item.name}</span>
              <item.icon aria-hidden="true" className="size-6" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
