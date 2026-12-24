import {
  type Register,
  REGISTER_LABEL,
  REGISTER_COLOR,
  REGISTER_ORDER,
} from "./registers";

export { REGISTER_LABEL, REGISTER_COLOR, REGISTER_ORDER };
export type { Register };

export type LinkKind = "site" | "social" | "press" | "gallery" | "video" | "repo";

export type ProjectLink = {
  label: string;
  href: string;
  kind: LinkKind;
};

// A credited organisation, optionally linked to its own site.
export type Credit = string | { name: string; href: string };

export function creditName(credit: Credit) {
  return typeof credit === "string" ? credit : credit.name;
}

export type ProjectCta = {
  label: string;
  href: string;
};

export type ProjectVideo = {
  label: string;
  embed: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  year?: number | string;
  place: string;
  register: Register;
  // Additional categories this project also belongs to (e.g. architectural
  // photography that reads as both architecture and art).
  tags?: Register[];
  // Shown only in Selected Works, kept out of the Archive (e.g. the combined
  // consultancy sheet whose individual projects live in the Archive).
  heroOnly?: boolean;
  body: string;
  // Long-form page copy, one paragraph per blank-line-separated block.
  // Rendered only on the project page; `body` stays the short card summary.
  detail?: string;
  // Labelled meta rows shown under the title, Komma-style credits block.
  meta?: { label: string; items: { text: string; href?: string }[] }[];
  commissionedBy?: Credit;
  partners?: Credit[];
  links?: ProjectLink[];
  cta?: ProjectCta;
  video?: ProjectVideo;
  cover?: string;
  coverAlt?: string;
};

import fs from "fs";
import path from "path";

export function getProjectGallery(slug: string): string[] {
  const dir = path.join(process.cwd(), "public", "projects", slug);
  try {
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return [];
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort()
      .map((f) => `/projects/${slug}/${f}`);
  } catch {
    return [];
  }
}

export type ProjectLogo = { src: string; name: string };

// Credit logos live in public/logos/<slug>/, kept out of public/projects/<slug>/
// so the gallery scan never picks them up. Numeric filename prefixes set the
// order (01-ethereum-foundation.svg), and the rest of the filename becomes the
// alt text. The row renders only for files that are actually on disk.
export function getProjectLogos(slug: string): ProjectLogo[] {
  const dir = path.join(process.cwd(), "public", "logos", slug);
  try {
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return [];
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(svg|png|webp)$/i.test(f))
      .sort()
      .map((f) => ({
        src: `/logos/${slug}/${f}`,
        name: f
          .replace(/\.[^.]+$/, "")
          .replace(/^\d+[-_]/, "")
          .replace(/[-_]+/g, " "),
      }));
  } catch {
    return [];
  }
}

export const LINK_KIND_LABEL: Record<LinkKind, string> = {
  site: "Site",
  social: "Social",
  press: "Press",
  gallery: "Gallery",
  video: "Video",
  repo: "Repository",
};

export const projects: Project[] = [
  {
    slug: "komma",
    title: "Komma",
    year: "active",
    place: "Berlin",
    register: "system-design",
    body: "Venture collective working from place to find where land and housing stay locked in speculation, then building the legal, cultural, economic and digital scaffolding that lets communities hold them as commons. Headline frame: unwinding enclosures. Contributor.",
    links: [{ label: "komma.systems", href: "https://komma.systems", kind: "site" }],
    cta: {
      label: "Partner inquiries",
      href: "mailto:clara@komma.systems?subject=Komma — partnership inquiry",
    },
  },
  {
    slug: "network-sovereignties",
    title: "Network Sovereignties for Land and Housing Commons",
    year: 2024,
    place: "SOAM Residency, with BlockchainGov",
    register: "system-design",
    tags: ["housing-commons", "edge-tech"],
    body: "Research essay on network sovereignties as vehicles for land and housing commons, through the case of Catalonia's Fundació Emprius. With BlockchainGov, edited by Sofia Cossar.",
    links: [
      {
        label: "Read the essay",
        href: "https://soam-essays.vercel.app/essays/03_clara/",
        kind: "press",
      },
    ],
  },
  {
    slug: "exclosure",
    title: "Exclosure",
    year: "active",
    place: "Catalonia, Berlin",
    register: "system-design",
    tags: ["housing-commons"],
    body: "Komma's research programme on how a commons protects itself. An enclosure fences people in so that land, labour and knowledge can be controlled. An exclosure fences a place off so that the people who live with it can govern it on their own terms, using the enclosing system's own instruments to do it.",
    detail: `An enclosure fences people in so that land, labour and knowledge can be controlled. An exclosure fences a place off so that the people who live with it can govern it on their own terms. The commons that last tend not to escape the system that encloses them. They stay inside it and turn its own instruments, title, ground lease, covenant and code, into a protective membrane around a pocket of autonomy.

## Five conditions

Following Nabben, De Filippi and Schingler (2026), we describe an exclosure through five conditions. It is bounded, with a legal or technical edge separating it from the market around it. It leverages the rules of the enclosing system to set up its own governance. It runs on alternative governance, with members in control and stewardship written into the founding documents. It is embedded in and governed within its local economy, so it is not about escape. And it is defended, through legal, financial and social layers, with technical tools emerging as a fourth.

## When boundaries harden

Conflict sets boundaries between groups by strengthening group consciousness and awareness of separateness, which is Simmel as Coser reads him. Tilly traces the same dynamic to its harder end, where actors on at least one side respond to the boundary being activated by coordinating attacks across it. An exclosure under pressure therefore risks hardening into the closed category it set out to escape, which is why we treat the permeability of the boundary as something to maintain actively.

## Three membranes

We extend that account by treating the membrane as something practised at three scales. The membrane of the body is a group's capacity to sense, regulate and attend together, and the decisions taken there set how hard the boundary becomes and how deeply people are connected. The membrane of the mechanism is the set of legal, financial and digital instruments that give the boundary its form and allow it to be defended. The membrane of the land is the place itself, lived in, worked and governed by the people who hold it in common.

These depend on one another. A sound legal structure fails where the group behind it cannot meet its own tensions, and a well-attuned group stays exposed while its land sits under someone else's title. An exclosure is one practice expressed through three membranes.

## How exclosures spread

The mechanisms that keep land and housing in common tend to stay locked inside the places that invented them, held in founding documents, local custom and the memory of whoever negotiated them. Each community rebuilds its membrane largely alone while the enclosing system learns quickly and at scale.

The proposition is that exclosures can accumulate. When the instruments behind one commons are gathered, described and compared, another place can read them, adapt them to its own law and economy, and write its own experience back into the shared record. One community's mechanism can protect another's commons. EXCLOSURE is the research programme through which that proposition gets tested, and A Tale of Planetary Enclosure is the compendium where the findings accumulate.

## Convenings

The Exclosure residency runs from 23 to 30 January 2027 in Leysin, in the Swiss Alps, by invitation.`,
    links: [
      { label: "exclosu.re", href: "https://exclosu.re/", kind: "site" },
      { label: "The theory", href: "https://exclosu.re/theory", kind: "press" },
      { label: "komma.systems", href: "https://komma.systems", kind: "site" },
    ],
  },
  {
    slug: "tourism-housing",
    title: "Tourism-to-Housing Bond",
    year: "active",
    place: "Barcelona",
    register: "system-design",
    tags: ["housing-commons", "edge-tech"],
    body: "A bond that moves tourism revenue into housing bought permanently out of the market. Operators and savers subscribe into a pool that stands funded before a building comes up, a cooperative draws on it to buy inside the window the law gives it, and the subscriber gets principal, coupon and a verified count of the homes delivered. Working prototype.",
    detail: `A bond that tourism businesses, foundations and savers can buy, issued as a participatory title under Catalan cooperative law and accumulating into a pool that stands funded before any particular building comes up, to fund social housing for locals. Subscribers get their principal back with interest, and a certificate counting the homes it secured.

## The problem

Barcelona is 102 square kilometres holding around 1.6 million people, bounded by the sea, Collserola and two rivers, so the housing stock that exists now is close to the stock the city will ever have, and the variables left are who owns it and on what terms. Between 2013 and 2023 rents in the metropolitan area rose by 66.7% while household income rose by 28.1%, and social housing sits between 1.5 and 2% of the stock against figures an order of magnitude higher in comparable European cities.

The budget set against that is 239.1 million euros for housing in 2026, of which 20 million is allocated to pre-emption and retraction, while direct tourism in the city moves €10.4 billion a year and four Gaudí sites between them turn over more than €265 million. The capital needed to buy a building before the speculative market does is the one thing non-profit housing in Barcelona cannot reach in time.

Tourism does pay a tax on every night stayed, and since the reform of March 2026 a share of it is earmarked for housing policy. It arrives as policy, across the whole of Catalonia, on a budget cycle, and never as capital in a cooperative's hands in the fortnight that cooperative needs it.

:: €239.1m | Barcelona housing budget, 2026

:: €10.4bn | direct tourism revenue, per year

:: €265m | annual turnover, four Gaudí sites

## Existing window opportunities

Catalan law creates windows in which a building can be bought by the people who already live in it, or by a cooperative or social provider acting with them. Each one opens for a fixed period and then closes, and getting through it takes three things at the same time, a community organised enough to decide, a legal structure able to hold the property, and the capital to pay before the building reaches the open market. The organising is usually the part that already exists.

A sale triggers the right of first refusal, *dret de tanteig i retracte* (the right of first refusal and retraction), held by the administration and extended by the Barcelona ordinance of December 2025, which declared the whole municipal territory a pre-emption area and ceded the right to buy entire buildings to social entities. The holder has two months to answer and silence counts as waiver. The city has acquired around 1,600 homes this way, 329 of them through pre-emption. About 10,000 tourist-flat licences end in November 2028 and the council has said it will not renew them. Across Catalonia 43,077 protected homes lose their qualification by 2030 and pass to the open market. Two more windows open without the law doing anything, when a landlord worn down by a rent strike becomes willing to sell to the tenants organised against him, and when a fund rotating out of residential reaches the end of its holding period. The Sindicat de Llogateres counts 73 buildings with organised tenants across Catalonia, 39 of them in Barcelona.

Those last two are the hard ones. Where the right of first refusal applies, the price for a whole residential building cannot exceed the average registered for sales in the neighbourhood, less the estimated cost of rehabilitation. A negotiated sale carries no such ceiling, so the owner holds out for what the market would pay. Casa Orsola went through because the city council paid, and most buildings with organised tenants will not have a council behind them.

The law gives two months. Forming a cooperative, agreeing a price, checking the title and raising several million euros takes considerably longer than two months, so the money has to be standing before the notice arrives.

## Transvestment theory

The theory this sits in is transvestment, a term Dmytri Kleiner and Baruch Gottlieb coined for value moved out of the system that produced it and into commons it can no longer be withdrawn from, developed further since by Michael Haupt. They were writing about where value ends up, and the design question I am working on is what has to be true of the instrument for the crossing to hold in one direction when the money is lent and not given. Here the money comes back with its coupon on a four-year term, and the building does not, because the lock sits in the deed and in the cooperative's own statutes, where it does not depend on anyone's continuing good intentions.

That placement follows the argument David Bollier and Silke Helfrich make in Free, Fair and Alive, that property's working habit is the right to exclude and the right to sell, so a commons has to hold wealth in a form where no single party can alienate it, a future board of the cooperative included. I worked through how that holds up in Catalan law in an essay on Fundació Emprius written with BlockchainGov, which is where the legal wrappers used here come from.

## How it works

### 01 The subscribers

Tourism operators, foundations and ordinary savers subscribe a participatory title (*títol participatiu*) under Catalan cooperative law, nominative and restricted in circulation, in units of a thousand euros over four years.

### 02 The issuer

The title is issued through an ethical finance cooperative that already does this, which means the instrument sits inside cooperative law and needs no new licence, no prospectus under the eight million euro exemption, and no registrar.

### 03 The pool

Subscriptions accumulate into a pool that stands funded before any particular window opens, at a fixed rate set by a governance council made up in thirds of the administration, the contributors and the residents. The rate being fixed and council-set, instead of tracking what the funded projects earn, is what keeps the pool outside the Spanish collective investment regime, where the test is whether the investor's return depends on collective results.

### 04 The purchase

A housing cooperative, a tenants' union buying its own building, or a social provider draws on the pool inside the window the law gives it. Residents hold a right of use they cannot capitalise, resale is blocked in the deed, and they repay through an affordable use fee that services the coupon.

### 05 The proof

A steward verifies what was delivered and the pool issues one certificate carrying two attestations that cannot be shown separately, the first recording what was subscribed and when, the second recording the homes secured, with household-years of secure tenure behind the headline figure because a first-loss contribution never fully funds any single flat and attributing flats pro rata would be a fiction.

@@flows

## Why operators pay in

### The capital loop

Operators subscribe, the pool lends into housing that comes off the market permanently, residents repay through use fees, and the subscriber gets principal and coupon back on a four-year term. Sitting in first-loss position, the contribution carries credit at several times its own size, so a modest subscription moves a real building.

### The reputation loop

Subscribing earns the certificate, over three levels, on the mechanic a restaurant guide uses, where the recognition is scarce, awarded by somebody else, and can be taken away. Volume subscribed qualifies a tier and verified delivery confirms it. Operators compete for the level, travellers who care choose the rated ones, and the social licence that follows is worth more in a city arguing about licences than the coupon is.

## Design principles

### Ownership to stewardship

Every building funded is resident-stewarded and locked out of resale in the deed, so the stock of permanently affordable housing only grows.

### A reputation somebody else awards

The certificate is verified by a steward and can be withdrawn, which is what separates it from the impact claims a tourism business can write about itself.

### Counted in homes secured

The only measure is homes taken permanently out of the market, with household-years of secure tenure behind the figure, and the certificate carries both.

## Barcelona demonstrator

The appetite on the funding side is already demonstrated in Barcelona. Coop57's last participatory title issue raised two million euros in under an hour from around 213 savers, at 2 to 2.25% over four years, and La Borda financed 28% of its build with the same instrument. The Sindicat de Llogateres counts 73 buildings with organised tenants across Catalonia, 39 of them in Barcelona, which is the pipeline this would draw on.

:: €2m | raised by Coop57 in under an hour

:: 213 | savers who subscribed it

:: 28% | of La Borda's build financed this way

Two buildings have been taken out of the market this way already, both the hard way. Casa Orsola was bought in February 2025 for 9.2 million euros by the city council with Hàbitat3, after a campaign that reached the national press. Cal Bloke followed in December with seven homes through pre-emption and public financing. Between them they prove the two halves separately, that savers will lend into cooperative housing at a modest fixed rate and that the legal route to taking a building off the market works. In both cases the money was assembled after the window of opportunity had already opened. For this to work more than once, the funds have to be standing and ready to commit before the next window comes, so that a building can be bought and locked in as social housing inside the time the law allows.

## Get involved

The mechanism needs three counterparties, and each one is a different ask.

>> Tourism operators and businesses | Join a founding cohort and help design the certificate you would compete to earn.

>> Housing cooperatives, unions and social providers | Bring a building with a window on it and test the pool against a real clock.

>> Ethical finance, municipalities and foundations | Host the issue, take the administration seat on the governance council, or seed the first-loss position that carries the credit.`,
    meta: [
      {
        label: "Stage",
        items: [
          {
            text: "Working prototype",
            href: "https://github.com/komma-systems/tourism-to-housing",
          },
        ],
      },
      { label: "Place", items: [{ text: "Barcelona, Catalonia" }] },
      { label: "Built at", items: [{ text: "ETHGlobal Mumbai, November 2026" }] },
      {
        label: "Presented",
        items: [
          {
            text: "Collaborative Finance Gathering 2025",
            href: "https://collaborative-finance.net/",
          },
          {
            text: "Collaborative Finance Gathering 2026",
            href: "https://collaborative-finance.net/",
          },
          { text: "KERNEL0X, block 10", href: "https://www.kernel.community/" },
        ],
      },
    ],
    links: [
      {
        label: "github.com/komma-systems/tourism-to-housing",
        href: "https://github.com/komma-systems/tourism-to-housing",
        kind: "repo",
      },
      {
        label: "Prototype",
        href: "https://tourism-to-housing.pages.dev",
        kind: "site",
      },
      {
        label: "Tourism-to-Housing Impact Fund, Komma",
        href: "https://www.komma.systems/en/tourism-to-housing",
        kind: "site",
      },
      {
        label: "Network Sovereignties for Land and Housing Commons",
        href: "https://soam-essays.vercel.app/essays/03_clara/",
        kind: "press",
      },
    ],
    cta: {
      label: "Partner inquiries",
      href: "mailto:clara@komma.systems?subject=Tourism-to-Housing bond, partnership inquiry",
    },
  },
  {
    slug: "innover",
    title: "InnoVER",
    year: "2026 to 2028",
    place: "Schleswig-Holstein, Mecklenburg-Vorpommern",
    register: "edge-tech",
    tags: ["system-design"],
    body: "Citizens' assembly recording and sensemaking platform for two rural district administrations in northern Germany, delivered with nextlearning e.V. and funded through the federal WIR! programme. Komma carries the scoping, the data protection work and the design principles for how public speech is recorded, de-identified and reused.",
    detail: `## The work

InnoVER builds a tool that records a citizens' assembly in the room, de-identifies what was said, and turns it into material an administration can act on. It runs in two rural districts, Herzogtum Lauenburg in Schleswig-Holstein and Ludwigslust-Parchim in Mecklenburg-Vorpommern, as a funded service contract with nextlearning e.V. (Politics for Tomorrow) inside the Landvorteil alliance, where more than fifty research, administrative, business and civil society partners work on how the two districts hold together. The money comes from the German federal research ministry's WIR! programme.

## What it has to protect

Recording residents in a public room produces an archive that can later be read by someone they never spoke to. So the platform holds no biometric speaker identity. Voiceprints and diarisation came out in October 2026, and the system cannot say who said what unless a person chooses to claim a label. De-identification runs before anything is stored and fails closed, so a redaction model that cannot load stops the worker, an inference error drops the job, and a deployment missing its redaction configuration is refused outright. Capture, storage and inference all stay on European infrastructure.`,
    commissionedBy: {
      name: "nextlearning e.V. (Politics for Tomorrow)",
      href: "https://www.politicsfortomorrow.eu/",
    },
    partners: [
      { name: "Komma", href: "https://komma.systems" },
      "Landvorteil alliance",
      { name: "Bravno", href: "https://bravno.com/" },
    ],
    links: [
      { label: "braid.talk", href: "https://braid.talk/", kind: "site" },
      { label: "innover.kair.is", href: "https://innover.kair.is/", kind: "site" },
      { label: "komma.systems", href: "https://komma.systems", kind: "site" },
    ],
  },
  {
    slug: "dharavi",
    title: "Ex:Risk Dharavi",
    year: 2026,
    place: "Mumbai",
    register: "art",
    tags: ["system-design", "edge-tech"],
    body: "Participatory generative light installation, first in the Ex:Risk series, on permanence and belonging in territories at risk of dispossession. Built with Meld and Kair, and shown at Devcon 8 in Mumbai as part of the Infinite Garden Artist Cohort.",
    detail: `## The series

Ex:Risk is a series of pieces on displacement, each one made where people stand to lose the place they live. The name points at the moment the work is for, ex ante, while the risk is still forming and there is still time to head it off. A record of belonging that exists before displacement threatens a community can protect it; assembled afterwards, it can only mourn. Each piece takes one context and the particular way dispossession is being arranged there, and works through demonstration, participatory recording and installation, so that the question lands in front of the people it concerns while they can still do something with it.

## Dharavi

In Mumbai, displacement turns on who counts as a resident. Dharavi, around six hundred thousand people on some six hundred acres, is being redeveloped, and the scheme promises a resident a flat only if they can prove they lived there before the year 2000, with renters left out of the count altogether. The piece opens the questions underneath that cut-off, which are who issues the proof, what counts as proof that you belong to a place, and what belonging means at all while that is unsettled.

## The piece

We record the voices of people in Dharavi, asking what it means to belong here, and as each voice is gathered the city on screen grows, a settlement built quarter by quarter out of what residents say. The generative system runs on a small set of hard-coded rules that reproduce the way an informal neighbourhood densifies, so the form comes out of the rules and the rules come out of what was said. It keeps building, eroding and rebuilding with no end state we can name, the way Ethereum lays down a base protocol and leaves what grows on top to whoever shows up.

## What it runs on

Recording and processing happen on hardware and software Komma builds in house, anonymously and privately, with Meld as the sensing layer and Kair as the ontology holding what gets recorded, the same pairing behind the citizens' assembly work with two German district administrations. Using it on dispossession tested whether tooling built to hold deliberation can hold testimony, where the consequences of a record being wrong, or being read by the wrong party, are considerably higher.

## Shown

Devcon 8, Mumbai, November 2026, as part of the Infinite Garden Artist Cohort, alongside a talk on programmable cadastral institutions and land rights for informal settlements.

## Credits

>> Concept, art direction, research and software integrations | Clara Gromaches

>> MELD and BRAID, hardware and software | Charlie Fisher and Robert Matijevic (Bravno)

>> Hardware assembly | Maker's Asylum Goa, Sahil Nayak and Swayam Kavlekar

>> Software architecture | Jordi Aulet

>> Facilitation in Dharavi | Reality Gives, and Reality Tours and Travel

>> Voice recording in Dharavi | Boomika Devendran`,
    commissionedBy: {
      name: "Ethereum Foundation, Infinite Garden Artist Cohort 2026",
      href: "https://ethereum.foundation/",
    },
    partners: [
      { name: "Komma", href: "https://komma.systems" },
      { name: "Bravno", href: "https://bravno.com/" },
      { name: "Maker's Asylum Goa", href: "https://makersasylum.com/" },
      { name: "Reality Gives", href: "https://realitygives.org/" },
      {
        name: "Reality Tours and Travel",
        href: "https://realitytoursandtravel.com/",
      },
    ],
    links: [
      {
        label: "Programmable Cadastral Institutions, Devcon 8",
        href: "https://www.youtube.com/watch?v=06HZ44X_jTs",
        kind: "video",
      },
    ],
  },
  {
    slug: "dorg",
    title: "dOrg",
    year: "2021 to 2026",
    place: "Startup DAO",
    register: "edge-tech",
    body: "Ops team at a startup DAO. A web3-native organisational form: distributed contributors, mechanism-based coordination, no boss.",
    links: [{ label: "dorg.tech", href: "https://www.dorg.tech/", kind: "site" }],
  },
  {
    slug: "w3st",
    title: "W3ST",
    year: 2022,
    place: "Remote",
    register: "edge-tech",
    body: "Advising on architecture, co-livings and strategy.",
    links: [{ label: "w3st.xyz", href: "https://www.w3st.xyz/", kind: "site" }],
  },
  {
    slug: "communitaz",
    title: "Communitaz",
    year: 2020,
    place: "Prototype",
    register: "edge-tech",
    body: "Community housing DAO templates prototype.",
    links: [
      {
        label: "github.com/jpaulet/comunitas",
        href: "https://github.com/jpaulet/comunitas?tab=readme-ov-file",
        kind: "repo",
      },
    ],
  },
  {
    slug: "fortia",
    title: "Fortià",
    year: "ongoing",
    place: "Fortià, Catalonia",
    register: "housing-commons",
    body: "Project viability research and community incubation for a social housing co-op in stewardship model. 16 new-built homes with backyards on plots leased by the city council.",
    partners: [
      "Ajuntament de Fortià",
      "Diputació de Girona",
      "Fil a l'agulla",
      "Grupo Integral",
      "Col·lectiu Ronda",
      "Undos Arquitectura",
    ],
    links: [
      {
        label: "@coop_habitatge_fortia on Instagram",
        href: "https://www.instagram.com/coop_habitatge_fortia/",
        kind: "social",
      },
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/YUnYo0uDiysgLLt1hqGP",
        kind: "gallery",
      },
      {
        label: "Empordà — Fortià engega els motors per crear una cooperativa d'habitatges",
        href: "https://www.emporda.info/comarca/2024/04/11/fortia-engega-motors-cooperativa-habitatges-100787549.html",
        kind: "press",
      },
    ],
  },
  {
    slug: "la-cellera-de-ter",
    title: "La Cellera de Ter",
    year: "ongoing",
    place: "La Cellera de Ter, Catalonia",
    register: "housing-commons",
    body: "Project viability research and community incubation for two social housing co-ops in stewardship model, refurbishing municipal buildings. Currently advancing in one property as a three-apartment co-operative.",
    partners: [
      "Ajuntament de la Cellera de Ter",
      "Diputació de Girona",
      "Grupo Integral",
      "Col·lectiu Ronda",
      "Sostre Cívic",
      "Undos Arquitectura",
    ],
    links: [
      {
        label: "@cooperativalacellera on Instagram",
        href: "https://www.instagram.com/cooperativalacellera/",
        kind: "social",
      },
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/3HLvEAJPmBp6p52VJkCK",
        kind: "gallery",
      },
      {
        label: "3Cat Telenotícies — La Cellera de Ter impulsa dos projectes d'habitatge",
        href: "https://www.ccma.cat/3cat/la-cellera-de-ter-impulsa-dos-projectes-dhabitatge-perque-la-gent-es-quedi-a-viure-al-poble/video/6180378/",
        kind: "press",
      },
      {
        label: "Diari de Girona — La Cellera i la lluita contra el despoblament a got de vermut",
        href: "https://www.diaridegirona.cat/selva/2022/10/05/cellera-i-lluita-despoblament-got-76818023.html",
        kind: "press",
      },
      {
        label: "Diari de Girona — La Cellera compra un edifici per destinar-lo a habitatge cooperatiu",
        href: "https://www.diaridegirona.cat/comarques/2022/01/10/cellera-compra-edifici-per-destinar-61408943.html",
        kind: "press",
      },
    ],
  },
  {
    slug: "sarria-de-ter",
    title: "Sarrià de Ter",
    place: "Sarrià de Ter, Catalonia",
    register: "housing-commons",
    body: "Project viability research for an eight-apartment social housing co-op with common spaces and shared facilities, on a plot leased by the city council.",
    partners: [
      "Ajuntament de Sarrià de Ter",
      "Diputació de Girona",
      "Grupo Integral",
      "Undos Arquitectura",
    ],
  },
  {
    slug: "la-pera",
    title: "La Pera",
    place: "La Pera, Catalonia",
    register: "housing-commons",
    body: "Project viability research for a ten-apartment social housing co-op, refurbishing an abandoned rural home leased by the city council.",
    partners: [
      "Ajuntament de la Pera",
      "Diputació de Girona",
      "Grupo Integral",
      "Undos Arquitectura",
    ],
    links: [
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/W5o30Y9ro1y8bmPPqrop",
        kind: "gallery",
      },
    ],
  },
  {
    slug: "sant-miquel-de-campmajor",
    title: "Sant Miquel de Campmajor",
    place: "Sant Miquel de Campmajor, Catalonia",
    register: "housing-commons",
    body: "Urban and legal policy research to help a rural council activate affordable and social housing commons in abandoned old buildings.",
    partners: [
      "Ajuntament de Sant Miquel de Campmajor",
      "Diputació de Girona",
      "Adela Geli",
      "Undos Arquitectura",
    ],
  },
  {
    slug: "emprius-fundacio",
    title: "Emprius Fundació",
    year: "ongoing",
    place: "Catalonia",
    register: "housing-commons",
    body: "Member and advisor. The foundation builds rural commons: acquiring and ceding housing to community projects, stewarding productive lands, and promoting shared tools for rural life. Its guiding principles are communalism and ruralism.",
    video: {
      label: "Introduction on YouTube",
      embed: "https://www.youtube-nocookie.com/embed/Jp5L2uKz1ks",
      href: "https://www.youtube.com/watch?v=Jp5L2uKz1ks",
    },
    links: [
      { label: "emprius.cat", href: "https://emprius.cat/", kind: "site" },
      {
        label: "Guia d'habitatge cooperatiu al món rural (guide)",
        href: "https://emprius.cat/guia-habitatge-cooperatiu/",
        kind: "press",
      },
    ],
  },
  {
    slug: "masies-x-viure",
    title: "MasiesxViure",
    place: "Catalonia",
    register: "housing-commons",
    body: "Advisor on a prototype app matching the stakeholders involved in rural housing co-op projects in Catalonia, to accelerate project development.",
    links: [
      {
        label: "masiesxviure.cat",
        href: "https://www.masiesxviure.cat/",
        kind: "site",
      },
    ],
  },
  {
    slug: "girona-house",
    title: "Girona House",
    place: "Girona, Catalonia",
    register: "regen-architecture",
    tags: ["art"],
    body: "Architecture and photography.",
    partners: ["Auquer i Prats Arquitectures"],
    links: [
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/9GiF13QwvZuNevOJntEy",
        kind: "gallery",
      },
    ],
  },
  {
    slug: "earth-house",
    title: "Earth House",
    place: "Catalonia",
    register: "regen-architecture",
    tags: ["art"],
    body: "Architectural photography of an earthen-walled house.",
    partners: ["Auquer i Prats Arquitectures"],
    links: [
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/3qfBzkSZ5eRij50gpZL7",
        kind: "gallery",
      },
    ],
  },
  {
    slug: "verges-house",
    title: "Verges House",
    year: "WIP",
    place: "Verges, Catalonia",
    register: "regen-architecture",
    tags: ["art"],
    body: "Single-family rural house, currently in development.",
    partners: ["Auquer i Prats Arquitectures"],
    links: [
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/mylsjOmQBbMpaUmoefaP",
        kind: "gallery",
      },
    ],
  },
  {
    slug: "foixa-guest-house",
    title: "Foixà Guest House",
    year: "unbuilt",
    place: "Foixà, Catalonia",
    register: "regen-architecture",
    body: "Guest house project, unbuilt.",
    partners: ["Auquer i Prats Arquitectures"],
    links: [
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/dPTfExY8U3XS7v1qfnqV",
        kind: "gallery",
      },
    ],
  },
  {
    slug: "pirineu-house",
    title: "Pirineu House",
    year: "WIP",
    place: "Pyrenees, Catalonia",
    register: "regen-architecture",
    body: "House in the Pyrenees, currently in development.",
    partners: ["Auquer i Prats Arquitectures"],
    links: [
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/ygExqqy1xDgW9ayq64Pz",
        kind: "gallery",
      },
    ],
  },
  {
    slug: "garrigoles-house",
    title: "Garrigoles House",
    year: "WIP",
    place: "Garrigoles, Catalonia",
    register: "regen-architecture",
    body: "House currently in development.",
    partners: ["Auquer i Prats Arquitectures"],
    links: [
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/xJmbIs0zO7kfzuOYcjek",
        kind: "gallery",
      },
    ],
  },
  {
    slug: "elders-residency",
    title: "Elders residency in a rural public centre",
    year: "unbuilt",
    place: "Catalonia",
    register: "regen-architecture",
    body: "Unbuilt project for a rural public elders residency.",
    partners: ["Carolina Mejía"],
    links: [
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/Pb5yI6TBhMWEOMNMMiZM",
        kind: "gallery",
      },
    ],
  },
  {
    slug: "barragan-studio",
    title: "Barragán Studio",
    place: "Mexico City",
    register: "regen-architecture",
    tags: ["art"],
    body: "Architectural photography of Luis Barragán's studio.",
    links: [
      {
        label: "Gallery",
        href: "https://indify.co/widgets/live/gallery/uMutRAMCAbCpSJJlX8Wj",
        kind: "gallery",
      },
    ],
  },
  {
    slug: "entropy-india",
    title: "Entropy and urban landscape in India",
    year: 2019,
    place: "India, exhibited in Catalonia",
    register: "art",
    tags: ["regen-architecture"],
    body: "Architectural and urban-landscape photography from India, commissioned for L'Àlbum de l'arquitecte and exhibited at the Col·legi d'Arquitectes de Catalunya in Girona, Figueres and Olot.",
    links: [
      {
        label: "panorama.pm",
        href: "https://panorama.pm/project/entropy-and-urban-landscape-in-india/",
        kind: "gallery",
      },
    ],
  },
  {
    slug: "lluernia",
    title: "Lluèrnia",
    year: 2023,
    place: "Olot, Catalonia",
    register: "art",
    body: "Commissioned light work for Lluèrnia, Olot's festival of fire and light, shown as part of a collective presentation.",
  },
  {
    slug: "rural-housing-consultancy",
    title: "Rural co-op viability consultancies",
    year: "ongoing",
    place: "Catalonia",
    register: "housing-commons",
    heroOnly: true,
    body: "Advising rural municipalities on policy-making for affordable housing, and enabling the co-operatives that deliver it, on municipal land and buildings.",
    partners: [
      "Undós Arquitectura",
      "Grupo Integral",
      "Col·lectiu Ronda",
      "Per viure",
      "Sostre Cívic",
    ],
    links: [
      {
        label: "Sant Miquel de Campmajor",
        href: "/work/sant-miquel-de-campmajor",
        kind: "site",
      },
      { label: "Sarrià de Ter", href: "/work/sarria-de-ter", kind: "site" },
      { label: "La Pera", href: "/work/la-pera", kind: "site" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const HERO_ORDER: string[] = [
  // Regenerative architecture
  "earth-house",
  "girona-house",
  "verges-house",
  // Housing commons
  "fortia",
  "la-cellera-de-ter",
  "rural-housing-consultancy",
  "emprius-fundacio",
  // System design
  "network-sovereignties",
  "tourism-housing",
  "exclosure",
  "innover",
  // Art (at the end)
  "dharavi",
];

export function getHeroProjects(): Project[] {
  return HERO_ORDER.map((slug) => projects.find((p) => p.slug === slug)).filter(
    (p): p is Project => Boolean(p),
  );
}

export function getArchiveProjects(): Project[] {
  const heroSet = new Set(HERO_ORDER);
  return projects.filter((p) => !heroSet.has(p.slug));
}
