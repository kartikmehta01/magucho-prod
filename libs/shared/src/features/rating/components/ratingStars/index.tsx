import { useEffect, useState } from 'react';
import { FieldErrors } from 'react-hook-form';
import { AttributesItem } from '../../types';

interface Props {
  value?: string;
  errors: FieldErrors;
  index: number;
  setValue: any;
  currentIndex: number;
  currentElement: AttributesItem;
  disabled?: boolean;
}

const StarRating = ({
  value,
  errors,
  index,
  currentIndex,
  setValue,
  currentElement,
  disabled = false,
}: Props) => {
  const [rating, setRating] = useState<number>(0);
  const [hover, setHover] = useState<number | null>(0);

  interface ErrorMessageProps {
    index: number;
    errors: FieldErrors;
  }

  const getErrorMessage = ({ index, errors }: ErrorMessageProps) => {
    const errorToShare = errors['ratings'];
    if (errorToShare && Array.isArray(errorToShare) && errorToShare[index]) {
      const message = errorToShare[index]?.value?.message;
      return message;
    } else {
      return errorToShare?.message;
    }
  };

  const changing = (val: number) => {
    setValue(`ratings.${currentIndex}`, {
      ratingAttributeId: currentElement.id,
      value: val,
    });
    setRating(val);
  };

  useEffect(() => {
    value && setRating(parseInt(value));
  }, [value]);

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
                onClick={() => changing(ratingValue)}
                disabled={disabled}
              />
              <div
                className="star"
                style={{
                  color:
                    ratingValue <= (hover || rating) ? '#ffc107' : '#e4e5e9',
                }}
                onMouseEnter={() => {
                  !disabled && setHover(ratingValue);
                }}
                onMouseLeave={() => {
                  !disabled && setHover(null);
                }}
              >
                ★
              </div>
            </label>
          );
        })}
      </div>
      {errors['ratings'] && (
        <p className="text-danger mt-2">{getErrorMessage({ index, errors })}</p>
      )}
    </div>
  );
};

export default StarRating;
