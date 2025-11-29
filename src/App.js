import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Layout/Navbar";
import ListPage from "./components/Pages/ListPage";
import DetailPage from "./components/Pages/DetailPage";
import CreatePage from "./components/Pages/CreatePage";
import UpdatePage from "./components/Pages/UpdatePage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        {/* / 또는 /list → 동일 페이지 */}
        <Route path="/" element={<ListPage />} />
        <Route path="/list" element={<ListPage />} />

        <Route path="/detail/:id" element={<DetailPage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/update/:id" element={<UpdatePage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;