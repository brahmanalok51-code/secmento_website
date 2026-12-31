import React from "react";
import ReactDOM from "react-dom/client";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AccessReviews from "../pages/AccessReviews";
import "../index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Header activePage="products" />
    <main>
      <AccessReviews />
    </main>
    <Footer />
  </React.StrictMode>
);
