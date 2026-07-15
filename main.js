const data = [
  { name: "Ali", city: "Cairo" },
  { name: "Sara", city: "Giza" },
  { name: "Omar", city: "Cairo" }
];
var categorieCountries = {};

for (let u of data) {
  if (!categorieCountries[u.city]) {
    categorieCountries[u.city] = [];
  }

  categorieCountries[u.city].push(u);
}

console.log(categorieCountries);