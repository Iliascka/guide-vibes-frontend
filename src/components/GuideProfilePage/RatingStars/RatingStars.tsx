
import ReactStarsRating from 'react-awesome-stars-rating';

interface RatingStarsProps {
    rating:number;
    size?:number;
}

export function RatingStars({size,rating}:RatingStarsProps) {
  return <ReactStarsRating size={size}  value={rating}  />;
}