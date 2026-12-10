import { how, twoWays } from "../content.js"

export function TwoWays() {
  return (
    <section className="chapter py-9 sm:py-12 lg:py-16" aria-labelledby="two-h">
      <h2 id="two-h" className="wide max-w-[36rem]">{twoWays.heading}</h2>
      <div className="wide mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="border-t border-rule pt-4">
          <h3 className="!text-[1.2rem] text-muted line-through decoration-pen decoration-2">{twoWays.copier.name}</h3>
          <p className="mt-2 text-ink/75">{twoWays.copier.body}</p>
        </div>
        <div className="border-t-2 border-ink pt-4">
          <h3 className="!text-[1.2rem]">{twoWays.rebuilder.name}</h3>
          <p className="mt-2 text-ink/85">{twoWays.rebuilder.body}</p>
        </div>
      </div>
      <p className="wide mt-8 max-w-[40rem] text-[1.2rem] leading-snug">{twoWays.close}</p>
    </section>
  )
}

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
