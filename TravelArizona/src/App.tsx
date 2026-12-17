import { useRef, useState } from 'react'

const media = `${import.meta.env.BASE_URL}media/`

const sources = [
  { type: 'Music', title: 'Motivational Folk', author: 'AudioCoffee', publisher: 'AudioCoffee.net', date: 'n.d. · Accessed December 8, 2026', url: 'https://www.audiocoffee.net/featured-tracks-2' },
  { type: 'Graphic', title: 'Arizona Map Black | State Border | United States America | Transparent Isolation | Variations', author: 'endstern', publisher: 'Adobe Stock', date: 'n.d. · Accessed December 8, 2026', url: 'https://stock.adobe.com/search/images?k=Arizona&search_type=usertyped&asset_id=338775022' },
  { type: 'Footage', title: "Experience breathtaking aerial views of the Grand Canyon's majestic rock formations", author: 'ArtHouseStudio', publisher: 'Pexels', date: 'June 21, 2021', url: 'https://www.pexels.com/video/aerial-footage-of-the-beautiful-rock-formations-8493384/' },
  { type: 'Footage', title: 'Aerial view of a lone cactus in the arid Arizona desert landscape', author: 'thomas downs', publisher: 'Pexels', date: 'March 19, 2021', url: 'https://www.pexels.com/video/aerial-shot-of-a-desert-7188464/' },
  { type: 'Footage', title: 'Stunning aerial view of Phoenix cityscape during sunrise, showcasing iconic buildings', author: 'City Xscape', publisher: 'Pexels', date: 'January 5, 2022', url: 'https://www.pexels.com/video/view-on-phoenix-in-arizona-10752586/' },
  { type: 'Footage', title: 'A stunning aerial view showcasing the vibrant mural and urban cityscape in downtown Phoenix', author: 'Aaron Moya', publisher: 'Pexels', date: 'April 8, 2023', url: 'https://www.pexels.com/video/building-mural-downtown-phoenix-16285870/' },
  { type: 'Footage', title: 'Explore the natural beauty of Papago Park showcasing iconic landscapes', author: 'Sergey Rudakov', publisher: 'Pexels', date: 'November 8, 2020', url: 'https://www.pexels.com/video/time-lapse-video-of-papago-park-6008832/' },
]

function Mark() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="size-9 shrink-0 text-rust">
      <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5 25h30M8 30h24M13 34h14M12 24a8 8 0 0 1 16 0M20 7v5M11 10l3 4M29 10l-3 4M6 17l5 2M34 17l-5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function Icon({ name, className = 'size-4' }: { name: 'play' | 'external' | 'up'; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
      {name === 'play' ? <path d="M8 4.8v14.4a.8.8 0 0 0 1.2.7l11-7.2a.8.8 0 0 0 0-1.4l-11-7.2a.8.8 0 0 0-1.2.7Z" fill="currentColor" /> : (
        <path d={name === 'external' ? 'M6 18 18 6M8 6h10v10' : 'M12 20V4m-6 6 6-6 6 6'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  )
}

function Film({ video, started, failed, start, onError }: {
  video: React.RefObject<HTMLVideoElement | null>; started: boolean; failed: boolean; start: () => void; onError: () => void
}) {
  const [posterFailed, setPosterFailed] = useState(false)

  return (
    <figure id="film" className="min-w-0 scroll-mt-8">
      <div className="relative isolate aspect-video overflow-hidden rounded-sm bg-[#302019] shadow-[0_16px_35px_-22px_#542a18]">
        <video ref={video} controls={started && !failed} playsInline preload="none" aria-label="Travel Arizona, a 30-second commercial" tabIndex={started && !failed ? 0 : -1} onError={onError} className={`absolute inset-0 h-full w-full bg-black ${started && !failed ? '' : 'invisible'}`}>
          <source src={`${media}az-spot.mp4`} type="video/mp4" />
          <track kind="captions" src={`${media}az-spot.vtt`} srcLang="en" label="English" />
        </video>
        {!started && !failed && (
          <>
            {!posterFailed && <img src={`${media}monument-valley.webp`} onError={() => setPosterFailed(true)} fetchPriority="high" alt="" className="absolute inset-0 h-full w-full object-cover" />}
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-transparent to-black/20" />
            <button type="button" onClick={start} aria-label="Play the Travel Arizona film" className="absolute top-1/2 left-1/2 grid size-18 -translate-1/2 cursor-pointer place-items-center rounded-full border border-white/75 bg-[#fff8eb] text-ink shadow-xl transition hover:bg-white sm:size-20">
              <Icon name="play" className="size-8" />
            </button>
            <span className="absolute right-4 bottom-4 rounded-sm bg-black/80 px-2.5 py-1 font-mono text-xs font-medium tracking-wide text-white sm:right-5 sm:bottom-5">00:30</span>
            <span className="absolute bottom-4 left-4 text-sm font-medium text-white sm:bottom-5 sm:left-5">{posterFailed ? 'Travel Arizona' : 'Monument Valley'}</span>
          </>
        )}
        {failed && (
          <div role="status" className="absolute inset-0 grid place-content-center gap-2 p-4 text-center text-white">
            <p>The film couldn’t play in this browser.</p>
            <a className="inline-flex min-h-11 items-center justify-center underline underline-offset-4" href={`${media}az-spot.mp4`} download>Download the MP4</a>
          </div>
        )}
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 pt-4 text-sm text-muted">
        <span className="flex items-center gap-2.5 font-bold tracking-[0.1em] uppercase"><span aria-hidden="true" className="size-2 rounded-full bg-rust" /> The commercial</span>
        <span>A film by Thomas Thomas</span>
      </figcaption>
    </figure>
  )
}

export default function App() {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  function start() {
    if (!video.current || failed) return
    setStarted(true)
    video.current.play().catch((error: DOMException) => {
      if (error.name === 'NotSupportedError') setFailed(true)
    })
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() => {
      video.current?.focus({ preventScroll: true })
      document.getElementById('film')?.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'instant' : 'smooth' })
    })
  }

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex min-h-[76px] max-w-[1328px] flex-wrap items-center justify-between gap-x-5 px-5 sm:px-9 lg:px-14">
          <a href="#top" className="inline-flex min-h-11 items-center gap-3 font-display text-[25px] leading-none font-bold tracking-[0.035em] uppercase">
            <Mark /> Travel Arizona
          </a>
          <nav aria-label="Main navigation" className="flex items-center gap-x-5 text-sm font-semibold sm:gap-x-8">
            <a href="#film" className="inline-flex min-h-11 items-center hover:text-rust">The Film</a>
            <a href="#about" className="inline-flex min-h-11 items-center hover:text-rust">About</a>
            <a href="#bibliography" className="inline-flex min-h-11 items-center hover:text-rust">Bibliography</a>
          </nav>
        </div>
      </header>

      <main>
        <section aria-labelledby="title" className="mx-auto grid max-w-[1328px] items-center gap-10 px-5 pt-12 pb-12 sm:px-9 sm:pt-16 sm:pb-14 lg:grid-cols-[0.77fr_1.23fr] lg:gap-10 lg:px-14 lg:pt-20 lg:pb-17 xl:gap-14">
          <div>
            <p className="flex items-center gap-3 text-sm font-bold tracking-[0.14em] text-rust uppercase"><span className="h-px w-7 bg-rust" aria-hidden="true" /> A 30-second travel film</p>
            <h1 id="title" className="mt-4 font-display text-[clamp(4.5rem,13vw,7.75rem)] leading-[0.79] font-extrabold tracking-[-0.024em] uppercase lg:text-[clamp(5.75rem,8.5vw,7.75rem)]">
              Travel <span className="mt-2 block text-rust">Arizona</span>
            </h1>
            <p className="mt-6 max-w-[33ch] text-base leading-relaxed text-muted sm:text-lg">From desert canyons to downtown Phoenix, see the Grand Canyon State in thirty seconds.</p>
            {failed ? (
              <a href={`${media}az-spot.mp4`} download className="mt-6 inline-flex min-h-12 items-center rounded-sm bg-rust px-5 text-sm font-bold text-white">Download the film</a>
            ) : (
              <button type="button" onClick={start} className="mt-6 inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-sm bg-rust px-5 text-sm font-bold text-white transition hover:bg-[#80351e]">
                <Icon name="play" className="size-5" /> Watch the film
              </button>
            )}
          </div>
          <Film video={video} started={started} failed={failed} start={start} onError={() => setFailed(true)} />
        </section>

        <section id="about" aria-labelledby="about-heading" className="scroll-mt-4 border-y border-line bg-sand">
          <div className="mx-auto grid max-w-[1328px] gap-7 px-5 py-12 sm:px-9 lg:grid-cols-[0.77fr_1.23fr] lg:gap-10 lg:px-14 lg:py-15 xl:gap-14">
            <div>
              <p className="text-sm font-bold tracking-[0.14em] text-rust uppercase">01 / The project</p>
              <h2 id="about-heading" className="mt-2 font-display text-5xl leading-none font-bold uppercase sm:text-6xl">Behind the spot</h2>
            </div>
            <div className="max-w-2xl">
              <p className="text-base leading-relaxed text-muted sm:text-lg">I created this tourism commercial for my MMP100-1701 final project at Borough of Manhattan Community College (CUNY), with Professor Barbra Masters. I designed the Arizona logo in Adobe Illustrator, edited the soundtrack in Audacity, and cut aerial footage into a 30-second spot.</p>
              <details className="mt-4 text-sm text-ink">
                <summary className="w-fit min-h-11 cursor-pointer py-3 font-bold text-rust">Read the film description</summary>
                <p className="pb-2 text-base leading-relaxed text-muted">An upbeat folk track plays as a lone saguaro gives way to Grand Canyon rock formations and Monument Valley’s red sandstone buttes. The film moves into downtown Phoenix, flying past the skyline and a colorful mural, then closes over Papago Park with a state-shaped Arizona flag logo and the word “Arizona.”</p>
              </details>
            </div>
          </div>
        </section>

        <section id="bibliography" aria-labelledby="bibliography-heading" className="mx-auto max-w-[1328px] scroll-mt-4 px-5 py-13 sm:px-9 lg:px-14 lg:py-17">
          <p className="text-sm font-bold tracking-[0.14em] text-rust uppercase">02 / Source credits</p>
          <h2 id="bibliography-heading" className="mt-2 font-display text-5xl leading-none font-bold uppercase sm:text-6xl">Bibliography</h2>
          <p className="mt-4 text-base text-muted">Music, graphics, and footage credited in the final project attribution document.</p>
          <ol className="mt-8 border-t border-line">
            {sources.map((source, index) => (
              <li key={source.url} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 border-b border-line py-4 sm:grid-cols-[3rem_7rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-6">
                <span aria-hidden="true" className="pt-1 font-mono text-sm text-rust">{String(index + 1).padStart(2, '0')}</span>
                <span className="col-start-2 w-fit rounded-sm bg-sand px-2 py-1 text-xs font-bold tracking-wide text-rust uppercase">{source.type}</span>
                <div className="col-start-2 sm:col-start-3 sm:row-start-1">
                  <a className="inline-flex min-h-11 items-center gap-2 py-2 text-base font-bold leading-snug underline decoration-line underline-offset-4 hover:text-rust hover:decoration-current" href={source.url} target="_blank" rel="noreferrer">
                    {source.title}<Icon name="external" className="size-4 shrink-0" /><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <p className="text-sm leading-relaxed text-muted">{source.author} · {source.publisher} · {source.date}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-line bg-sand">
        <div className="mx-auto flex max-w-[1328px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-5 sm:px-9 lg:px-14">
          <p className="text-sm text-muted"><strong className="text-ink">Travel Arizona</strong> · Thomas Thomas · MMP100 Final Project</p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-rust hover:underline">Back to top <Icon name="up" /></a>
        </div>
      </footer>
    </div>
  )
}
