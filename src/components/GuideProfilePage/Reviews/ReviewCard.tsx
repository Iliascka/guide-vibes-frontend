import "./ReviewCard.css";

export function ReviewCard() {
  return (
    <section className="review-card">
        <h2 className="review-card__title"><span className="review-card__rate">(4)</span> 4 Reviews</h2>
      <div className="review-card__content">
        <div className="review-card__header">
          <div className="review-card__stars">Review Stars</div>
          <p className="review-card__date">22 Jan 2025</p>
        </div>
        <p className="review-card__text">
          “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna”
        </p>
        <div className="review-card__author">
          <img
            className="review-card__author-image"
            src="https://cdn.21st.dev/assets/mirror/b9/b99202059df46f381f29b4cdfd053e23e6c1f7df2e35439557ede29093194cd7.jpg"
            alt="userImage1"
          />
          <p className="review-card__author-name">Donald Jackman</p>
        </div>
      </div>
    </section>
  );
}