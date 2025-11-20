import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginScreen from "./modules/screens/loginScreen";
import Home from "./modules/screens/home";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
