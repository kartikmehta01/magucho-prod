import { useEffect, useState } from 'react';

interface Props {
  label?: string;
  value: number;
  index?: number;
}

const AttributeStar = ({ value, label, index }: Props) => {
  const [rating, setRating] = useState<number>(0);
  const [hover, setHover] = useState<number | null>(0);

  useEffect(() => {
    value && setRating(value);
  }, []);

  return (
    <div className="star-rating-cont">
      <div className="star-rating">
        {[...Array(5)]?.map((item, i) => {
          const ratingValue = i + 1;

          return (
            <label key={i}>
              <input
                type="radio"
                name="rating"
                className="rating-input"
                value={ratingValue}
                style={{ display: 'none' }}
              />
              <div
                className="star"
                style={{
                  color:
                    ratingValue <= (hover || rating) ? '#ffc107' : '#e4e5e9',
                }}
                onMouseEnter={() =>
                  rating ? undefined : setHover(ratingValue)
                }
                onMouseLeave={() => setHover(null)}
              >
                ★
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default AttributeStar;
