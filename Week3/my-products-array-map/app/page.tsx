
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

      {/* Header */}
      <header className="header">
        <div>
          <h1>Products</h1>
          <p className="subtitle">
            รายการสินค้าและข้อมูลสินค้าทั้งหมด
          </p>
        </div>

        
      </header>

      {/* Summary */}
      <section className="summary">

        <div className="summary-item">
          <p className="summary-label">TOTAL PRODUCTS</p>
          <h2>{formatPrice(totalProducts)}</h2>
          <p className="summary-note">รายการสินค้าทั้งหมด</p>
        </div>

        <div className="summary-item">
          <p className="summary-label">TOTAL VALUE</p>
          <h2>฿{formatPrice(totalValue)}</h2>
          <p className="summary-note">มูลค่ารวมของสินค้าทั้งหมด</p>
        </div>

      </section>

      {/* Product Table */}
      <section className="product-section">

        <div className="section-heading">
          <div>
            <p className="eyebrow">PRODUCT CATALOG</p>
            <h3>รายการสินค้า</h3>
          </div>

          <p className="product-count">
            {formatPrice(totalProducts)} ITEMS
          </p>
        </div>

        <div className="table-wrapper">
          <table className="product-table">

            <thead>
              <tr>
                <th>รหัส</th>
                <th>ชื่อสินค้า</th>
                <th>หมวดหมู่</th>
                <th>ราคาต่อชิ้น</th>
                <th>จำนวน</th>
                <th>ราคารวม</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td className="product-id">
                    #{product.id}
                  </td>

                  <td className="product-name">
                    {product.name}
                  </td>

                  <td>
                    <span className="category">
                      {product.category}
                    </span>
                  </td>

                  <td>
                    ฿{formatPrice(product.price)}
                  </td>

                  <td>
                    {formatPrice(product.quantity)}
                  </td>

                  <td className="product-total">
                    ฿{formatPrice(
                      product.price * product.quantity
                    )}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </section>

      <footer className="footer">
        <p>Rapeephat Phetthong 6721602571</p>
        
      </footer>

    </main>
  );
}
