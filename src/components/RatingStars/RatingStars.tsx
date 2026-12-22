
import ReactStarsRating from 'react-awesome-stars-rating';

interface RatingStarsProps {
    rating:number;
    size?:number;
    className?:string;
}

export function RatingStars({size,rating,className}:RatingStarsProps) {
  return <ReactStarsRating size={size}  value={rating} className={className} />;
}