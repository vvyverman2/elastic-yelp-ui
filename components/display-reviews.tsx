import React from "react";
import { StyleSheet } from "react-native";

interface Review {
  date: string;
  stars: number;
  text: string;
  review_id: string;
  business_name: string;
  business_city: string;
  business_state: string;
}

interface Props {
  data: Review[];
}
const YelpReviewList: React.FC<Props> = ({ data }) => {
  return (
    <div style={styles.reviewContainer}>
      <h1 style={styles.reviewTitle}>Yelp Reviews</h1>

      <div style={styles.reviewGrid}>
        {data.map((rev) => (
          <div key={rev.review_id} style={styles.reviewCard}>
            <p style={styles.reviewDate}>{rev.date}</p>
            {rev.business_name && (<h2>{rev.business_name}</h2>)}
            {rev.business_city && rev.business_state && (<p>{rev.business_city}, {rev.business_state}</p>)}
            <p style={styles.reviewRating}>⭐ {rev.stars}</p>
            <p style={styles.reviewText}>{rev.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YelpReviewList;

const styles = StyleSheet.create({
  reviewContainer: {
    padding: 24,
    color: "white",
    fontFamily: "Arial",
  },
  reviewTitle: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 24,
    color: "white",
  },
  reviewGrid: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  reviewCard: {
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#333",
    borderStyle: 'solid',
    shadowColor: "#fff",
    shadowOpacity: 0.05,
    shadowRadius: 12,
  },
  reviewDate: {
    fontSize: 14,
    color: "#ccc",
    marginBottom: 8,
  },
  reviewRating: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#f5d76e",
    marginBottom: 12,
  },
  reviewText: {
    fontSize: 16,
    color: "#ddd",
    lineHeight: 2,
  },
});
