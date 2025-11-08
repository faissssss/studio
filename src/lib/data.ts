import { addDays, format, startOfToday } from "date-fns";

export type Recipe = {
  id: string;
  name: string;
  description: string;
  ingredients: { item: string; quantity: string }[];
  instructions: string[];
  prepTime: string;
  cookTime: string;
  servings: number;
  image: string; // id from placeholder-images.json
};

export type Meal = {
  id: string;
  date: string; // YYYY-MM-DD
  type: "Breakfast" | "Lunch" | "Dinner";
  recipeId: string;
};

export const mockRecipes: Recipe[] = [
  {
    id: "recipe-1",
    name: "Classic Tomato Spaghetti",
    description: "A simple yet delicious pasta dish with a rich tomato sauce, fresh basil, and parmesan cheese.",
    ingredients: [
      { item: "Spaghetti", quantity: "400g" },
      { item: "Canned tomatoes", quantity: "1 can (400g)" },
      { item: "Garlic", quantity: "2 cloves" },
      { item: "Onion", quantity: "1" },
      { item: "Fresh basil", quantity: "1 bunch" },
      { item: "Parmesan cheese", quantity: "50g" },
      { item: "Olive oil", quantity: "2 tbsp" },
    ],
    instructions: [
      "Cook spaghetti according to package instructions.",
      "Sauté chopped onion and garlic in olive oil until soft.",
      "Add canned tomatoes, crush them with a spoon, and simmer for 15 minutes.",
      "Stir in chopped basil.",
      "Drain pasta, toss with sauce, and serve with grated parmesan.",
    ],
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 4,
    image: "pasta-dish",
  },
  {
    id: "recipe-2",
    name: "Spicy Chicken Curry",
    description: "A fragrant and spicy chicken curry that's perfect for a weeknight dinner. Serve with fluffy rice.",
    ingredients: [
      { item: "Chicken breast", quantity: "500g" },
      { item: "Coconut milk", quantity: "1 can (400ml)" },
      { item: "Curry paste", quantity: "2 tbsp" },
      { item: "Onion", quantity: "1" },
      { item: "Bell pepper", quantity: "1" },
      { item: "Rice", quantity: "300g" },
      { item: "Cilantro", quantity: "1/2 bunch" },
    ],
    instructions: [
        "Cut chicken into bite-sized pieces.",
        "Sauté chopped onion in a large pot.",
        "Add curry paste and cook for 1 minute until fragrant.",
        "Add chicken and cook until browned.",
        "Stir in coconut milk and chopped bell pepper. Simmer for 15 minutes.",
        "Serve over rice, garnished with cilantro."
    ],
    prepTime: "15 mins",
    cookTime: "25 mins",
    servings: 4,
    image: "chicken-curry",
  },
  {
    id: "recipe-3",
    name: "Avocado Toast with Egg",
    description: "A healthy and satisfying breakfast favorite. Creamy avocado on toasted sourdough, topped with a perfectly poached egg.",
    ingredients: [
        { item: "Sourdough bread", quantity: "2 slices" },
        { item: "Avocado", quantity: "1" },
        { item: "Eggs", quantity: "2" },
        { item: "Lemon", quantity: "1/2" },
        { item: "Chili flakes", quantity: "1 pinch" },
    ],
    instructions: [
        "Toast the sourdough bread until golden brown.",
        "Mash the avocado with a squeeze of lemon juice, salt, and pepper.",
        "Poach the eggs for 3-4 minutes.",
        "Spread the mashed avocado on the toast.",
        "Top with a poached egg and a sprinkle of chili flakes."
    ],
    prepTime: "5 mins",
    cookTime: "5 mins",
    servings: 2,
    image: "avocado-toast",
  },
  {
    id: "recipe-4",
    name: "Vibrant Veggie Tacos",
    description: "Colorful and flavorful tacos filled with a mix of seasoned roasted vegetables, black beans, and a zesty lime crema.",
    ingredients: [
        { item: "Corn tortillas", quantity: "8" },
        { item: "Bell peppers (mixed colors)", quantity: "2" },
        { item: "Zucchini", quantity: "1" },
        { item: "Black beans", quantity: "1 can (400g)" },
        { item: "Corn", quantity: "1 cup" },
        { item: "Lime", quantity: "1" },
        { item: "Sour cream or Greek yogurt", quantity: "1/2 cup" },
    ],
    instructions: [
        "Chop vegetables and toss with olive oil and taco seasoning. Roast at 200°C (400°F) for 20 minutes.",
        "Warm tortillas in a dry pan.",
        "Mix sour cream with lime juice to make crema.",
        "Assemble tacos with roasted veggies, black beans, corn, and a drizzle of lime crema."
    ],
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 4,
    image: "veggie-tacos",
  },
  {
    id: "recipe-5",
    name: "Hearty Oatmeal Bowl",
    description: "A warm and comforting bowl of oatmeal topped with fresh berries, nuts, and a drizzle of honey.",
    ingredients: [
        { item: "Rolled oats", quantity: "1/2 cup" },
        { item: "Milk or water", quantity: "1 cup" },
        { item: "Mixed berries", quantity: "1/2 cup" },
        { item: "Almonds", quantity: "1/4 cup" },
        { item: "Honey or maple syrup", quantity: "1 tbsp" },
    ],
    instructions: [
        "Combine oats and milk/water in a small saucepan.",
        "Bring to a boil, then reduce heat and simmer for 5 minutes, stirring occasionally.",
        "Pour into a bowl and top with berries, almonds, and a drizzle of honey."
    ],
    prepTime: "2 mins",
    cookTime: "5 mins",
    servings: 1,
    image: "oatmeal-bowl",
  },
  {
    id: "recipe-6",
    name: "Simple Greek Salad",
    description: "A refreshing and crisp salad with cucumber, tomatoes, olives, and feta cheese, tossed in a lemon-herb vinaigrette.",
    ingredients: [
      { item: "Cucumber", quantity: "1" },
      { item: "Tomatoes", quantity: "2" },
      { item: "Red onion", quantity: "1/2" },
      { item: "Kalamata olives", quantity: "1/2 cup" },
      { item: "Feta cheese", quantity: "100g" },
      { item: "Olive oil", quantity: "3 tbsp" },
      { item: "Lemon juice", quantity: "1 tbsp" },
    ],
    instructions: [
      "Chop cucumber, tomatoes, and red onion.",
      "Combine chopped vegetables with olives in a large bowl.",
      "Crumble feta cheese over the top.",
      "Whisk together olive oil and lemon juice for the dressing.",
      "Drizzle dressing over salad and toss gently.",
    ],
    prepTime: "15 mins",
    cookTime: "0 mins",
    servings: 4,
    image: "salad-bowl",
  }
];

const today = startOfToday();
const dateFormat = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'";

export const mockMeals: Meal[] = [
  {
    id: "meal-1",
    date: format(today, dateFormat),
    type: "Breakfast",
    recipeId: "recipe-3",
  },
  {
    id: "meal-2",
    date: format(today, dateFormat),
    type: "Lunch",
    recipeId: "recipe-6",
  },
  {
    id: "meal-3",
    date: format(today, dateFormat),
    type: "Dinner",
    recipeId: "recipe-1",
  },
  {
    id: "meal-4",
    date: format(addDays(today, 1), dateFormat),
    type: "Breakfast",
    recipeId: "recipe-5",
  },
  {
    id: "meal-5",
    date: format(addDays(today, 1), dateFormat),
    type: "Dinner",
    recipeId: "recipe-2",
  },
  {
    id: "meal-6",
    date: format(addDays(today, 2), dateFormat),
    type: "Lunch",
    recipeId: "recipe-4",
  },
];
