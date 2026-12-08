import { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { JsonLd, pageLd, faqLd, str } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Behövs ETA till Irland? Irland, Nordirland och UK ETA 2026",
  description:
    "UK ETA gäller Storbritannien, inklusive Nordirland, men inte Irland som har egna inreseregler. Så gäller ETA-kravet vid resa via Irland till Nordirland.",
  alternates: { canonical: "https://eta-se.com/eta-info/northern-ireland-ireland/" },
};

const FAQ = [
  {
    q: "Behöver jag UK ETA för att resa till Irland?",
    a: "Ingen officiell källa säger att UK ETA krävs eller gäller för Irland. UK ETA ger tillstånd att resa till Storbritannien, Jersey, Guernsey och Isle of Man. Irland är ett eget land och EU-medlem med egna inreseregler. Kontrollera vad som gäller hos Irish Immigration Service.",
  },
  {
    q: "Behöver jag ETA för att köra från Dublin till Belfast?",
    a: "Ja, om din nationalitet kräver ETA och du inte bor i Irland. Det finns ingen gränskontroll vid landgränsen, men Home Office anger att alla som reser in i Nordirland måste följa Storbritanniens inreseregler, inklusive att skaffa ETA om de behöver en.",
  },
  {
    q: "Jag bor i Irland. Behöver jag UK ETA?",
    a: "Inte när du reser till Storbritannien från Irland, Jersey, Guernsey eller Isle of Man, om du är lagligt bosatt i Irland och har med ett irländskt originaldokument, till exempel Irish Residence Permit eller irländskt körkort (från 16 år). Reser du till Storbritannien från en plats utanför Common Travel Area behöver du ETA.",
  },
  {
    q: "Behöver irländska medborgare UK ETA?",
    a: "Nej. Irländska medborgare behöver ingen ETA. Har du irländskt medborgarskap och även en annan nationalitet kan du enligt GOV.UK inte få en ETA, utan reser med ditt giltiga irländska pass.",
  },
];

const P = { color: "var(--color-text-light)" };
const TH = "text-left p-3 border-b border-gray-200 font-bold text-[#022444]";
const TD = "p-3 border-b border-gray-100 align-top";

const SHORT: [string, string][] = [
  ["Irländsk eller brittisk medborgare (även med dubbelt medborgarskap)", "Ingen ETA. Personer med dubbelt medborgarskap kan inte få en ETA"],
  ["Lagligt bosatt i Irland, med en nationalitet som behöver ETA, och reser till Storbritannien från Irland, Jersey, Guernsey eller Isle of Man", "Ingen ETA, men ha med ett irländskt dokument som visar att du bor i Irland (från 16 år)"],
  ["Semester i Irland och sedan vidare till Nordirland eller Storbritannien, till exempel som svensk medborgare", "ETA krävs om din nationalitet behöver en"],
  ["Bosatt i Irland och flyger till Storbritannien från en plats utanför Common Travel Area", "ETA krävs om din nationalitet behöver en"],
  ["Nationalitet som behöver visum till Storbritannien", "Brittiskt visum (eller visum inom British-Irish Visa Scheme), inte ETA"],
];

const SOURCES: [string, string][] = [
  ["GOV.UK - When you do not need an ETA (inkl. om du bor i Irland)", "https://www.gov.uk/eta/when-not-need-eta"],
  ["Home Office - ETA factsheet, april 2026 (Nordirland)", "https://homeofficemedia.blog.gov.uk/electronic-travel-authorisation-eta-factsheet-april-2026/"],
  ["GOV.UK - Visiting the UK as an EU, EEA or Swiss citizen", "https://www.gov.uk/guidance/visiting-the-uk-as-an-eu-eea-or-swiss-citizen"],
  ["GOV.UK - Travelling to the UK from Ireland, Isle of Man, Guernsey or Jersey", "https://www.gov.uk/guidance/travelling-between-the-uk-and-ireland-isle-of-man-guernsey-or-jersey"],
  ["GOV.UK - ETA: Irish resident exemption (handläggarvägledning)", "https://www.gov.uk/government/publications/electronic-travel-authorisation-irish-resident-exemption-caseworker-guidance"],
  ["Irlands regering (DFA) - Brexit and You: Northern Ireland", "https://www.gov.ie/en/department-of-foreign-affairs/publications/brexit-and-you-northern-ireland/"],
  ["Irlands regering (DFA) - Brexit: Frequently Raised Topics", "https://www.gov.ie/en/department-of-foreign-affairs/publications/brexit-frequently-raised-topics/"],
  ["Irish Immigration Service", "https://www.irishimmigration.ie/"],
];

export default function NorthernIrelandIreland() {
  return (
    <div>
      <JsonLd data={pageLd({ path: "/eta-info/northern-ireland-ireland/", headline: str(metadata.title), description: str(metadata.description), lang: "sv", type: "Article" })} />
      <JsonLd data={faqLd(FAQ)} />
      <section className="relative overflow-hidden" style={{ background: "var(--color-navy)" }}>
        <div className="relative max-w-4xl mx-auto px-6 pt-14 pb-12 md:pt-16 md:pb-14">
          <p className="kicker mb-3" style={{ color: "var(--color-gold)" }}>INFORMATION OM UK ETA</p>
          <h1 className="deco-head text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-noto-serif), serif" }}>
            <span className="deco-line" />
            Irland, Nordirland och UK ETA
          </h1>
          <p className="text-white/85 leading-relaxed max-w-2xl">
            UK ETA gäller för Storbritannien, inklusive Nordirland, samt Jersey, Guernsey och Isle of Man. Republiken Irland är ett eget land och EU-medlem med egna inreseregler, och ingen officiell källa anger att UK ETA krävs eller gäller där. Nordirland är däremot en del av Storbritannien: Home Office anger att alla som reser in i Nordirland måste skaffa ETA om de behöver en, trots att det inte finns någon gränskontroll vid landgränsen mot Irland.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <article className="max-w-4xl mx-auto px-6 space-y-10">
          <div>
            <h2 className="heading-band mb-4">Behövs ETA till Irland?</h2>
            <p className="leading-relaxed mb-3" style={P}>
              UK ETA är ett tillstånd att resa till Storbritannien och kronbesittningarna (Jersey, Guernsey och Isle of Man). Irland finns inte med i den uppräkningen på GOV.UK. Inresa till Irland följer irländska regler: Irlands utrikesdepartement (Department of Foreign Affairs) anger att medborgare utanför EES ska ha en giltig resehandling och vid behov irländskt inrese- eller transitvisum.
            </p>
            <p className="leading-relaxed" style={P}>
              Ingen irländsk myndighetskälla säger något om UK ETA. Kontrollera därför inreseregler för Irland hos{" "}
              <a href="https://www.irishimmigration.ie/" target="_blank" rel="noopener noreferrer" className="content-link">Irish Immigration Service</a>{" "}
              innan du reser.
            </p>
          </div>

          <div>
            <h2 className="heading-band mb-4">Kort svar: vem behöver UK ETA?</h2>
            <p className="leading-relaxed mb-3" style={P}>
              Enligt GOV.UK behöver medborgare i EU, Schweiz, Norge, Island och Liechtenstein (utom irländska medborgare) en ETA för att resa till Storbritannien utan visum. Det gäller alltså även svenska medborgare som reser till Nordirland. Vem som är undantagen i övrigt beskriver vi i{" "}
              <Link href="/eta-info/vem-behover/" className="content-link">Vem behöver ett UK ETA?</Link>.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-200 bg-white">
                <thead className="bg-gray-100">
                  <tr>
                    <th className={TH}>Din situation</th>
                    <th className={TH}>UK ETA?</th>
                  </tr>
                </thead>
                <tbody>
                  {SHORT.map(([k, v]) => (
                    <tr key={k}>
                      <td className={TD}>{k}</td>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="heading-band mb-4">Ingen gränskontroll betyder inte ingen ETA</h2>
            <p className="leading-relaxed mb-3" style={P}>
              Storbritannien, Irland, Jersey, Guernsey och Isle of Man bildar Common Travel Area (CTA, ett gemensamt resområde). GOV.UK anger att du aldrig passerar någon gränskontroll vid landgränsen mellan Irland och Nordirland.
            </p>
            <p className="leading-relaxed mb-3" style={P}>
              Det handlar om kontroller, inte om tillstånd. I sitt ETA-faktablad (april 2026) skriver Home Office att alla som anländer till Storbritannien, även de som reser in i Nordirland, fortfarande måste följa Storbritanniens inreseregler, inklusive att skaffa ETA om de behöver en.
            </p>
            <p className="leading-relaxed" style={P}>
              ETA-sidorna på GOV.UK nämner inte Nordirland separat. De beskriver ETA som tillstånd att resa till Storbritannien, Jersey, Guernsey eller Isle of Man, och Nordirland är en del av Storbritannien.
            </p>
          </div>

          <div>
            <h2 className="heading-band mb-4">Om du bor i Irland</h2>
            <p className="leading-relaxed mb-3" style={P}>
              Enligt GOV.UK behöver du ingen ETA om du kommer från ett land som normalt behöver ETA och reser in i Storbritannien från Irland, Guernsey, Jersey eller Isle of Man. Är du 16 år eller äldre ska du ha med ett av dessa dokument:
            </p>
            <ul className="space-y-2 text-sm mb-3" style={P}>
              <li>&bull; Irländskt körkort (Irish driving licence) eller Irish learner permit</li>
              <li>&bull; Medical card eller GP visit card</li>
              <li>&bull; Europeiskt sjukförsäkringskort (EHIC)</li>
              <li>&bull; Irish Residence Permit (irländskt uppehållstillstånd) eller Permanent Residence Certificate</li>
              <li>&bull; National Age Card eller diplomatiskt id-kort</li>
            </ul>
            <p className="leading-relaxed mb-3" style={P}>
              Dokumentet ska vara ett original utfärdat av den irländska staten och vara giltigt när du reser. Barn under 16 år behöver inte visa att de bor i Irland.
            </p>
            <p className="leading-relaxed mb-3" style={P}>
              Undantaget gäller bara resor inom CTA. Enligt Home Office vägledning måste personer från viseringsfria länder som bor i Irland skaffa ETA när de reser till Storbritannien från en plats utanför CTA, till exempel med flyg från Paris till London.
            </p>
            <p className="leading-relaxed" style={P}>
              Kräver din nationalitet visum till Storbritannien ändrar bosättning i Irland inte det: du behöver visum innan du reser. Visum utfärdade av Irland gäller inte för Storbritannien, med undantag för visum inom British-Irish Visa Scheme (BIVS).
            </p>
          </div>

          <div>
            <h2 className="heading-band mb-4">Irländska medborgare</h2>
            <p className="leading-relaxed mb-3" style={P}>
              Irländska medborgare behöver ingen ETA. GOV.UK tillägger att den som har dubbelt medborgarskap med irländskt (eller brittiskt) medborgarskap inte kan få en ETA och reser med sitt irländska eller brittiska pass. Inom CTA får irländska medborgare bo, arbeta och studera i Storbritannien, och brittiska medborgare i Irland.
            </p>
            <p className="leading-relaxed" style={P}>
              Irlands utrikesdepartement anger att irländska och brittiska medborgare inte behöver bära pass vid resor inom CTA, men att flygbolag i många fall kräver pass för att man ska få gå ombord.
            </p>
          </div>

          <div>
            <h2 className="heading-band mb-4">Flyg och transit via Storbritannien</h2>
            <p className="leading-relaxed" style={P}>
              Byter du flyg i Storbritannien på väg till eller från Irland, se vad som gäller för ETA vid byte av flyg under{" "}
              <Link href="/eta-info/transit/" className="content-link">Transit genom Storbritannien</Link>.
            </p>
          </div>

          <div>
            <h2 className="heading-band mb-4">Där de officiella källorna inte är tydliga</h2>
            <div className="bg-gray-50 border-l-4 border-[#022444] p-4 rounded-r text-sm text-gray-700">
              GOV.UK beskriver inte vilka kontroller, om några, som görs av resenärer som reser från Irland in i Nordirland på väg. Det som däremot framgår är att ETA-kravet fortfarande gäller. Om din situation inte täcks här kan du använda GOV.UK:s webbchatt för ETA-frågor eller verktyget{" "}
              <a href="https://www.gov.uk/check-uk-visa" target="_blank" rel="noopener noreferrer" className="content-link">Check if you need a UK visa</a>.
            </div>
          </div>

          <div>
            <h2 className="heading-band mb-4">Vanliga frågor om Irland och Nordirland</h2>
            <div className="space-y-4">
              {FAQ.map((f) => (
                <div key={f.q} className="border border-gray-200 rounded p-4 bg-white">
                  <h3 className="font-bold text-[#022444] mb-2">{f.q}</h3>
                  <p className="text-sm leading-relaxed" style={P}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-sm text-gray-500">
            <p className="mb-2 font-bold text-gray-700">Officiella källor (GOV.UK, Home Office, Irlands regering)</p>
            <ul className="space-y-1 mb-3">
              {SOURCES.map(([label, url]) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="content-link">{label}</a>
                </li>
              ))}
            </ul>
            <p>Kontrollerad: 8 december 2026</p>
          </div>

          <Breadcrumb items={[{ label: "Information om UK ETA", href: "/eta-info/what-is-eta/" }, { label: "Irland och Nordirland" }]} />
        </article>
      </section>
    </div>
  );
}
