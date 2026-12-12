import "./ReviewCardList.css";
import user1 from "../../../assets/review-users/user1.svg";
import user2 from "../../../assets/review-users/usere2.svg";
import user3 from "../../../assets/review-users/user3.svg";
import user4 from "../../../assets/review-users/user4.svg";
import { RatingStars } from "../../RatingStars/RatingStars";
import { useState } from "react";

const reviews = [
  {
    id: 1,
    date: "22 Jan 2025",
    description: "Nancy made our Athens trip unforgettable. Her local recommendations were wonderful!",
    name: "Donald Jackman",
    image: user1,
  },
  {
    id: 2,
    date: "14 Feb 2025",
    description: "A fantastic way to explore the city. I loved discovering places I would never have found alone.",
    name: "Sophie Martin",
    image: user2,
  },
  {
    id: 3,
    date: "03 Mar 2025",
    description: "Friendly, knowledgeable, and easy to spend the day with. Highly recommend this experience.",
    name: "Alex Chen",
    image: user3,
  },
  {
    id: 4,
    date: "18 Apr 2025",
    description: "Such a memorable tour, with a great mix of famous sights and lovely local spots.",
    name: "Maria Rossi",
    image: user4,
  },
  {
    id: 3,
    date: "03 Mar 2025",
    description: "Friendly, knowledgeable, and easy to spend the day with. Highly recommend this experience.",
    name: "Alex Chen",
    image: user3,
  },
  {
    id: 4,
    date: "18 Apr 2025",
    description: "Such a memorable tour, with a great mix of famous sights and lovely local spots.",
    name: "Maria Rossi",
    image: user4,
  },
];


export function ReviewCardList() {
  const [count,setCount] = useState(2);
// let maxLength = count;
const handleViewMore = () => {
  if(count >= reviews.length ) return;
   setCount((prevCount)=>Math.min(prevCount+2,reviews.length))

}
const handleViewLess = () => {
if(count<=2)return;
setCount(2);
}




  return (
    <section className="review-card-list">
      <h2 className="review-card-list__title"><span className="review-card-list__rate">(4)</span> 4 Reviews</h2>
      <ul className="review-card-list__items" >
        {reviews.slice(0,count).map((review) => (
          <li className="review-card-list__item" key={review.id}>
            <div className="review-card-list__header">
              <div className="review-card-list__stars"><RatingStars size={18} rating={4} /></div>
              <p className="review-card-list__date">{review.date}</p>
            </div>
            <p className="review-card-list__text">“{review.description}”</p>
            <div className="review-card-list__author">
              <img
                className="review-card-list__author-image"
                src={review.image}
                alt={`${review.name}'s profile`}
              />
              <p className="review-card-list__author-name">{review.name}</p>
            </div>
          </li>
        ))}
      </ul>
   
     { count<reviews.length && <button onClick={handleViewMore} className="review-card__btn">View More</button>}
    {  count===reviews.length && <button onClick={handleViewLess} className="review-card__btn">View Less</button>}
     
    </section>
  );
}