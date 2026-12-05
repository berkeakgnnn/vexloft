import Image from "next/image";
import {
  cast, channel, colors, covers, extraSections, extras, hand, host, rules, sets,
  type Img,
} from "./content";

const INK = "#1B1230";
const F_DISPLAY = "var(--font-lilita), 'Arial Rounded MT Bold', system-ui, sans-serif";

function Pic({ img, className = "", sizes = "(min-width:1024px) 960px, 100vw", priority = false }: { img: Img; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <Image
      src={img.src} width={img.w} height={img.h} alt={img.alt} sizes={sizes}
      loading={priority ? undefined : "lazy"} priority={priority}
      className={`h-auto w-full rounded-[28px] border-[3px] border-[#1B1230] bg-[#FFF3DF] shadow-[0_6px_0_#1B1230] ${className}`}
    />
  );
}

function Section({ id, eyebrow, title, children, tone = "paper" }: { id: string; eyebrow: string; title: string; children: React.ReactNode; tone?: "paper" | "sky" | "sun" | "teal" }) {
  const bg = { paper: "#FFF8EE", sky: "#D9F1FC", sun: "#FFEFC2", teal: "#CDEFEA" }[tone];
  return (
    <section id={id} style={{ background: bg }} className="border-t-[3px] border-[#1B1230]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
        <p className="mb-1 text-sm font-extrabold uppercase tracking-widest text-[#7C3AED]">{eyebrow}</p>
        <h2 style={{ fontFamily: F_DISPLAY }} className="mb-6 text-4xl leading-none sm:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Ident({ label, value }: { label: string; value: string }) {
  return (
    <p className="mt-2 break-all text-[12px] leading-snug">
      <span className="mr-2 rounded-full bg-[#1B1230] px-2 py-0.5 font-sans text-[10px] font-extrabold uppercase tracking-wider text-[#FFF3DF]">kimlik</span>
      <span className="font-sans text-[11px] font-bold opacity-70">{label}: </span>
      <code className="select-all font-mono text-[12px]">{value}</code>
    </p>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-[28px] border-[3px] border-[#1B1230] bg-white p-5 shadow-[0_5px_0_#1B1230] ${className}`}>{children}</div>;
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3"><span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF6B4A]" /><span>{t}</span></li>
      ))}
    </ul>
  );
}

export default function WhyleyPage() {
  return (
    <main style={{ fontFamily: "var(--font-nunito), 'Arial Rounded MT Bold', system-ui, sans-serif", color: INK, background: "#FFF8EE" }} className="min-h-screen overflow-x-hidden text-base font-medium leading-relaxed">
      {/* 1. Kanal */}
      <header style={{ background: "#3FB8F0" }}>
        <div className="mx-auto max-w-5xl px-4 pb-12 pt-8 sm:px-6">
          <Pic img={channel.banner} priority sizes="(min-width:1024px) 960px, 100vw" />
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
            <Image src={channel.avatar.src} width={channel.avatar.w} height={channel.avatar.h} alt={channel.avatar.alt} sizes="160px" className="h-32 w-32 shrink-0 rounded-full border-[3px] border-[#1B1230] shadow-[0_5px_0_#1B1230] sm:h-40 sm:w-40" priority />
            <div>
              <p className="text-sm font-extrabold uppercase tracking-widest">Vexloft Studio · kanal referansı</p>
              <h1 style={{ fontFamily: F_DISPLAY }} className="text-6xl leading-none sm:text-7xl">{channel.name}</h1>
              <p className="mt-2 text-xl font-extrabold">{channel.slogan}</p>
              <a href={channel.url} className="mt-2 inline-block font-extrabold underline decoration-[#FF4A1C] decoration-4 underline-offset-4" rel="noopener noreferrer" target="_blank">{channel.handle}</a>
            </div>
          </div>
          <p className="mt-8 max-w-3xl">{channel.intro}</p>
          <p className="mt-3 max-w-3xl rounded-[20px] border-[3px] border-[#1B1230] bg-[#FFF3DF] p-4 font-bold">{channel.showInOneLine}</p>
          <nav aria-label="Bölümler" className="mt-6 flex flex-wrap gap-2 text-sm font-extrabold">
            {[["whyley","Whyley"],["el","El"],["kadro","Kadro"],["figuranlar","Figüranlar"],["setler","Setler"],["renkler","Renkler ve yazı"],["kapak","Kapak"],["kurallar","Kurallar"],["senaryo","Senaryo hattı"]].map(([id,l]) => (
              <a key={id} href={`#${id}`} className="rounded-full border-2 border-[#1B1230] bg-[#FFF3DF] px-3 py-1">{l}</a>
            ))}
          </nav>
        </div>
      </header>

      {/* 2. Whyley */}
      <Section id="whyley" eyebrow={host.role} title={host.name} tone="sun">
        <p className="mb-8 max-w-3xl text-lg font-bold">{host.lead}</p>
        <div className="grid gap-8 md:grid-cols-[minmax(0,260px)_1fr]">
          <div><Pic img={host.front} sizes="(min-width:768px) 260px, 100vw" className="mx-auto max-w-[300px]" /></div>
          <div className="space-y-4">
            {host.facts.map((f) => (
              <div key={f.label}><h3 className="font-extrabold text-[#7C3AED]">{f.label}</h3><p>{f.text}</p></div>
            ))}
            {host.ids.map((i) => <Ident key={i.label} {...i} />)}
            <p style={{ fontFamily: F_DISPLAY }} className="inline-block rotate-[-2deg] rounded-[20px] border-[3px] border-[#1B1230] bg-[#7C3AED] px-5 py-2 text-3xl text-[#FFF3DF] shadow-[0_5px_0_#1B1230]">{host.signOff}</p>
            <p>{host.signOffNote}</p>
          </div>
        </div>
        <div className="mt-10"><Pic img={host.sheet} /></div>
      </Section>

      {/* 3. El */}
      <Section id="el" eyebrow={hand.role} title={hand.name} tone="paper">
        <p className="mb-6 max-w-3xl text-lg font-bold">{hand.lead}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {hand.moments.map((m) => (<Card key={m.label}><h3 className="font-extrabold text-[#FF6B4A]">{m.label}</h3><p>{m.text}</p></Card>))}
        </div>
      </Section>

      {/* 4. Kadro */}
      <Section id="kadro" eyebrow="Tekrar eden karakterler" title="Kadro" tone="teal">
        <p className="max-w-3xl">{cast.lead}</p>
        <p className="mt-3 max-w-3xl font-bold">{cast.heights}</p>
        <div className="mt-10 space-y-12">
          {cast.members.map((m) => (
            <article key={m.name}>
              <h3 style={{ fontFamily: F_DISPLAY }} className="text-4xl leading-none">{m.name} <span className="font-sans text-lg font-extrabold text-[#7C3AED]">· {m.role} · {m.height}</span></h3>
              <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
                <Card>
                  <dl className="space-y-3">
                    <div><dt className="font-extrabold text-[#7C3AED]">Görünüş</dt><dd>{m.look}</dd></div>
                    <div><dt className="font-extrabold text-[#7C3AED]">Rolü</dt><dd>{m.role2}</dd></div>
                    <div><dt className="font-extrabold text-[#7C3AED]">İmza hareket</dt><dd>{m.move}</dd></div>
                    <div><dt className="font-extrabold text-[#7C3AED]">Ses</dt><dd>{m.voice}</dd></div>
                    <div><dt className="font-extrabold text-[#7C3AED]">Mor detay</dt><dd>{m.violet}</dd></div>
                    {m.note && <div><dt className="font-extrabold text-[#7C3AED]">Not</dt><dd>{m.note}</dd></div>}
                  </dl>
                  <Ident label="Higgsfield iş kimliği (ön görünüm)" value={m.jobId} />
                  {m.voiceId && <Ident label="ElevenLabs ses kimliği" value={m.voiceId} />}
                </Card>
                <Pic img={m.sheet} sizes="(min-width:1024px) 540px, 100vw" />
              </div>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-3xl">{cast.sheetNote}</p>
        <div className="mx-auto mt-6 max-w-sm"><Pic img={cast.group} sizes="384px" /></div>
      </Section>

      {/* 5. Figüranlar */}
      <Section id="figuranlar" eyebrow="Arka plandaki insanlar" title="Figüranlar (14)" tone="sky">
        <p className="mb-6 max-w-3xl">{extras.lead}</p>
        <Pic img={extras.sheet} />
        <ol className="mt-8 grid gap-3 sm:grid-cols-2">
          {extras.list.map(([n, name, look, id]) => (
            <li key={n}><Card className="h-full !p-4">
              <p className="font-extrabold"><span style={{ fontFamily: F_DISPLAY }} className="mr-2 text-[#FF6B4A]">{n}</span>{name}</p>
              <p className="text-[15px]">{look}</p>
              <Ident label="iş kimliği" value={id} />
            </Card></li>
          ))}
        </ol>
        <h3 style={{ fontFamily: F_DISPLAY }} className="mb-4 mt-10 text-3xl">{extras.rulesTitle}</h3>
        <List items={extras.rules} />
      </Section>

      {/* 6. Setler */}
      <Section id="setler" eyebrow="Karar · 5 Aralık 2026" title="Setler" tone="paper">
        <p className="max-w-3xl text-lg font-bold">{sets.lead}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {sets.decision.map((d) => (<Card key={d.label}><h3 className="font-extrabold text-[#FF6B4A]">{d.label}</h3><p>{d.text}</p></Card>))}
        </div>
        <p className="mt-4 max-w-3xl font-bold">{sets.reason}</p>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {sets.examples.map((e) => (
            <figure key={e.tag}>
              <Pic img={e.img} sizes="(min-width:640px) 300px, 100vw" className="mx-auto max-w-[320px]" />
              <figcaption className="mt-3 text-center font-extrabold"><span style={{ fontFamily: F_DISPLAY }} className="mr-2 text-2xl text-[#7C3AED]">{e.tag}</span>{e.title}<br /><span className="text-sm font-bold opacity-70">{e.note}</span></figcaption>
            </figure>
          ))}
        </div>
        <h3 style={{ fontFamily: F_DISPLAY }} className="mb-4 mt-10 text-3xl">Arka plan ve özne</h3>
        <List items={sets.backdropRules} />
      </Section>

      {/* 7. Renkler */}
      <Section id="renkler" eyebrow="Marka" title="Renkler ve yazı" tone="sun">
        <p className="mb-6 max-w-3xl">{colors.lead}</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {colors.tokens.map(([name, hex, use]) => (
            <li key={name} className="flex gap-4 rounded-[20px] border-[3px] border-[#1B1230] bg-white p-3">
              <span aria-hidden style={{ background: hex }} className="h-16 w-16 shrink-0 rounded-[16px] border-[3px] border-[#1B1230]" />
              <div className="min-w-0"><p className="font-extrabold">{name} <code className="font-mono text-xs font-bold opacity-70">{hex}</code></p><p className="text-sm leading-snug">{use}</p></div>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {colors.fonts.map((f) => (
            <Card key={f.name}>
              <p className="text-sm font-extrabold uppercase tracking-widest text-[#7C3AED]">{f.role}</p>
              <p className="text-2xl font-extrabold">{f.name}</p>
              <p style={{ fontFamily: f.css, fontWeight: f.name === "Nunito" ? 900 : 400 }} className="my-3 break-words rounded-[16px] bg-[#3FB8F0] p-4 text-3xl text-[#FFF3DF] [text-shadow:2px_2px_0_#1B1230,-2px_-2px_0_#1B1230,2px_-2px_0_#1B1230,-2px_2px_0_#1B1230]">{f.sample}</p>
              <p>{f.usage}</p>
            </Card>
          ))}
        </div>
        <h3 style={{ fontFamily: F_DISPLAY }} className="mb-4 mt-10 text-3xl">{colors.screenTitle}</h3>
        <List items={colors.screenRules} />
      </Section>

      {/* Kapak */}
      <Section id="kapak" eyebrow="Thumbnail" title="Kapak (thumbnail)" tone="sun">
        <p className="mb-6 max-w-3xl">{covers.lead}</p>
        <div className="grid grid-cols-2 gap-4 sm:gap-8">
          {covers.examples.map((e) => (
            <figure key={e.tag} className="mx-auto w-full max-w-[360px]">
              <Pic img={e.img} sizes="(min-width:640px) 360px, 50vw" />
              <figcaption className="mt-3 text-center text-sm font-extrabold sm:text-base"><span style={{ fontFamily: F_DISPLAY }} className="mr-1 text-xl text-[#7C3AED]">{e.tag} ·</span>{e.title}<br /><span className="font-bold opacity-70">({e.note})</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8"><List items={covers.rules} /></div>
        <figure className="mt-8 mx-auto max-w-2xl"><Pic img={covers.check} sizes="(min-width:768px) 672px, 100vw" /><figcaption className="mt-3 text-center text-sm font-bold">{covers.checkNote}</figcaption></figure>
      </Section>

      {/* 8. Kurallar */}
      <Section id="kurallar" eyebrow="Bölüm yapısı ve kurallar" title="Kurallar" tone="paper">
        <h3 style={{ fontFamily: F_DISPLAY }} className="mb-4 text-3xl">{rules.structureTitle}</h3>
        <ol className="space-y-3">
          {rules.structure.map((t, i) => (
            <li key={t} className="flex gap-3"><span style={{ fontFamily: F_DISPLAY }} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-[#FFF3DF]">{i + 1}</span><span>{t}</span></li>
          ))}
        </ol>
        <h3 style={{ fontFamily: F_DISPLAY }} className="mb-4 mt-10 text-3xl">{rules.contentTitle}</h3>
        <List items={rules.content} />
        <Card className="mt-6">
          <p className="font-extrabold text-[#7C3AED]">{rules.example.title}</p>
          {rules.example.lines.map((l) => <p key={l} lang="en" className="font-bold">“{l}”</p>)}
        </Card>
        <h3 style={{ fontFamily: F_DISPLAY }} className="mb-4 mt-10 text-3xl">{rules.soundTitle}</h3>
        <List items={rules.sound} />
        <h3 style={{ fontFamily: F_DISPLAY }} className="mb-4 mt-10 text-3xl">{rules.frameTitle}</h3>
        <List items={rules.frame} />
      </Section>

      {/* Sonraki oturumlarda eklenen bölümler (content.ts → extraSections) */}
      {extraSections.map((s) => (
        <Section key={s.id} id={s.id} eyebrow={s.eyebrow} title={s.title} tone="sky">
          {s.intro && <p className="mb-6 max-w-3xl">{s.intro}</p>}
          <div className="space-y-10">
            {s.blocks.map((b) => (
              <div key={b.heading}>
                <h3 style={{ fontFamily: F_DISPLAY }} className="mb-3 text-3xl">{b.heading}</h3>
                {b.kind === "text" && <p className="max-w-3xl">{b.text}</p>}
                {b.kind === "list" && <List items={b.items} />}
                {b.kind === "ordered" && (
                  <ol className="space-y-3">
                    {b.items.map((t, i) => (
                      <li key={t} className="flex gap-3"><span style={{ fontFamily: F_DISPLAY }} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-[#FFF3DF]">{i + 1}</span><span>{t}</span></li>
                    ))}
                  </ol>
                )}
                {b.kind === "table" && (
                  <>
                    <div className="overflow-x-auto rounded-[20px] border-[3px] border-[#1B1230] bg-white">
                      <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                        <thead><tr className="bg-[#1B1230] text-[#FFF3DF]">{b.head.map((h) => <th key={h} className="px-3 py-2 font-extrabold">{h}</th>)}</tr></thead>
                        <tbody>
                          {b.rows.map((r) => (
                            <tr key={r[0]} className="border-t-2 border-[#1B1230]/15 align-top">
                              {r.map((c, i) => <td key={i} className={`px-3 py-2 ${i === 0 ? "font-extrabold" : ""}`}>{c}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {b.note && <p className="mt-3 max-w-3xl">{b.note}</p>}
                  </>
                )}
              </div>
            ))}
          </div>
        </Section>
      ))}

      <footer style={{ background: INK, color: "#FFF3DF" }} className="px-4 py-8 text-center text-sm font-bold">
        Whyley · Vexloft Studio · iç referans sayfası
      </footer>
    </main>
  );
}
