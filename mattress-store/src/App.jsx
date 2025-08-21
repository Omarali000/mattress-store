// React mattress store code goes here (from earlier update)
import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  { id: 1, name: "ComfortSleep Mattress", price: 599, image: "https://via.placeholder.com/400x250" },
  { id: 2, name: "DreamRest Mattress", price: 799, image: "https://via.placeholder.com/400x250" },
  { id: 3, name: "CloudSoft Mattress", price: 999, image: "https://via.placeholder.com/400x250" },
];

export default function MattressStore() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const getTotal = () => cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async () => {
    const res = await fetch("/.netlify/functions/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: cart }),
    });
    const { url } = await res.json();
    window.location.href = url;
  };

  if (page === "cart") {
    return (
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <nav className="flex justify-between items-center p-6 bg-white shadow-md sticky top-0 z-50">
          <h1 className="text-2xl font-bold cursor-pointer" onClick={() => setPage("home")}>
            Mattress Haven
          </h1>
        </nav>

        <section className="py-16 px-6 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <div className="space-y-4">
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between border-b pb-2">
                  <span>{item.name}</span>
                  <span>${item.price}</span>
                </div>
              ))}
              <div className="flex justify-between font-bold text-lg mt-4">
                <span>Total</span>
                <span>${getTotal()}</span>
              </div>
              <Button className="mt-6 w-full" onClick={handleCheckout}>
                Checkout with Stripe
              </Button>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="flex justify-between items-center p-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold cursor-pointer" onClick={() => setPage("home")}>
          Mattress Haven
        </h1>
        <div className="flex items-center gap-6">
          <a href="#shop" className="hover:text-blue-600">Shop</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
          <div className="relative cursor-pointer" onClick={() => setPage("cart")}>
            <ShoppingCart className="w-6 h-6" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-xs">
                {cart.length}
              </span>
            )}
          </div>
        </div>
      </nav>

      <section className="text-center py-20 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
        <h2 className="text-4xl font-bold mb-4">Sleep Better, Live Better</h2>
        <p className="mb-6">Premium mattresses designed for ultimate comfort and support.</p>
        <Button size="lg" className="bg-white text-blue-600 font-semibold" onClick={() => setPage("cart")}>
          Shop Now
        </Button>
      </section>

      <section id="shop" className="py-16 px-6 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((product) => (
          <Card key={product.id} className="rounded-2xl shadow-lg hover:shadow-xl transition">
            <img src={product.image} alt={product.name} className="rounded-t-2xl w-full h-56 object-cover" />
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-lg font-bold mb-4">${product.price}</p>
              <Button onClick={() => addToCart(product)}>Add to Cart</Button>
            </CardContent>
          </Card>
        ))}
      </section>

      <section id="about" className="py-20 bg-gray-100 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
        <p className="max-w-2xl mx-auto">
          At Mattress Haven, we believe great sleep changes everything. Our mattresses are built with premium materials
          to give you the comfort and support you deserve every night.
        </p>
      </section>

      <section id="contact" className="py-20 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
        <p>Email us at <a href="mailto:support@mattresshaven.com" className="text-blue-600">support@mattresshaven.com</a></p>
      </section>

      <footer className="py-6 bg-gray-900 text-white text-center">
        <p>&copy; {new Date().getFullYear()} Mattress Haven. All rights reserved.</p>
      </footer>
    </div>
  );
}