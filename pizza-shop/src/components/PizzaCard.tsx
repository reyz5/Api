interface PizzaCardProps {
  name: string;
  description: string;
  price: number;
  image?: string;
}

export default function PizzaCard({ name, description, price, image }: PizzaCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-48 bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-white text-6xl">🍕</div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{name}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-red-600">${price}</span>
          <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors">
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}