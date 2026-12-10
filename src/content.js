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

export const hero = {
  headlineStart: "Maths, Physics and Chemistry that still make sense when the question",
  headlineEnd: "looks unfamiliar.",
  sub: "One-to-one tutoring for Form 3–4 and Grades 10–11, along Thika Road or online. Your child learns why each method works, so new kinds of question don't throw them.",
  cta: "Book a free 30-minute diagnostic",
  ctaNote: "On WhatsApp. Online, no commitment.",
  credential: "Taught by a team of three, led by Gregory, a KU Mechanical Engineering student with an A at KCSE in every subject he teaches.",
  urgency: "Form 3 now? Your child sits the 2027 KCSE, the last one under 8-4-4.",
}

export const twoWays = {
  heading: "Two ways to revise for the same exam",
  copier: {
    name: "Learning by copying",
    body: "Learn the question types from past papers and match each one to its formula. It's fast, until a question is worded differently. Then it's guesswork.",
  },
  rebuilder: {
    name: "Learning from first principles",
    body: "Learn the few facts each topic rests on and build the method from them until it's quick. When the question changes, the method still works.",
  },
  close: "The difference shows when a question looks new, and KCSE always has a few of those.",
}

export const how = {
  heading: "How it works",
  steps: [
    { title: "Find the real question", body: "Work out what kind of problem it is before reaching for a formula." },
    { title: "Go back to what's true", body: "Name the one fact the answer rests on, and rebuild the method from it." },
    { title: "Drill the routine", body: "Anything that's just a skill gets practised until it's fast, with timed papers every few weeks." },
    { title: "Explain it back", body: "Your child explains each answer in their own words. Where they stall is what we work on next." },
  ],
}

export const programmes = {
  heading: "Programmes and prices",
  capacity: "6 one-on-one places for Term 1, 2027.",
  fit: "Best for students scoring C+ or above in Maths who will put in 2 hours of their own work a week. Not for last-week cramming.",
  items: [
    {
      id: "kcse",
      name: "KCSE 2027",
      who: "Form 3 now",
      body: "One-to-one Maths, Physics and Chemistry until the exam, around the school timetable.",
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
      body: "One-to-one Core Mathematics, Physics and Chemistry, following your school's scheme of work.",
      prices: [
        { label: "Online, 60 minutes", price: "KES 1,500" },
        { label: "In person, 2 hours", price: "KES 3,000" },
      ],
      cta: "Ask about a place",
      message: "senior",
    },
  ],
}

export const diagnostic = {
  heading: "Start with a free diagnostic",
  body: "Thirty minutes online. Your child works through a few questions with a tutor, and you get a short written note: what's solid, where the reasoning breaks, and a plan. It's yours whether or not you continue.",
  student: "Are you a student? Message us yourself and add a parent to the chat.",
  sample: {
    title: "Diagnostic note",
    rows: [
      { k: "Student", v: "Form 3, Physics" },
      { k: "Solid", v: "Substitutes into formulas accurately. Working is neat and easy to follow." },
      { k: "Gap", v: "Treats the equations of motion as separate facts to memorise. Stuck when a question gives distance but not time." },
      { k: "Plan", v: "3 sessions rebuilding motion from v\u00a0=\u00a0u\u00a0+\u00a0at, then mixed past-paper questions under time." },
    ],
  },
}

// Shown inside the questions list, under "How do sessions run?".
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

export const about = {
  heading: "Who's teaching",
  lead: "Three tutors. Each one teaches only the subjects they scored an A in at KCSE.",
  // PLACEHOLDER: tutors 2 and 3 are not confirmed yet. Replace name and subjects,
  // then drop `placeholder: true`. check-content.mjs warns while any placeholder is left.
  team: [
    { name: "Gregory", subjects: "Maths, Physics, Chemistry", detail: "Founder. Mechanical Engineering, Kenyatta University." },
    { name: "Tutor name", subjects: "Subjects to confirm", detail: "Degree and university to confirm.", placeholder: true },
    { name: "Tutor name", subjects: "Subjects to confirm", detail: "Degree and university to confirm.", placeholder: true },
  ],
  story:
    "Gregory sat KCSE at a day school whose funding was cut in his final year. Only the Form Fours were left in the compound, with too few teachers to go round. With no one to copy from, he rebuilt each topic from what was true, and came out with an A in Maths, Physics and Chemistry. That's the method the whole team teaches.",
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

export const privacy = [
  "First Principles is run by Gregory Kimemiah in Nairobi, who is responsible for your data under Kenya's Data Protection Act, 2019.",
  "We only keep what booking and teaching need: names and contact details, the student's form or grade and subjects, session notes and progress updates, and the WhatsApp messages you send.",
  "For students under 18, we collect this only with a parent's or guardian's agreement, which they give by booking.",
  "Nothing is sold or shared with anyone else. Session notes are deleted within 12 months of the last session.",
  "This site sets no cookies and stores nothing on your device. If visitor counting is switched on, it uses Plausible, which counts page visits and booking-button taps without identifying anyone.",
  "To see, correct or delete your data, message or email us and it will be done within 14 days.",
]
