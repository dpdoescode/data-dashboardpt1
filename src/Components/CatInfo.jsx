import { Link } from "react-router";

const CatInfo = ({ id, name, origin, temperament, image }) => {
  return (
    <div className="cat-card">
      <Link style={{ color: "white" }} to={`/catDetails/${id}`}>
        {image ? (
          <img className="cat-img" src={image} alt={`${name} breed`} />
        ) : (
          <div className="placeholder">No Image</div>
        )}
        <div className="cat-text">
          <h3>{name}</h3>
          <p><strong>Origin:</strong> {origin}</p>
          <p><strong>Temperament:</strong> {temperament}</p>
        </div>
      </Link>
    </div>
  );
};

export default CatInfo;
