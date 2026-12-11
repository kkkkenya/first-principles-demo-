import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.jsx"
import SubjectPage from "./components/SubjectPage.jsx"
import BookPage from "./components/BookPage.jsx"
import { subjectPages } from "./content.js"
import { initAnalytics } from "./lib/analytics.js"

initAnalytics()
// /maths/, /physics/, /chemistry/ and /book/ are their own HTML files; they all start here.
const slug = location.pathname.split("/").filter(Boolean).pop()
const page = Object.keys(subjectPages).find((k) => subjectPages[k].slug === slug)
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {page ? <SubjectPage name={page} /> : slug === "book" ? <BookPage /> : <App />}
  </StrictMode>
)
