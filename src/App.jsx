import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import Details from "./pages/Details";
import AppBar from "./components/AppBar";

export default function App() {
  return (
    <Router>
      <AppBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/songs/:id" element={<Details />} />
      </Routes>
    </Router>
  );
}
