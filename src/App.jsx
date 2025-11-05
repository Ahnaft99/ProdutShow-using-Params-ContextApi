import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Note the correct path to the files inside the Pages folder
import Product from "./Pages/Product";
import ProductDetails from "./Pages/ProductDetails";

function App() {
  return (
    <Router>
      <Routes>
        {/* Route for the list of all products */}
        <Route path="/" element={<Product />} />

        {/* Dynamic Route for a single product's details, using ':id' */}
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
}

export default App;