import React from "react";
import "../static/styles.css";

interface Business {
  name: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  stars: number;
  review_count: number;
  categories: string;
  hours: Record<string, string>;
  attributes: Record<string, any>;
  latitude: number;
longitude: number;
}

interface Props {
  data: Business[];
}

const BusinessList: React.FC<Props> = ({ data }) => {
    if (data.length === 0) {
        return  (
        <div className="yelp-container">
            <h1 className="yelp-title">No Results Found</h1>
        </div>
        );
    }
  return (
    <div className="yelp-container">
      <h1 className="yelp-title">Yelp Business Results</h1>

      <div className="yelp-grid">
        {data.map((business) => (
          <div key={`${business.latitude}-${business.longitude}`} className="yelp-card">
            <h2 className="yelp-name">{business.name}</h2>

            <p className="yelp-address">
              {business.address}, {business.city}, {business.state} {business.postal_code}
            </p>

            <p className="yelp-rating">
              ⭐ {business.stars} ({business.review_count} reviews)
            </p>

            <p className="yelp-categories">{business.categories}</p>

            {/* HOURS */}
            <div className="yelp-section">
              <h3 className="yelp-section-title">Hours</h3>
              <div className="yelp-list">
                {Object.entries(business.hours || {}).map(([day, hours]) => (
                  <div key={day}>
                    <strong>{day}:</strong> {hours}
                  </div>
                ))}
              </div>
            </div>

            {/* ATTRIBUTES */}
            <div className="yelp-section">
              <h3 className="yelp-section-title">Attributes</h3>
              <div className="yelp-list scrollable">
                {Object.entries(business.attributes || {}).map(([key, value]) => (
                  <div key={key}>
                    <strong>{key}:</strong> {String(value)}
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default BusinessList;