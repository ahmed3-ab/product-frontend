import React, { useState } from "react";
import ProductTable from "./pages/ProductTable";
import AddProductForm from "./pages/AddProductForm";

function App() {
  const [view, setView] = useState("list");

  return (
    <div className="App min-h-screen bg-[#F8FAFC]">
      {view === "list" ? (
        <ProductTable onAddClick={() => setView("add")} />
      ) : (
        <AddProductForm onBackClick={() => setView("list")} />
      )}
    </div>
  );
}

export default App;
