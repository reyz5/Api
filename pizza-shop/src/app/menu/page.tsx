import Header from "@/components/Header";
import PizzaCard from "@/components/PizzaCard";
import { pizzas } from "@/data/menu";

export default function Menu() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-12">Our Menu</h1>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pizzas.map((pizza) => (
              <PizzaCard
                key={pizza.id}
                name={pizza.name}
                description={pizza.description}
                price={pizza.price}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}