import { products } from "../data/products";

// if / else if / else : แบ่งสถานะสินค้า 3 ระดับตามจำนวนคงเหลือ
function getStockStatus(quantity: number) {
  if (quantity <= 2) {
    return "ใกล้หมด";
  } else if (quantity <= 5) {
    return "เหลือน้อย";
  } else {
    return "มีสินค้าเพียงพอ";
  }
}

export default function ProductsPage() {
  return (
    <section className="product-grid">
      {products.map((product) => {
        const status = getStockStatus(product.quantity);

        return (
          <article className="product-card" key={product.id}>
            <div className="badges">
              <span className="badge badge-category">{product.category}</span>

              {/* && : แสดงป้ายเฉพาะสินค้าราคาเกิน 1,000 บาท */}
              {product.price > 1000 && (
                <span className="badge badge-expensive">สินค้าราคาสูง</span>
              )}
            </div>

            <h2>{product.name}</h2>
            <p className="price">
              <strong>{product.price.toLocaleString("th-TH")}</strong> บาท
            </p>

            <div className="card-footer">
              <p>
                คงเหลือ <b>{product.quantity}</b> ชิ้น
              </p>
              {/* Ternary : เปลี่ยน className ให้แต่ละสถานะมีสีต่างกัน */}
              <span
                className={
                  status === "ใกล้หมด"
                    ? "badge status-critical"
                    : status === "เหลือน้อย"
                      ? "badge status-low"
                      : "badge status-ok"
                }
              >
                {status}
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
