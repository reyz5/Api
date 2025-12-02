import Link from "next/link";
import Header from "@/components/Header";
import PizzaCard from "@/components/PizzaCard";
import { pizzas } from "@/data/menu";

export default function Home() {
  const featuredPizzas = pizzas.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Authentic Italian Pizza
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Made fresh daily with the finest ingredients. Traditional recipes
            passed down through generations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/menu"
              className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              View Menu
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors"
            >
              Find Us
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Pizzas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Pizzas</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredPizzas.map((pizza) => (
              <PizzaCard
                key={pizza.id}
                name={pizza.name}
                description={pizza.description}
                price={pizza.price}
              />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/menu"
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              See Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Why Choose Tony's Pizza?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl mb-4">🍕</div>
                <h3 className="text-xl font-semibold mb-2">Fresh Ingredients</h3>
                <p className="text-gray-600">
                  We use only the freshest ingredients, sourced daily from local suppliers.
                </p>
              </div>
              <div>
                <div className="text-4xl mb-4">👨‍🍳</div>
                <h3 className="text-xl font-semibold mb-2">Expert Chefs</h3>
                <p className="text-gray-600">
                  Our master chefs have over 20 years of experience crafting authentic Italian pizza.
                </p>
              </div>
              <div>
                <div className="text-4xl mb-4">🚚</div>
                <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                <p className="text-gray-600">
                  Hot and fresh pizza delivered to your door in under 30 minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}