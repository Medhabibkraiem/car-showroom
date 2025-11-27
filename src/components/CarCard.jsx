import React from "react";

export default function CarCard({ car }) {
  return (
    <div className="car-card">
      <img src={car.image} alt={car.model} className="car-img" />
      <div className="car-info">
        <h3>
          {car.make} — {car.model}
        </h3>
        <p>Year: {car.year}</p>
        <p>Price: {car.price}</p>
        <button className="btn-details">Details</button>
      </div>
    </div>
  );
}
