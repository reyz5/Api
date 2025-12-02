export interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  image?: string;
}

export const pizzas: Pizza[] = [
  {
    id: 1,
    name: "Margherita",
    description: "Fresh mozzarella, tomato sauce, basil, and olive oil",
    price: 16.99,
  },
  {
    id: 2,
    name: "Pepperoni",
    description: "Classic pepperoni with mozzarella and tomato sauce",
    price: 18.99,
  },
  {
    id: 3,
    name: "Supreme",
    description: "Pepperoni, sausage, mushrooms, bell peppers, onions, olives",
    price: 22.99,
  },
  {
    id: 4,
    name: "Meat Lovers",
    description: "Pepperoni, sausage, ham, bacon, ground beef",
    price: 24.99,
  },
  {
    id: 5,
    name: "Vegetarian",
    description: "Mushrooms, bell peppers, onions, olives, tomatoes, spinach",
    price: 19.99,
  },
  {
    id: 6,
    name: "Hawaiian",
    description: "Ham, pineapple, mozzarella, tomato sauce",
    price: 20.99,
  },
  {
    id: 7,
    name: "BBQ Chicken",
    description: "Grilled chicken, BBQ sauce, red onions, cilantro",
    price: 21.99,
  },
  {
    id: 8,
    name: "Buffalo Chicken",
    description: "Spicy buffalo chicken, ranch dressing, celery, blue cheese",
    price: 22.99,
  },
];