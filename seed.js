import Pet from "./models/Pet.js";

const PETS = [
  { name: "Biscuit", emoji: "🐶", type: "Dog", breed: "Beagle", age: "2 years", color: "#FFE08A", votes: 42, description: "Sniffs out every snack in the house. Loves long walks." },
  { name: "Miso", emoji: "🐱", type: "Cat", breed: "Tabby", age: "1 year", color: "#FFC2CF", votes: 57, description: "Purrs on laps and chases anything that moves." },
  { name: "Pepper", emoji: "🐰", type: "Small", breed: "Holland Lop rabbit", age: "8 months", color: "#C9ECDD", votes: 31, description: "Gentle and curious. Does happy jumps when excited." },
  { name: "Juniper", emoji: "🐕", type: "Dog", breed: "Border Collie", age: "3 years", color: "#BFE3F6", votes: 38, description: "Brilliant and busy. Needs a home with space to run." },
  { name: "Mochi", emoji: "🐹", type: "Small", breed: "Syrian hamster", age: "6 months", color: "#FFD9B0", votes: 24, description: "Tiny, fluffy and always on the wheel by midnight." },
  { name: "Waffles", emoji: "🐶", type: "Dog", breed: "Pug", age: "4 years", color: "#E4D3FA", votes: 49, description: "Snores loudly, cuddles hard and loves every visitor." },
  { name: "Luna", emoji: "🐈‍⬛", type: "Cat", breed: "Black shorthair", age: "5 years", color: "#D6D2F5", votes: 29, description: "Calm and affectionate. Best friend for a quiet evening." },
  { name: "Sprout", emoji: "🐢", type: "Small", breed: "Red-eared slider", age: "7 years", color: "#CDEFB8", votes: 18, description: "Slow, steady and surprisingly sociable at snack time." },
];

export default async function seedPets() {
  if ((await Pet.countDocuments()) === 0) {
    await Pet.insertMany(PETS);
    console.log(`Seeded ${PETS.length} pets`);
  }
}
