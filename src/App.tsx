import { useState } from "react";
import "./App.css";
import riminiLogo from "./assets/rimini-pizza-logo-transparent.png";

type Product = {
  name: string;
  image: string;
  category: string;
  price?: string;
  ingredients?: string;
};

const prices: Record<string, string> = {
  "cafea.jpg":"9 RON",
  "cafea-cu-lapte.jpg": "10 RON",
  "clatita-nutella.jpg": "17 Ron",
  "clatita-simpla.jpg": "15 RON",
"clatita-nutella-si-banane.jpg": "18 RON",
"clatita-nutella-banane-si-biscuite.jpg": "19 RON",
"clatita-nutella-banane-biscuite-si-alune.jpg": "20 RON",
"clatita-nutella-si-alune.jpg": "18 RON",
"clatita-nutella-si-biscuite.jpg": "18 RON",
"clatita-cu-gem-de-visine.jpg": "17 RON",
"clatita-cu-gem-de-cirese.jpg": "17 RON",
"clatita-cu-gem-de-capsuni.jpg": "17 RON",
"clatita-cu-gem-de-fructe-de-padure.jpg": "17 RON",
  "ceai.jpg": "15 RON",
  "cafea-rece.jpg": "14 RON",
  "ciocolata-calda.jpg": "15 RON",
  "ursus-cooler.jpg": "9 RON",
  "fresh-grapefruit.jpg": "18 RON",
  "fresh-mix.jpg": "18 RON",
  "fresh-portocale.jpg": "18 RON",
  "papanasi.jpg": "16 RON",
  "bere-peroni-fara-alcool.jpg": "11 RON",
  "limonada.jpg": "15 RON",
  "ness-frappe.jpg": "16 RON",
  "limonada-cu-arome.jpg": "18 RON",
  "bere-azuga.jpg": "14 RON",
  "bere-draft.jpg": "11 RON",
  "bere-pilsner.jpg": "11 RON",
  "bere-ursus-retro.jpg": "9 RON",
  "bere-kozel-premium-0,33.jpg": "11 RON",
  "bere-peroni-0,33.jpg": "11 RON",
  "bere-peroni-0,5.jpg": "11 RON",
  "bere-peroni-capri-0,33.jpg": "11 RON",
  "bere-timisoreana-0,5.jpg": "8 RON",
  "bere-timisoreana-fara-alcool-0,5.jpg": "8 RON",
  "bere-ursus-0,33.jpg": "10 RON",
  "bere-ursus-premium-0,5.jpg": "9 RON",
  "ursus-cooler-remix-0,33.jpg": "9 RON",
  "bere-ursus-fara-alcool-0,5.jpg": "9 RON",
 "aqua-carpatica-carbogazoasa.jpg": "9 RON",
"aqua-carpatica-500ml.jpg": "9 RON",
"lipton-500ml.jpg": "10 RON",
"mountain-dew-doza.jpg": "10 RON",
"mountain-dew-500ml.jpg": "10 RON",
"mirinda-doza.jpg": "8 RON",
"mirinda-500ml.jpg": "10 RON",
"pepsi-doza.jpg": "8 RON",
"pepsi-500ml.jpg": "10 RON",
"pepsi-max-500ml.jpg": "10 RON",
"pepsi-zmeura-500ml.jpg": "10 RON",
"prigat-500ml.jpg": "10 RON",
"aqua-carpatica-flavours.jpg": "8 RON",
"7-up-500ml.jpg": "10 RON",
"7-up-doza.jpg": "8 RON",
};

const ingredients: Record<string, string> = {
"clatita-nutella.jpg":
  "Lapte, ouă, făină, amidon, zahăr vanilinat, Nutella 50g",

  "clatita-simpla.jpg":
    "Lapte, ouă, făină, amidon, zahăr vanilinat",

  "clatita-nutella-si-banane.jpg":
    "Lapte, ouă, făină, amidon, zahăr vanilinat, Nutella 50g, banane 60g",

  "clatita-nutella-banane-si-biscuite.jpg":
    "Lapte, ouă, făină, amidon, zahăr vanilinat, Nutella 50g, banane 60g, biscuiți 10g",

  "clatita-nutella-banane-biscuite-si-alune.jpg":
    "Lapte, ouă, făină, amidon, zahăr vanilinat, Nutella 50g, banane 60g, biscuiți 10g, alune 20g",

  "clatita-nutella-si-alune.jpg":
    "Lapte, ouă, făină, amidon, zahăr vanilinat, Nutella 50g, alune 20g",

  "clatita-nutella-si-biscuite.jpg":
    "Lapte, ouă, făină, amidon, zahăr vanilinat, Nutella 50g, biscuiți 10g",

  "clatita-cu-gem-de-visine.jpg":
    "Lapte, ouă, făină, amidon, zahăr vanilinat, gem 50g",

  "clatita-cu-gem-de-cirese.jpg":
    "Lapte, ouă, făină, amidon, zahăr vanilinat, gem 50g",

  "clatita-cu-gem-de-capsuni.jpg":
    "Lapte, ouă, făină, amidon, zahăr vanilinat, gem 50g",

  "clatita-cu-gem-de-fructe-de-padure.jpg":
    "Lapte, ouă, făină, amidon, zahăr vanilinat, gem 50g",

  "papanasi.jpg":
     "Produs congelat, smântână, dulceață la alegere, topping",
};

const images = import.meta.glob(
  [
    "./menu-qr-assets/*.{jpg,jpeg,png,webp}",
    "!./menu-qr-assets/mici.{jpg,jpeg,png,webp}"
  ],
  {
    eager: true,
    import: "default",
  }
) as Record<string, string>;

function formatName(path: string) {
  const fileName = path
    .split("/")
    .pop()!
    .replace(/\.(jpg|jpeg|png|webp)$/i, "");

  return fileName
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getCategory(path: string) {
  const name = path.toLowerCase();
  if (name.includes("cartofi-spirala")) return "Cartofi";
  if (name.includes("pizza")) return "Pizza";

  if (name.includes("salata")) return "Salate";

  if (
    name.includes("burger") ||
    name.includes("hamburger") ||
    name.includes("cheeseburger")
  ) {
    return "Burgeri";
  }

  if (name.includes("gyros")) return "Gyros";

  if (
    name.includes("crispy") ||
    name.includes("piept") ||
    name.includes("pulpa") ||
    name.includes("aripioare") ||
    name.includes("snitel") ||
    name.includes("nuggets") ||
    name.includes("degetele") ||
    name.includes("cordon") ||
    name.includes("cascaval") ||
    name.includes("coaste") ||
    name.includes("ceafa") ||
    name.includes("mici") ||
    name.includes("ciolan") ||
    name.includes("inele") ||
    name.includes("griss")
  ) {
    return "Meniuri";
  }

  if (
    name.includes("desert") ||
    name.includes("clatita") ||
    name.includes("papanasi") ||
    name.includes("lava") ||
    name.includes("tiramisu")
  ) {
    return "Desert";
  }

  if (
    name.includes("pepsi") ||
    name.includes("mirinda") ||
    name.includes("7up") ||
    name.includes("7-up") ||
    name.includes("mountain") ||
    name.includes("aqua") ||
    name.includes("prigat") ||
    name.includes("lipton") ||
    name.includes("coffee") ||
    name.includes("cafea") ||
    name.includes("bere") ||
    name.includes("ursusus") ||
    name.includes("ursus") ||
    name.includes("peroni") ||
    name.includes("timisoreana") ||
    name.includes("kozel") ||
    name.includes("limonada") ||
    name.includes("ness") ||
    name.includes("frappe") ||
    name.includes("ceai") ||
    name.includes("ciocolata-calda") ||
    name.includes("fresh") ||
    name.includes("cooler")
  ) {
    return "Băuturi";
  }

  if (name.includes("sos")) return "Sosuri";

  return "Alte produse";
}

const products: Product[] = Object.entries(images).map(
  ([path, image]) => ({
    name: formatName(path).replace("Hot Griss", "Hot Grill"),
    image,
    category: getCategory(path),
    price: prices[path.split("/").pop() || ""],
    ingredients: ingredients[path.split("/").pop() || ""],
  })
).filter((product) => product.name.trim().toLowerCase() !== "mici");

const categoryOrder = [
  "Pizza",
  "Meniuri",
  "Burgeri",
  "Gyros",
  "Cartofi",
  "Salate",
  "Desert",
  "Băuturi",
  "Sosuri",
];

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const categories = categoryOrder.filter((category) =>
    products.some((product) => product.category === category)
  );

  return (
    <main className="menu-page">
      <header className="menu-header">
      <div className="logo">
  <img
    src={riminiLogo}
    alt="Rimini Pizza"
    style={{
      width: "220px",
      height: "auto",
      display: "block",
      margin: "0 auto",
    }}
  />
</div>

        <p className="eyebrow">MENIU</p>

        <h1>
          Gustul care te face
          <br />
          să revii 🍕
        </h1>

        <p className="subtitle">
          Descoperă preparatele noastre și alege ce îți place.
        </p>
      </header>

      <nav className="categories">
        {categories.map((category) => (
          <a
            key={category}
            href={`#${category.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {category}
          </a>
        ))}
      </nav>

      {categories.map((category, categoryIndex) => {
        const categoryProducts = products
        .filter((product) => product.category === category)
        .sort((a, b) => {
          if (category !== "Băuturi") return 0;
      
          const getDrinkOrder = (name: string) => {
            const n = name.toLowerCase();
      
            if (
              n.includes("pepsi") ||
              n.includes("mirinda") ||
              n.includes("7up") ||
              n.includes("7 up") ||
              n.includes("mountain") ||
              n.includes("prigat") ||
              n.includes("lipton") ||
              n.includes("aqua")
            ) return 1;
      
            if (
              n.includes("bere") ||
              n.includes("ursus") ||
              n.includes("peroni") ||
              n.includes("kozel") ||
              n.includes("timisoreana")
            ) return 2;
      
            return 3;
          };
      
          return getDrinkOrder(a.name) - getDrinkOrder(b.name);
        });

        return (
          <section
            key={category}
            id={category.toLowerCase().replace(/\s+/g, "-")}
            className="menu-section"
          >
            <div className="section-title">
              <span>
                {String(categoryIndex + 1).padStart(2, "0")}
              </span>

              <div>
              <p>{category}</p>
                <h2>{category}</h2>
              </div>
            </div>

            <div className="products">
              {categoryProducts.map((product) => (
                <article
                  className="product-card"
                  key={product.image}
                  onClick={() => setSelectedImage(product.image)}
                >
                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </div>

                  <div className="product-info">
                    <h3>{product.name}</h3>
                    {product.price && <p className="product-price">{product.price}</p>}
                    {product.ingredients && (
  <p className="product-ingredients">{product.ingredients}</p>
)}
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
{selectedImage && (
  <div
    className="image-modal"
    onClick={() => setSelectedImage(null)}
  >
    <button
      className="image-modal-close"
      onClick={() => setSelectedImage(null)}
    >
      ×
    </button>

    <img
      src={selectedImage}
      alt="Produs mărit"
      onClick={(e) => e.stopPropagation()}
    />
  </div>
)}
      <footer className="menu-footer">
        <strong>Rimini Pizza</strong>
        <p>Poftă bună! 🍕</p>
      </footer>
    </main>
  );
}

export default App;