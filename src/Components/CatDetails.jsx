import { useEffect, useState } from "react";
import { useParams } from "react-router";

const API_KEY = import.meta.env.VITE_APP_API_KEY;

function CatDetails() {
  const { id } = useParams();
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const fetchCatDetails = async () => {
      const response = await fetch(`https://api.thecatapi.com/v1/breeds/${id}`, {
        headers: {
          "x-api-key": API_KEY,
        },
      });
      const json = await response.json();
      setDetails(json);
    };

    fetchCatDetails().catch(console.error);
  }, [id]);

  return (
    <>
      {details && (
        <div className="cat-details">
          <h1>{details.name}</h1>
          {details.image?.url && (
            <img
              className="details-img"
              src={details.image.url}
              alt={`${details.name} breed`}
            />
          )}
          <p><strong>Origin:</strong> {details.origin}</p>
          <p><strong>Temperament:</strong> {details.temperament}</p>
          <p><strong>Lifespan:</strong> {details.life_span} years</p>
          <p><strong>Description:</strong> {details.description}</p>
          <p><strong>Wikipedia:</strong> <a href={details.wikipedia_url} target="_blank">Learn More</a></p>
        </div>
      )}
    </>
  );
}

export default CatDetails;
