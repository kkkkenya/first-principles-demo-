// Every word on the site lives here. Prices, places and dates are business decisions:
// change them here and the whole page follows. Keep it short: the page has a hard limit
// of 7 screens of scrolling (checked by scripts/check-browser.mjs).

const WA_NUMBER = "254745947704"

export const wa = (message) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`

export const messages = {
  diagnostic:
    "Hi Gregory, I'd like a free diagnostic for my child. Form/Grade: __. Subject(s): __. Online or home (area): __.",
  form3: "Hi Gregory, my child is in Form 3 (KCSE 2027). Can we book the free diagnostic for __?",
  bridge:
    "Hi Gregory, I just finished KCSE and I'm interested in the Engineering & Science Bridge. When does the next group start?",
  senior: "Hi Gregory, my child is in Grade __ on the STEM pathway and needs help with __.",
  student: "Hi Gregory, I'm a student and I'd like a free diagnostic. Can I add my parent to this chat?",
}

export const brand = {
  name: "First Principles",
  email: "gregorykimemiah@gmail.com",
  phoneDisplay: "+254 745 947 704",
  area: "anywhere along Thika Road",
}

// The h1 sits top left of the hero; the giant subject word behind it is decoration.
export const hero = {
  headlineStart: "One-to-one Maths, Physics and Chemistry",
  headlineEnd: "for Form 3–4 and Grade 10–11.",
  cta: "Book a free diagnostic",
  price: "KES 1,500",
  priceNote: "an online hour, one to one",
}

// One slide per subject. bg floods the screen; shade colours the cut-outs.
export const subjects = [
  { name: "Maths", bg: "#C7B6E6", shade: "#9a83cf", line: "Algebra, geometry and calculus, rebuilt from the few rules they rest on." },
  { name: "Physics", bg: "#9ED2BC", shade: "#5ea787", line: "Motion, forces, electricity and waves, from what you can actually measure." },
  { name: "Chemistry", bg: "#F3B49E", shade: "#d9805f", line: "Moles, bonding and reactions, worked out from the particles up." },
]

export const how = {
  kicker: "How it works",
  heading: "Four steps, for every topic.",
  steps: [
    { title: "Find the real question", body: "Work out what kind of problem it is before reaching for a formula." },
    { title: "Go back to what's true", body: "Name the one fact the answer rests on, and rebuild the method from it." },
    { title: "Drill the routine", body: "Anything that's just a skill gets practised until it's fast, with timed papers every few weeks." },
    { title: "Explain it back", body: "Your child explains each answer in their own words. Where they stall is what we work on next." },
  ],
}

export const programmes = {
  kicker: "Programmes",
  heading: "Start where your child is.",
  capacity: "6 one-on-one places for Term 1, 2027.",
  items: [
    {
      id: "kcse",
      name: "KCSE 2027",
      who: "Form 3 now",
      art: "compass",
      body: "Maths, Physics and Chemistry until the exam, around the school timetable. The 2027 KCSE is the last under 8-4-4.",
      prices: [
        { label: "Online, 60 minutes", price: "KES 1,500" },
        { label: "Monthly plan: 8 online sessions", price: "KES 11,000" },
        { label: "In person, 2 hours", price: "KES 3,000" },
      ],
      cta: "Book the free diagnostic",
      message: "form3",
    },
    {
      id: "bridge",
      name: "Engineering & Science Bridge",
      who: "Just finished KCSE",
      art: "magnet",
      body: "Calculus and mechanics before first year. Online, groups of 4 to 6, two evenings a week for 8 weeks.",
      prices: [
        { label: "Full programme", price: "KES 14,000" },
        { label: "If booked before KCSE results", price: "KES 12,000" },
      ],
      terms: "Groups run Feb–Mar, May–Jun and Jul–Aug 2027. A KES 2,000 deposit holds a seat; if the group doesn't fill to four, it comes back in full.",
      cta: "Reserve a seat",
      message: "bridge",
    },
    {
      id: "senior",
      name: "Senior School STEM",
      who: "Grade 10–11",
      art: "flask",
      body: "Core Mathematics, Physics and Chemistry, one to one, following your school's scheme of work.",
      prices: [
        { label: "Online, 60 minutes", price: "KES 1,500" },
        { label: "In person, 2 hours", price: "KES 3,000" },
      ],
      cta: "Ask about a place",
      message: "senior",
    },
  ],
}

export const about = {
  kicker: "Who's teaching",
  heading: "Three tutors. An A at KCSE in every subject they teach.",
  // PLACEHOLDER: tutors 2 and 3 are not confirmed yet. Replace name and subjects,
  // then drop `placeholder: true`. check-content.mjs warns while any placeholder is left.
  team: [
    { name: "Gregory", subjects: "Maths, Physics, Chemistry", detail: "Founder · Mechanical Engineering, Kenyatta University" },
    { name: "Tutor name", subjects: "Subjects to confirm", detail: "Photo and details to come", placeholder: true },
    { name: "Tutor name", subjects: "Subjects to confirm", detail: "Photo and details to come", placeholder: true },
  ],
}

// Shown first in the questions list.
export const safety = {
  heading: "How do sessions run?",
  items: [
    "For students under 18, a parent or guardian books and stays in the WhatsApp chat.",
    "Home sessions take place in a shared room, with an adult at home.",
    "Online sessions are on Google Meet. The parent gets the link too.",
    "A Certificate of Good Conduct is available on request.",
    "Give 24 hours' notice to move a session. Later cancellations are charged.",
    "Pay by M-Pesa, per session or at the start of a monthly plan.",
    "Every month, parents get a short written update on progress.",
  ],
}

export const faqs = [
  {
    q: "Are the tutors certified teachers?",
    a: "No. Each tutor sat KCSE recently and scored an A in every subject they teach. The free diagnostic lets you judge for yourself.",
  },
  {
    q: "Where do in-person sessions happen?",
    a: "At your home, anywhere along Thika Road. Online sessions work anywhere in Kenya.",
  },
  {
    q: "What does the monthly plan include?",
    a: "Eight 60-minute online sessions, short questions answered on WhatsApp between sessions (with the parent in the chat), and a written progress update.",
  },
]

export const diagnostic = {
  ghost: "Begin",
  heading: "Start with a free 30-minute diagnostic.",
  body: "Your child works through a few questions with a tutor. You get a short written note on what's solid, where the reasoning breaks, and a plan. It's yours whether or not you continue.",
  cta: "Book on WhatsApp",
  student: "Are you a student? Message us yourself and add a parent to the chat.",
}

export const privacy = [
  "First Principles is run by Gregory Kimemiah in Nairobi, who is responsible for your data under Kenya's Data Protection Act, 2019.",
  "We only keep what booking and teaching need: names and contact details, the student's form or grade and subjects, session notes and progress updates, and the WhatsApp messages you send.",
  "For students under 18, we collect this only with a parent's or guardian's agreement, which they give by booking.",
  "Nothing is sold or shared with anyone else. Session notes are deleted within 12 months of the last session.",
  "This site sets no cookies and stores nothing on your device. If visitor counting is switched on, it uses Plausible, which counts page visits and booking-button taps without identifying anyone.",
  "To see, correct or delete your data, message or email us and it will be done within 14 days.",
]
