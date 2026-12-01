import { GeometricBackground } from "../../components/ui/geometric-background";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { createBlogMetadata } from "../blogMetadata";
import { DetectorDilemma, PlatformTable, PullQuote, RoyaltyPool, TidalNumbers } from "./widgets";

export const metadata = createBlogMetadata("ai-music-nobody-listens");

const H2 = ({ children, id }) => (
  <h2 id={id} className="scroll-mt-24 pt-10 text-3xl font-light tracking-tight text-white sm:text-4xl">
    {children}
  </h2>
);

const SOURCES = [
  ["Tidal to ban and remove millions of AI-generated tracks as AI slop inundates music streaming — TechCrunch (24 Nov 2026)", "https://techcrunch.com/2026/11/24/tidal-to-ban-and-remove-millions-of-ai-generated-tracks-as-ai-slop-inundates-music-streaming/"],
  ["Tidal cracks down on AI music by cutting off monetization — TechCrunch (29 Jun 2026)", "https://techcrunch.com/2026/06/29/tidal-cracks-down-on-ai-music-by-cutting-off-monetization/"],
  ["TIDAL to automatically tag AI-generated music and block it from earning royalties — Music Business Worldwide (Jun 2026)", "https://www.musicbusinessworldwide.com/tidal-to-tag-fully-ai-generated-music-and-block-it-from-earning-royalties/"],
  ["Tidal cracked down on AI music. Here's how other streaming platforms compare — The FADER (30 Jun 2026)", "https://www.thefader.com/2026/06/30/tidal-ai-music-policy-comparison-spotify-apple-soundcloud"],
  ["Tidal won't monetize AI slop music, company says — Neowin (Jun 2026)", "https://www.neowin.net/news/tidal-wont-monetize-ai-slop-music-company-says/"],
  ["We're For Real — Tidal Magazine", "https://tidal.com/magazine/article/were-for-real/1-98742"],
];

const FINE_PRINT = [
  ["Nobody knows how the detector works.", "Tidal hasn't explained how it decides a track is fully AI-made, so we can't judge how often it's wrong."],
  ["“AI-assisted” isn't defined.", "Songs made with AI help stay. Where help ends and “fully generated” begins is still fuzzy."],
  ["The numbers are Tidal's own.", "Nobody outside the company has checked the 43% or the 96%."],
  ["Most of us can't hear the difference.", "In a Deezer–Ipsos survey, 97% of listeners failed to spot the AI-generated tracks. Detection can't rely on human ears."],
];

export default function AIMusicBlog() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#121212]">
      <GeometricBackground />
      <div className="relative z-10 mx-auto max-w-3xl px-5 py-20 sm:px-6 lg:px-8">
        <Link href="/#blogs" className="mb-10 inline-flex items-center text-sm text-[#a8a399] transition-colors hover:text-white">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blogs
        </Link>

        <article>
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest">
              <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[#d1c0a3] ring-1 ring-white/10">AI</span>
              <span className="text-[#8a857c]">November 26, 2026</span>
              <span className="text-[#8a857c]">·</span>
              <span className="text-[#8a857c]">6 min read</span>
            </div>
            <h1 className="mt-6 text-4xl font-light leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              AI Can Make a Song in Seconds.{" "}
              <span className="text-gradient" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }}>
                Almost Nobody Is Listening.
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#a8a399]">
              Tidal says 43% of new uploads are AI-made, and it&apos;s about to delete millions of them. I read past the headline, played with the
              economics, and ended up thinking about what makes a song a song.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full btn-gold text-sm font-bold text-black">MP</span>
              <div className="text-sm">
                <p className="font-medium text-white">Mahek Pandey</p>
                <p className="text-[#8a857c]">AI Engineer, Eklavya.io</p>
              </div>
            </div>
          </header>

          <div className="mb-12 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#171717]">
            <img
              src="/blog/ai-music-nobody-listens.png"
              alt="Dark title card reading “AI can make a song in seconds. Almost nobody is listening.”, with a thin gold sound wave that fades into a flat line"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>

          <div className="space-y-6 text-[17px] leading-8 text-[#c9c5bc] sm:text-lg">
            <p>Today, an AI tool can make a full song — lyrics, vocals, drums — in less time than it takes to listen to it.</p>
            <p>So people did the obvious thing. They made millions of them and uploaded them to streaming apps.</p>
            <p>
              This week, one of those apps pushed back. <strong className="text-white">Tidal said it will delete every song it finds that was fully made
              by AI.</strong>
            </p>
            <p>As usual, I wanted to know what&apos;s behind the headline.</p>

            <H2 id="what-happened">What actually happened</H2>
            <p>
              On 24 November, Tidal announced it will ban and remove fully AI-generated songs. Removals start on 9 December, and it expects more than 29
              million tracks to be gone by the end of the year. Distributors can no longer deliver 100% AI tracks to it at all.
            </p>
            <p>
              This didn&apos;t come out of nowhere. In June, Tidal stopped paying royalties on fully AI songs and started tagging them with an “AI” badge.
              Its music lead, Robert Anderson, said that wasn&apos;t enough once 43% of everything arriving was AI-made.
            </p>
            <TidalNumbers />
            <p>
              The number that stopped me is the third one. <strong className="text-white">96% of the AI tracks have never been streamed.</strong> Not
              by a fan. Not by a curious listener. Not even once.
            </p>
            <p>Millions of songs that nobody asked for, nobody played, and nobody will miss.</p>

            <H2 id="fine-print">The fine print (I checked)</H2>
            <ul className="list-none space-y-3 pl-0">
              {FINE_PRINT.map(([t, d]) => (
                <li key={t} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <strong className="text-white">{t}</strong> <span className="text-[#a8a399]">{d}</span>
                </li>
              ))}
            </ul>
            <p>
              And Tidal isn&apos;t alone. Deezer said in April that it was receiving close to 75,000 fully AI-generated tracks a day — more than 44% of all
              new music delivered to it.
            </p>

            <H2 id="money">If nobody listens, why does it matter?</H2>
            <p>
              Fair question. If 96% of these songs sit at zero plays, they&apos;re just clutter, right?
            </p>
            <p>
              Not quite. On most streaming services, the money for a month goes into one shared pot, which is split by each track&apos;s share of all
              streams. Junk that gets streamed — often by bots — takes a slice of a pot that would otherwise go to real artists.
            </p>
            <RoyaltyPool />
            <p>
              That&apos;s why Tidal went after the money first in June, and the uploads now. Deleting zero-play tracks also clears the shelf, so real
              music isn&apos;t buried. In Tidal&apos;s words, the authentic artists its listeners want to discover were getting buried.
            </p>

            <H2 id="detector">The engineering problem nobody talks about</H2>
            <p>
              Here&apos;s the part I find most interesting as an AI engineer. “Delete all AI songs” sounds simple. But it needs a detector — a model that
              looks at a track and decides <em>AI or human</em>. And every detector has a dial.
            </p>
            <DetectorDilemma />
            <p>
              Turn it strict and you catch the flood, but you also flag real musicians. Turn it lenient and the flood keeps coming. There&apos;s no setting
              where nobody gets hurt. So the part that matters most isn&apos;t the model. It&apos;s the appeal button, and the human who reads the appeal.
            </p>
            <p>
              Tidal&apos;s other move is smart, too: it rejects uploads whose own metadata says they were fully AI-made. Sometimes the cheapest detector is
              simply asking people to be honest — and making it costly when they aren&apos;t.
            </p>

            <H2 id="platforms">Where the big platforms stand</H2>
            <PlatformTable />

            <H2 id="human-point">So what&apos;s the human point?</H2>
            <p>I&apos;m not against AI in music. Neither is Tidal — songs made with AI help stay up. Producers already use AI to clean up vocals, split stems and try out ideas.</p>
            <p>But think about the songs that matter to you.</p>
            <p>
              Maybe it&apos;s an old Kishore Kumar song playing in your father&apos;s car on a long drive. The track your friends danced to at a sangeet. A
              college band&apos;s slightly off-key cover that you still remember every word of.
            </p>
            <p>
              None of those songs are perfect. What makes them matter is that someone was behind them — someone who felt something and wanted you to feel
              it too.
            </p>
            <PullQuote>A song isn&apos;t just sound. It&apos;s proof that someone felt something and wanted you to know.</PullQuote>
            <p>
              An AI can make a song that sounds like heartbreak. It has never had its heart broken. Maybe that&apos;s why, out of millions of AI songs, 96%
              were never played.
            </p>
            <p>The tools will keep getting better. I just hope we keep choosing the songs with someone behind them.</p>
          </div>

          {/* Sources */}
          <section className="mt-16 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <h2 className="text-lg font-medium text-white">Sources</h2>
            <ol className="mt-4 space-y-2.5 text-sm">
              {SOURCES.map(([label, href], i) => (
                <li key={href} className="flex gap-3">
                  <span className="font-mono text-[#8a857c]">{i + 1}.</span>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#c4bfb5] underline decoration-white/20 underline-offset-2 hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs leading-relaxed text-[#8a857c]">
              Tidal&apos;s figures are self-reported. The royalty pool and the detector are my own toy models to explain the ideas, not real data. Facts
              are as of 26 November 2026.
            </p>
          </section>

          {/* Keep reading */}
          <section className="mt-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8a857c]">Keep reading</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ["AI Can Now Smell Your Coffee. It Still Can't Miss Home.", "/blog/ai-can-now-smell"],
                ["Claude Can Write 100 Ads in a Minute. Someone Still Has to Pick One.", "/blog/marketing-with-claude"],
              ].map(([t, href]) => (
                <Link key={href} href={href} className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-[#bfa273]/40">
                  <span className="font-medium text-white">{t}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8a857c] transition group-hover:text-white" />
                </Link>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
