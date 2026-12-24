import { products } from "./data/products";

export default function Home() {
  const totalProducts = products.length;

  const totalValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
  }, 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("th-TH").format(price);
  };
  return (
    <main className="container">
      <h1 className="text-center text-5xl font-bold">ยินดีต้อนรับ</h1>
    </main>
  );
}
