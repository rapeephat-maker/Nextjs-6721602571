import { products } from "../data/products";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="container">
      <header className="header products-header">
        <div>
          <h1>สินค้าทั้งหมด</h1>
          <p className="subtitle">
            เลือกซื้อสินค้าจากร้านของเรา ทั้งหมด {products.length} รายการ
          </p>
        </div>
        <p className="product-count"> {products.length} รายการ</p>
      </header>

      {children}
    </main>
  );
}
