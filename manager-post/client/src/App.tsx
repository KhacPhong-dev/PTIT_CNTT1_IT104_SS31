import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PostList from "./components/PostList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/list-post" />} />
        <Route path="/list-post" element={<PostList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
