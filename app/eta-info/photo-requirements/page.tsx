import { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { JsonLd, pageLd, faqLd, str } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Foto för UK ETA: GOV.UK:s krav på storlek, bakgrund och glasögon",
  description:
    "Fotot till UK ETA enligt GOV.UK: i färg, minst 600 × 750 pixlar, 50 kB–6 MB, JPG, enfärgad ljus bakgrund och inga filter. Fel foto kan försena ansökan.",
  alternates: { canonical: "https://eta-se.com/eta-info/photo-requirements/" },
};

const FAQ = [
  {
    q: "Kan jag använda mitt passfoto till UK ETA?",
    a: "Nej. GOV.UK anger att ansiktsfotot inte får vara samma foto som finns i ditt pass eller id-kort, och att det inte får vara en skanning eller ett foto av ett annat foto. Ta ett nytt foto.",
  },
  {
    q: "Kan jag ta ETA-fotot med mobilen?",
    a: "Ja. Enligt GOV.UK kan fotot tas med en mobiltelefon eller surfplatta. I appen UK ETA tar du fotot med telefonens kamera under ansökan.",
  },
  {
    q: "Måste bakgrunden vara vit?",
    a: "GOV.UK kräver en enfärgad, ljus bakgrund (plain light-coloured) med tydlig kontrast mot dig. Något krav på helt vit bakgrund finns inte.",
  },
  {
    q: "Vad händer om fotot inte godtas?",
    a: "Enligt GOV.UK kan ansökan försenas eller avslås. Avslås den behöver du ansöka igen, och avgiften på £20 betalas inte tillbaka.",
  },
];

const P = { color: "var(--color-text-light)" };
const TH = "text-left p-3 border-b border-gray-200 font-bold text-[#022444]";
const TD = "p-3 border-b border-gray-100";

const FORMAT: [string, string][] = [
  ["Storlek", "Minst 600 pixlar bred och 750 pixlar hög"],
  ["Filstorlek", "Minst 50 kB och högst 6 MB"],
  ["Filformat", "JPG eller JPEG"],
  ["Orientering", "Stående (vertikal), inte spegelvänd eller vänd"],
  ["Färg och kvalitet", "I färg, tydlig och skarp, tagen i ett väl upplyst rum"],
  ["Redigering", "Inte ändrad med programvara eller på annat sätt, till exempel inga filter"],
];

export default function PhotoRequirements() {
  return (
    <div>
      <JsonLd data={pageLd({ path: "/eta-info/photo-requirements/", headline: str(metadata.title), description: str(metadata.description), lang: "sv", type: "Article" })} />
      <JsonLd data={faqLd(FAQ)} />
      <section className="relative overflow-hidden" style={{ background: "var(--color-navy)" }}>
        <div className="relative max-w-4xl mx-auto px-6 pt-14 pb-12 md:pt-16 md:pb-14">
          <p className="kicker mb-3" style={{ color: "var(--color-gold)" }}>INFORMATION OM UK ETA</p>
          <h1 className="deco-head text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-noto-serif), serif" }}>
            <span className="deco-line" />
            Foto till UK ETA: kraven från GOV.UK
          </h1>
          <p className="text-white/85 leading-relaxed max-w-2xl">
            Varje ansökan om UK ETA kräver ett digitalt foto av den sökandes ansikte. Enligt GOV.UK ska fotot vara i färg och skarpt, minst 600 × 750 pixlar, mellan 50 kB och 6 MB, i JPG-format och taget mot en enfärgad, ljus bakgrund. Uppfyller fotot inte reglerna kan ansökan försenas eller avslås.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <article className="max-w-4xl mx-auto px-6 space-y-10">
          <div>
            <h2 className="heading-band mb-4">Vilka foton ansökan kräver</h2>
            <p className="leading-relaxed mb-3" style={P}>
              GOV.UK nämner två foton: ett foto av passet du ska resa med och ett foto av ansiktet på den som ansöker. Den här sidan handlar om ansiktsfotot. Övriga uppgifter du behöver finns i listan över{" "}
              <Link href="/eta-info/required-documents/" className="content-link">dokument som krävs</Link>.
            </p>
            <ul className="space-y-2 text-sm mb-3" style={P}>
              <li>&bull; I appen UK ETA använder du telefonens kamera för att skanna passet och ditt ansikte.</li>
              <li>&bull; Ansöker du online laddar du upp ett foto av ansiktet. Fotot måste följa GOV.UK:s regler för digitala ansiktsfoton.</li>
              <li>&bull; Ansöker du för någon som inte är med dig måste du ansöka online, med ett foto av personens pass och ett foto av personens ansikte.</li>
              <li>&bull; Kan du inte ladda ner appen ansöker du online i stället.</li>
            </ul>
            <p className="leading-relaxed" style={P}>
              GOV.UK skriver att ansökan kan försenas eller avslås om ansiktsfotot inte uppfyller reglerna. Ett avslag innebär att du får ansöka och betala avgiften på £20 igen, eftersom den inte återbetalas. Hur ansökan går till steg för steg beskriver vi i guiden{" "}
              <Link href="/eta-info/application/" className="content-link">Så ansöker du om UK ETA</Link>.
            </p>
          </div>

          <div>
            <h2 className="heading-band mb-4">Filformat och storlek</h2>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm border border-gray-200 bg-white">
                <thead className="bg-gray-100">
                  <tr>
                    <th className={TH}>Krav</th>
                    <th className={TH}>Regel enligt GOV.UK</th>
                  </tr>
                </thead>
                <tbody>
                  {FORMAT.map(([k, v]) => (
                    <tr key={k}>
                      <td className={TD}>{k}</td>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="leading-relaxed" style={P}>
              Fotot får tas med mobiltelefon eller surfplatta. GOV.UK anger ingen storlek i millimeter, eftersom det är ett digitalt foto och inte ett utskrivet passfoto.
            </p>
          </div>

          <div>
            <h2 className="heading-band mb-4">Vad fotot ska visa</h2>
            <ul className="space-y-2 text-sm mb-3" style={P}>
              <li>&bull; Huvud, axlar och överkropp</li>
              <li>&bull; En enfärgad, ljus bakgrund med tydlig kontrast mot dig</li>
              <li>&bull; Inga andra personer eller föremål</li>
              <li>&bull; Ansiktet tydligt synligt, med blicken rakt mot kameran</li>
              <li>&bull; Neutralt ansiktsuttryck med stängd mun, ögonen öppna och synliga</li>
              <li>&bull; Inget hår framför ögonen, inga skuggor i ansiktet eller bakom dig och inga röda ögon</li>
              <li>&bull; Ingen huvudbonad, om den inte bärs av religiösa eller medicinska skäl</li>
              <li>&bull; Axlar och överkropp ska vara klädda</li>
            </ul>
            <p className="leading-relaxed mb-3" style={P}>
              Fotot ska föreställa dig, inte ett dokument. Det får inte vara en skanning eller ett foto av ett annat foto, och det får inte vara samma foto som i ditt pass eller id-kort.
            </p>
            <p className="leading-relaxed" style={P}>
              GOV.UK rekommenderar att någon annan tar fotot, eftersom det minskar risken att fotot underkänns.
            </p>
          </div>

          <div>
            <h2 className="heading-band mb-4">Glasögon</h2>
            <p className="leading-relaxed" style={P}>
              Bär inte glasögon om du inte måste. Om du måste får det inte vara solglasögon eller tonade glasögon, och ögonen får inte täckas av bågarna eller av reflexer, bländning eller skuggor.
            </p>
          </div>

          <div>
            <h2 className="heading-band mb-4">Foto av spädbarn och barn</h2>
            <p className="leading-relaxed mb-3" style={P}>
              Varje barn, även spädbarn, behöver en egen ETA och därmed ett eget ansiktsfoto. Ansöker du för ett barn tar du ett foto av barnets ansikte.
            </p>
            <ul className="space-y-2 text-sm" style={P}>
              <li>&bull; Barnet ska vara ensamt på bilden. Spädbarn får inte hålla leksaker eller ha napp.</li>
              <li>&bull; Barn under 6 år behöver inte titta rakt in i kameran eller ha neutralt ansiktsuttryck.</li>
              <li>&bull; Barn under 1 år behöver inte ha ögonen öppna. Du får stödja huvudet med handen, men handen får inte synas.</li>
              <li>&bull; Lägg ett barn under 1 år på ett enfärgat, ljust lakan och ta fotot ovanifrån.</li>
            </ul>
          </div>

          <div>
            <h2 className="heading-band mb-4">Vanliga frågor om ETA-fotot</h2>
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
            <p className="mb-2 font-bold text-gray-700">Officiella källor (GOV.UK)</p>
            <ul className="space-y-1 mb-3">
              <li>
                <a href="https://www.gov.uk/eta/apply" target="_blank" rel="noopener noreferrer" className="content-link">GOV.UK - Apply for an ETA</a>
              </li>
              <li>
                <a href="https://www.gov.uk/guidance/how-to-take-a-photo-for-a-visa-application-or-permission" target="_blank" rel="noopener noreferrer" className="content-link">GOV.UK - Take a photo of your face for a visa application or permission</a>
              </li>
            </ul>
            <p>Kontrollerad: 8 december 2026</p>
          </div>

          <Breadcrumb items={[{ label: "Information om UK ETA", href: "/eta-info/what-is-eta/" }, { label: "Foto till UK ETA" }]} />
        </article>
      </section>
    </div>
  );
}
