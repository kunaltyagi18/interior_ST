"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { setupResortMotion } from "@/components/resort-motion";
import { ResidenceWordmark } from "@/components/residence-wordmark";
import { ArrowRight, ArrowUp, ArrowUpRight, MapPin, Menu, MessageCircle, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { brand, demoImage } from "@/lib/resort-site";

const nav = [
  ["Home", "/#top"],
  ["About", "/about"],
  ["Plans & Specs", "/plans-and-specs"],
  ["Gallery", "/photos"],
  ["Amenities", "/amenities"],
  ["Pricing", "/pricing"],
  ["Contact Us", "/contact"],
] as const;

const headerNav = nav.filter(([, href]) => href !== "/amenities");

function Logo({ hanging = false }: { hanging?: boolean }) {
  return (
    <Link
      href="/#top"
      aria-label={brand + " home"}
      className={hanging ? "resort-header-logo" : "inline-flex"}
    >
      <ResidenceWordmark />
    </Link>
  );
}

export function Header({ wide = false }: { wide?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 1100px)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setOpen(false);
      menuToggle.current?.focus();
    }
    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className="resort-header sticky top-0 z-50 border-b text-primary-foreground"
      data-mobile-menu-open={open || undefined}
    >
      <div
        className={`resort-header-inner mx-auto px-4 md:px-6 ${wide ? "max-w-[82rem]" : "max-w-6xl"}`}
      >
        <Logo hanging />
        <div className="resort-nav-row">
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 min-[1100px]:flex xl:gap-8"
          >
            {headerNav.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href.split("#")[0] ? "page" : undefined}
                className="border-b-2 border-transparent px-2 py-2 text-xs font-bold tracking-wide whitespace-nowrap uppercase transition-colors hover:text-accent aria-[current=page]:border-accent aria-[current=page]:text-accent"
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact?subject=visit#enquiry"
            className="hidden min-h-11 shrink-0 items-center gap-2 rounded-md border border-accent/70 px-4 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground min-[1100px]:inline-flex"
          >
            Preview a Visit <ArrowRight size={16} />
          </Link>
          <button
            ref={menuToggle}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((current) => !current)}
            className="resort-menu-toggle min-[1100px]:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          hidden={!open}
          data-lenis-prevent
          className="resort-mobile-nav min-[1100px]:hidden"
        >
          {headerNav.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href.split("#")[0] ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="resort-mobile-nav-link"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact?subject=visit#enquiry"
            onClick={() => setOpen(false)}
            className="resort-mobile-nav-link resort-mobile-nav-cta"
          >
            Preview a Visit <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

const chatTopics = [
  ["Apartment pricing", "pricing"],
  ["Book a site visit", "visit"],
  ["General enquiry", "general"],
] as const;

export function EnquiryChat() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  function closeChat() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div
      className="resort-whatsapp"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          closeChat();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="resort-whatsapp-toggle"
        aria-label={open ? "Close enquiry chat" : "Open enquiry chat"}
        aria-expanded={open}
        aria-controls={open ? "resort-whatsapp-chat" : undefined}
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <X size={28} aria-hidden="true" />
        ) : (
          <>
            <svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M27 15.5a11 11 0 0 1-16.4 9.6L4 27l1.9-6.4A11 11 0 1 1 27 15.5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="m11.2 9.5 1.7 3-1.2 1.4c1 2 2.6 3.6 4.6 4.6l1.4-1.2 3 1.7c.3.2.4.6.3.9-.5 1.6-1.8 2.2-3.2 1.9-4.7-1-8.4-4.7-9.4-9.4-.3-1.4.3-2.7 1.9-3.2.3-.1.7 0 .9.3Z"
                fill="currentColor"
              />
            </svg>
            <span className="resort-whatsapp-label">Contact us</span>
          </>
        )}
      </button>
      {open && (
        <section
          id="resort-whatsapp-chat"
          className="resort-whatsapp-panel"
          aria-label="Demo enquiry chat"
          data-lenis-prevent
        >
          <div className="resort-whatsapp-heading">
            <div>
              <strong>{brand}</strong>
              <p>Demo enquiry shortcuts</p>
            </div>
            <button
              type="button"
              className="resort-whatsapp-close"
              aria-label="Close chat"
              onClick={closeChat}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="resort-whatsapp-body">
            <p>Choose a topic to preview an enquiry.</p>
            {chatTopics.map(([label, subject]) => (
              <Link
                key={subject}
                href={"/contact?subject=" + subject + "#enquiry"}
                onClick={() => setOpen(false)}
              >
                {label} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

const enquirySubjects = {
  "1bhk": "1 BHK apartment",
  "2bhk": "2 BHK apartment",
  pricing: "Pricing and payment process",
  visit: "Sample site visit",
  general: "General project enquiry",
} as const;

const namePattern = /[\p{L}][\p{L}\p{M}]*(?:(?: +|[.'’\x2D] *)[\p{L}][\p{L}\p{M}]*)*/u;
const personOrCity = new RegExp("^" + namePattern.source + "$", "u");
const emailPattern = /[^\s@]+@(?:[A-Za-z0-9](?:[A-Za-z0-9\x2D]*[A-Za-z0-9])?\.)+[A-Za-z]{2,63}/;
const phonePattern = /[0-9]{10,15}/;

export function EnquiryForm({ subject }: { subject?: string | string[] | undefined }) {
  const [preview, setPreview] = useState("");
  const firstSubject = Array.isArray(subject) ? subject[0] : subject;
  const defaultSubject =
    firstSubject && Object.hasOwn(enquirySubjects, firstSubject) ? firstSubject : "";

  function openEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get("name") ?? "").trim();
    const city = String(form.get("city") ?? "").trim();
    const phoneNumber = String(form.get("phone") ?? "").trim();
    const topic = String(form.get("subject") ?? "");
    const replyEmail = String(form.get("email") ?? "").trim();
    const notes = String(form.get("message") ?? "").trim();

    const fields = [
      [
        "name",
        name.length >= 2 && name.length <= 80 && personOrCity.test(name),
        "Enter 2–80 characters using letters, spaces, apostrophes, periods or hyphens.",
      ],
      [
        "city",
        city.length >= 2 && city.length <= 80 && personOrCity.test(city),
        "Enter a city name of 2–80 characters using letters and standard name punctuation.",
      ],
      [
        "phone",
        new RegExp("^" + phonePattern.source + "$").test(phoneNumber),
        "Enter 10–15 digits.",
      ],
      ["subject", Object.hasOwn(enquirySubjects, topic), "Select an enquiry subject."],
      [
        "email",
        !replyEmail ||
          (replyEmail.length <= 120 &&
            new RegExp("^" + emailPattern.source + "$", "i").test(replyEmail)),
        "Enter a valid email address, up to 120 characters.",
      ],
      [
        "message",
        notes.length <= 500 &&
          Array.from(notes).every((character) => {
            const code = character.charCodeAt(0);
            return (
              character === "\n" || character === "\t" || (code >= 32 && (code < 127 || code > 159))
            );
          }),
        "Enter up to 500 characters and remove any pasted control characters.",
      ],
    ] as const;

    const invalidField = fields.find(([, valid]) => !valid);
    if (invalidField) {
      const [field, , error] = invalidField;
      const control = formElement.elements.namedItem(field);
      if (control instanceof HTMLElement && "setCustomValidity" in control) {
        const input = control as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
        input.setCustomValidity(error);
        input.reportValidity();
      }
      return;
    }

    const enquiry = enquirySubjects[topic as keyof typeof enquirySubjects];
    const message = [
      "Hello " + brand + " team,",
      "",
      "Name: " + name,
      "City: " + city,
      "Phone: " + phoneNumber,
      ...(replyEmail ? ["Email: " + replyEmail] : []),
      "Enquiry: " + enquiry,
      ...(notes ? ["", "Message: " + notes] : []),
    ].join("\n");

    setPreview(message);
  }

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="resort-enquiry grid scroll-mt-20 overflow-hidden rounded-2xl border border-accent/30 bg-[#fff5eb] shadow-soft lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.4fr)] lg:grid-rows-[auto_1fr]"
    >
      <header className="px-5 pt-6 sm:px-8 sm:pt-8 lg:col-start-2 lg:row-start-1">
        <span className="eyebrow">Demo enquiry</span>
        <h2 id="enquiry-heading" className="mt-2 text-3xl font-semibold text-primary md:text-4xl">
          Preview an Apartment Enquiry
        </h2>
        <p id="enquiry-help" className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Use sample details to preview an enquiry. This demo keeps the message on this page.
        </p>
      </header>
      <form
        method="post"
        onSubmit={openEnquiry}
        onInput={(event) => {
          if (preview) setPreview("");
          const input = event.target;
          if (
            input instanceof HTMLInputElement ||
            input instanceof HTMLSelectElement ||
            input instanceof HTMLTextAreaElement
          )
            input.setCustomValidity("");
        }}
        aria-describedby="enquiry-help"
        className="grid min-w-0 gap-x-5 gap-y-4 p-5 sm:grid-cols-2 sm:p-8 sm:pt-6 lg:col-start-2 lg:row-start-2"
      >
        <label className="grid content-start gap-1.5 text-sm font-medium">
          Full Name
          <Input
            name="name"
            placeholder="Jordan Lee"
            autoComplete="off"
            required
            minLength={2}
            maxLength={80}
            pattern={" *" + namePattern.source + " *"}
            title="Use letters, spaces, apostrophes, periods or hyphens."
            className="h-11"
          />
        </label>
        <label className="grid content-start gap-1.5 text-sm font-medium">
          City
          <Input
            name="city"
            placeholder="Sample City"
            autoComplete="off"
            required
            minLength={2}
            maxLength={80}
            pattern={" *" + namePattern.source + " *"}
            title="Use letters, spaces, apostrophes, periods or hyphens."
            className="h-11"
          />
        </label>
        <label className="grid content-start gap-1.5 text-sm font-medium">
          Phone Number
          <Input
            name="phone"
            type="tel"
            inputMode="numeric"
            placeholder="2025550142"
            autoComplete="off"
            required
            minLength={10}
            maxLength={15}
            pattern={phonePattern.source}
            title="Enter 10 to 15 digits."
            aria-describedby="enquiry-phone-hint"
            className="h-11"
          />
          <span id="enquiry-phone-hint" className="text-xs font-normal text-muted-foreground">
            Enter 10–15 digits, including the country code if used.
          </span>
        </label>
        <label className="grid content-start gap-1.5 text-sm font-medium">
          Enquiry Subject
          <select
            key={defaultSubject}
            name="subject"
            defaultValue={defaultSubject}
            required
            className="h-11 w-full rounded-md border border-input bg-card px-3 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring md:text-sm"
          >
            <option value="" disabled>
              Select a subject
            </option>
            {Object.entries(enquirySubjects).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid content-start gap-1.5 text-sm font-medium">
          Email (optional)
          <Input
            name="email"
            type="email"
            placeholder="jordan@example.com"
            autoComplete="off"
            maxLength={120}
            pattern={emailPattern.source}
            title="Enter an email address such as name@example.com."
            className="h-11"
          />
        </label>
        <label className="grid content-start gap-1.5 text-sm font-medium sm:col-span-2">
          Message (optional)
          <Textarea
            name="message"
            rows={4}
            maxLength={500}
            aria-describedby="enquiry-message-hint"
          />
          <span id="enquiry-message-hint" className="text-xs font-normal text-muted-foreground">
            Maximum 500 characters.
          </span>
        </label>
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/85 sm:col-span-2 sm:w-fit"
        >
          <MessageCircle size={16} aria-hidden="true" /> Preview Enquiry
        </button>
        <div aria-live="polite" className="sm:col-span-2">
          {preview && (
            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-2 text-sm font-semibold">Enquiry preview</h3>
              <p className="text-sm whitespace-pre-wrap break-words">{preview}</p>
            </div>
          )}
        </div>
      </form>
      <figure className="relative isolate row-start-1 flex min-h-48 items-end overflow-hidden rounded-br-[3rem] border-b-4 border-accent bg-deep sm:min-h-60 lg:col-start-1 lg:row-span-2 lg:rounded-tr-[5rem] lg:rounded-br-[8rem] lg:border-r-4 lg:border-b-0">
        <img
          src={demoImage("living-furnished")}
          alt="Illustrative furnished living room"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_62%]"
        />
        <figcaption className="w-full bg-gradient-to-t from-black/85 to-transparent px-5 pt-12 pb-5 text-sm text-primary-foreground sm:px-8">
          Furnished living room
        </figcaption>
      </figure>
    </section>
  );
}

export function BookVisit({ enquiryHref }: { enquiryHref?: string } = {}) {
  return (
    <section
      id="contact"
      className={`mx-auto scroll-mt-24 px-4 pb-12 md:px-6 md:pb-16 ${enquiryHref ? "max-w-[82rem]" : "max-w-6xl"}`}
    >
      <div className="grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2">
        <div className="relative min-h-48">
          <img
            src={demoImage("living-and-kitchen")}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-deep/70" />
          <div className="relative p-6 text-primary-foreground md:p-8">
            <span className="eyebrow">Preview a Visit</span>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Try a Visit Enquiry</h2>
            <p className="mt-3 max-w-sm text-sm">
              See how a visitor could ask to tour a sample apartment or explore the shared spaces.
            </p>
            {enquiryHref && (
              <Link
                href={enquiryHref}
                className="resort-action mt-5 bg-accent text-accent-foreground"
              >
                Plan Your Visit <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
        <div className="p-5 md:p-8">
          <h3 className="text-xl font-semibold">{brand}</h3>
          <p className="mt-2 text-sm text-muted-foreground">Demo apartment community</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/contact?subject=visit#enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground"
            >
              <MessageCircle size={16} aria-hidden="true" /> Preview a visit enquiry
            </Link>
            <a
              href="#project-location"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <MapPin size={16} aria-hidden="true" /> View area map
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ showVisitCta = true }: { showVisitCta?: boolean } = {}) {
  return (
    <footer className="resort-footer border-t border-accent/30 bg-deep text-primary-foreground">
      {showVisitCta && (
        <div className="mx-auto max-w-[82rem] px-4 pt-8 md:px-6 md:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-white/15 bg-white/5 p-5 md:p-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                Explore the demo
              </p>
              <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
                See the sample apartment for yourself
              </h2>
              <p className="mt-2 text-sm text-primary-foreground/75">
                Try a sample enquiry about layouts, pricing or arranging a visit.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/contact#enquiry"
                className="resort-action bg-accent text-accent-foreground"
              >
                Preview a Visit <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/photos"
                className="resort-action border border-white/35 text-primary-foreground"
              >
                Explore the Gallery <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
      <div className="mx-auto grid max-w-[82rem] gap-8 px-4 py-10 sm:grid-cols-2 md:px-6 md:py-12 lg:grid-cols-[1.2fr_0.75fr_0.9fr_1.15fr]">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-primary-foreground/75">
            A demo showcase for 1 and 2 BHK apartments, shared amenities and interior finishes.
          </p>
          <Link
            href="/contact#enquiry"
            className="resort-action mt-4 border border-white/35 text-primary-foreground"
          >
            Enquire for Details <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="mb-3 font-sans text-sm font-semibold text-accent">Explore the Project</h2>
          <ul className="space-y-1 text-sm text-primary-foreground/80">
            {nav.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="inline-block py-1.5 hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Apartment buyer resources">
          <h2 className="mb-3 font-sans text-sm font-semibold text-accent">Buyer Resources</h2>
          <ul className="space-y-1 text-sm text-primary-foreground/80">
            {(
              [
                ["1 BHK Floor Plan", "/plans-and-specs#one-bedroom-plan"],
                ["Building Specifications", "/plans-and-specs#building-specifications"],
                ["Project Site Plan", "/plans-and-specs#site-plan"],
                ["Explore the Residence", "/about#explore-residence"],
                ["Latest Insights", "/blog"],
              ] as const
            ).map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="inline-block py-1.5 hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-sans text-sm font-semibold text-accent">Demo Contact</h2>
          <div className="space-y-3 text-sm text-primary-foreground/75">
            <Link
              href="/contact#project-location"
              className="flex items-start gap-2 hover:text-accent"
            >
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" /> Sector
              62, Noida
            </Link>
          </div>
          <Link
            href="/contact#enquiry"
            className="resort-action mt-4 border border-white/35 text-primary-foreground"
          >
            Preview an Enquiry <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-[82rem] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4 text-xs text-primary-foreground/70 md:px-6">
          <p>
            © {new Date().getFullYear()} {brand}
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 py-1 hover:text-accent">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function ResortMain({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const content = main.current;
    if (!content) return;
    return setupResortMotion(content);
  }, []);

  return (
    <main ref={main} className="resort-content overflow-x-clip">
      {children}
    </main>
  );
}

export function ResortFrame({ home = false, children }: { home?: boolean; children: ReactNode }) {
  const [opening, setOpening] = useState(true);

  useEffect(() => {
    const finish = () => setOpening(false);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const beyondOpening = () => window.scrollY > 16;
    if (motion.matches || beyondOpening() || (location.hash && location.hash !== "#top")) {
      finish();
      return;
    }

    const listeners = new AbortController();
    const options = { once: true, signal: listeners.signal };
    for (const event of ["pointerdown", "keydown"] as const) {
      window.addEventListener(event, finish, options);
    }
    const finishAfterScroll = () => {
      if (beyondOpening()) finish();
    };
    window.addEventListener("scroll", finishAfterScroll, {
      passive: true,
      signal: listeners.signal,
    });
    motion.addEventListener("change", finish, options);
    const timeout = window.setTimeout(finish, home ? 4300 : 2500);
    return () => {
      listeners.abort();
      window.clearTimeout(timeout);
    };
  }, [home]);

  return (
    <div
      id="top"
      className={home ? "resort-home bg-background" : "resort-page bg-background"}
      data-page-opening={opening || undefined}
    >
      {opening && (
        <div className="resort-opening" aria-hidden="true">
          {Array.from({ length: 7 }, (_, index) => (
            <div
              className="resort-opening-panel"
              key={index}
              style={{ animationDelay: `calc(var(--opening-hold) - ${index * 48}ms)` }}
            />
          ))}
          <div className="resort-opening-brand">
            <ResidenceWordmark />
            <span className="resort-opening-progress" />
          </div>
        </div>
      )}
      <Header wide={home} />
      <ResortMain>{children}</ResortMain>
      <Footer showVisitCta={false} />
    </div>
  );
}

export function ResortPage({
  title,
  image,
  intro,
  children,
}: {
  title: string;
  image: string;
  intro: string;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <ResortFrame key={pathname}>
      <section className="resort-hero resort-page-hero relative isolate overflow-hidden bg-deep px-4 pt-12 pb-12 text-primary-foreground md:px-6 md:pt-20 md:pb-20">
        <img
          src={image}
          alt=""
          fetchPriority="high"
          className="resort-hero-image absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-deep via-deep/85 to-deep/40" />
        <div className="resort-hero-copy mx-auto max-w-[80rem]">
          <p
            data-opening-part="label"
            className="text-xs font-semibold tracking-wider text-accent uppercase"
          >
            {brand} · Demo property
          </p>
          <h1 className="mt-2 text-4xl font-semibold md:text-5xl">
            <span data-opening-part="title">{title}</span>
          </h1>
          {intro && (
            <p
              data-opening-part="copy"
              className="mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/90 md:text-base"
            >
              {intro}
            </p>
          )}
          {/\/exterior-[^/]+\.webp(?:[?#]|$)/.test(image) && (
            <p data-opening-part="copy" className="mt-4 text-[11px] text-primary-foreground/80">
              Architectural visualisation
            </p>
          )}
        </div>
      </section>
      {children}
    </ResortFrame>
  );
}
