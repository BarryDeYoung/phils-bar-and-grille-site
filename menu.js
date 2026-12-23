// Each row holds a name, price and optional description.
const menu = {
  Appetizers: [
    [
      "Goat Cheese Croquette",
      17,
      "Warm goat cheese, romesco sauce, toasted almonds and scallions served with toast points and drizzled with truffle oil.",
    ],
    [
      "Broasted Wings",
      17,
      "1 lb whole chicken wings broasted and tossed with an ancho-chile citrus glaze (mild or hot). Side of gorgonzola or ranch dressing +$1.50.",
    ],
    [
      "Hot Tortillas",
      9,
      "Corn tortilla chips made to order and served with fresh salsa.",
    ],
    [
      "Portobello Mushroom Fries",
      15,
      "Lightly seasoned, sliced portobello mushroom caps flash fried, served with a stone ground mustard dipping sauce.",
    ],
    [
      "Seared Sea Scallops",
      24,
      "Three sea scallops with house-made remoulade and fried baby kale.",
    ],
    [
      "Tuna Poke*",
      19,
      "Sashimi grade tuna, soy sauce, toasted sesame seeds, ginger, yuzu, red chili and scallions served on crispy wontons with seaweed salad and yuzu mayo.",
    ],
  ],
  "Soup & salads": [
    ["Chicken and Shrimp Gumbo", "Cup $6.00 / Bowl $8.00"],
    [
      "Cobb Salad",
      19,
      "Crumbled gorgonzola, fresh avocado, bacon, tomatoes and hard-boiled egg over mixed greens with choice of dressing. Add grilled chicken breast +$7.00 or 5–6 oz lobster tail +$25.00.",
    ],
    [
      "Tenderloin Salad",
      22,
      "Blackened beef tenderloin over arugula and bibb lettuce, sweet and sour onions, avocado, grape tomatoes, warm goat cheese, roasted jalapeno vinaigrette.",
    ],
    [
      "Nutty Salad",
      "$16.00 / Half $12.00",
      "Mixed greens, crumbled gorgonzola cheese, sliced apples, caramelized walnuts, tomatoes with choice of dressing. Add grilled chicken breast +$7.00.",
    ],
    [
      "House Salad",
      7,
      "Mixed greens topped with garbanzo beans, grape tomatoes and sunflower seeds.",
    ],
    [
      "Salad add-ons",
      "",
      "Faroe Island salmon +$18.00 or spice-rubbed ahi tuna (seared rare) +$15.00.",
    ],
    [
      "House dressings",
      "",
      "Gorgonzola cream, ranch, roasted garlic & balsamic vinaigrette, baked apple & toasted pecan vinaigrette, roasted jalapeno vinaigrette.",
    ],
  ],
  Sandwiches: [
    [
      "The Burger*",
      16,
      "1/2 lb ground Moraine Park Farms Michigan Craft Beef (Zeeland, MI) grilled to temperature on a toasted ciabatta bun with choice of toppings. Add cheddar, pepper jack, Swiss or gorgonzola +$2.00. Add bacon or avocado slices +$3.00.",
    ],
    [
      "Blackened Burger*",
      21,
      "1/2 lb Moraine Park Farms Michigan Craft Beef dusted with Cajun seasonings, topped with bacon, gorgonzola cheese, lettuce, tomato and mayo.",
    ],
    [
      "Veggie Burger",
      16,
      "House-made portobello mushroom and chickpea patty, flash fried and finished on the grill, on brioche with lettuce, tomato, red onion, avocado, spicy pickled carrot and fry sauce.",
    ],
    [
      "Fish Tacos",
      18,
      "Three beer-battered, flash-fried cod fillets in corn or flour tortillas with avocado, cabbage, homemade fresh salsa, light lime-yogurt sauce and tortilla chips. Substitute spice-rubbed ahi tuna, seared rare, for a total of $24.00.",
    ],
    [
      "Phil's Corned Beef",
      18,
      "House-cured corned beef on Detroit Rye with grilled bean sprout, basil, chili mayo, lime and Swiss cheese. Add jalapenos +$0.50.",
    ],
  ],
  Entrees: [
    [
      "Canadian Walleye",
      34,
      "Potato-encrusted walleye finished with a Dijon cream, served with vegetable and smashed redskin potatoes.",
    ],
    [
      "Poke Bowl",
      21,
      "Sesame sticky rice, roasted beet, edamame, arugula, pickled carrot, marcona almond, crunchy garlic chili oil and Korean BBQ sauce. Add ahi tuna +$15.00, Faroe Island salmon +$18.00 or grilled chicken breast +$7.00.",
    ],
    [
      "Lamb Lollipops*",
      43,
      "Three double-cut lamb chops marinated and charbroiled to temperature, topped with pomegranate gastrique, served with spinach and shiitake mushroom risotto.",
    ],
    [
      "Faroe Island Salmon",
      33,
      "Blackened with basmati lump crab cake, arugula–fried sweet potato–apple salad, sriracha-marcona almond sauce, lemon extra virgin olive oil.",
    ],
    [
      "Baby-Back Ribs",
      "Full $32.00 / Half $26.00",
      "Spice-rubbed and slow-roasted in Guinness, finished with sauce, served with potato wedges and coleslaw.",
    ],
    [
      "Phil's Pasta",
      "$26.00 / Vegetarian $21.00",
      "Chicken, bacon, sweet potato, spinach, rigatoni pasta in a bourbon cream sauce, finished with goat cheese crème fraîche and parmesan.",
    ],
    [
      "8 oz. Grilled Filet",
      52,
      "Shiitake mushroom, spinach & parmesan risotto, demi-glace. Add 5–6 oz lobster tail +$25.00.",
    ],
    [
      "Perch Dinner",
      30,
      "Fresh lake perch lightly dusted with dill flour, flash fried, homemade tartar sauce, vegetables, smashed redskin potatoes.",
    ],
  ],
  "Broasted chicken": [
    ["4-Piece Dinner", 21, "Breast, wing, leg, thigh"],
    ["4-Piece White", 23, "Two breasts, two wings"],
    ["4-Piece Dark", 18, "Two legs, two thighs"],
    ["2-Piece White", 17, "Breast and wing"],
    ["2-Piece Snack", 15, "Leg and thigh"],
  ],
  "Gluten-friendly": [
    ["Hot Tortillas", 9],
    ["Tuna Poke*", 19],
    ["Seared Sea Scallops", 24],
    ["Cobb Salad", 19],
    ["Tenderloin Salad", 22],
    ["Nutty Salad", "$16.00 / Half $12.00"],
    ["House Salad", 7],
    ["The Burger*", 16, "Without a bun"],
    ["Blackened Burger*", 21, "Without a bun"],
    ["Ahi Tacos", 24, "In corn tortillas"],
    ["Canadian Walleye", 34],
    ["8 oz. Grilled Filet", 52],
    ["Perch Dinner", 30, "In rice-dill flour"],
    ["Lamb Lollipops*", 43],
  ],
  "Kids menu": [
    ["Mac-n-Cheese", 7, "With potato wedges"],
    ["Grilled Cheese", 7, "With potato wedges"],
    ["Cheese Quesadilla", 7, "With tortilla chips"],
    ["Chicken Tenders", 10, "Three with potato wedges and ranch or BBQ"],
    ["Perch", 13, "Four with potato wedges and tartar"],
    ["Kids Soft Drinks", 3],
    ["XXX Pure Cane Root Beer", 6, "Bottle"],
  ],
  Desserts: [
    ["Chocolate Flourless Torte", 9],
    ["Palazzolo's Ice Cream Sandwich", 9],
    ["Crème Brûlée", 9],
  ],
  "Local favorite cocktails": [
    ["Grapefruit Rose Martini", 15],
    ["Pomegranate Martini", 15],
    ["Sangria", 10],
    ["Peach & Orange Blossom Mule", 10],
    ["Tito's Bloody Mary", 11],
    ["Jalapeno Margarita", 16],
    ["Herd Immunity Manhattan", 15],
    ["Slow & Low", 12],
    ["Paloma", 12],
    ["215 Spritz", 12],
    ["Classic French Martini", 15],
    ["Phil's French 75", 15],
  ],
  "Beer on tap": [
    ["Yuengling Lager", 4],
    ["Miller Lite", 4],
    ["PBR", 4],
    ["Hacker-Pschorr", 6],
    ["Silver Harbor Kumbaya Brown Ale", 6],
    ["Bell's Two Hearted Ale", 6],
    ["Bell's Oberon", 6],
    ["3 Floyds Zombie Dust", 7],
  ],
  "Bottles, cans & non-alcoholic": [
    ["Founders", "", "Solid Gold, Porter, All Day IPA, Dirty Bastard"],
    ["New Holland Dragon's Milk", 8],
    ["Crane's Hard Cider", 6],
    ["Old Nation Strawberry Tart", 7],
    ["3 Floyds Gumballhead", 5],
    ["Chimay Red", 9],
    ["Lindemans Framboise", 10],
    ["Domestic bottles", "$4.00–$5.00"],
    ...[
      "Athletic Upside Dawn",
      "Athletic Hazy IPA",
      "Heineken 0.0",
      "Ciderboys Peach Country",
    ].map((name) => [name, 5, "N/A"]),
  ],
  "Wine & champagne": [
    ["Wyncroft Marland Riesling", "$10.00 / $40.00", "Michigan"],
    ["Mawby Sex Sparkling Rosé", "$12.00 / $40.00", "Michigan"],
    ["Cakebread Chardonnay", "$18.00 / $72.00"],
    ["Stag's Leap Artemis Cabernet", 140],
    ["Moët & Chandon", 76],
    ["Louis Roederer Cristal ’08", 420],
  ],
};
const notes = {
  Sandwiches:
    "Served with potato wedges or coleslaw. Substitute vegetable +$5.00.",
  "Broasted chicken": "Served with potato wedges and coleslaw.",
  "Gluten-friendly":
    "Our gluten-friendly menu items are not for those with Celiac Disease, but only for those with gluten sensitivity. While we take great care to ensure these foods are free of gluten and gluten derivatives, we are not responsible for individual reactions.",
  "Wine & champagne":
    "Glass / bottle where both prices are listed. *Vintages and availability subject to change.",
};
const groups = Object.keys(menu);
const categories = ["All", ...groups.slice(0, 8), "Drinks"];
const search = document.querySelector("#search");
const filters = document.querySelector("#filters");
let selected = "Appetizers";
function simplify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f’']/g, "");
}
function render() {
  const query = simplify(search.value.trim());
  for (const button of filters.children)
    button.setAttribute("aria-pressed", button.textContent === selected);
  let count = 0;
  const html = groups
    .map((group) => {
      const category = categories.includes(group) ? group : "Drinks";
      if (selected !== "All" && selected !== category) return "";
      const rows = menu[group].filter((row) =>
        simplify([category, group, ...row].join(" ")).includes(query),
      );
      count += rows.length;
      if (!rows.length) return "";
      return (
        "<h3>" +
        group +
        "</h3>" +
        (notes[group] ? "<p>" + notes[group] + "</p>" : "") +
        "<ul>" +
        rows
          .map(
            ([name, price, desc]) =>
              "<li><div><strong>" +
              name +
              "</strong><b>" +
              (typeof price === "number" ? "$" + price.toFixed(2) : price) +
              "</b></div>" +
              (desc ? "<p>" + desc + "</p>" : "") +
              "</li>",
          )
          .join("") +
        "</ul>"
      );
    })
    .join("");
  document.querySelector("#results").innerHTML = html;
  document.querySelector("#status").textContent = count
    ? count + " menu entries"
    : "No matches. Try another dish or ingredient.";
}
for (const category of categories) {
  const button = document.createElement("button");
  button.textContent = category;
  button.onclick = () => {
    selected = category;
    search.value = "";
    render();
  };
  filters.append(button);
}
search.oninput = () => {
  selected = "All";
  render();
};
render();
