import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MenuPage from "@/components/MenuPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MenuPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
