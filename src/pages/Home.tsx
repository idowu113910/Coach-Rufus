import { useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import FitnessNavbar from "./NavBar";
import { PHONE, bookingUrl, whatsappUrl } from "./whatsapp";
import {
  INTRO_REVEAL_AT,
  getHeaderHeight,
  prefersReducedMotion,
  scrollToSection,
  scrollToY,
} from "./Motion";
import heroWide from "../assets/coach laptop and tablet image.svg";
import coach from "../assets/coach.svg";
import illus from "../assets/Illus.svg";
import {
  IoLocationOutline,
  IoArrowForward,
  IoChevronDown,
  IoHomeOutline,
  IoTimeOutline,
  IoBarbellOutline,
  IoFlameOutline,
  IoTrendingUpOutline,
  IoPeopleOutline,
  IoDesktopOutline,
} from "react-icons/io5";
import { IoIosArrowRoundForward } from "react-icons/io";
import { TbTarget } from "react-icons/tb";
import pic from "../assets/pic.svg";
import { PiPlayBold } from "react-icons/pi";
import test from "../assets/testimonials.svg";
import { LuPhone } from "react-icons/lu";
import { BiLogoWhatsapp } from "react-icons/bi";
import { RxArrowTopRight } from "react-icons/rx";
import weight from "../assets/gym.svg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The browser likes to put you back where you were when you refresh. This page
// always starts at the top, so the intro plays from the start and nothing is
// left hidden above the screen.
if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

// Mock API: the three features
const features = [
  {
    id: 1,
    Icon: IoHomeOutline,
    title: "I Come to You",
    text: "Train at home or a place you choose",
  },
  {
    id: 2,
    Icon: TbTarget,
    title: "Built Around You",
    text: "Workouts tailored to your goals",
  },
  {
    id: 3,
    Icon: IoTimeOutline,
    title: "On Your Schedule",
    text: "Book a time that works for you",
  },
];

const WHATSAPP_MESSAGE =
  "Hello, I'd like to make an enquiry about your Fitness at Your Doorstep training sessions. Thank you!";

const WHATSAPP_URL = whatsappUrl(WHATSAPP_MESSAGE);

// Mock API: the two photo boxes
const photos = [
  { id: 1, label: "Before", image: pic },
  { id: 2, label: "After", image: pic },
];

// Mock API: the two videos
const videos = [
  { id: 1, title: "Client transformation" },
  { id: 2, title: "Past workout session" },
];

// Mock API: the three gallery cards
const gallery = [
  { id: 1, title: "Personal training", image: pic },
  { id: 2, title: "Group workouts", image: pic },
  { id: 3, title: "Doorstep fitness", image: pic },
];

// Mock API: the six services
const services = [
  {
    id: 1,
    Icon: IoBarbellOutline,
    title: "Personal Training",
    booking: "a personal training session",
    text: "One-on-one coaching built around your goals, fitness level, and schedule.",
  },
  {
    id: 2,
    Icon: IoFlameOutline,
    title: "Weight Loss",
    booking: "a weight loss session",
    text: "Build a sustainable exercise routine with workouts that fit your starting point.",
  },
  {
    id: 3,
    Icon: IoTrendingUpOutline,
    title: "Muscle Building",
    booking: "a muscle building session",
    text: "Train for strength and muscle with a structured, progressive workout plan.",
  },
  {
    id: 4,
    Icon: IoPeopleOutline,
    title: "Group Workouts",
    booking: "a group workout session",
    text: "Train with friends, family, or coworkers and keep each other motivated.",
  },
  {
    id: 5,
    Icon: IoDesktopOutline,
    title: "Online Coaching",
    booking: "an online coaching session",
    text: "Get a workout plan and guidance you can follow wherever you train.",
  },
  {
    id: 6,
    Icon: IoHomeOutline,
    title: "Doorstep Fitness",
    booking: "a doorstep fitness session",
    text: "Get coached at home or at a location that works for you in Abuja.",
  },
];

// Mock API: the four training packages
const packages = [
  {
    id: 1,
    title: "Individual Session",
    booking: "an individual session",
    price: "₦ Rate pending",
    text: "Try a one-off session or book coaching when you need it.",
    featured: false,
  },
  {
    id: 2,
    title: "Weekly Package",
    booking: "the weekly package",
    price: "₦ Rate pending",
    text: "Build momentum with a regular training routine.",
    featured: false,
  },
  {
    id: 3,
    title: "Monthly Package",
    booking: "the monthly package",
    price: "₦ Rate pending",
    text: "Make room for consistent training and steady progression.",
    featured: true,
  },
  {
    id: 4,
    title: "Transformation Package",
    booking: "the transformation package",
    price: "₦ Rate pending",
    text: "Work toward a specific goal with a longer-term plan.",
    featured: false,
  },
];

// Mock API: the booking form fields
const bookingFields = [
  {
    id: "service",
    label: "Service",
    type: "select",
    placeholder: "Select a service",
    options: services.map(({ title }) => title),
  },
  {
    id: "package",
    label: "Package",
    type: "select",
    placeholder: "Select a package",
    options: packages.map(({ title }) => title),
  },
  { id: "date", label: "Preferred date", type: "date" },
  { id: "time", label: "Preferred time (WAT)", type: "time" },
  {
    id: "location",
    label: "Training location",
    type: "text",
    placeholder: "e.g. Wuse 2, Abuja, or online",
  },
];

// Shared by every input and select
const fieldStyle =
  "block w-full min-w-0 appearance-none rounded border border-[#4A4D45] bg-[#0D0D0D] py-[13.5px] pl-4 font-['DM_Sans'] text-base font-bold text-white [color-scheme:dark] placeholder:text-[#B5B8B0]";

const inputStyle = `${fieldStyle} pr-7 md:pr-2`;

// The dropdowns keep room on the right for the arrow
const selectStyle = `${fieldStyle} cursor-pointer pr-11`;

// Opens WhatsApp with whatever was filled in on the form
const sendBooking = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const details = bookingFields
    .map(({ id, label }) => ({ label, value: String(data.get(id) ?? "") }))
    .filter(({ value }) => value.trim())
    .map(({ label, value }) => `${label}: ${value}`);

  const message = [
    "Hello, I would like to book a session with you.",
    ...details,
    "Thank you.",
  ].join("\n");

  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
};

const Home = () => {
  const root = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  // What is picked in the two dropdowns of the booking form
  const [service, setService] = useState("");
  const [pkg, setPkg] = useState("");

  const selectValues: Record<string, string> = { service, package: pkg };
  const selectSetters: Record<string, (value: string) => void> = {
    service: setService,
    package: setPkg,
  };

  useGSAP(
    () => {
      // A refresh always starts at the top
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });

      // Fonts and pictures shift the layout a little as they arrive, so the
      // scroll positions are measured again once they are in
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);

      const mm = gsap.matchMedia(root.current ?? undefined);

      // Skipped for people who have asked their device to reduce motion: the
      // page just shows, with no curtain
      mm.add("(prefers-reduced-motion: no-preference)", (context) => {
        const html = document.documentElement;
        html.style.overflow = "hidden"; // no scrolling while the curtain is up

        // The curtain is on, and everything else waits to appear
        gsap.set("[data-intro]", { display: "flex" });
        gsap.set("[data-reveal]", { y: 36, autoAlpha: 0 });

        // Everything below the hero fades up as it scrolls into view. It is
        // switched on once the curtain starts to lift.
        const startReveals = () =>
          ScrollTrigger.batch("[data-reveal]", {
            start: "top 92%",
            once: true,
            onEnter: (items) =>
              gsap.to(items, {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
                stagger: 0.1,
                ease: "power3.out",
                overwrite: true,
                clearProps: "transform",
              }),
          });

        const counter = { value: 0 };
        const countEl = countRef.current;
        const at = INTRO_REVEAL_AT;

        gsap
          .timeline({
            onComplete: () => {
              gsap.set("[data-intro]", { display: "none" });
              html.style.overflow = "";
              ScrollTrigger.refresh();
            },
          })
          // 1) The curtain: logo, progress bar and counter
          .from(
            "[data-intro-mark]",
            { scale: 0, rotation: -90, duration: 0.7, ease: "back.out(1.7)" },
            0,
          )
          .from(
            "[data-intro-word]",
            { yPercent: 115, duration: 0.8, stagger: 0.12, ease: "power3.out" },
            0.1,
          )
          .fromTo(
            "[data-intro-bar]",
            { scaleX: 0 },
            { scaleX: 1, duration: 1.1, ease: "power2.inOut" },
            0.15,
          )
          .to(
            counter,
            {
              value: 100,
              duration: 1.1,
              ease: "power2.inOut",
              onUpdate: () => {
                if (countEl) {
                  countEl.textContent = String(Math.round(counter.value));
                }
              },
            },
            0.15,
          )
          // 2) The curtain lifts
          .to(
            "[data-intro-content]",
            { yPercent: -40, autoAlpha: 0, duration: 0.45, ease: "power2.in" },
            at - 0.25,
          )
          .to(
            "[data-intro]",
            { yPercent: -100, duration: 0.85, ease: "power4.inOut" },
            at,
          )
          // 3) The hero comes in: the picture settles, the words rise up
          .fromTo(
            "[data-hero-img]",
            { scale: 1.2 },
            {
              scale: 1,
              duration: 1.8,
              ease: "power3.out",
              clearProps: "transform",
            },
            at,
          )
          .from(
            '[data-hero="badge"]',
            {
              y: 20,
              autoAlpha: 0,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "transform",
            },
            at + 0.4,
          )
          .from(
            "[data-line]",
            { yPercent: 115, duration: 0.95, stagger: 0.1, ease: "power4.out" },
            at + 0.5,
          )
          .from(
            '[data-hero="sub"]',
            {
              y: 24,
              autoAlpha: 0,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform",
            },
            at + 0.95,
          )
          .from(
            '[data-hero="cta"]',
            {
              y: 24,
              autoAlpha: 0,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform",
            },
            at + 1.1,
          )
          .call(() => context.add(startReveals), undefined, at + 0.6);

        // If this runs again (or the page is left), scrolling is given back
        return () => {
          html.style.overflow = "";
        };
      });

      return () => {
        window.removeEventListener("load", refresh);
        mm.revert();
      };
    },
    { scope: root },
  );

  // A short lime glow on a field, to show where the person should look
  const pulseField = (id: string) => {
    const field = document.getElementById(id);
    if (!field || prefersReducedMotion()) return;

    gsap.fromTo(
      field,
      { borderColor: "#C1FA32", boxShadow: "0 0 0 0 rgba(193,250,50,0.55)" },
      {
        borderColor: "#4A4D45",
        boxShadow: "0 0 0 10px rgba(193,250,50,0)",
        duration: 1.2,
        ease: "power2.out",
        clearProps: "borderColor,boxShadow",
      },
    );
  };

  // Smoothly scrolls so the whole booking form is in view under the navbar
  // (with the Continue on WhatsApp button at the bottom). If the form is taller
  // than the screen, it starts from the top of the form instead.
  const showBookingForm = () => {
    const form = formRef.current;
    if (!form) return;

    const header = getHeaderHeight();
    // The form fades up as it arrives, so it sits a little lower until then
    const lift = Number(gsap.getProperty(form, "y")) || 0;
    const top = window.scrollY + form.getBoundingClientRect().top - lift;
    const room = window.innerHeight - header;

    const target =
      form.offsetHeight < room - 32
        ? top - header - (room - form.offsetHeight) / 2
        : top - header - 16;

    scrollToY(target, () => pulseField("service"));
  };

  // Tapping a service: its name is picked in the Service dropdown, which still
  // lists every service
  const chooseService = (title: string) => {
    setService(title);
    showBookingForm();
  };

  // Book a Session (hero and navbar): the form opens with nothing picked, so
  // the person chooses from the dropdowns themselves
  const openBooking = () => {
    setService("");
    setPkg("");
    showBookingForm();
  };

  return (
    <div ref={root} className="min-h-dvh w-full overflow-x-clip bg-[#0d0d0d]">
      {/* Intro curtain: plays on every load and refresh, then removes itself.
          It stays hidden for people who asked their device to reduce motion. */}
      <div
        data-intro
        aria-hidden="true"
        className="fixed inset-0 z-[100] hidden touch-none flex-col items-center justify-center bg-[#0d0d0d]"
      >
        <div
          data-intro-content
          className="flex flex-col items-center gap-6 px-6"
        >
          <div className="flex items-center gap-3">
            <span
              data-intro-mark
              className="flex h-11 w-11 items-center justify-center rounded bg-[#C1FA32] text-[#0d0d0d]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M4 8v8M8 5v14M16 5v14M20 8v8M8 12h8" />
              </svg>
            </span>

            <div className="flex gap-2 font-['Barlow_Condensed'] text-[28px] leading-none font-extrabold text-white uppercase min-[400px]:text-[34px]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-intro-word className="block">
                  Adebanjo
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-intro-word className="block text-[#C1FA32]">
                  Fitness
                </span>
              </span>
            </div>
          </div>

          <div className="h-0.5 w-44 overflow-hidden rounded bg-[#30332B] min-[400px]:w-56">
            <div data-intro-bar className="h-full origin-left bg-[#C1FA32]" />
          </div>
        </div>

        <span
          ref={countRef}
          className="absolute right-5 bottom-6 font-['Barlow_Condensed'] text-[72px] leading-none font-extrabold text-[#C1FA32] tabular-nums md:right-8 md:bottom-8 md:text-[120px]"
        >
          0
        </span>

        {/* The lime edge at the bottom leads the curtain as it lifts */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-[#C1FA32]"
        />
      </div>

      <FitnessNavbar onBook={openBooking} intro />

      <main id="home" className="scroll-mt-18 md:text-left md:font-['DM_Sans']">
        {/* Limited width so the picture doesn't get huge on big screens */}
        <div className="mx-auto w-full max-w-2xl md:max-w-none">
          {/* Phone: picture above the text. Tablet and up: picture behind it */}
          <div className="md:relative md:isolate md:flex md:min-h-[573px] md:flex-col md:justify-center md:py-14 lg:min-h-[689px]">
            <div className="relative w-full overflow-hidden md:absolute md:inset-0 md:-z-10">
              <picture>
                <source media="(min-width: 768px)" srcSet={heroWide} />
                <img
                  data-hero-img
                  src={illus}
                  alt=""
                  onLoad={() => ScrollTrigger.refresh()}
                  className="block h-auto w-full md:absolute md:inset-0 md:h-full md:object-cover lg:object-[center_36%] 2xl:object-[center_20%]"
                />
              </picture>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#0d0d0d_0%,rgba(13,13,13,0)_50%)] md:bg-[linear-gradient(to_right,#080908_3%,rgba(8,9,8,0.94)_24%,rgba(8,9,8,0.55)_46%,rgba(8,9,8,0)_70%)]"
              />
              <span className="absolute right-6 bottom-4 hidden rounded bg-[#0d0d0d]/90 px-2 py-1 text-[12px] font-bold text-white md:block">
                Illustrative image
              </span>
            </div>

            <div className="md:mx-auto md:w-full md:max-w-[1272px] md:px-8 lg:px-6">
              {/* Pulled up slightly so it overlaps the bottom of the picture */}
              <div
                data-hero="badge"
                className="relative z-10 -mt-2 px-4 md:mt-0 md:px-0"
              >
                <h2 className="inline-flex w-fit items-center gap-2 rounded border border-[#C1FA32]/35 bg-[#1C2412] px-3 py-2 text-[14px] font-extrabold tracking-[0.12em] text-[#C1FA32] uppercase">
                  <IoLocationOutline
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0"
                  />
                  Abuja, Nigeria
                </h2>
              </div>

              {/* Each line rises out of its own mask when the page opens */}
              <h1 className="w-full p-4 text-left font-['Barlow_Condensed'] text-[44.8px] leading-none font-extrabold text-white uppercase md:m-0 md:px-0 md:text-[58px] lg:py-6 lg:text-[96px] lg:leading-[0.99]">
                <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                  <span data-line className="block">
                    Your Fitness
                  </span>
                </span>
                <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                  <span data-line className="block text-[#C1FA32]">
                    Goals, My
                  </span>
                </span>
                <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                  <span data-line className="block">
                    Priority<span className="text-[#C1FA32]">.</span>
                  </span>
                </span>
              </h1>

              <div
                data-hero="sub"
                className="flex flex-col gap-2 p-4 md:max-w-[25rem] md:px-0 md:py-1"
              >
                <h2 className="text-[18px] font-extrabold text-white md:m-0 md:text-[22px] md:leading-[27px]">
                  Professional Fitness Training at Your Doorstep!
                </h2>
                <p className="text-[16px] text-[#B5B7B1] md:max-w-[23rem] md:leading-[26px]">
                  I’m Adebanjo Rufus, a personal trainer and fitness coach. I
                  bring the workout to you, anywhere in Abuja.
                </p>
              </div>

              <div
                data-hero="cta"
                className="flex flex-col items-start gap-3 px-4 pt-2 pb-8 md:flex-row md:px-0 md:pt-5 md:pb-0"
              >
                {/* Scrolls to the booking form with nothing picked */}
                <a
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    openBooking();
                  }}
                  className="flex min-h-12 items-center justify-center gap-5 rounded bg-[#C1FA32] px-5 text-[14px] font-bold text-[#0d0d0d]"
                >
                  Book a Session
                  <IoArrowForward aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("services");
                  }}
                  className="flex min-h-12 items-center justify-center rounded border border-[#30332b] px-5 text-[14px] font-bold text-white"
                >
                  Explore Services
                </a>
              </div>
            </div>
          </div>

          <ul className="w-full divide-y divide-[#2c2f28] border-y border-[#2c2f28] bg-[#161814] px-4 md:grid md:grid-cols-3 md:justify-items-center md:gap-3 md:divide-y-0 md:px-8 lg:px-[max(1.5rem,calc(50%-612px))]">
            {features.map(({ id, Icon, title, text }) => (
              <li
                key={id}
                data-reveal
                className="flex items-center gap-3 py-4 lg:gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-[#394522] bg-[#232a18] text-[#C1FA32]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>

                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="font-['Barlow_Condensed'] text-[20px] leading-none font-extrabold tracking-[0.5px] text-white uppercase">
                    {title}
                  </h3>
                  <p className="text-[14px] text-[#B5B7B1]">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* About the coach */}
          <section
            id="about"
            className="scroll-mt-18 px-4 pt-12 md:mx-auto md:grid md:max-w-[1272px] md:grid-cols-2 md:items-center md:gap-10 md:px-8 md:py-16 lg:gap-16 lg:px-6 lg:py-24"
          >
            <div data-reveal className="relative hidden md:block">
              <img
                src={coach}
                alt="Coach training with a dumbbell"
                onLoad={() => ScrollTrigger.refresh()}
                className="aspect-[4/3] w-full rounded-lg border border-[#30332B] object-cover"
              />
              <span className="absolute bottom-4 left-4 rounded bg-[#0d0d0d]/90 px-2 py-1 text-[12px] font-bold text-white">
                Illustrative image
              </span>
            </div>

            <div data-reveal>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-0.5 w-6 bg-[#C1FA32]" />
                <p className="text-[14px] font-bold tracking-[0.15em] text-[#C1FA32] uppercase">
                  Meet Your Coach
                </p>
              </div>
              <h2 className="mt-3 font-['Barlow_Condensed'] text-[43.1px] leading-none font-extrabold text-white uppercase md:text-[44px] lg:text-[68px]">
                Adebanjo <span className="text-[#C1FA32]">Rufus</span>
              </h2>
              <h3 className="mt-4 font-['DM_Sans'] text-[18px] font-bold text-white">
                Personal Trainer &amp; Fitness Coach in Abuja, Nigeria
              </h3>
              <p className="mt-3 font-['DM_Sans'] text-[16px] leading-relaxed text-[#B5B8B0]">
                My approach is to make fitness fit your life. We start with your
                goals and build a routine around where you are now, what you
                enjoy, and the time you have. You don’t need a gym membership to
                get started.
              </p>

              <dl className="mt-8 hidden grid-cols-2 gap-4 border-t border-[#30332B] pt-5 text-[14px] md:grid">
                {["Experience", "Qualifications"].map((item) => (
                  <div key={item}>
                    <dt className="font-bold text-white">{item}</dt>
                    <dd className="m-0 text-[#B5B8B0]">Details to be added</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>

        {/* Services: 1 column on phones, 2 on tablets, 3 on desktops */}
        <div className="md:border-y md:border-[#262823] md:bg-[#111210]">
          <section
            id="services"
            className="mx-auto w-full max-w-[1272px] scroll-mt-18 px-4 py-12 md:px-8 md:py-16 lg:px-6 lg:py-24"
          >
            <div data-reveal>
              <div className="mb-4 flex items-center gap-3">
                <span aria-hidden="true" className="h-0.5 w-6 bg-[#C1FA32]" />
                <p className="font-['DM_Sans'] text-[14px] font-bold tracking-[0.15em] text-[#C1FA32] uppercase">
                  Coaching Services
                </p>
              </div>

              <h2 className="font-['Barlow_Condensed'] text-[43.1px] leading-none font-extrabold text-white uppercase md:text-[44px] lg:text-[68px] lg:max-w-[36rem]">
                Find Your <span className="text-[#C1FA32]">Training Style</span>
              </h2>
              <p className="mt-4 max-w-xl font-['DM_Sans'] text-[16px] leading-relaxed text-[#B5B8B0]">
                From one-on-one sessions to group workouts and online coaching,
                choose how you want to train.
              </p>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map(({ id, Icon, title, text }) => (
                <li
                  key={id}
                  data-reveal
                  className="flex min-w-0 flex-col items-start gap-3 rounded-lg border border-[#30332b] bg-[#171714] p-[21px]"
                >
                  <Icon aria-hidden="true" className="h-7 w-7 text-[#C1FA32]" />
                  <h3 className="font-['Barlow_Condensed'] text-[30px] leading-none font-extrabold text-white uppercase">
                    {title}
                  </h3>
                  <p className="font-['DM_Sans'] text-[16px] leading-relaxed text-[#B5B8B0]">
                    {text}
                  </p>
                  {/* mt-auto keeps the links level across each row. Tapping it
                      scrolls to the booking form with this service picked. */}
                  <button
                    type="button"
                    onClick={() => chooseService(title)}
                    aria-label={`Choose ${title}`}
                    className="mt-auto flex min-h-11 cursor-pointer items-center gap-2 font-['DM_Sans'] text-[14px] font-bold text-[#C1FA32]"
                  >
                    Choose service
                    <IoIosArrowRoundForward
                      aria-hidden="true"
                      className="h-6 w-6"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="w-full border border-[#3D472B] bg-[#1C2412] py-14 md:border-x-0 lg:py-[72px]">
          <div
            data-reveal
            className="mx-auto w-full max-w-[1272px] px-4 md:flex md:items-center md:justify-between md:gap-6 md:px-8 lg:px-6"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-6 shrink-0 bg-[#C1FA32]"
                />
                <p className="font-['DM_Sans'] text-[14px] font-bold tracking-[0.15em] text-[#C1FA32] uppercase">
                  No gym required
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <h1 className="m-0 text-left font-['Barlow_Condensed'] text-[43.2px] font-extrabold leading-none text-white uppercase md:text-[44px] lg:text-[68px]">
                  Fitness at your <br className="md:hidden" />
                  <span className="text-[#C1FA32]">doorstep.</span>
                </h1>

                <p className="m-0 font-['DM_Sans'] text-base font-normal leading-6 text-[#D6DBCF] md:max-w-[42rem] md:leading-[26px]">
                  At home, at a nearby park, or in another space you prefer in
                  Abuja. Tell me where you’d like to train and I’ll plan a
                  workout that suits the space and your goals.
                </p>
              </div>
            </div>

            <a
              href={bookingUrl("a home visit session")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-12 shrink-0 items-center gap-3 rounded bg-[#C1FA32] px-5 text-[14px] font-bold text-[#0d0d0d] md:flex"
            >
              Book a Home Visit
              <RxArrowTopRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        <div id="pricing" className="scroll-mt-18">
          <div
            data-reveal
            className="flex flex-col mt-12 p-4 md:mt-0 md:pt-16 md:pb-0 lg:pt-24 md:mx-auto md:w-full md:max-w-[1272px] md:px-8 lg:px-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-0.5 w-6 shrink-0 bg-[#C1FA32]"
              />
              <p className="font-['DM_Sans'] text-[14px] font-bold tracking-[0.15em] text-[#C1FA32] uppercase">
                Training packages
              </p>
            </div>

            <h1 className="m-0 text-left font-['Barlow_Condensed'] text-[43.1px] font-extrabold leading-none text-white uppercase md:text-[44px] lg:text-[68px]">
              Choose your <br className="md:hidden" />
              <span className="text-[#C1FA32]">package</span>
            </h1>

            <p className="m-0 text-left font-['DM_Sans'] text-base font-normal leading-6 text-[#B5B8B0] mt-4 md:max-w-[40rem]">
              Rates are in Nigerian Naira. Until rates are published, message me
              to confirm the cost of your preferred package.
            </p>
          </div>

          <section className="flex flex-col gap-4 px-4 pb-26 md:grid md:grid-cols-2 md:pt-8 md:pb-16 lg:grid-cols-4 lg:pb-24 md:mx-auto md:w-full md:max-w-[1272px] md:px-8 lg:px-6">
            {packages.map(({ id, title, price, text, featured, booking }) => (
              <div
                key={id}
                data-reveal
                className="md:max-w-none! mx-auto flex min-h-[245.375px] w-full max-w-89 flex-col rounded-lg border border-[#30332B] bg-[#171714] p-5 text-left text-white"
              >
                <h1 className="m-0 text-left font-['Barlow_Condensed'] text-[27.2px] leading-none font-extrabold text-white uppercase">
                  {title}
                </h1>

                <p className="m-0 mt-4 text-left font-['DM_Sans',sans-serif] text-[20px] font-bold text-[#C1FA32]">
                  {price}
                </p>

                <p className="m-0 mt-3 text-left font-['DM_Sans'] text-[14px] leading-relaxed text-[#B5B8B0]">
                  {text}
                </p>

                {/* mt-auto keeps the button at the bottom of the card */}
                <div className="mt-auto pt-4">
                  <a
                    href={bookingUrl(booking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${title}`}
                    className={`flex w-full items-center justify-center gap-3 rounded border px-5 font-['DM_Sans'] text-[14px] font-bold ${
                      featured
                        ? "border-[#C1FA32] bg-[#C1FA32] py-[14px] text-[#0d0d0d]"
                        : "border-[#30332B] py-[13px] text-white"
                    }`}
                  >
                    <p className="m-0">Enquire</p>

                    <IoIosArrowRoundForward
                      aria-hidden="true"
                      className="h-5 w-5"
                    />
                  </a>
                </div>
              </div>
            ))}
          </section>
        </div>

        <div
          id="transformations"
          className="scroll-mt-18 md:border-y md:border-[#262823] md:bg-[#111210] md:py-16 lg:py-24"
        >
          <div
            data-reveal
            className="flex flex-col p-5 md:py-0 md:mx-auto md:w-full md:max-w-[1272px] md:px-8 lg:px-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-0.5 w-6 shrink-0 bg-[#C1FA32]"
              />
              <p className="font-['DM_Sans'] text-[14px] font-bold tracking-[0.15em] text-[#C1FA32] uppercase">
                Client progress
              </p>
            </div>

            <h1 className="m-0 text-left font-['Barlow_Condensed'] text-[43.1px] font-extrabold leading-none text-white uppercase md:text-[44px] lg:text-[68px]">
              Transformations
            </h1>

            <p className="m-0 mt-4 text-left font-['DM_Sans'] text-base font-normal leading-6 text-[#B5B8B0] md:max-w-[36rem]">
              This space is reserved for client-approved before-and-after photos
              and progress stories.
            </p>
          </div>
          <div
            data-reveal
            className="md:mt-8 md:mx-auto md:w-full md:max-w-[1272px] md:px-8 lg:px-6"
          >
            <div className="md:overflow-hidden md:rounded-lg md:border md:border-[#30332B]">
              <div className="mx-auto mt-4 flex w-full max-w-89 flex-col divide-y divide-[#30332B] border border-[#30332B] md:mt-0 md:max-w-none md:flex-row md:divide-x md:divide-y-0 md:border-0">
                {photos.map(({ id, label, image }) => (
                  <div
                    key={id}
                    className="relative flex h-[166.5px] flex-col items-center justify-center gap-2 bg-[#1C1C17] p-0 md:h-[176px] md:flex-1 lg:h-[306px]"
                  >
                    <p className="absolute top-2 left-2 m-0 rounded bg-[#0d0d0d] px-2 py-1 font-['DM_Sans'] text-[12px] font-extrabold uppercase tracking-[0.6px] text-[#C1FA32]">
                      {label}
                    </p>

                    <img src={image} alt="" />
                    <p className="m-0 font-['DM_Sans'] text-[12px] font-bold text-[#B5B8B0] md:text-[14px]">
                      Photo placeholder
                    </p>
                  </div>
                ))}
              </div>
              <p className="m-0 hidden bg-[#171916] p-5 text-[16px] text-[#B5B8B0] md:block">
                Client story placeholder — no results have been published yet.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex w-full max-w-97 flex-col p-4 md:mt-0 md:max-w-[1272px] md:px-8 md:py-16 lg:px-6 lg:py-24">
          <div data-reveal>
            <div className="mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-0.5 w-6 shrink-0 bg-[#C1FA32]"
              />
              <p className="font-['DM_Sans'] text-[14px] font-bold tracking-[0.15em] text-[#C1FA32] uppercase">
                youtube videos
              </p>
            </div>

            <h1 className="m-0 text-left font-['Barlow_Condensed'] text-[43.1px] font-extrabold leading-none text-white uppercase md:text-[44px] lg:text-[68px]">
              watch the <span className="md:text-[#C1FA32]">work</span>
            </h1>
          </div>

          <div className="mt-8 flex w-full flex-col gap-4 md:grid md:grid-cols-2">
            {videos.map(({ id, title }) => (
              <div
                key={id}
                data-reveal
                className="overflow-hidden rounded-lg border border-[#30332B] bg-[#171916]"
              >
                <div className="flex h-[195px] md:h-[192px] lg:h-[339px] flex-col items-center justify-center gap-3 bg-[#1C1E19]">
                  <PiPlayBold
                    aria-hidden="true"
                    className="h-5 w-5 text-[#C1FA32]"
                  />

                  <p className="m-0 text-center font-['DM_Sans'] text-[14px] text-[#BFC2B8]">
                    Video placeholder
                  </p>
                </div>

                <p className="m-0 p-4 text-left font-['DM_Sans'] text-[16px] font-bold text-white">
                  {title}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          id="gallery"
          className="scroll-mt-18 md:border-y md:border-[#262823] md:bg-[#111210]"
        >
          <section className="mx-auto mt-8 flex w-full max-w-97 flex-col p-4 pb-12 md:mt-0 md:max-w-[1272px] md:px-8 md:py-16 lg:px-6 lg:py-24">
            <div data-reveal>
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-6 shrink-0 bg-[#C1FA32]"
                />
                <p className="font-['DM_Sans'] text-[14px] font-bold tracking-[0.15em] text-[#C1FA32] uppercase">
                  training gallery
                </p>
              </div>

              <h1 className="m-0 text-left font-['Barlow_Condensed'] text-[43.1px] font-extrabold leading-none text-white uppercase md:text-[44px] lg:text-[68px]">
                In <span className="text-[#C1FA32]">action</span>
              </h1>

              <p className="m-0 mt-4 text-left font-['DM_Sans'] text-base font-normal leading-6 text-[#B5B8B0]">
                Photos and clips from actual training sessions will appear here
                once supplied.
              </p>
            </div>

            <div className="mt-8 flex w-full flex-col gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
              {gallery.map(({ id, title, image }) => (
                <div
                  key={id}
                  data-reveal
                  className="overflow-hidden rounded-lg border border-[#30332B] bg-[#171916]"
                >
                  <div className="flex h-[195px] md:h-[192px] lg:h-[222px] flex-col items-center justify-center gap-3 bg-[#1C1E19]">
                    <img src={image} alt="" />

                    <p className="m-0 text-center font-['DM_Sans'] text-[14px] font-bold text-[#BFC2B8]">
                      Photo placeholder
                    </p>
                  </div>

                  <p className="m-0 p-4 text-left font-['DM_Sans'] text-[16px] font-bold text-white">
                    {title}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section
          data-reveal
          className="mx-auto flex w-full max-w-97 flex-col p-4 pt-5 pb-12 md:max-w-[1272px] md:px-8 md:py-16 lg:px-6 lg:py-24"
        >
          <div className="mb-4 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-0.5 w-6 shrink-0 bg-[#C1FA32]"
            />
            <p className="m-0 font-['DM_Sans'] text-[14px] font-bold tracking-[0.15em] text-[#C1FA32] uppercase">
              Testimonials
            </p>
          </div>

          <h1 className="m-0 text-left font-['Barlow_Condensed'] text-[43.1px] font-extrabold leading-none text-white uppercase md:text-[44px] lg:text-[68px]">
            Client <span className="text-[#C1FA32]">voices</span>
          </h1>

          <div className="mt-6 flex w-full items-start gap-4 rounded-lg border border-[#30332B] bg-[#171714] p-5">
            <img src={test} alt="" className="h-8 w-8 shrink-0" />

            <p className="m-0 min-w-0 text-left font-['DM_Sans'] text-base font-normal leading-6 text-[#B5B8B0]">
              Testimonial placeholder — client reviews have not been published
              yet.
            </p>
          </div>
        </section>

        <section
          id="booking"
          className="scroll-mt-18 md:mt-0 md:min-h-0 md:border-x-0 lg:py-24 flex w-full flex-col items-start justify-start gap-0 border border-[#30332B] bg-[#141712] px-0 py-16 min-h-[1001.79999px] mt-4 md:mt-0! md:min-h-0!"
        >
          <div className="mx-auto w-full max-w-97 px-5 text-left md:grid md:max-w-[1272px] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-start md:gap-8 md:px-8 lg:gap-[72px] lg:px-6">
            <div data-reveal>
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-6 shrink-0 bg-[#C1FA32]"
                />
                <p className="m-0 font-['DM_Sans'] text-[14px] font-bold uppercase tracking-[0.15em] text-[#C1FA32]">
                  session booking
                </p>
              </div>

              <h1 className="m-0 font-['Barlow_Condensed'] text-[43.1px] md:text-[44px] lg:text-[60px] font-extrabold uppercase leading-none text-white">
                Ready to <span className="text-[#C1FA32]">get moving?</span>
              </h1>

              <p className="mt-4 max-w-md font-['DM_Sans'] text-base leading-[1.65] text-[#B5B8B0]">
                Tell me what you’d like to book. The form opens WhatsApp with
                your selections, ready for you to send. I’ll confirm
                availability and pricing there.
              </p>

              {/* A tel: link: on a phone it opens the dialer with the number
                  ready, so one tap starts the call */}
              <a
                href={`tel:${PHONE}`}
                aria-label="Call +234 901 727 5183"
                className="mt-8 flex w-fit items-center justify-center gap-3 rounded border border-[#30332B] px-5 py-[13px] text-white transition-colors hover:border-[#C1FA32]"
              >
                <LuPhone className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p className="m-0 text-center font-['DM_Sans'] text-[14px] font-bold">
                  Call +234 901 727 5183
                </p>
              </a>
            </div>

            <form
              ref={formRef}
              data-reveal
              onSubmit={sendBooking}
              className="mt-4 flex w-full flex-col items-start gap-4 rounded-lg border border-[#30332B] bg-[#171714] p-4 md:mt-0 md:grid md:grid-cols-2 md:p-6"
            >
              {bookingFields.map(
                ({ id, label, type, placeholder, options }) => (
                  <div
                    key={id}
                    className={`flex w-full min-w-0 flex-col gap-2 ${id === "location" ? "md:col-span-2" : ""}`}
                  >
                    <label
                      htmlFor={id}
                      className="font-['DM_Sans'] text-[14px] font-bold text-white"
                    >
                      {label}
                    </label>

                    {type === "select" ? (
                      <div className="relative">
                        <select
                          id={id}
                          name={id}
                          value={selectValues[id] ?? ""}
                          onChange={(event) =>
                            selectSetters[id]?.(event.target.value)
                          }
                          className={selectStyle}
                        >
                          <option value="" disabled>
                            {placeholder}
                          </option>
                          {options?.map((option) => (
                            <option key={option}>{option}</option>
                          ))}
                        </select>
                        <IoChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-white"
                        />
                      </div>
                    ) : (
                      <input
                        id={id}
                        name={id}
                        type={type}
                        placeholder={placeholder}
                        className={inputStyle}
                      />
                    )}
                  </div>
                ),
              )}

              <button
                type="submit"
                className="md:col-span-2 flex w-full items-center justify-center gap-3 rounded bg-[#C2FA33] px-3 py-[14px] min-[400px]:px-[36.74px] text-[#0D0D0D]"
              >
                <BiLogoWhatsapp
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <p className="m-0 whitespace-nowrap text-center font-['DM_Sans'] text-[14px] font-extrabold tracking-[0.35px]">
                  Continue on WhatsApp
                </p>
                <RxArrowTopRight
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </button>
            </form>
          </div>
        </section>

        <div
          id="contact"
          className="scroll-mt-18 md:border-t md:border-[#30332B] md:bg-[#111111]"
        >
          <div className="md:mx-auto md:grid md:w-full md:max-w-[1272px] md:grid-cols-2 md:gap-x-8 md:gap-y-10 md:px-8 md:py-12 lg:grid-cols-3 lg:px-6">
            <div
              data-reveal
              className="flex w-full flex-col items-start gap-4 mt-5 px-5 py-8 text-left md:m-0 md:p-0"
            >
              <div className="flex items-center gap-2">
                <img src={weight} alt="" className="h-9 w-9 shrink-0" />

                <div className="flex flex-col gap-1.5">
                  <h1 className="m-0 font-['Barlow_Condensed'] text-[22.4px] font-extrabold uppercase leading-none tracking-[0.56px] text-white">
                    Adebanjo <span className="text-[#C1FA32]">Fitness</span>
                  </h1>

                  <p className="m-0 font-['DM_Sans'] text-[14px] font-semibold leading-tight text-[#BFC2B8]">
                    CEO - Zoe Fitness Hub
                  </p>
                </div>
              </div>

              <p className="m-0 max-w-[21rem] font-['DM_Sans'] text-base leading-[1.6] text-[#B5B8B0]">
                Personal training at your home or preferred location in Abuja,
                Nigeria.
              </p>
            </div>

            <div
              data-reveal
              className="flex w-full flex-col p-5 mt-6 md:m-0 md:p-0"
            >
              <h1 className="m-0 w-full text-left font-['Barlow_Condensed'] text-[24px] font-extrabold leading-none text-white uppercase">
                get in touch
              </h1>

              <div className="mt-6 flex flex-col items-start gap-6">
                <a href={`tel:${PHONE}`} className="flex items-center gap-4">
                  <LuPhone
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#C1FA32]"
                  />
                  <p className="m-0 font-['DM_Sans'] text-[14px] text-white">
                    +234 901 727 5183
                  </p>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4"
                >
                  <BiLogoWhatsapp
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#C1FA32]"
                  />
                  <p className="m-0 font-['DM_Sans'] text-[14px] text-white">
                    Message on WhatsApp
                  </p>
                </a>

                <div className="flex items-center gap-4">
                  <IoLocationOutline
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#C1FA32]"
                  />
                  <p className="m-0 font-['DM_Sans'] text-[14px] text-white">
                    Abuja, Nigeria
                  </p>
                </div>
              </div>
            </div>
            <div data-reveal className="flex flex-col  px-6 py-8 md:p-0">
              <h1 className="m-0 w-full text-left font-['Barlow_Condensed'] text-[24px] font-extrabold uppercase leading-none text-white">
                follow along
              </h1>

              <div className="mt-4 flex flex-col items-start gap-4 text-left font-['DM_Sans'] text-[14px] leading-tight text-[#B5B8B0]">
                <a
                  href="https://www.instagram.com/zoe_fitnesshub?knvt=ZW5raXEwNm1pbDNp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C1FA32]"
                >
                  Instagram · @zoe_fitnesshub
                </a>

                <a
                  href="https://www.youtube.com/@CoachRufusJohn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C1FA32]"
                >
                  YouTube · @CoachRufusJohn
                </a>

                <a
                  href="https://www.tiktok.com/@rufus.john8?_r=1&_t=ZS-9CgKR4Fz7RO"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C1FA32]"
                >
                  TikTok · @rufus.john8
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full items-center justify-between border-t border-[#30332B] bg-[#111111] px-5 py-3 md:px-8 md:py-4 lg:px-[max(1.5rem,calc(50%-612px))]">
          <p className="m-0 font-['DM_Sans'] text-[14px] text-[#B5B8B0]">
            © 2026 Adebanjo Rufus.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex min-h-11 cursor-pointer items-center gap-2 text-[#B5B8B0] hover:text-[#C1FA32]"
          >
            <p className="m-0 font-['DM_Sans'] text-[14px]">Back to top</p>
            <RxArrowTopRight
              className="h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
          </button>
        </div>
      </main>
    </div>
  );
};

export default Home;
