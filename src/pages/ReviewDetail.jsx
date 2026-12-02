import { useParams } from "react-router-dom";

export default function ReviewDetail() {
  const { productId, reviewId } = useParams(); // both are strings
  return (
    <div className="review-box" role="status">
      <strong>Review {reviewId} for Product {productId}</strong>
      <span>useParams() gave: productId = "{productId}", reviewId = "{reviewId}"</span>
    </div>
  );
}
