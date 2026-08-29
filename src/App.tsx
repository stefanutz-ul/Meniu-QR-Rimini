import { useState } from "react";
import "./App.css";

type Product = {
  name: string;
  image: string;
  category: string;
};

const images = import.meta.glob(
  "./menu-qr/*.{jpg,jpeg,png,webp}",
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
    name.includes("cordon") ||
    name.includes("cascaval") ||
    name.includes("coaste") ||
    name.includes("ceafa") ||
    name.includes("mici") ||
    name.includes("inele")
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
    name.includes("aqua") ||
    name.includes("prigat") ||
    name.includes("lipton") ||
    name.includes("coffee") ||
    name.includes("cafea")
  ) {
    return "Băuturi";
  }

  if (name.includes("sos")) return "Sosuri";

  return "Alte produse";
}

const products: Product[] = Object.entries(images).map(
  ([path, image]) => ({
    name: formatName(path),
    image,
    category: getCategory(path),
  })
);

const categoryOrder = [
  "Pizza",
  "Meniuri",
  "Burgeri",
  "Gyros",
  "Salate",
  "Desert",
  "Băuturi",
  "Sosuri",
  "Desert",
];

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const categories = categoryOrder.filter((category) =>
    products.some((product) => product.category === category)
  );

  return (
    <main className="menu-page">
      <header className="menu-header">
        <div className="logo">Rimini Pizza</div>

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
        const categoryProducts = products.filter(
          (product) => product.category === category
        );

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