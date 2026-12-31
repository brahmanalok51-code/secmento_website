import React from "react";
import ReactDOM from "react-dom/client";
import Header from "../components/Header";
import Footer from "../components/Footer";
import InternalExternalAudits from "../pages/InternalExternalAudits";
import "../index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Header activePage="products" />
    <main>
        <InternalExternalAudits/>
    </main>
    <Footer />
  </React.StrictMode>
);
