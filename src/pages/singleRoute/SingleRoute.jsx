import { useParams } from 'react-router-dom';
import { DATA } from '../../mock';
import "./SingleRoute.css";

const SingleRoute = () => {
  const params = useParams();
  const data = DATA.find((item) => item.id == params.id);

  return (
    <div className="single-product">
      <div className="single-card">
        <img className="single-img" src={data.url} alt={data.title} />
        <h2 className="single-title">{data.title}</h2>
        <p className="single-description">
          {data.description || "Bu mahsulot haqida qo‘shimcha ma’lumot mavjud emas."}
        </p>
      </div>
    </div>
  );
};

export default SingleRoute;
