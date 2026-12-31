import React from "react";
import ReactDOM from "react-dom/client";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AuditAssistance from "../pages/AuditAssistance"
import "../index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Header activePage="products" />
    <main>
      <AuditAssistance/>
    </main>
    <Footer />
  </React.StrictMode>
);
