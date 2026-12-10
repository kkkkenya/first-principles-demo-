// Every word on the site lives here. Prices, places and dates are business decisions:
// change them here and the whole page follows.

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
  proof: "Going down from 2^3 = 8 to 2^2 = 4 to 2^1 = 2, each step divides by 2. One more step gives 2^0 = 2 ÷ 2 = 1.",
  notes: ["Most students memorise this rule. Few can say why it's true.", "Keep going and 2^-1 = ½ falls out too. No new rule needed."],
  sub: "One-to-one tutoring for Form 3–4, and for the STEM pathway in Grades 10–11. In person along Thika Road, or online. Your child learns why each method works, so an unfamiliar question doesn't throw them.",
  cta: "Book a free 30-minute diagnostic",
  ctaNote: "On WhatsApp. Online, no commitment.",
  credential: "Taught by a team of three, led by Gregory, a KU Mechanical Engineering student with an A at KCSE in every subject he teaches.",
  urgency: "Form 3 now? Your child sits the 2027 KCSE, the last one under 8-4-4.",
}

// Every equation on the page, in TeX. scripts/build-math.mjs typesets them at build time,
// so the browser gets finished HTML and never downloads a maths library.
export const tex = {
  hero: String.raw`2^0 = 1`,
  solve: String.raw`mgh = \tfrac{1}{2}mv^2 \;\Longrightarrow\; v = \sqrt{2gh} = \sqrt{36} = 6\ \text{m/s}`,
}

export const twoWays = {
  heading: "Two ways to revise for the same exam",
  copier: {
    name: "Learning by copying",
    body: "Learn the question types from past papers. Match each one to the formula that went with it. It's fast, until a question is worded differently. Then it's guesswork.",
  },
  rebuilder: {
    name: "Learning from first principles",
    body: "Learn the few facts each topic rests on. Build the method from them, again and again, until it's quick. When the question changes, the method still works.",
  },
  close: "The difference shows when a question looks new. ==KCSE always has a few of those.==",
}

export const lithium = {
  heading: "Where the basics lead",
  lead: "Most inventions you use started with a school topic someone understood properly. Here is one, from KCSE Chemistry to the phone in your hand.",
  steps: [
    {
      label: "The syllabus",
      body: "Lithium, sodium and potassium each have one outer electron, and each gives it up easily. That's why they sit together in Group 1.",
    },
    {
      label: "The question",
      body: "A battery works by moving electrons. Which metal carries the most charge for its weight? Each atom gives one electron, so the lightest atom wins: a gram of lithium carries over three times the charge of a gram of sodium.",
    },
    {
      label: "The invention",
      body: "Lithium batteries. They power almost every phone and electric car, and their inventors won the 2019 Nobel Prize in Chemistry.",
    },
  ],
  close: "Nothing in that chain goes beyond KCSE Chemistry. ==It took understanding the topic, not memorising it.==",
}

export const method = {
  heading: "How a session works",
  lead: "Four moves, the same every time. Here they are on one Physics question.",
  question: "A trolley is released from rest at the top of a smooth ramp 1.8 m high. Find its speed at the bottom. (g = 10 m/s²)",
  steps: [
    {
      title: "Find what's actually being asked",
      body: "Before any formula: what kind of problem is this? There's no friction and no time given.",
      work: "No time, no friction → this is an energy question, not a motion one.",
    },
    {
      title: "Strip it to what's true",
      body: "Name the one fact the whole answer rests on: energy is conserved.",
    },
    {
      title: "Rebuild the method",
      body: "Build the working from that fact, so nothing has to be remembered.",
      work: "Mass cancels, which is why they didn't give it.",
      tex: "solve",
    },
    {
      title: "Teach it back",
      body: "Your child explains the answer back in their own words. Where they stall shows what to work on next.",
    },
  ],
}

export const ladder = {
  heading: "Ask why until you reach something true",
  lead: "When an answer doesn't make sense, we keep asking why until we hit a fact nobody has to borrow. Then we build back up.",
  rungs: [
    "Sugar dissolves faster in hot tea.",
    "Why? The water particles are moving faster.",
    "Why? Heating gives the particles more kinetic energy.",
    "Why? Temperature measures the average kinetic energy of the particles.",
  ],
  bedrock: "That's a definition. ==There's nothing below it to borrow,== and everything above it can now be rebuilt.",
}

export const deriveDrill = {
  heading: "We don't derive everything. That would be slow.",
  lead: "Exams are timed. So the few ideas everything rests on get rebuilt slowly and properly, once. Everything routine gets drilled until it's fast.",
  derive: {
    name: "Rebuilt once, properly",
    items: [
      "Equations of motion",
      "The mole and reacting masses",
      "Gradient as a rate of change",
      "Conservation of energy",
      "Laws of indices and logarithms",
      "Current, voltage and resistance",
    ],
  },
  drill: {
    name: "Drilled until fast",
    items: [
      "Unit conversions and standard form",
      "Titration and molar calculation layouts",
      "Factorising and completing the square",
      "Reading graphs and significant figures",
      "A full paper under the clock every few weeks",
    ],
  },
}

export const programmes = {
  heading: "Programmes and prices",
  capacity: "6 one-on-one places for Term 1, 2027.",
  fit: "It fits students scoring C+ or above in Maths who will put in 2 hours of their own work a week. It's not for last-week cramming. If your child needs help to pass, we'll point you to someone better suited.",
  items: [
    {
      id: "kcse",
      name: "KCSE 2027",
      who: "Form 3 now",
      body: "The final 8-4-4 KCSE. One-to-one Maths, Physics and Chemistry from now until the exam, planned around the school timetable.",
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
      body: "Arrive at university already fluent in the two things first year leans on hardest: calculus, built up from rates of change, and mechanics. Online, groups of 4 to 6, two evenings a week for 8 weeks.",
      prices: [
        { label: "Full programme", price: "KES 14,000" },
        { label: "If booked before KCSE results", price: "KES 12,000" },
      ],
      terms: "Groups run Feb–Mar, May–Jun and Jul–Aug 2027. A KES 2,000 deposit holds a seat. A group runs once four students have booked; if it doesn't run, the deposit comes back in full.",
      cta: "Reserve a seat",
      message: "bridge",
    },
    {
      id: "senior",
      name: "Senior School STEM",
      who: "Grade 10–11",
      body: "The new senior school curriculum assesses applying ideas, not recalling them. That's exactly what this method trains. Core Mathematics, Physics and Chemistry, one to one.",
      prices: [
        { label: "Online, 60 minutes", price: "KES 1,500" },
        { label: "In person, 2 hours", price: "KES 3,000" },
      ],
      terms: "Limited places.",
      cta: "Ask about a place",
      message: "senior",
    },
  ],
}

export const diagnostic = {
  heading: "What the free diagnostic gives you",
  body: "Thirty minutes online. Your child works through a few questions with a tutor while thinking out loud. Afterwards you get a short written note: what's solid, where the reasoning breaks, and a plan. ==It's yours to keep whether or not you continue.==",
  sample: {
    title: "Diagnostic note",
    rows: [
      { k: "Student", v: "Form 3, Physics" },
      { k: "Solid", v: "Substitutes into formulas accurately. Working is neat and easy to follow." },
      { k: "Gap", v: "Treats the four equations of motion as separate facts to memorise. Stuck when a question gives distance but not time." },
      { k: "Plan", v: "3 sessions rebuilding motion from v = u + at, then mixed past-paper questions under time." },
      { k: "Next check", v: "In 4 weeks." },
    ],
  },
}

export const safety = {
  heading: "How sessions run",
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
  // PLACEHOLDER: tutors 2 and 3 are not confirmed yet. Replace name, subjects and detail,
  // then drop `placeholder: true`. check-content.mjs warns while any placeholder is left.
  team: [
    {
      name: "Gregory",
      subjects: "Maths, Physics, Chemistry",
      detail: "Founder. Mechanical Engineering, Kenyatta University. A- at KCSE, with an A in all three subjects.",
    },
    { name: "Tutor name", subjects: "Subjects to confirm", detail: "Degree and university to confirm.", placeholder: true },
    { name: "Tutor name", subjects: "Subjects to confirm", detail: "Degree and university to confirm.", placeholder: true },
  ],
  story:
    "Gregory sat KCSE at a day school whose funding was cut in his final year. Only the Form Fours were left in the compound, with too few teachers to go round. With no one to copy from, ==he rebuilt each topic from what was true,== and came out with an A in Maths, Physics and Chemistry. That's the method the whole team teaches.",
}

export const faqs = [
  {
    q: "Will this slow down exam preparation?",
    a: "No. Only the core ideas get rebuilt from scratch, and only once. Everything routine is drilled for speed, and full papers are done under time every few weeks.",
  },
  {
    q: "Are the tutors certified teachers?",
    a: "No. Certification trains people to deliver a syllabus. This is coaching a student to reason through it. Every tutor sat KCSE recently, scored an A in each subject they teach, and studies a degree that runs on this method. The free diagnostic lets you judge for yourself.",
  },
  {
    q: "Where do in-person sessions happen?",
    a: "At your home, anywhere along Thika Road, in a shared room with an adult at home. Online sessions work anywhere in Kenya.",
  },
  {
    q: "What does the monthly plan include?",
    a: "Eight 60-minute online sessions, short questions answered on WhatsApp between sessions (with the parent in the chat), and a written progress update at the end of the month.",
  },
  {
    q: "Do you follow the CBC senior school syllabus?",
    a: "Yes, for Core Mathematics, Physics and Chemistry in Grades 10 and 11. Share your school's scheme of work and sessions follow it.",
  },
  {
    q: "What if my child misses a session?",
    a: "Give 24 hours' notice and we move it. With less notice, the session is charged.",
  },
]

export const finalCta = {
  heading: "Start with the free diagnostic",
  body: "30 minutes online. You get a written note of the gaps and a plan, whether or not you continue.",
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
