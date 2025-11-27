import React from "react";
import CarCard from "./CarCard";
import Corolla from "../assets/Toyota-Corolla.jpg";
import Elantra from "../assets/Hyundai-Elantra.jpg";
import BMW from "../assets/BMW-320i.jpg";
import CLA from "../assets/CLA.jpg";
import B7 from "../assets/B7.jpg";
import Golf6 from "../assets/Golf6.jpg";
import CLS from "../assets/CLS.jpg";
import CLS14 from "../assets/CLS14.jpg";
import Panamera from "../assets/Panamera.jpg";

const sampleCars = [
  {
    id: 1,
    make: "Toyota",
    model: "Corolla",
    year: 2020,
    price: "69,900 DT",
    image: Corolla,
  },
  {
    id: 2,
    make: "Hyundai",
    model: "Elantra",
    year: 2019,
    price: "42,000 DT",
    image: Elantra,
  },
  {
    id: 3,
    make: "BMW",
    model: "320i",
    year: 2021,
    price: "167,000 DT",
    image: BMW,
  },
  {
    id: 4,
    make: "Mercedes-AMG",
    model: "CLA",
    year: 2020,
    price: "201,900 DT",
    image: CLA,
  },
  {
    id: 5,
    make: "Volkswagen Passat",
    model: "B7",
    year: 2009,
    price: "41,900 DT",
    image: B7,
  },
  {
    id: 6,
    make: "Volkswagen",
    model: "Golf 6",
    year: 2008,
    price: "42,000 DT",
    image: Golf6,
  },
  {
    id: 7,
    make: "Mercedes-Benz",
    model: "CLS 63 AMG",
    year: 2025,
    price: "257743,23 TTC DT",
    image: CLS,
  },
  {
    id: 8,
    make: "Mercedes-Benz",
    model: "CLS 63 AMG",
    year: 2014,
    price: "155,000 DT",
    image: CLS14,
  },
  {
    id: 9,
    make: "Porsche",
    model: "Panamera",
    year: 2013,
    price: "155,000 DT",
    image: Panamera,
  },
];

export default function CarList({ cars = sampleCars }) {
  return (
    <div>
      <h2>Available Cars</h2>
      <div className="car-list">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
}
