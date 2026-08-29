import { createFileRoute } from "@tanstack/react-router";
import img0 from "../assets/menu-qr/cordon-bleu.jpeg";
import img1 from "../assets/menu-qr/inele-de-ceapa.jpeg";
import img2 from "../assets/menu-qr/mici.jpeg";
import img3 from "../assets/menu-qr/nuggets.jpeg";
import img4 from "../assets/menu-qr/coaste-de-pui.jpeg";
import img5 from "../assets/menu-qr/cascaval-pane.jpeg";
import img6 from "../assets/menu-qr/degetele-de-pui.jpeg";
import img7 from "../assets/menu-qr/ceafa-de-porc.jpeg";
import img8 from "../assets/menu-qr/snitel-de-pui.jpeg";
import img9 from "../assets/menu-qr/crispy-box.jpeg";
import img10 from "../assets/menu-qr/piept-de-pui.jpeg";
import img11 from "../assets/menu-qr/burger-de-pui.jpeg";
import img12 from "../assets/menu-qr/salata-rosii-si-castraveti.jpeg";
import img13 from "../assets/menu-qr/hot-griss.jpeg";
import img14 from "../assets/menu-qr/crispy-de-pui.jpeg";
import img15 from "../assets/menu-qr/pulpa-de-pui.jpeg";
import img16 from "../assets/menu-qr/pizza-o-sole-mio.jpeg";
import img17 from "../assets/menu-qr/hamburger-de-vita.jpeg";
import img18 from "../assets/menu-qr/aripioare-de-pui.jpeg";
import img19 from "../assets/menu-qr/salata-caesar.jpeg";
import img20 from "../assets/menu-qr/salata-fattoush.jpeg";
import img21 from "../assets/menu-qr/salata-mexicana.jpeg";
import img22 from "../assets/menu-qr/salata-mixta.jpeg";
import img23 from "../assets/menu-qr/pizza-diavola-e-gorgonzola.jpeg";
import img24 from "../assets/menu-qr/salata-bulgareasca.jpeg";
import img25 from "../assets/menu-qr/pizza-delicioasa.jpeg";
import img26 from "../assets/menu-qr/salata-spaniola-de-pui.jpeg";
import img27 from "../assets/menu-qr/pizza-mamma-mia.jpeg";
import img28 from "../assets/menu-qr/pizza-crudo-e-zolla.jpeg";
import img29 from "../assets/menu-qr/pizza-vieneza.jpeg";
import img30 from "../assets/menu-qr/salata-cu-ton.jpeg";
import img31 from "../assets/menu-qr/pizza-romana.jpeg";
import img32 from "../assets/menu-qr/gyros-lipie.jpeg";
import img33 from "../assets/menu-qr/gyros-farfurie.jpeg";
import img34 from "../assets/menu-qr/meniu-coaste-porc.jpeg";
import img35 from "../assets/menu-qr/pizza-kebab.jpeg";
import img36 from "../assets/menu-qr/pizza-capriccio.jpeg";
import img37 from "../assets/menu-qr/coffee.jpeg";
import img38 from "../assets/menu-qr/meniu-dublu-cheeseburger.jpeg";
import img39 from "../assets/menu-qr/pizza-hawaii.jpeg";
import img40 from "../assets/menu-qr/pizza-taraneasca.jpeg";
import img41 from "../assets/menu-qr/pizza-pofticiosului.jpeg";
import img42 from "../assets/menu-qr/pizza-con-tutto.jpeg";
import img43 from "../assets/menu-qr/pizza-tonno.jpeg";
import img44 from "../assets/menu-qr/pizza-rustica.jpeg";
import img45 from "../assets/menu-qr/pizza-vegetariana.jpeg";
import img46 from "../assets/menu-qr/pizza-diavola.jpeg";
import img47 from "../assets/menu-qr/pizza-casei-rimini.jpeg";
import img48 from "../assets/menu-qr/pizza-quattro-stagioni.jpeg";
import img49 from "../assets/menu-qr/pizza-siciliana.jpeg";
import img50 from "../assets/menu-qr/pizza-pollo-italiano.jpeg";
import img51 from "../assets/menu-qr/pizza-quattro-formaggi.jpeg";
import img52 from "../assets/menu-qr/pizza-piept-de-pui.jpeg";
import img53 from "../assets/menu-qr/pizza-prosciutto-e-funghi.jpeg";
import img54 from "../assets/menu-qr/pizza-quattro-carni.jpeg";
import img55 from "../assets/menu-qr/pizza-margherita.jpeg";
import img56 from "../assets/menu-qr/pizza-milanese.jpeg";
import img57 from "../assets/menu-qr/pizza-rucola.jpeg";
import img58 from "../assets/menu-qr/pizza-calzone.jpeg";
import img59 from "../assets/menu-qr/pizza-sorpresa.jpeg";

export const Route = createFileRoute("/meniu-qr")({
  component: MeniuQR,
});

const products = [
  { name: "Cordon Bleu", category: "grill", image: img0 },
  { name: "Inele de ceapă", category: "extra", image: img1 },
  { name: "Mici", category: "grill", image: img2 },
  { name: "Nuggets", category: "grill", image: img3 },
  { name: "Coaste de pui", category: "grill", image: img4 },
  { name: "Cașcaval pane", category: "grill", image: img5 },
  { name: "Degețele de pui", category: "grill", image: img6 },
  { name: "Ceafă de porc", category: "grill", image: img7 },
  { name: "Șnițel de pui", category: "grill", image: img8 },
  { name: "Crispy Box", category: "grill", image: img9 },
  { name: "Piept de pui", category: "grill", image: img10 },
  { name: "Burger de pui", category: "burger", image: img11 },
  { name: "Salată Roșii și Castraveți", category: "salate", image: img12 },
  { name: "Hot Griss", category: "extra", image: img13 },
  { name: "Crispy de pui", category: "grill", image: img14 },
  { name: "Pulpă de pui", category: "grill", image: img15 },
  { name: "Pizza O Sole Mio", category: "pizza", image: img16 },
  { name: "Hamburger de vită", category: "burger", image: img17 },
  { name: "Aripioare de pui", category: "grill", image: img18 },
  { name: "Salată Caesar", category: "salate", image: img19 },
  { name: "Salată Fattoush", category: "salate", image: img20 },
  { name: "Salată Mexicană", category: "salate", image: img21 },
  { name: "Salată Mixtă", category: "salate", image: img22 },
  { name: "Pizza Diavola e Gorgonzola", category: "pizza", image: img23 },
  { name: "Salată Bulgărească", category: "salate", image: img24 },
  { name: "Pizza Delicioasă", category: "pizza", image: img25 },
  { name: "Salată Spaniolă de pui", category: "salate", image: img26 },
  { name: "Pizza Mamma Mia", category: "pizza", image: img27 },
  { name: "Pizza Crudo e Zolla", category: "pizza", image: img28 },
  { name: "Pizza Vieneză", category: "pizza", image: img29 },
  { name: "Salată cu ton", category: "salate", image: img30 },
  { name: "Pizza Romana", category: "pizza", image: img31 },
  { name: "Gyros Lipie", category: "burger", image: img32 },
  { name: "Gyros Farfurie", category: "burger", image: img33 },
  { name: "Meniu Coaste Porc", category: "grill", image: img34 },
  { name: "Pizza Kebab", category: "pizza", image: img35 },
  { name: "Pizza Capriccio", category: "pizza", image: img36 },
  { name: "Coffee", category: "coffee", image: img37 },
  { name: "Meniu Dublu Cheeseburger", category: "burger", image: img38 },
  { name: "Pizza Hawaii", category: "pizza", image: img39 },
  { name: "Pizza Țărănească", category: "pizza", image: img40 },
  { name: "Pizza Pofticiosului", category: "pizza", image: img41 },
  { name: "Pizza Con Tutto", category: "pizza", image: img42 },
  { name: "Pizza Tonno", category: "pizza", image: img43 },
  { name: "Pizza Rustica", category: "pizza", image: img44 },
  { name: "Pizza Vegetariana", category: "pizza", image: img45 },
  { name: "Pizza Diavola", category: "pizza", image: img46 },
  { name: "Pizza Casei Rimini", category: "pizza", image: img47 },
  { name: "Pizza Quattro Stagioni", category: "pizza", image: img48 },
  { name: "Pizza Siciliana", category: "pizza", image: img49 },
  { name: "Pizza Pollo Italiano", category: "pizza", image: img50 },
  { name: "Pizza Quattro Formaggi", category: "pizza", image: img51 },
  { name: "Pizza Piept de Pui", category: "pizza", image: img52 },
  { name: "Pizza Prosciutto e Funghi", category: "pizza", image: img53 },
  { name: "Pizza Quattro Carni", category: "pizza", image: img54 },
  { name: "Pizza Margherita", category: "pizza", image: img55 },
  { name: "Pizza Milanese", category: "pizza", image: img56 },
  { name: "Pizza Rucola", category: "pizza", image: img57 },
  { name: "Pizza Calzone", category: "pizza", image: img58 },
  { name: "Pizza Sorpresa", category: "pizza", image: img59 },
];

const categories = [
  ["pizza", "Pizza"],
  ["burger", "Burger & Gyros"],
  ["grill", "Grill & Preparate"],
  ["salate", "Salate"],
  ["extra", "Garnituri & Extra"],
  ["coffee", "Coffee"],
  ["desert", "Desert"],
  ["bauturi", "Băuturi"],
];

function MeniuQR() {
  return (
    <main className="min-h-screen bg-[#f7f1e7] text-[#171717]">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f7f1e7]/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-700">Rimini Pizza</p>
          <h1 className="text-4xl font-black">Meniu</h1>
          <nav className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {categories.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-bold">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6">
        {categories.map(([id, label]) => {
          const list = products.filter((p) => p.category === id);
          return (
            <section id={id} key={id} className="scroll-mt-36 py-7">
              <h2 className="mb-4 text-3xl font-black">{label}</h2>
              {list.length ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((p) => (
                    <article key={p.name} className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
                      <img src={p.image} alt={p.name} loading="lazy" className="w-full object-cover" />
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border border-dashed border-black/20 bg-white/60 p-8 text-center">
                  <p className="font-bold">Secțiune pregătită — produsele se adaugă aici.</p>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
