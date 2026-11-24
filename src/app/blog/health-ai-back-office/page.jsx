import { GeometricBackground } from "../../components/ui/geometric-background";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { createBlogMetadata } from "../blogMetadata";
import { AutonomyGap, Bets, BlastRadius, DiagnosisChart, IndiaStats, MonthTimeline, PullQuote, ShipChecklist, SpendChart, TLDR } from "./widgets";

export const metadata = createBlogMetadata("health-ai-back-office");

const H2 = ({ children, id }) => (
  <h2 id={id} className="scroll-mt-24 pt-10 text-3xl font-light tracking-tight text-white sm:text-4xl">
    {children}
  </h2>
);

const SOURCES = [
  ["Nori et al. Sequential diagnosis with language models — Science (22 Oct 2026)", "https://doi.org/10.1126/science.aeh7930"],
  ["Sequential Diagnosis with Language Models — Microsoft Research", "https://www.microsoft.com/en-us/research/publication/sequential-diagnosis-with-language-models/"],
  ["Microsoft's Mustafa Suleyman says its AI outperforms doctors on hard cases — TechCrunch (Oct 2026)", "https://techcrunch.com/?p=3180761"],
  ["Microsoft diagnostic AI outperforms generalist physicians in Science study — Unite.AI (Oct 2026)", "https://www.unite.ai/microsoft-diagnostic-ai-outperforms-generalist-physicians-in-science-study/"],
  ["Google Cloud Launches Gemini for Healthcare — Google Cloud press release (10 Nov 2026)", "https://www.googlecloudpresscorner.com/2026-11-10-Google-Cloud-Launches-Gemini-for-Healthcare"],
  ["HLTH 2026: CVS Health, Cigna and Abridge collaborating with OpenAI to test computer-use agents — Fierce Healthcare (Nov 2026)", "https://fiercehealthcare.com/ai-and-machine-learning/hlth26-cvs-health-cigna-and-ambience-collaborating-openai-test-computer-use"],
  ["HLTH26: OpenAI expands ChatGPT for Healthcare with computer-use agents — HIT Consultant (16 Nov 2026)", "https://hitconsultant.net/?p=98679"],
  ["Apple launches research study to explore the use of AI for health — Apple Newsroom (15 Nov 2026)", "https://www.apple.com/newsroom/2026/11/apple-launches-research-study-to-explore-the-use-of-ai-for-health/"],
  ["2026: The State of AI in Healthcare — Menlo Ventures (16 Nov 2026)", "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/"],
  ["The 2026 Healthcare AI ROI Scorecard — Bessemer Venture Partners (30 Sep 2026)", "https://www.bvp.com/atlas/the-2026-healthcare-ai-roi-scorecard"],
  ["AMA advances framework for clinical AI liability — American Medical Association (29 Oct 2026)", "https://www.ama-assn.org/press-center/ama-press-releases/ama-advances-framework-clinical-ai-liability"],
  ["India's health spending triples to Rs 4.14L cr, out-of-pocket spending drops to 42.7%: NHA — ThePrint / PTI (15 Nov 2026)", "https://theprint.in/india/indias-health-spending-triples-to-rs-4-14l-cr-out-of-pocket-spending-drops-to-42-7-nha/3099390/"],
  ["NHA Moves to Finalise SAHI Roadmap for AI in Healthcare — Elets eHealth (3 Nov 2026)", "https://ehealth.eletsonline.com/2026/11/sahi-ai-healthcare-roadmap/"],
  ["NHA Shows Sandbox 2.0 AI for Faster ABDM Onboarding — Elets eHealth (7 Nov 2026)", "https://ehealth.eletsonline.com/2026/11/nha-sandbox-2-ai-abdm/"],
  ["NMC notifies 137,000 MBBS seats: Is India closing the doctor gap? — Business Standard (16 Jul 2026)", "https://www.business-standard.com/india-news/nmc-mbbs-seats-india-doctor-shortage-medical-education-126071600861_1.html"],
];

export default function HealthAIBackOfficeBlog() {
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
              <span className="text-[#8a857c]">November 24, 2026</span>
              <span className="text-[#8a857c]">·</span>
              <span className="text-[#8a857c]">11 min read</span>
            </div>
            <h1 className="mt-6 text-4xl font-light leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              AI Can Out-Diagnose Doctors in a Study.{" "}
              <span className="text-gradient" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }}>
                Hospitals Are Buying It for Paperwork.
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#a8a399]">
              Microsoft, Google, OpenAI and Apple all made big health-AI moves in the same month. I build medical AI for students, so I read past the
              headlines and followed the money. It leads somewhere less exciting than you&apos;d think — and, as an engineer, I think smarter.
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
              src="/blog/health-ai-back-office.png"
              alt="Dark title card reading “AI can out-diagnose doctors in a study. Hospitals are buying it for paperwork.”, with a thin gold heartbeat line that flattens into lines of a form"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>

          <TLDR />

          <div className="space-y-6 text-[17px] leading-8 text-[#c9c5bc] sm:text-lg">
            <p>This month, it felt like Big Tech walked into the hospital all at once.</p>
            <p>
              On 22 October, Microsoft published a paper in <em>Science</em>: its AI diagnosed hard medical cases more than twice as often as doctors
              did. Within four weeks, Google launched Gemini for healthcare, Apple started a health-AI study for up to 200,000 people, and OpenAI showed
              off agents that click through hospital software on their own.
            </p>
            <p>If you only read the headlines, you&apos;d think AI doctors are almost here.</p>
            <p>
              I work on{" "}
              <a href="https://medical.eklavya.io" target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/30 underline-offset-2 hover:decoration-white">
                Eklavya Medical
              </a>
              , an AI study companion for MBBS students, so I spend a lot of time around medical AI — and its fine print. When I followed where the money
              is actually going, the story turned out to be different.
            </p>
            <MonthTimeline />

            <H2 id="headline">The headline: 83% vs 36%</H2>
            <p>Let&apos;s start with the number everyone shared.</p>
            <p>
              Microsoft built what it calls a diagnostic orchestrator. Think of it as a panel of AI “doctors” that ask questions, order tests and
              challenge each other before committing to an answer. It was tested on 304 of the hardest case records published by the{" "}
              <em>New England Journal of Medicine</em>. Doctors were tested on 56 of them, step by step, in the same way.
            </p>
            <DiagnosisChart />
            <p>
              It&apos;s an impressive result, and I don&apos;t want to wave it away. The test itself is smart: instead of a multiple-choice exam, the
              AI had to decide which questions to ask and which tests to order, and every test had a price. That&apos;s much closer to how real
              diagnosis works.
            </p>
            <p>
              But read the fine print, which the authors spelled out themselves. It&apos;s a simulation. The doctors were generalists, working alone, on
              cases that specialists and teams usually handle. Microsoft itself says that beating doctors on isolated tasks isn&apos;t the same as
              practising medicine.
            </p>
            <p>
              One detail stood out to me as an engineer. GPT-5 on its own already scored 78.9% on those cases. According to TechCrunch, the
              orchestration on top added only about four points of accuracy — its bigger win was cutting roughly $3,000 of estimated test costs per case.
              The raw model is doing most of the diagnosing. The engineering around it is making it cheaper.
            </p>

            <H2 id="money">Now follow the money</H2>
            <p>
              Here&apos;s where it gets interesting. If AI can diagnose like that, you&apos;d expect hospitals to spend most of their AI budget on
              diagnosis. They don&apos;t.
            </p>
            <SpendChart />
            <p>
              Menlo Ventures estimates that healthcare spent $3.7 billion on AI in 2026, two and a half times more than last year. The single biggest
              bucket is <strong className="text-white">ambient scribes</strong> — AI that listens to a consultation and writes the doctor&apos;s notes.
              Among hospital tools, coding and billing comes next.
            </p>
            <p>
              Now look at what launched this month. Google&apos;s Gemini for healthcare pitches agents that pull patient histories, prep charts and
              assemble prior-authorisation and appeal paperwork for insurers. OpenAI&apos;s big moment at the HLTH conference was AI that clicks through
              health records and insurer portals the way a person would. CVS Health used one to clear a months-long document backlog over a weekend.
            </p>
            <p>Even the trust numbers tell the same story.</p>
            <AutonomyGap />
            <PullQuote>The headline is diagnosis. The invoice is paperwork.</PullQuote>

            <H2 id="why">Why paperwork goes first (and why that&apos;s smart)</H2>
            <p>My first reaction was disappointment. All this intelligence, and we&apos;re using it to fill insurance forms?</p>
            <p>
              Then I thought about it like an engineer. Before we deploy anything risky, we ask about the <strong className="text-white">blast
              radius</strong>: if this goes wrong, how much breaks, and can we roll it back?
            </p>
            <BlastRadius />
            <p>Paperwork wins on every axis.</p>
            <p>
              <strong className="text-white">1. Mistakes can be undone.</strong> A rejected claim can be fixed and sent again. A missed diagnosis might
              not show up for weeks.
            </p>
            <p>
              <strong className="text-white">2. Wins are easy to count.</strong> Billing returns show up as money. In Bessemer&apos;s survey, hospital
              billing tools reported about 4.0× return on spend, against 2.9× for clinical tools.
            </p>
            <p>
              <strong className="text-white">3. Responsibility is clear.</strong> On 29 October, the American Medical Association laid out who should
              answer when clinical AI causes harm: developers, hospitals and doctors, each for the part they can control. Nobody needs a framework like
              that for a billing code.
            </p>
            <p>
              <strong className="text-white">4. It works with the mess that already exists.</strong> Connecting to hospital software through clean APIs
              is slow and patchy. So OpenAI&apos;s agents use the screen instead — clicking and typing like a person. It&apos;s a very practical, very
              unglamorous engineering choice.
            </p>
            <p>
              And even here, nothing is fully hands-off. OpenAI reported that 99% of its agent&apos;s actions on 325 reviewed inbox tasks were rated
              clinically safe. Great number. But it also found the model sometimes overreached and acted without proper sign-off. In medicine, that 1% is
              the whole conversation.
            </p>

            <H2 id="moving">The line is moving towards the patient</H2>
            <p>
              None of this means diagnosis AI is stuck. Go back to the spending chart and flip it to growth. Clinical copilots grew 5.5× this year.
              Patient-facing tools grew 4.5×. Notes and billing grew much more slowly.
            </p>
            <p>
              Apple&apos;s study is a different kind of move. Up to 200,000 people in the US will ask everyday health questions in an app built with
              OpenEvidence, see the medical sources behind each answer, and rate them. Apple says the study data won&apos;t be used to train AI models,
              and that the app isn&apos;t meant to diagnose anything. It&apos;s a study about trust: do people understand health-AI answers, and what do
              they do with them? I think that&apos;s exactly the right question.
            </p>
            <p>
              But it moves slowly, on purpose. For health systems, Menlo found the average time from first meeting to signed deal went from 7 months to
              10. In healthcare, the slow sales cycle is part of the safety system.
            </p>

            <H2 id="india">India&apos;s version is different</H2>
            <p>
              Most of the above is an American story. US healthcare runs on insurance paperwork, so automating that paperwork is worth billions there.
            </p>
            <IndiaStats />
            <p>
              India&apos;s picture is different. The latest National Health Accounts, released on 15 November, show families still pay 42.7% of the
              country&apos;s health spending out of their own pockets. Fewer insurance claims means less paperwork to automate. Our bottleneck sits closer
              to the front of the queue: enough trained doctors, in the right places, with enough time for each patient.
            </p>
            <p>
              Interestingly, India is also starting in the safe corner. At a review meeting in Kolkata this month, the National Health Authority showed
              an AI voice scribe that turns doctor-patient conversations in several Indian languages into structured records. The doctor reviews and
              approves each draft before it&apos;s linked to the patient&apos;s health ID. Same playbook: draft, don&apos;t decide.
            </p>
            <p>
              And SAHI, India&apos;s strategy for AI in healthcare, comes with BODH, a platform built by IIT Kanpur and the NHA to benchmark health-AI
              models. That matters more than it sounds. A model that shines on American journal cases still has to prove itself on Indian patients,
              Indian languages and Indian hospitals.
            </p>
            <p>
              There&apos;s one more lever, and it&apos;s the one I work on. India notified 1,36,939 MBBS seats for this academic year. That&apos;s a lot of
              future doctors who need to learn fast and learn well. On Eklavya Medical, we draw a hard line right on the landing page: it&apos;s made for
              learning, and it does not diagnose or treat real patients. Training doctors better is a slower kind of health AI. I think it&apos;s one of
              the most important ones.
            </p>

            <H2 id="builders">What this means for builders like us</H2>
            <p>If you&apos;re building with AI in health — or anywhere mistakes are expensive — here&apos;s what I&apos;m taking away.</p>
            <p>
              <strong className="text-white">1. Start where mistakes are cheap.</strong> Find the corner of your product where errors can be undone and
              wins can be counted. Earn trust there first.
            </p>
            <p>
              <strong className="text-white">2. Draft, don&apos;t decide.</strong> The big hospital launches this month — and India&apos;s own voice scribe — all
              produce drafts that a person approves. Make approving fast. Never make it optional.
            </p>
            <p>
              <strong className="text-white">3. Log everything.</strong> If an agent can click buttons, you need to know which buttons, when, and who
              said yes.
            </p>
            <p>
              <strong className="text-white">4. Test on your users, not just a benchmark.</strong> Language, region and the kind of hospital all
              change how a model behaves. BODH exists for a reason.
            </p>
            <p>
              <strong className="text-white">5. Write down what it&apos;s not for.</strong> It&apos;s not just legal cover. It&apos;s product design.
            </p>
            <ShipChecklist />

            <H2 id="bets">My bets for the next two years</H2>
            <p>Screenshot this. Let&apos;s check back in 2028.</p>
            <Bets />

            <H2 id="takeaway">My takeaway</H2>
            <p>
              The 83% headline is what people will remember from this month. But the real story is quieter. AI isn&apos;t walking into medicine through
              the front door of the consulting room. It&apos;s coming in through the back office — where mistakes can be undone, value can be counted
              and trust can be earned.
            </p>
            <PullQuote>In healthcare, AI earns the right to decide by first proving it can draft.</PullQuote>
            <p>That&apos;s not a lack of ambition. That&apos;s how you build something people&apos;s lives depend on.</p>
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
              The diagnosis study is a text simulation run by Microsoft researchers; it doesn&apos;t show how the system performs with real patients.
              Spending and ROI figures are estimates and surveys from venture investors. The blast-radius map and the checklist are my own judgement,
              not measured data. Nothing here is medical advice. Facts are as of 24 November 2026.
            </p>
          </section>

          {/* Keep reading */}
          <section className="mt-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8a857c]">Keep reading</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ["Past Papers Are a Mountain. So I Built a Ladder.", "/blog/past-papers-learning-ladder"],
                ["The AI World Has a Single Point of Failure. This Week, It Wobbled.", "/blog/ai-single-point-of-failure"],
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
