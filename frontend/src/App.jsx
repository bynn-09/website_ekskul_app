import reactLogo from "./assets/react.svg";
import HomePage from "./pages/homepage";
import Register from "./pages/register";
import { Router, Route, Routes } from 'react-router-dom';
const App = () => {
  return (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/register" element={<Register />} />
  </Routes>
  )
};

export default App;
