const data = [
  {
    image: "./images/desktop-image-hero-1.jpg",
    header: "Discover innovative ways to decorate",
    paragraph:
      "We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.",
  },
  {
    image: "./images/desktop-image-hero-2.jpg",
    header: "We are available all across the globe",
    paragraph:
      "With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we’re in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today.",
  },
  {
    image: "./images/desktop-image-hero-3.jpg",
    header: "Manufactured with the best materials",
    paragraph:
      "Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.",
  },
];

// ************ SLIDES ************ //
let currentPage = 0;

function heroSlide()  {
  const next = document.querySelector(".btn-right");
  const prev = document.querySelector(".btn-left");

  const heroImg = document.querySelector(".img-hero");
  const heroHeader = document.querySelector(".heading-hero");
  const heroParagraph = document.querySelector(".subheading-hero");

  next.addEventListener("click", () => {
    currentPage++;
    if (currentPage > data.length - 1) {
      currentPage = 0;
    }
    heroImg.style.backgroundImage = `url(${data[currentPage].image})`;
    heroHeader.innerHTML = data[currentPage].header;
    heroParagraph.innerHTML = data[currentPage].paragraph;
    // console.log(currentPage);
  });

  prev.addEventListener("click", () => {
    currentPage--;
    if (currentPage < 0) {
      currentPage = data.length - 1;
    }
    heroImg.style.backgroundImage = `url(${data[currentPage].image})`;
    heroHeader.innerHTML = data[currentPage].header;
    heroParagraph.innerHTML = data[currentPage].paragraph;
    // console.log(currentPage);
  });
};

// ************ NAVIGATION ************
const navMobile = () => {
  const burger = document.querySelector(".burger");
  const navbar = document.querySelector(".nav-bar");
  const close = document.querySelector(".close");

  burger.addEventListener("click", () => {
    navbar.classList.add("nav-active");
  });

  close.addEventListener("click", () => {
    navbar.classList.remove("nav-active");
  });
};

navMobile();
heroSlide();
