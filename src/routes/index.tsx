import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Award, Cpu, Globe, Menu, X, Eye, Instagram, Linkedin, Mail, MapPin, Navigation, Phone, Radar, ScanSearch, Target, Telescope, Users } from "lucide-react";
import { Starfield } from "@/components/site/Starfield";
import { useReveal } from "@/components/site/useReveal";
import logo from "@/assets/img/logo_white.jpg";
import hermesFlight from "@/assets/img/hermes_vii_flight.jpg";
import hermesGlider from "@/assets/img/hermes_glider.jpg";
import quad from "@/assets/img/quad_dusk.jpg";
import team from "@/assets/img/team_acc.jpg";
import nfc from "@/assets/img/nfc_hamburg.jpg";
import workshop from "@/assets/img/workshop.jpg";
import rockets from "@/assets/img/events_rockets.jpg";
import conference from "@/assets/img/conference.jpg";
import s1 from "@/assets/img/sponsor_1.png";
import s2 from "@/assets/img/sponsor_2.jpg";
import s3 from "@/assets/img/sponsor_3.jpg";
import s4 from "@/assets/img/sponsor_4.jpg";
import s5 from "@/assets/img/sponsor_5.jpg";
import s6 from "@/assets/img/sponsor_6.jpg";
import s7 from "@/assets/img/sponsor_7.jpg";
import s11 from "@/assets/img/sponsor_11.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EUROAVIA Athens — Σχεδιάζουμε UAV & αυτόνομα drones" },
      { name: "description", content: "Η φοιτητική ομάδα αεροδιαστημικής του ΕΜΠ. Κατασκευάζουμε το HERMES VII και ένα αυτόνομο quadcopter για διεθνείς διαγωνισμούς." },
      { property: "og:title", content: "EUROAVIA Athens — UAV & αυτόνομα drones" },
      { property: "og:description", content: "HERMES VII, The Quad Project και 20 χρόνια διεθνών διαγωνισμών αεροναυπηγικής." },
    ],
  }),
  component: Index,
});

const NAV = [
  ["Projects", "#projects"],
  ["Η ομάδα", "#about"],
  ["Νέα", "#news"],
  ["Ιστορία", "#history"],
    ["Χορηγοί", "#sponsors"],
] as const;

const HISTORY = [
  ["2026", "ACC · Stuttgart", "HERMES VIII — 17η θέση"],
  ["2025", "NFC · Hamburg", "HERMES VII — 3η θέση 🏆"],
  ["2024", "ACC · Aachen", "HERMES VI — 14η θέση"],
  ["2023", "FoWo · Athens", "Διοργάνωση διεθνούς event"],
  ["2022", "ACC · Munich", "HERMES V — νέες τεχνικές σχεδίασης"],
  ["2019", "Satellites Symposium", "Διοργάνωση διεθνούς event"],
  ["2017", "ACC · Zagreb", "HERMES III — 14η θέση"],
  ["2013", "ACC · Covilhã", "HERMES II — 9η θέση"],
  ["2011", "ACC · Stuttgart", "HERMES I — 10η θέση"],
  ["2006", "Ίδρυση", "Από φοιτητές του ΕΜΠ"],
] as const;

const SPONSORS = [s2, s3, s1, s6, s4, s5, s7, s11];

function Index() {
  useReveal();
  return (
    <div className="relative overflow-x-hidden">
      <Starfield />
      <Header />
      <Hero />
      <Stats />
      <About />
      <Quad />
      <Hermes />
      <History />
      <News />
      <Future />
      <Sponsors />
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3">
      <div className="glass mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full px-4 py-2 md:mt-4 md:px-5 md:py-2.5">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="EUROAVIA Athens" className="h-9 w-9 rounded-full mix-blend-screen" />
          <span className="font-display text-sm font-semibold tracking-wide">EUROAVIA<span className="text-primary"> ATHENS</span></span>
        </a>
        <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} className="transition-colors hover:text-foreground">{l}</a>
          ))}
        </nav>
        <a href="#contact" className="hidden rounded-full bg-thrust-gradient px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 md:inline-block">
          Επικοινωνία
        </a>
        <button aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"} onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full bg-secondary md:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="glass mx-auto mt-2 flex max-w-6xl flex-col rounded-3xl p-3 md:hidden">
          {[...NAV, ["Επικοινωνία", "#contact"] as const].map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3.5 text-base font-medium active:bg-secondary">{l}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const [active, setActive] = useState<0 | 1>(0);
  const crafts = [
    { name: "HERMES VII", tag: "Fixed-wing UAV", stat: "3η θέση · NFC Hamburg 2025", img: hermesFlight, color: "text-primary", bar: "bg-thrust-gradient", desc: "Ηλεκτρικό μη επανδρωμένο αεροσκάφος υψηλής απόδοσης, σχεδιασμένο για μέγιστο ωφέλιμο φορτίο." },
    { name: "THE QUAD", tag: "Autonomous drone · NEW", stat: "Στόχος · IMAV 2027", img: quad, color: "text-accent", bar: "bg-plasma-gradient", desc: "Αυτόνομο quadcopter με computer vision, SLAM και LiDAR. Χωρίς πιλότο. Χωρίς τηλεχειριστήριο." },
  ];
  return (
    <section id="top" className="relative flex flex-col justify-center px-5 pb-10 pt-24 md:min-h-screen md:pb-16 md:pt-32">
      <div className="mx-auto w-full max-w-6xl">
        <p className="label-mono mb-4 flex md:mb-6 items-center gap-3 text-accent">
          <span className="relative inline-flex h-2 w-2"><span className="animate-pulse-ring absolute inset-0 rounded-full bg-accent" /><span className="relative h-2 w-2 rounded-full bg-accent" /></span>
          Mission control · Season 2026
        </p>
        <h1 className="max-w-4xl text-[2.4rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
          We design <span className="text-gradient">anything that flies</span>
        </h1>
        <p className="mt-4 max-w-xl text-base text-muted-foreground md:mt-6 md:text-lg">
          Η ομάδα αεροδιαστημικής του ΕΜΠ. Σχεδιάζουμε, κατασκευάζουμε και πετάμε UAV σε διεθνείς διαγωνισμούς από το 2006.
        </p>

        <div id="projects" className="mt-8 grid gap-3 md:mt-12 md:flex md:h-[520px] md:flex-row md:gap-4">
          {crafts.map((c, i) => (
            <button
              key={c.name}
              onMouseEnter={() => setActive(i as 0 | 1)}
              onFocus={() => setActive(i as 0 | 1)}
              onClick={() => document.getElementById(i ? "quad" : "hermes")?.scrollIntoView()}
              className={`group relative h-56 overflow-hidden rounded-3xl border border-border text-left transition-all duration-700 ease-out sm:h-72 md:h-auto ${active === i ? "md:flex-[2.2]" : "md:flex-1"} ${i ? "glow-plasma" : "glow-thrust"}`}
            >
              <img src={c.img} alt={c.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-2">
                <span className={`label-mono glass rounded-full px-3 py-1 ${c.color}`}>{c.tag}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
                <p className={`label-mono ${c.color}`}>0{i + 1} / Current project</p>
                <h2 className="mt-1 text-2xl font-extrabold sm:text-5xl">{c.name}</h2>
                <p className="mt-1 text-sm font-semibold md:hidden">{c.stat}</p>
                <div className={`mt-4 hidden overflow-hidden transition-all duration-700 md:block ${active === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                  <p className="max-w-md text-muted-foreground">{c.desc}</p>
                  <p className="mt-4 inline-flex items-center gap-2 font-semibold">{c.stat} <ArrowRight className="h-4 w-4" /></p>
                </div>
                <div className={`mt-3 h-1 rounded-full md:mt-5 ${c.bar} transition-all duration-700 ${active === i ? "w-40" : "w-12"}`} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const s = [["1959", "Ίδρυση EUROAVIA"], ["2006", "Ίδρυση Athens LG"], ["53", "Ενεργά μέλη"], ["40+", "Συνεργαζόμενα παραρτήματα"]];
  return (
    <section className="px-5 py-8 md:py-16">
      <div className="reveal glass mx-auto grid max-w-6xl grid-cols-2 divide-border rounded-3xl md:grid-cols-4 md:divide-x">
        {s.map(([n, l]) => (
          <div key={l} className="p-5 text-center md:p-8">
            <div className="font-display text-3xl font-extrabold text-gradient sm:text-5xl">{n}</div>
            <div className="label-mono mt-2 text-[0.6rem] text-muted-foreground md:mt-3 md:text-[0.72rem]">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHead({ k, title, sub, tone = "text-accent" }: { k: string; title: React.ReactNode; sub?: string; tone?: string }) {
  return (
    <div className="reveal mb-8 max-w-3xl md:mb-12">
      <p className={`label-mono ${tone}`}>{k}</p>
      <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-base md:text-lg text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Quad() {
  const tasks = [
    { i: ScanSearch, t: "Τεχνική επιθεώρηση", d: "Πτήση γύρω από γέφυρες, πύργους και ανεμογεννήτριες με λήψη εικόνας που χρειάζεται ο μηχανικός." },
    { i: Radar, t: "Αποφυγή εμποδίων", d: "Ζωντανός 3D χάρτης του περιβάλλοντος και επανασχεδιασμός διαδρομής εν πτήσει." },
    { i: Eye, t: "Ανίχνευση ανθρώπων", d: "Αναγνώριση και γεωεντοπισμός ατόμων από αέρος — η βάση κάθε αποστολής έρευνας & διάσωσης." },
  ];
  const steps = [
    ["01", "Perception", "Stereo κάμερες, 3D LiDAR και laser rangefinder σε ένα ζωντανό μοντέλο του κόσμου."],
    ["02", "Navigation", "SLAM και path planning — ακόμη και χωρίς GPS, σε εσωτερικούς χώρους."],
    ["03", "Control", "Ο flight controller κλείνει τον βρόχο εκατοντάδες φορές το δευτερόλεπτο."],
  ];
  return (
    <section id="quad" className="px-5 py-16 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead k="New in 2026 · The Quad Project" title={<>Ένα <span className="text-accent">αυτόνομο</span> quadcopter</>} sub="Χρησιμοποιώντας computer vision, αλγορίθμους αυτόνομης πλοήγησης και αυτόματο έλεγχο, δημιουργούμε ένα drone που ολοκληρώνει έξυπνες αποστολές χωρίς καμία παρέμβαση πιλότου." />
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="reveal relative overflow-hidden rounded-3xl border border-border lg:col-span-2">
            <img src={quad} alt="Το quadcopter σε πτήση" className="h-full h-72 w-full object-cover md:h-full md:min-h-[420px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-void/80 to-transparent" />
            <div className="animate-scan absolute inset-x-0 h-px bg-accent shadow-[0_0_20px_2px] shadow-accent" />
            <div className="absolute left-4 top-4 label-mono glass rounded-md px-2 py-1 text-accent">● REC · AUTONOMOUS</div>
            <p className="absolute bottom-5 left-5 right-5 font-display text-xl font-semibold">No pilot. No remote. <span className="text-accent">No interference.</span></p>
          </div>
          <div className="grid gap-4 lg:col-span-3">
            {tasks.map(({ i: I, t, d }, n) => (
              <div key={t} className="reveal glass group flex gap-5 rounded-2xl p-6 transition-colors hover:border-accent/60" style={{ transitionDelay: `${n * 100}ms` }}>
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-plasma-gradient text-accent-foreground transition-transform group-hover:rotate-12"><I className="h-6 w-6" /></div>
                <div><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-muted-foreground">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map(([n, t, d]) => (
            <div key={n} className="reveal relative overflow-hidden rounded-2xl border border-border p-6">
              <span className="absolute -right-2 -top-6 font-display text-8xl font-extrabold text-foreground/5">{n}</span>
              <p className="label-mono text-accent">{n}</p>
              <h3 className="mt-2 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hermes() {
  return (
    <section id="hermes" className="px-5 py-16 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead tone="text-primary" k="Fixed-wing · HERMES series" title={<>Η γενιά <span className="text-primary">HERMES</span></>} sub="Από το 2011 σχεδιάζουμε μια οικογένεια ηλεκτρικών UAV. Το HERMES VII έφερε την 3η θέση στο New Flying Competition του Αμβούργου — η πιο περήφανη στιγμή μας." />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="reveal relative overflow-hidden rounded-3xl border border-border md:row-span-2">
            <img src={nfc} alt="HERMES VII στο NFC Hamburg" className="h-full h-72 w-full object-cover md:h-full md:min-h-[460px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-thrust-gradient px-3 py-1 text-sm font-bold text-primary-foreground"><Award className="h-4 w-4" /> 3η θέση · NFC 2025</div>
              <p className="mt-3 text-muted-foreground">Διαγωνισμός αφιερωμένος στην περιβαλλοντικά φιλική πτήση, με στόχους την απόδοση και τον όγκο φορτίου.</p>
            </div>
          </div>
          <div className="reveal overflow-hidden rounded-3xl border border-border">
            <img src={hermesGlider} alt="HERMES σε πτήση" className="h-56 w-full object-cover transition-transform duration-1000 hover:scale-110" />
          </div>
          <div className="reveal glass rounded-3xl p-7">
            <p className="label-mono text-primary">Air Cargo Challenge</p>
            <h3 className="mt-2 text-2xl font-semibold">Ο σταθερός μας στόχος</h3>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              <li><b className="text-foreground">Τι είναι:</b> Ευρωπαϊκός διαγωνισμός αεροναυπηγικής κάθε δύο χρόνια.</li>
              <li><b className="text-foreground">Η αποστολή:</b> Μέγιστο ωφέλιμο φορτίο σε συγκεκριμένη διαδρομή.</li>
              <li><b className="text-foreground">Η εφαρμογή:</b> Μεταφορά ιατρικού υλικού έκτακτης ανάγκης με ηλεκτρικό UAV.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const items = [
    { i: Target, t: "Αποστολή", d: "Προώθηση της έρευνας στα αεροπορικά συστήματα." },
    { i: Telescope, t: "Όραμα", d: "Περισσότερες εφαρμογές που αξιοποιούν συστήματα UAV." },
    { i: Users, t: "Στόχος", d: "Διαμορφώνουμε την επόμενη γενιά μηχανικών αεροδιαστημικής." },
  ];
  return (
    <section id="about" className="px-5 py-16 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHead k="Who we are" title="Η Ευρωπαϊκή Ένωση Φοιτητών Αεροδιαστημικής στο ΕΜΠ" sub="Μη κερδοσκοπικός, εθελοντικός οργανισμός. Μέλος της EUROAVIA International με 40+ παραρτήματα σε όλη την Ευρώπη." />
          <div className="space-y-4">
            {items.map(({ i: I, t, d }) => (
              <div key={t} className="reveal flex items-start gap-4">
                <I className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <div><h3 className="font-semibold">{t}</h3><p className="text-muted-foreground">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal relative">
          <div className="animate-orbit absolute hidden md:block -inset-10 rounded-full border border-dashed border-accent/30" />
          <div className="animate-orbit-slow absolute hidden md:block -inset-20 rounded-full border border-primary/20" />
          <img src={team} alt="Η ομάδα στο Air Cargo Challenge" className="relative aspect-[4/3] w-full rounded-3xl border border-border object-cover" />
        </div>
      </div>
      <div className="reveal glass relative mx-auto mt-12 max-w-6xl overflow-hidden rounded-3xl p-6 md:mt-20 md:p-10">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-plasma-gradient opacity-15 blur-3xl" />
        <div className="relative grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-plasma-gradient text-accent-foreground"><Globe className="h-8 w-8" /></div>
          <div>
            <p className="label-mono text-accent">EUROAVIA International</p>
            <h3 className="mt-2 text-xl font-semibold md:text-2xl">Μέρος ενός ευρωπαϊκού δικτύου από το 1959</h3>
            <p className="mt-3 text-muted-foreground">
              Η EUROAVIA είναι η Ευρωπαϊκή Ένωση Φοιτητών Αεροδιαστημικής: ένας μη κερδοσκοπικός, εθελοντικός οργανισμός που ενώνει φοιτητές με πάθος για την αεροδιαστημική σε περισσότερα από 40 παραρτήματα σε όλη την Ευρώπη. Μέσα από διεθνή συνέδρια, workshops, ανταλλαγές και διαγωνισμούς, γεφυρώνει τα πανεπιστήμια με τη βιομηχανία και φέρνει κοντά την επόμενη γενιά μηχανικών.
            </p>
          </div>
        </div>
        <div className="relative mt-8 grid grid-cols-2 gap-3 text-center">
          {[["1959", "Ίδρυση"], ["40+", "Παραρτήματα"]].map(([n, l]) => (
            <div key={l} className="rounded-2xl border border-border p-4"><p className="font-display text-2xl font-extrabold text-gradient">{n}</p><p className="label-mono mt-1 text-[0.6rem] text-muted-foreground">{l}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

const NEWS = [
  { img: nfc, date: "2025", tag: "Διαγωνισμοί", t: "3η θέση στο New Flying Competition με το HERMES VII" },
  { img: quad, date: "2026", tag: "Projects", t: "Ξεκινά το The Quad Project: το πρώτο μας αυτόνομο drone" },
  { img: team, date: "2026", tag: "Διαγωνισμοί", t: "Στο Air Cargo Challenge της Στουτγάρδης με το HERMES VIII" },
  { img: workshop, date: "2026", tag: "Δράσεις", t: "Νέα workshops σχεδίασης και κατασκευής UAV" },
  { img: conference, date: "2026", tag: "Χορηγίες", t: "Ανοίγουν τα πακέτα χορηγίας για τη σεζόν 2026–27" },
  { img: rockets, date: "2027", tag: "Στόχοι", t: "Προς το BMFA Payload Challenge και το IMAV 2027" },
];

function News() {
  return (
    <section id="news" className="scroll-mt-20 py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead k="Latest news" title="Τα νέα μας" />
      </div>
      <div className="group overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        <div className="animate-marquee-slow flex w-max gap-4 group-hover:[animation-play-state:paused]">
          {[...NEWS, ...NEWS].map((n, i) => (
            <article key={i} aria-hidden={i >= NEWS.length} className="relative aspect-square w-64 shrink-0 overflow-hidden rounded-3xl border border-border md:w-80">
              <img src={n.img} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent" />
              <span className="label-mono glass absolute left-4 top-4 rounded-full px-3 py-1 text-accent">{n.tag}</span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="label-mono text-primary">{n.date}</p>
                <h3 className="mt-2 font-sans text-base font-bold leading-snug md:text-lg">{n.t}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function History() {
  return (
    <section id="history" className="px-5 py-16 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead k="Flight log · 2006 → 2026" title="Η τροχιά μας" />
        <div className="relative">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-primary via-accent to-transparent md:left-1/2" />
          {HISTORY.map(([y, e, r], i) => (
            <div key={y + e} className={`reveal relative mb-8 flex pl-12 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}>
              <span className={`absolute left-[11px] top-6 h-3 w-3 rounded-full ${r.includes("🏆") ? "bg-primary glow-thrust" : "bg-accent"} ${i % 2 ? "md:-left-1.5" : "md:left-auto md:-right-1.5"}`} />
              <div className={`glass w-full rounded-2xl p-5 transition-transform hover:-translate-y-1 ${r.includes("🏆") ? "border-primary/60" : ""}`}>
                <p className="font-display text-3xl font-extrabold text-gradient">{y}</p>
                <p className="label-mono mt-1 text-accent">{e}</p>
                <p className="mt-2 text-muted-foreground">{r}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Future() {
  const goals = [
    { i: Navigation, tone: "text-primary", bar: "bg-thrust-gradient", t: "BMFA Payload Challenge 2027", d: <>Με νέο αεροσκάφος: το <b className="text-foreground">HERMES IX</b>.</> },
    { i: Cpu, tone: "text-accent", bar: "bg-plasma-gradient", t: "IMAV Contest & Conference", d: <>Με το <b className="text-foreground">αυτόνομο quadcopter</b>.</> },
  ];
  return (
    <section className="px-5 py-12 md:py-20">
      <div className="reveal mx-auto max-w-6xl">
        <p className="label-mono text-accent">Next destination · 2026–27</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-4xl">Επόμενοι στόχοι</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2 md:gap-4">
          {goals.map(({ i: I, tone, bar, t, d }) => (
            <div key={t} className="glass relative flex items-center gap-4 overflow-hidden rounded-2xl p-4 md:p-6">
              <span className={`absolute inset-y-0 left-0 w-1 ${bar}`} />
              <I className={`h-6 w-6 shrink-0 ${tone}`} />
              <div className="min-w-0">
                <h3 className="font-sans text-base font-bold md:text-lg">{t}</h3>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sponsors() {
  const tiers = [["Boarding", "< 500 €"], ["Premium", "500 € +"], ["Business", "1.500 € +"], ["First Class", "3.000 € +"], ["Stratosphere", "7.000 € +"]];
  return (
    <section id="sponsors" className="py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead k="Supported by" title="Πετάμε χάρη στους χορηγούς μας" sub="Κάθε χρόνο, οι στόχοι μας επιτυγχάνονται μόνο με τη στήριξη των υποστηρικτών μας." />
      </div>
      <div className="relative overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-marquee flex w-max gap-6">
          {[...SPONSORS, ...SPONSORS].map((s, i) => (
            <div key={i} className="grid h-24 w-56 shrink-0 place-items-center rounded-2xl bg-logo-tile p-4">
              <img src={s} alt="Χορηγός" className="max-h-full max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-16 max-w-6xl px-5">
        <div className="reveal grid grid-cols-2 gap-3 sm:grid-cols-5">
          {tiers.map(([t, p], i) => (
            <div key={t} className="glass group rounded-2xl p-5 transition-all hover:-translate-y-2 hover:border-primary/60" >
              <p className="label-mono text-muted-foreground">Tier 0{i + 1}</p>
              <p className="mt-2 font-display text-lg font-semibold">{t}</p>
              <p className="mt-1 text-primary">{p}</p>
            </div>
          ))}
        </div>
        <a href="mailto:marketing.athens@euroavia.eu" className="mt-8 inline-flex items-center gap-2 rounded-full bg-thrust-gradient px-6 py-3 font-semibold text-primary-foreground glow-thrust transition-transform hover:scale-105">
          Γίνε χορηγός <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-void/80 px-5 py-16 backdrop-blur">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <img src={logo} alt="EUROAVIA Athens" className="h-20 w-20 mix-blend-screen" />
          <p className="mt-4 font-display text-2xl font-extrabold">Let's put it<br /><span className="text-gradient">in the air.</span></p>
        </div>
        <div className="space-y-3 text-muted-foreground">
          <p className="label-mono text-accent">Γραφείο</p>
          <p className="flex gap-2"><MapPin className="h-5 w-5 text-primary" /> Ηρώων Πολυτεχνείου 9, Ζωγράφου</p>
          <p className="flex gap-2"><Phone className="h-5 w-5 text-primary" /> +30 694 835 8052</p>
          <a href="mailto:marketing.athens@euroavia.eu" className="flex gap-2 hover:text-foreground"><Mail className="h-5 w-5 text-primary" /> marketing.athens@euroavia.eu</a>
        </div>
        <div className="space-y-3 text-muted-foreground">
          <p className="label-mono text-accent">Social</p>
          <a href="https://instagram.com/euroavia_athens" target="_blank" rel="noreferrer" className="flex gap-2 hover:text-foreground"><Instagram className="h-5 w-5 text-primary" /> @euroavia_athens</a>
          <a href="https://www.linkedin.com/company/euroavia-athens" target="_blank" rel="noreferrer" className="flex gap-2 hover:text-foreground"><Linkedin className="h-5 w-5 text-primary" /> EUROAVIA Athens</a>
        </div>
      </div>
      <p className="label-mono mx-auto mt-12 max-w-6xl text-muted-foreground">© {new Date().getFullYear()} EUROAVIA Athens · NTUA</p>
    </footer>
  );
}
