// Sample Dress Data (can be expanded)
const allDresses = [
  { id: 1, name: "Floral Gown" },
  { id: 2, name: "Chiffon Kurti" },
  { id: 3, name: "Party Wear" },
  { id: 4, name: "Designer Suit" },
  { id: 5, name: "Lehenga" },
  { id: 6, name: "Silk Saree" },
  { id: 7, name: "Banarasi Set" },
  { id: 8, name: "Gown" },
  { id: 9, name: "Frock" },
  { id: 10, name: "Jumpsuit" },
  { id: 11, name: "Skirt Set" },
  { id: 12, name: "Traditional Set" },
  { id: 13, name: "Jeans & Top" },
  { id: 14, name: "Crop Set" },
  { id: 15, name: "One-piece" },
  { id: 16, name: "Anarkali" },
  { id: 17, name: "Sharara" },
  { id: 18, name: "Kurta Set" },
  { id: 19, name: "Formal Kurti" },
  { id: 20, name: "Office Set" }
];

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Search Functionality
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const categories = document.querySelectorAll(".category");

  categories.forEach(section => {
    const items = section.querySelectorAll(".item");
    let matchFound = false;

    items.forEach(item => {
      const name = item.querySelector("p").innerText.toLowerCase();
      if (name.includes(keyword)) {
        item.style.display = "block";
        matchFound = true;
      } else {
        item.style.display = "none";
      }
    });

    section.style.display = matchFound ? "block" : "none";
  });
});

// Wishlist Placeholder
function viewWishlist() {
  alert("Wishlist feature coming soon!");
}

// Cart Placeholder
function viewCart() {
  alert("Cart feature coming soon!");
}
