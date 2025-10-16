import { DATA } from "../../mock";
import "./Products.css";
import { Link } from "react-router-dom";

const Products = () => {
  return (
    <div className="products">
      <div className="product-wrap">
        {DATA.map((item) => {
          return (
            <div key={item.id} className="product-card">
              <Link to={`/product/${item.id}`} className="product-link">
                <img src={item.url} alt={item.title} />
                <h3>{item.title}</h3>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
