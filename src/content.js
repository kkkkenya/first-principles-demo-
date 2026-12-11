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
    "Hi Gregory, I just finished KCSE and I'm interested in the University Bridge. When does the next group start?",
  senior: "Hi Gregory, my child is in Grade __ on the STEM pathway and needs help with __.",
  student: "Hi Gregory, I'm a student and I'd like a free diagnostic. Can I add my parent to this chat?",
  maths: "Hi Gregory, I'd like a free Maths diagnostic for my child. Form/Grade: __. Topic they find hardest: __.",
  physics: "Hi Gregory, I'd like a free Physics diagnostic for my child. Form/Grade: __. Topic they find hardest: __.",
  chemistry: "Hi Gregory, I'd like a free Chemistry diagnostic for my child. Form/Grade: __. Topic they find hardest: __.",
  biology: "Hi Gregory, I'd like a free Biology diagnostic for my child. Form/Grade: __. Topic they find hardest: __.",
}

export const brand = {
  name: "First Principles",
  email: "gregorykimemiah@gmail.com",
  phoneDisplay: "+254 745 947 704",
  area: "anywhere along Thika Road",
}

// The h1 sits top left of the hero; the giant subject word behind it is decoration.
export const hero = {
  headlineStart: "One-to-one Maths, Physics, Chemistry and Biology",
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
  { name: "Biology", bg: "#A9C8EC", shade: "#5f8fcb", line: "Living things as working systems, from a single cell up to the whole body." },
]

export const how = {
  kicker: "How it works",
  heading: "Four steps, for every topic.",
  steps: [
    { title: "Ask what it's really asking", body: "Before any formula, your child names the kind of problem and what the answer has to be." },
    { title: "Start from what's true", body: "Find the basic idea it rests on: a definition, a law, how the particles or cells behave." },
    { title: "Build the method from it", body: "Work the method out from that idea instead of memorising it, then practise until it's quick." },
    { title: "Explain it back", body: "Your child solves a new question and says why each step works. Where they stall is what we work on next." },
  ],
  goalLabel: "The goal",
  goal: "Faced with a question they haven't seen, your child can work out the method from first principles instead of hunting for one they memorised.",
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
      body: "Maths, Physics, Chemistry and Biology until the exam, around the school timetable. The 2027 KCSE is the last under 8-4-4.",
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
      name: "University Bridge",
      who: "Just finished KCSE",
      art: "magnet",
      body: "The maths and science first year builds on, for engineering, medicine or any science degree. Online, groups of 4 to 6, two evenings a week for 8 weeks.",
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
      body: "Core Mathematics, Physics, Chemistry and Biology, one to one, following your school's scheme of work.",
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
  heading: "Our tutors. An A at KCSE in every subject they teach.",
  // The tutor carousel loops through this list, however long it is. To add a tutor, copy
  // an entry and fill it in; to remove one, delete it. Nothing else on the site changes.
  //   name, subjects, bio (2–3 sentences), detail (one short line)
  //   photo (optional): put the image in public/tutors/ and give its file name, e.g. "jane.jpg".
  //   Without a photo the card shows the first letter of the name.
  // PLACEHOLDER: the entries with `placeholder: true` are not confirmed yet. Replace them, or
  // delete them. check-content.mjs warns while any placeholder is left.
  team: [
    {
      name: "Gregory",
      subjects: "Maths, Physics, Chemistry, Biology",
      bio: "Gregory started First Principles to teach Maths and the sciences starting from why each method works. He studies Mechanical Engineering at Kenyatta University, where the Form 3–4 maths and physics come up every week. Sessions start from what your child already knows and build up from there.",
      detail: "Founder · Mechanical Engineering, Kenyatta University",
    },
    {
      name: "Tutor name",
      subjects: "Subjects to confirm",
      bio: "A second tutor joins once confirmed. Their name, subjects and a short note will go here.",
      detail: "Photo and details to come",
      placeholder: true,
    },
    {
      name: "Tutor name",
      subjects: "Subjects to confirm",
      bio: "A third tutor joins once confirmed. Their name, subjects and a short note will go here.",
      detail: "Photo and details to come",
      placeholder: true,
    },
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
  body: "No payment and no sign-up. One WhatsApp message books it.",
  facts: ["Free", "30 minutes", "Online or at home"],
  steps: [
    { title: "Send one message", body: "It's already written. Fill in the form or grade, the subject and where you'd like to meet." },
    { title: "Meet for 30 minutes", body: "Your child works through a few questions with a tutor, online or at home." },
    { title: "Get the written note", body: "What's solid, where the reasoning breaks, and a plan. It's yours whether or not you continue." },
  ],
  more: "How the diagnostic works",
  pageTitle: "How the free diagnostic works.",
  pageLede: "Three steps from your first message to a written plan.",
  subjectsHeading: "Or start from a subject.",
  chatName: "Gregory · First Principles",
  chatLabel: "Your first message",
  cta: "Book on WhatsApp",
  student: "Are you a student? Message us yourself and add a parent to the chat.",
}

export const footer = {
  blurb: "One-to-one Maths, Physics, Chemistry and Biology for Form 3–4 and Grade 10–11.",
  top: "Back to top",
}

export const privacy = [
  "First Principles is run by Gregory Kimemiah in Nairobi, who is responsible for your data under Kenya's Data Protection Act, 2019.",
  "We only keep what booking and teaching need: names and contact details, the student's form or grade and subjects, session notes and progress updates, and the WhatsApp messages you send.",
  "For students under 18, we collect this only with a parent's or guardian's agreement, which they give by booking.",
  "Nothing is sold or shared with anyone else. Session notes are deleted within 12 months of the last session.",
  "This site sets no cookies and stores nothing on your device. If visitor counting is switched on, it uses Plausible, which counts page visits and booking-button taps without identifying anyone.",
  "To see, correct or delete your data, message or email us and it will be done within 14 days.",
]

// One page per subject (/maths/, /physics/, /chemistry/, /biology/). Topics follow the KCSE syllabus
// for Form 3 and 4; Grade 10–11 follows each school's scheme of work.
export const subjectPages = {
  Maths: {
    slug: "maths",
    title: "Maths for Form 3–4 and Grade 10–11",
    intro: "Most Maths marks are lost to a method used in the wrong place, not a gap in knowledge. We start from why each method works, so your child can tell which one a question needs.",
    topics: {
      "Form 3": ["Quadratic expressions and equations", "Approximations and errors", "Trigonometry", "Surds", "Logarithms", "Commercial arithmetic", "Circles, chords and tangents", "Matrices", "Formulae and variations", "Sequences and series", "Vectors", "Binomial expansion", "Probability", "Compound proportion", "Graphical methods"],
      "Form 4": ["Matrices and transformations", "Statistics", "Loci", "Trigonometry", "Three-dimensional geometry", "Longitudes and latitudes", "Linear programming", "Differentiation", "Area approximation", "Integration"],
    },
    stuck: [
      { title: "Word problems", body: "The method is one they know. The trouble is seeing it under the story. We practise turning sentences into a sketch first." },
      { title: "Trigonometry and 3D", body: "Most errors come from the wrong triangle. We draw it, name the sides, and only then pick the rule." },
      { title: "Calculus", body: "Differentiation and integration taught as rules feel random. Taught as rate and area, they hang together." },
    ],
  },
  Physics: {
    slug: "physics",
    title: "Physics for Form 3–4 and Grade 10–11",
    intro: "Physics is a short list of ideas used again and again. We start from what you can measure, so a question about a lift, a lens or a circuit comes back to the same few laws.",
    topics: {
      "Form 3": ["Linear motion", "Refraction of light", "Newton's laws of motion", "Work, energy, power and machines", "Current electricity", "Waves", "Electrostatics", "Heating effect of a current", "Quantity of heat", "Gas laws"],
      "Form 4": ["Thin lenses", "Uniform circular motion", "Floating and sinking", "Electromagnetic spectrum", "Electromagnetic induction", "Mains electricity", "Cathode rays", "X-rays", "Photoelectric effect", "Radioactivity", "Electronics"],
    },
    stuck: [
      { title: "Motion and forces", body: "Graphs, equations and Newton's laws often get learnt as three topics. We treat them as one story about how things move." },
      { title: "Electricity", body: "Circuits make sense once current, voltage and resistance mean something physical. We build that picture before the calculations." },
      { title: "Practicals", body: "Paper 3 rewards careful readings, tables and graphs. We practise the routine until it runs on its own." },
    ],
  },
  Chemistry: {
    slug: "chemistry",
    title: "Chemistry for Form 3–4 and Grade 10–11",
    intro: "Chemistry feels like memorising until you see the particles. We work up from atoms and bonds, so reactions, moles and the organic families follow patterns instead of lists.",
    topics: {
      "Form 3": ["Gas laws", "The mole", "Organic chemistry I", "Nitrogen and its compounds", "Sulphur and its compounds", "Chlorine and its compounds"],
      "Form 4": ["Acids, bases and salts", "Energy changes in reactions", "Reaction rates and equilibrium", "Electrochemistry", "Metals", "Organic chemistry II", "Radioactivity"],
    },
    stuck: [
      { title: "The mole", body: "Almost every calculation leans on it. We make it a counting idea first, so the steps stop feeling like a recipe." },
      { title: "Organic chemistry", body: "Names and reactions follow a handful of rules. Learn the rules, and the families sort themselves out." },
      { title: "Qualitative analysis", body: "Paper 3 tests reasoning from observations. We practise saying what each result rules in and out." },
    ],
  },
  Biology: {
    slug: "biology",
    title: "Biology for Form 3–4 and Grade 10–11",
    intro: "Biology looks like a long list of facts until you ask what each part is for. We start from how cells and systems work, so structures, processes and diagrams explain each other.",
    topics: {
      "Form 3": ["Classification II", "Ecology", "Reproduction in plants and animals"],
      "Form 4": ["Genetics", "Evolution", "Reception, response and co-ordination", "Support and movement in plants and animals"],
    },
    stuck: [
      { title: "Genetics", body: "Crosses and ratios follow from how chromosomes separate. We draw each cross out until the ratios stop being guesses." },
      { title: "Long processes", body: "Reproduction and co-ordination are chains of causes. We learn each step as the reason for the next, not as a list." },
      { title: "Practicals", body: "Paper 3 asks you to reason from specimens and photographs. We practise linking each structure to what it does." },
    ],
  },
}
