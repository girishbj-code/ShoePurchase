/*
  THE SHOE LIST
  Both pages read from this one list:
    - index.html shows every shoe in a grid
    - product.html shows one shoe's details (picked by the ?shoe=... part of the address)

  To add a shoe: copy one { ... } block, paste it after the last one (keep the comma between blocks)
  and change the details. "id" must be unique, lowercase, with dashes instead of spaces.
  To use a real photo: put the image in this folder and set  photo: "my-shoe.jpg"
  (leave photo: "" to show the drawn shoe in the "colour" you choose).
*/
const SHOES = [
  {
    id: "stride-runner",
    name: "Stride Runner",
    category: "Running",
    price: 120,
    colour: "#ff5a36",
    photo: "",
    description: "A lightweight everyday trainer with a soft foam midsole and a breathable knit upper. Made for easy runs, long walks and everything in between.",
    features: ["Breathable knit upper", "Cushioned foam midsole", "Weighs 255 g (size 9)"],
    sizes: [6, 7, 8, 9, 10, 11, 12]
  },
  {
    id: "pace-lite",
    name: "Pace Lite",
    category: "Running",
    price: 95,
    colour: "#2fbf8f",
    photo: "",
    description: "A fast, low-profile running shoe for tempo days and race day. Light, springy and close to the ground.",
    features: ["Low-profile fit", "Responsive foam", "Reflective details"],
    sizes: [6, 7, 8, 9, 10, 11]
  },
  {
    id: "cloud-trail",
    name: "Cloud Trail",
    category: "Trail",
    price: 140,
    colour: "#3c4a5c",
    photo: "",
    description: "Grippy lugs and a protective toe cap for trails, gravel and wet rocks. Comfortable enough to wear all day.",
    features: ["Deep-lug rubber outsole", "Protective toe cap", "Water-resistant upper"],
    sizes: [7, 8, 9, 10, 11, 12, 13]
  },
  {
    id: "court-classic",
    name: "Court Classic",
    category: "Casual",
    price: 85,
    colour: "#d9d4c7",
    photo: "",
    description: "A clean leather court sneaker that goes with jeans, chinos or shorts. The pair you'll reach for every day.",
    features: ["Smooth leather upper", "Padded collar", "Rubber cupsole"],
    sizes: [5, 6, 7, 8, 9, 10, 11, 12]
  },
  {
    id: "ridge-boot",
    name: "Ridge Boot",
    category: "Boots",
    price: 175,
    colour: "#8a5a34",
    photo: "",
    description: "A sturdy leather boot with sealed seams and a chunky rubber sole. Built for rain, snow and long winters.",
    features: ["Waterproof leather", "Sealed seams", "Warm lined interior"],
    sizes: [7, 8, 9, 10, 11, 12]
  },
 {
    id: "ridge-boot2",
    name: "Ridge Boot Modified",
    category: "Boots",
    price: 195,
    colour: "#8a5a34",
    photo: "",
    description: "A sturdy leather boot with sealed seams and a chunky rubber sole. Built for rain, snow and short winters.",
    features: ["Waterproof leather", "Sealed seams", "Warm lined interior"],
    sizes: [7, 8, 9, 10, 11, 12]
  },

  {
    id: "evening-derby",
    name: "Evening Derby",
    category: "Formal",
    price: 185,
    colour: "#5b2a1e",
    photo: "",
    description: "A polished leather derby for weddings, interviews and the office. Classic shape, comfortable fit.",
    features: ["Polished calf leather", "Leather sole with rubber heel", "Cushioned insole"],
    sizes: [7, 8, 9, 10, 11, 12]
  }
];

/* Builds the picture for a shoe: the photo if there is one, otherwise the drawn shoe in its colour. */
function shoePicture(shoe) {
  if (shoe.photo) {
    return '<img src="' + shoe.photo + '" alt="' + shoe.name + '">';
  }
  return '<svg viewBox="0 0 200 100" style="color:' + shoe.colour + '" aria-hidden="true"><use href="#shoe"/></svg>';
}

/* Shows the "this is a demo" message at the bottom of the page for 2.5 seconds. */
function showMessage(text) {
  const message = document.getElementById("message");
  message.textContent = text;
  message.classList.add("show");
  clearTimeout(showMessage.timer);
  showMessage.timer = setTimeout(function () { message.classList.remove("show"); }, 2500);
}
