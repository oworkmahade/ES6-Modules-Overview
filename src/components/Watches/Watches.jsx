import { useEffect, useState } from "react";
import { Watch } from "../Watch/Watch";

// making fake data
const Watches = () => {
  //   const watches = [
  //     { id: 1, name: "Apple Watch", price: 2000 },
  //     { id: 2, name: "Samsung Watch", price: 3000 },
  //     { id: 3, name: "Oppo Watch", price: 4000 },
  //     { id: 4, name: "Vivo Watch", price: 5000 },
  //   ];

  //   using chat gpt  array of object

  //   const watches = [
  //     {
  //       id: 1,
  //       name: "Apple Watch Series 9",
  //       price: 399,
  //       brand: "Apple",
  //       features: ["Heart Rate", "GPS", "Always-On Display"],
  //       image:
  //         "https://dazzle.com.bd/_next/image?url=https%3A%2F%2Fdazzle.sgp1.cdn.digitaloceanspaces.com%2F19044%2FGold-Stainless-Steel-Case-with-Clay-Sport-Band.png&w=640&q=75",
  //     },
  //     {
  //       id: 2,
  //       name: "Samsung Galaxy Watch 6",
  //       price: 349,
  //       brand: "Samsung",
  //       features: ["Sleep Tracking", "ECG", "Fitness Coaching"],
  //       image:
  //         "https://rajshahitech.com/wp-content/uploads/2024/07/Samsung-Galaxy-Watch-6-44mm-1.jpg.webp",
  //     },
  //     {
  //       id: 3,
  //       name: "Amazfit GTR 4",
  //       price: 199,
  //       brand: "Amazfit",
  //       features: ["SpO2", "150+ Sports Modes", "Strong Battery"],
  //       image:
  //         "https://dazzle.sgp1.cdn.digitaloceanspaces.com/24916/Amazfit-GTR-4-Limited-Edition-Smart-Watch-(1).png",
  //     },
  //     {
  //       id: 4,
  //       name: "Fitbit Versa 4",
  //       price: 229,
  //       brand: "Fitbit",
  //       features: ["Stress Management", "Daily Readiness", "GPS"],
  //       image:
  //         "https://adminapi.applegadgetsbd.com/storage/media/large/Versa-4-Waterfall-Blue-1319.jpg",
  //     },
  //     {
  //       id: 5,
  //       name: "Huawei Watch GT 4",
  //       price: 249,
  //       brand: "Huawei",
  //       features: ["Long Battery Life", "AI Fitness Coach", "SpO2"],
  //       image:
  //         "https://www.startech.com.bd/image/cache/catalog/smart-watch/huawei/watch-gt-4/watch-gt4-white-02-500x500.webp",
  //     },
  //   ];

  //   const [watches, setWatches] = useState([]);

  //   useEffect(() => {
  //     fetch("watches.json")
  //       .then((res) => res.json())
  //       .then((data) => setWatches(data));
  //   }, []);

  //   const [watches, setWatches] = useState([]);

  // from git
  //   useEffect(() => {
  //     fetch(
  //       "https://raw.githubusercontent.com/oworkmahade/watches/refs/heads/main/watches.json"
  //     )
  //       .then((res) => res.json())
  //       .then((data) => setWatches(data));
  //   }, []);

  const [watches, setWatches] = useState([]);

  useEffect(() => {
    fetch("watches.json")
      .then((res) => res.json())
      .then((data) => setWatches(data));
  }, []);

  return (
    <div>
      {watches.map((watch) => (
        <Watch id={watch.id} watch={watch}></Watch>
      ))}
    </div>
  );
};

export { Watches };
