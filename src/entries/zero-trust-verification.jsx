import React from "react";
import ReactDOM from "react-dom/client";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../index.css";
import ZeroTrustVerification from "../pages/ZeroTrustVerification";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Header activePage="products" />
    <main>
        <ZeroTrustVerification/>
    </main>
    <Footer />
  </React.StrictMode>
);
