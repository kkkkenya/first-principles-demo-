import { how } from "../content.js"

export function How() {
  return (
    <section id="how" className="chapter py-9 sm:py-12 lg:py-16" aria-labelledby="how-h">
      <h2 id="how-h" className="wide">{how.heading}</h2>
      <ol className="wide mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
        {how.steps.map((s, i) => (
          <li key={s.title} className="flex gap-4 border-t border-rule pt-4">
            <span className="ui pt-1 text-sm font-bold text-pen">{i + 1}</span>
            <div>
              <h3 className="!text-[1.2rem]">{s.title}</h3>
              <p className="mt-1 text-ink/80">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
