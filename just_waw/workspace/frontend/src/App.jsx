import { Navigate, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import WeddingSite from "./pages/WeddingSite";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import AlbumStudio from "./pages/AlbumStudio";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/w/:slug" element={<WeddingSite />} />
      <Route path="/w/:slug/album" element={<AlbumStudio />} />
      <Route path="/w/:slug/admin/*" element={<Admin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
