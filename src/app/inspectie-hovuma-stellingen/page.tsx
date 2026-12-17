import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import PageHeader from "@/components/PageHeader";
import { Section, SectionHeading } from "@/components/Section";
import AnswerBox from "@/components/AnswerBox";
import FAQ from "@/components/FAQ";
import LeadForm from "@/components/LeadForm";
import RelatedContent from "@/components/RelatedContent";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { PhoneIcon, WhatsAppIcon, CheckIcon, ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Hovuma-stellingen laten inspecteren",
  description:
    "Laat uw Hovuma-stellingen onafhankelijk keuren door RackCheck. Beoordeling van staat, montage, verankering en belasting, vastgelegd in een helder rapport. Vraag direct een inspectie aan.",
  alternates: { canonical: "/inspectie-hovuma-stellingen/" },
  openGraph: {
    title: "Hovuma-stellingen laten inspecteren | RackCheck",
    description:
      "Onafhankelijke inspectie van Hovuma-palletstellingen: staat, montage, verankering, borging en belastinggegevens, vastgelegd in een duidelijk rapport.",
    url: "/inspectie-hovuma-stellingen/",
    images: [{ url: "/images/hovuma-palletstelling-magazijn.jpg" }],
  },
};

const wanneer = [
  {
    title: "Jaarlijkse keuring",
    text: "Een periodieke, deskundige beoordeling houdt uw Hovuma-stellingen veilig en uw dossier compleet. We stemmen een passend ritme met u af.",
  },
  {
    title: "Na een aanrijding",
    text: "Een heftruck heeft een staander of ligger geraakt. We beoordelen de schade en of de stelling nog veilig belast kan worden.",
  },
  {
    title: "Na uitbreiding of verplaatsing",
    text: "U heeft Hovuma-stellingen bijgeplaatst, verplaatst of aangepast. Montage, verankering en borging worden opnieuw beoordeeld.",
  },
];

const inspectiepunten = [
  "Staanders, liggers en schoren op deuken, vervorming en roest",
  "Borging van liggers en de volledigheid van de stabiliteitsverbanden",
  "Verankering in de vloer en de staat van de voetplaten",
  "Montage en waterpasstelling van de constructie",
  "Aanwezigheid en staat van aanrijdbeveiliging",
  "Aanwezigheid en leesbaarheid van de belastinggegevens op het belastingbord",
  "Herkenbaarheid van het systeem en de onderdelen",
];

const faq = [
  {
    q: "Inspecteert RackCheck ook Hovuma-stellingen?",
    a: "Ja. We beoordelen Hovuma-palletstellingen net als elk ander merk: onafhankelijk en op basis van de staat en het veilige gebruik. We kijken naar de constructie, de montage, de verankering en de belastinggegevens, en leggen de bevindingen vast in een helder rapport.",
  },
  {
    q: "Volgens welke norm wordt er geïnspecteerd?",
    a: "In de praktijk wordt NEN-EN 15635 gebruikt als referentie voor het veilig gebruik en de inspectie van stalen opslagsystemen. Daarnaast geldt de wettelijke keuringsplicht uit artikel 7.4a van het Arbobesluit: schriftelijk bewijs van de uitgevoerde keuringen hoort op de arbeidsplaats aanwezig te zijn.",
  },
  {
    q: "Moet ik de originele Hovuma-documentatie aanleveren?",
    a: "Dat is niet verplicht, maar het helpt. Belastinggegevens, montage-instructies of tekeningen maken de inspectie gerichter. Ontbreekt die informatie, dan beoordelen we de staat en benoemen we waar aanvullende gegevens of een constructieve onderbouwing nodig zijn.",
  },
  {
    q: "Wat als onderdelen zijn vervangen of gecombineerd met een ander merk?",
    a: "Dat benoemen we transparant. Of onderdelen uit verschillende systemen of merken veilig gecombineerd mogen worden, kunnen we niet vaststellen zonder fabrikantdocumentatie of een constructieve onderbouwing. De belastingtabel van een fabrikant geldt voor zijn eigen systeem.",
  },
  {
    q: "Hoe snel kan de inspectie plaatsvinden?",
    a: `Na uw aanvraag nemen we binnen één werkdag contact met u op om de inspectie in te plannen en de prijs te bevestigen. Is er sprake van acute schade, bel ons dan direct op ${site.phoneDisplay}.`,
  },
];

export default function Page() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Inspectie van Hovuma-stellingen",
    serviceType: "Inspectie van magazijnstellingen",
    provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
    areaServed: { "@type": "Country", name: "Nederland" },
    description:
      "Onafhankelijke inspectie van Hovuma-palletstellingen, gericht op staat, montage, verankering, borging en belastinggegevens, vastgelegd in een duidelijk rapport.",
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <PageHeader
        eyebrow="Merkspecifieke inspectie"
        title="Hovuma-stellingen laten inspecteren"
        intro="Heeft u Hovuma-palletstellingen in uw magazijn? RackCheck beoordeelt onafhankelijk de staat, de montage en de belasting, zodat u zeker weet dat uw stellingen veilig in gebruik zijn. Vraag hieronder direct een inspectie aan."
        crumbs={[
          { name: "Stellinginspectie", href: "/stellinginspectie/" },
          { name: "Hovuma-stellingen inspecteren", href: "/inspectie-hovuma-stellingen/" },
        ]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-lg border border-navy-200">
            <Image
              src="/images/hovuma-palletstelling-magazijn.jpg"
              alt="Rijen Hovuma-palletstellingen in een magazijn"
              width={1280}
              height={960}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <AnswerBox question>
              Hovuma is een bekende leverancier van magazijnstellingen. Ook een goed merk
              blijft een stalen constructie die dagelijks wordt belast en aangereden.
              Slijtage, schade en aanpassingen zijn niet altijd zichtbaar. Een
              onafhankelijke inspectie brengt de staat, de montage en het veilige gebruik
              van uw Hovuma-stellingen in beeld en legt de aandachtspunten vast in een
              helder rapport.
            </AnswerBox>
            <h2 className="mt-6 text-xl font-bold text-navy-950">
              Waarom ook een merkstelling inspectie nodig heeft
            </h2>
            <p className="mt-2 text-navy-700">
              De kwaliteit van een merk zegt iets over het beginpunt, niet over de staat na
              jaren gebruik. Aanrijdingen, overbelasting, vervangen onderdelen of een
              aanpassing van de configuratie veranderen de veiligheid. Daarom is een
              periodieke, onafhankelijke beoordeling verstandig, ongeacht het merk.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="Wanneer inspecteren"
          title="Wanneer laat u Hovuma-stellingen keuren?"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {wanneer.map((w) => (
            <div key={w.title} className="rounded-lg border border-navy-100 bg-white p-6">
              <h3 className="font-bold text-navy-950">{w.title}</h3>
              <p className="mt-1.5 text-sm text-navy-600">{w.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-navy-700">
          Gaat het om gebruikte of herplaatste stellingen? Bekijk dan ook onze pagina over{" "}
          <Link
            href="/tweedehands-hovuma-stellingen/"
            className="font-semibold text-brand-700 underline hover:text-brand-800"
          >
            inspectie van tweedehands Hovuma-stellingen
          </Link>
          .
        </p>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading eyebrow="Inspectiepunten" title="Waar we op letten" />
            <ul className="mt-6 space-y-2.5">
              {inspectiepunten.map((p) => (
                <li key={p} className="flex gap-2.5 text-navy-800">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-navy-700">
              Twijfelt u of het belastingbord nog klopt met de huidige configuratie? Dat
              nemen we mee in de beoordeling.{" "}
              <Link
                href="/belastingbord/"
                className="font-semibold text-brand-700 underline hover:text-brand-800"
              >
                Zo leest u een belastingbord
              </Link>
              .
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-xl border border-navy-200">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/hovuma-stelling-verankering.jpg"
                  alt="Detail van de voet en verankering van een Hovuma-stellingstaander op een betonvloer"
                  fill
                  sizes="(max-width: 640px) 100vw, 300px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm text-navy-600">
                De voet en de verankering vertellen veel over de montage en de stabiliteit.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-navy-200">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/hovuma-aanrijdbeveiliging.jpg"
                  alt="Aanrijdbeveiliging aan de voet van een Hovuma-palletstelling"
                  fill
                  sizes="(max-width: 640px) 100vw, 300px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm text-navy-600">
                Aanwezige aanrijdbeveiliging en de staat daarvan nemen we mee in de beoordeling.
              </figcaption>
            </figure>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading eyebrow="Het rapport" title="Wat u na de inspectie ontvangt" />
            <p className="mt-4 text-navy-700">
              U ontvangt een helder rapport dat onderscheid maakt tussen wat gerepareerd kan
              worden, wat is afgekeurd en vervangen moet worden en algemene
              veiligheidsopmerkingen. Per bevinding noteren we de locatie en een concrete
              vervolgstap. Bij afkeur en ernstige bevindingen ondersteunt een foto het
              rapport. Zo weet u precies wat veilig is, wat aandacht vraagt en wat eventueel
              hersteld of nagerekend moet worden.
            </p>
            <Link
              href="/duidelijk-inspectierapport/"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800"
            >
              Zo ziet het rapport eruit
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-lg border border-navy-200 bg-white p-6">
            <h3 className="font-bold text-navy-950">Onafhankelijk beoordeeld</h3>
            <p className="mt-2 text-sm text-navy-700">
              Onze inspectie staat los van verkoop en herstel. U krijgt een eerlijk oordeel
              over de staat van uw Hovuma-stellingen, zonder verkoopbelang.
            </p>
            <Link
              href="/onafhankelijke-stellinginspectie/"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800"
            >
              Zo werkt onze onafhankelijkheid
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <div className="mx-auto max-w-3xl">
          <FAQ items={faq} />
        </div>
      </Section>

      {/* Aanvraagformulier op de pagina zelf */}
      <Section>
        <div id="aanvraag" className="scroll-mt-24">
          <SectionHeading
            eyebrow="Inspectie aanvragen"
            title="Vraag een inspectie van uw Hovuma-stellingen aan"
            intro="Vul het formulier in met de gegevens van uw magazijn. We nemen binnen één werkdag contact met u op om de inspectie in te plannen en de prijs te bevestigen. Aanvragen is vrijblijvend."
          />
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div className="rounded-lg border border-navy-200 bg-white p-6 sm:p-8">
            <LeadForm
              variant="full"
              defaultReden="Jaarlijkse inspectie"
              subject="Nieuwe inspectieaanvraag Hovuma-stellingen via RackCheck"
              formName="Inspectieaanvraag Hovuma-stellingen"
            />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-lg border border-amber-400/50 bg-amber-50 p-6">
              <h2 className="text-lg font-bold text-navy-950">Spoed na een aanrijding?</h2>
              <p className="mt-1.5 text-sm text-navy-700">
                Wacht bij acute schade niet op het formulier. Bel of WhatsApp ons direct,
                dan plannen we een spoedinspectie in.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded bg-navy-950 px-5 py-3 text-sm font-bold text-white hover:bg-navy-900"
                >
                  <PhoneIcon className="h-4 w-4" />
                  {site.phoneDisplay}
                </a>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded border border-navy-300 px-5 py-3 text-sm font-bold text-navy-900 hover:bg-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp met foto&apos;s
                </a>
              </div>
            </div>

            <RelatedContent
              title="Ook interessant"
              items={[
                { title: "Palletstelling inspecteren", href: "/inspecties/palletstelling/", desc: "De hoofdvorm van opslag en de controlepunten." },
                { title: "Tweedehands Hovuma-stellingen", href: "/tweedehands-hovuma-stellingen/", desc: "Inspectie van gebruikte Hovuma-stellingen." },
                { title: "Prijzen", href: "/prijzen/", desc: "Wat een inspectie kost." },
              ]}
            />
          </aside>
        </div>
      </Section>

      <CTASection title="Zekerheid over uw Hovuma-stellingen?" />
    </>
  );
}
