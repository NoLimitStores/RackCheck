import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { Section, SectionHeading } from "@/components/Section";
import AnswerBox from "@/components/AnswerBox";
import BelastingbordFiguur from "@/components/BelastingbordFiguur";
import { PhoneIcon, WhatsAppIcon, MailIcon, CheckIcon, WarningIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Hoe lees ik een belastingbord?",
  description:
    "Leer hoe u een belastingbord van een palletstelling leest: maximaal palletgewicht, vakbelasting, veldlast, vakhoogte, vakbreedte en aantal pallets. Zo voorkomt u overbelasting.",
  alternates: { canonical: "/belastingbord/" },
  openGraph: {
    type: "article",
    title: "Hoe lees ik een belastingbord?",
    description:
      "Lees eenvoudig hoe u een belastingbord van een palletstelling leest en voorkom overbelasting. Meld schade of afwijkingen direct bij RackCheck.",
    url: "/belastingbord/",
  },
};

/** Onderdelen van het belastingbord, genummerd gelijk aan de illustratie. */
const onderdelen = [
  {
    n: 1,
    term: "Maximaal palletgewicht",
    uitleg: "Het zwaarste gewicht dat een enkele pallet mag hebben, inclusief de pallet zelf.",
  },
  {
    n: 2,
    term: "Vakbelasting",
    uitleg: "Het totale gewicht dat op een liggerpaar (een niveau) geplaatst mag worden. Meestal gaat het om twee liggers samen.",
  },
  {
    n: 3,
    term: "Veldlast",
    uitleg: "Het totale gewicht dat alle boven elkaar gelegen liggerniveaus binnen een stellingveld samen mogen dragen.",
  },
  {
    n: 4,
    term: "Vakhoogte (h1, h2, enzovoort)",
    uitleg: "De hoogtematen van de niveaus in de stelling, precies zoals ze op het belastingbord staan aangegeven.",
  },
  {
    n: 5,
    term: "Vakbreedte",
    uitleg: "De lengte van de liggers, oftewel de breedte van een vak tussen twee staanders.",
  },
  {
    n: 6,
    term: "Aantal pallets",
    uitleg: "Het aantal pallets per niveau waarop de aangegeven belasting is gebaseerd.",
  },
];

const aandachtspunten = [
  { icon: WarningIcon, text: "Overschrijd nooit de aangegeven maximale belastingen." },
  { icon: CheckIcon, text: "Verdeel de belasting volgens de voorgeschreven configuratie." },
  { icon: CheckIcon, text: "Controleer of het belastingbord overeenkomt met de werkelijke stellingconfiguratie." },
  { icon: CheckIcon, text: "Laat het belastingbord opnieuw beoordelen wanneer liggerhoogtes of andere onderdelen van de configuratie worden gewijzigd." },
  { icon: WarningIcon, text: "Meld beschadigingen en afwijkingen direct bij de veiligheidsverantwoordelijke." },
  { icon: WarningIcon, text: "Gebruik een beschadigd stellinggedeelte bij mogelijk gevaar niet, totdat het veilig is beoordeeld." },
];

const inspecteurs = [
  { regio: "Midden- en Noord-Nederland", naam: "Marcel Huijs", tel: "+31628808992", display: "+31 6 28808992", knop: "Bel Marcel" },
  { regio: "Zuid-Nederland en België", naam: "Tjeerd Krikhaar", tel: "+31653817775", display: "+31 6 53817775", knop: "Bel Tjeerd" },
];

const waBericht = encodeURIComponent(
  "Goedendag RackCheck, ik heb een vraag of melding naar aanleiding van een belastingbord."
);
const waHref = `https://wa.me/31653817775?text=${waBericht}`;
const mailHref = "mailto:planning@rackcheck.nl?subject=Melding%20naar%20aanleiding%20van%20een%20belastingbord";

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Belastingbord"
        title="Hoe lees ik een belastingbord?"
        intro="Een belastingbord geeft aan hoeveel gewicht uw palletstelling maximaal mag dragen. Door deze informatie goed te lezen, voorkomt u overbelasting en draagt u bij aan een veilige werkomgeving."
        crumbs={[{ name: "Belastingbord", href: "/belastingbord/" }]}
      />

      {/* UITLEG + ILLUSTRATIE */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <AnswerBox question>
            Een belastingbord vertelt u hoeveel gewicht een palletstelling veilig kan
            dragen. Hieronder leest u wat de belangrijkste onderdelen betekenen. Houd
            u altijd aan alle aangegeven maximale waarden tegelijk.
          </AnswerBox>

          <BelastingbordFiguur />

          <figure className="mx-auto mt-8 max-w-xs">
            <div className="overflow-hidden rounded-lg border border-navy-200 bg-white p-3">
              <Image
                src="/images/belastingbord-voorbeeld-leverancier.jpg"
                alt="Voorbeeld van een fysiek belastingbord voor een palletstelling met waarschuwingspictogrammen, een QR-code en een tabel met de maximale belastingen"
                width={250}
                height={177}
                className="mx-auto h-auto w-full"
              />
            </div>
            <figcaption className="mt-2 text-center text-sm text-navy-500">
              Zo ziet een fysiek belastingbord op een palletstelling eruit. Op uw eigen
              bord staan de waarden die bij uw situatie horen ingevuld.
            </figcaption>
          </figure>

          <h2 className="display mt-10 text-2xl text-navy-950 sm:text-3xl">De onderdelen uitgelegd</h2>
          <ol className="mt-6 space-y-4">
            {onderdelen.map((o) => (
              <li key={o.n} className="flex gap-4 rounded-lg border border-navy-100 bg-white p-4 sm:p-5">
                <span
                  aria-hidden
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-500 text-sm font-bold text-white"
                >
                  {o.n}
                </span>
                <div>
                  <h3 className="font-bold text-navy-950">{o.term}</h3>
                  <p className="mt-1 text-navy-700">{o.uitleg}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* REKENVOORBEELD */}
      <Section tone="muted">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Rekenvoorbeeld" title="Vakbelasting en veldlast samen" />
          <div className="mt-6 rounded-xl border border-navy-200 bg-white p-6 sm:p-8">
            <dl className="grid gap-4 sm:grid-cols-3">
              {[
                { k: "Maximale vakbelasting", v: "2.000 kg" },
                { k: "Maximale veldlast", v: "6.000 kg" },
                { k: "Aantal liggerniveaus", v: "4" },
              ].map((item) => (
                <div key={item.k} className="rounded-lg bg-navy-50 p-4 text-center">
                  <dt className="text-sm font-semibold text-navy-500">{item.k}</dt>
                  <dd className="mt-1 text-2xl font-bold text-navy-950">{item.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-navy-700">
              Hoewel ieder liggerniveau maximaal 2.000 kg mag dragen, mogen de vier
              niveaus samen niet meer dan 6.000 kg dragen. De veldlast gaat dus voor op
              de som van de losse niveaus (dat zou 8.000 kg zijn, maar dat mag niet).
            </p>
            <div className="mt-5 flex gap-3 rounded-lg border border-brand-200 bg-brand-50 p-4">
              <WarningIcon className="h-5 w-5 shrink-0 text-brand-700" />
              <p className="text-sm font-semibold text-navy-900">
                Respecteer altijd het maximale palletgewicht, de vakbelasting en de
                veldlast tegelijk. De laagste waarde die van toepassing is, bepaalt wat
                veilig is.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* AANDACHTSPUNTEN */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Veilig werken" title="Belangrijke aandachtspunten" />
          <ul className="mt-6 space-y-3">
            {aandachtspunten.map(({ icon: Icon, text }, i) => (
              <li key={i} className="flex gap-3 rounded-lg border border-navy-100 bg-white p-4">
                <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="text-navy-700">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* MELDEN / CONTACT */}
      <section className="bg-navy-950 text-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-400">Schade melden</p>
          <h2 className="display mt-2 text-3xl sm:text-4xl">Schade of bijzonderheden geconstateerd?</h2>
          <p className="mt-4 text-navy-200">
            Heeft u schade aan uw magazijnstelling ontdekt, twijfelt u over de
            toegestane belasting of komt het belastingbord niet overeen met de huidige
            situatie? Neem direct contact op met RackCheck.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {inspecteurs.map((ins) => (
              <div key={ins.tel} className="flex flex-col rounded-xl border border-navy-800 bg-navy-900 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-brand-400">{ins.regio}</p>
                <p className="mt-1 text-lg font-bold text-white">{ins.naam}</p>
                <p className="mt-0.5 text-sm text-navy-300">{ins.display}</p>
                <a
                  href={`tel:${ins.tel}`}
                  className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded bg-brand-500 px-5 py-3 text-base font-bold text-white transition-colors hover:bg-brand-600"
                >
                  <PhoneIcon className="h-5 w-5" />
                  {ins.knop}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-navy-800 bg-navy-900 p-5">
            <p className="text-lg font-bold text-white">Stuur ons een WhatsApp</p>
            <p className="mt-1 text-sm text-navy-300">
              Stuur eenvoudig een foto van de schade, het belastingbord of de
              betreffende stelling.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded bg-[#25D366] px-5 py-3 text-base font-bold text-navy-950 transition-opacity hover:opacity-90 sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Schade melden via WhatsApp
            </a>
          </div>

          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-navy-800 bg-navy-900 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-bold text-white">Liever mailen?</p>
              <p className="mt-0.5 text-sm text-navy-300">planning@rackcheck.nl</p>
            </div>
            <a
              href={mailHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded border border-navy-700 px-5 py-3 text-base font-bold text-white transition-colors hover:bg-navy-800"
            >
              <MailIcon className="h-5 w-5" />
              Stuur een e-mail
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
