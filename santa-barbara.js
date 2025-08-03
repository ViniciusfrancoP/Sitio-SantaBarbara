const navItems = document.querySelectorAll("nav ul li");

navItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    // Remove a classe active de todos os itens
    navItems.forEach((i) => i.classList.remove("active"));

    // Adiciona a classe active ao item clicado
    item.classList.add("active");

    // Chama a função para mudar o produto ao clicar no item
    changeProduct(index);
  });
});

const products = [
  {
    title: "Gengibre",
    description: [
      "O gengibre fresco é um ingrediente versátil, trazendo sabor e benefícios para suas receitas.",
      "Experimente nas receitas da estação:",
      "🍵 🍯 Chá de gengibre com mel e limão, perfeito para dias frios e revigorantes.",
      "🥩 🌶 Carne ao molho de gengibre e shoyu, com um toque picante e aromático.",
      "🍪 🍋 Biscoitos de gengibre com raspas de limão, crocantes e cheios de sabor.",
    ],
    img: [
      "imagenss/gengibre.jpeg",
      "imagenss/cha-gengibre.jpg",
      "imagenss/carne-gengibre.jpg",
      "imagenss/biscoito-gengibre.jpg",
    ],
  },

  {
    title: "Banana Nanica",
    description: [
      "A banana nanica é doce, macia e perfeita para diversas receitas.",
      "Experimente nas receitas da estação:",
      "🍌🥞 Panquecas de banana nanica, fofinhas e deliciosas, ideais para o café da manhã.",
      "🍌🍯 Banana caramelizada com mel e canela, uma sobremesa simples e irresistível.",
      "🍌🍰 Bolo de banana nanica caseiro, fofinho e cheio de sabor natural.",
    ],
    img: [
      "imagenss/banana-nanica.jpeg",
      "imagenss/banan-nanica1.jpeg",
      "imagenss/banana-panquecas.jpg",
      "imagenss/banana-caramelizada.jpg",
      "imagenss/bolo-banana.jpg",
    ],
  },
  {
    title: "Banana Prata",
    description: [
      "A banana prata tem um sabor suave e levemente adocicado, perfeita para lanches e receitas variadas.",
      "Experimente nas receitas da estação:",
      "🍌🥤 Smoothie de banana prata com aveia e mel, uma opção nutritiva e refrescante.",
      "🍌🍫 Banana prata com chocolate derretido, um doce rápido e delicioso.",
      "🍌🥧 Torta de banana prata com massa crocante e recheio cremoso, ideal para acompanhar um café.",
    ],
    img: [
      "imagenss/banana-prata.jpeg",
      "imagenss/banana-prata1.jpeg",
      "imagenss/smoothie-banana.jpg",
      "imagenss/banana-chocolate.jpg",
      "imagenss/torta-banana.jpg",
    ],
  },
  {
    title: "Abacate",
    description: [
      "O abacate é uma fruta cremosa e nutritiva, perfeita para pratos doces e salgados.",
      "Experimente nas receitas da estação:",
      "🥑 🍞 Torradas com abacate amassado, temperadas com limão e pimenta-do-reino.",
      "🥗 🍅 Salada de abacate com tomate, cebola roxa e azeite, refrescante e saudável.",
      "🍨 🍯 Creme de abacate com mel, uma sobremesa leve e deliciosa.",
    ],
    img: [
      "imagenss/abacate.jpeg",
      "imagenss/abacate1.jpeg",
      "imagenss/torrada-abacate.jpg",
      "imagenss/salada-abacate.jpg",
      "imagenss/creme-abacate.jpg",
    ],
  },

  {
    title: "Salsinha Fresca",
    description: [
      "A salsinha fresca é o ingrediente ideal para dar um toque especial aos seus pratos.",
      "Experimente nas receitas da estação:",
      "🔥 🍯 Salsichas douradas com molho de mostarda e mel, finalizadas com salsinha fresca.",
      "🍝 🍅 Macarrão com salsichas e molho de tomate, temperado com salsinha picada.",
      "🥔 🌿 Salsichas assadas com batatas, servidas com salsinha fresca por cima, trazendo mais sabor e frescor.",
    ],
    img: [
      "imagenss/salsinha.jpeg",
      "imagenss/salsicha.png",
      "imagenss/macarrao.jpg",
      "imagenss/refogado.jpg",
    ],
  },
];

let currentProductIndex = 0;
let currentImageIndex = 0;
let imageInterval;

function changeProduct(index) {
  currentProductIndex = index;
  currentImageIndex = 0;

  // Atualiza título e descrição
  document.getElementById("product-name").textContent = products[index].title;
  document.getElementById("product-description-detail").innerHTML =
    products[index].description.join("<br><br>");

  // Atualiza imagens no carrossel
  const carouselContainer = document.querySelector(".carousel-container");
  carouselContainer.innerHTML = ""; // Limpa as imagens existentes

  products[index].img.forEach((imgSrc, i) => {
    const imgElement = document.createElement("img");
    imgElement.src = imgSrc;
    imgElement.alt = `Imagem do produto ${index + 1} - ${i + 1}`;
    imgElement.loading = "lazy";
    carouselContainer.appendChild(imgElement);
  });

  // Inicia o carrossel de imagens
  startImageCarousel();
}

function startImageCarousel() {
  clearInterval(imageInterval); // Reseta intervalo anterior

  const images = document.querySelectorAll(".carousel-container img");
  if (images.length === 0) return;

  // Garante que a primeira imagem já comece visível
  images.forEach((img) => img.classList.remove("active"));
  images[0].classList.add("active"); // Aplica 'active' na primeira imagem logo no início

  // Intervalo de troca de imagem (3 segundos)
  imageInterval = setInterval(() => {
    images[currentImageIndex].classList.remove("active");

    currentImageIndex = (currentImageIndex + 1) % images.length;

    images[currentImageIndex].classList.add("active");
  }, 3000); // Troca de imagem a cada 3 segundos
}

// Carrega o primeiro produto na inicialização da página
window.onload = function () {
  changeProduct(currentProductIndex); // Garante que o primeiro produto seja carregado
};

function abrirWhatsApp() {
  window.open("https://wa.me/5513996435257", "_blank");
}
