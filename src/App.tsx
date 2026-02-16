import type { JSX } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Alcohol from "./components/Alcohol/Alcohol";
import ContactForm from "./components/ContactForm/ContactForm";
import CarShop from "./components/CarShop/CarShop";
import Home from "./components/Home/Home";
import UsersPage from "./components/UsersPage/UsersPage";
import UserPage from "./components/UserPage/UserPage";
import LoginPage from "./components/LoginPage";
import ProtectedRoute from "./ProtectedRoute";
import ProductsPage from "./components/ProductsPage";
import ProductDetailsPage from "./components/ProductDetailsPage";

function App(): JSX.Element {
  return (
    <Routes>
      {/* публичный роут */}
      <Route path="/login" element={<LoginPage />} />
      {/* Это обычный маршрут:
/login доступен всегда
не проверяется токен
не обёрнут в ProtectedRoute */}

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/alcohol" element={<Alcohol />} />
          <Route path="/contactform" element={<ContactForm />} />
          <Route path="/carshop" element={<CarShop />} />
          <Route path="/userspage" element={<UsersPage />} />
          <Route path="/userspage/:userId" element={<UserPage />} />
        </Route>
      </Route>
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:id" element={<ProductDetailsPage />} />
    </Routes>
  );
}
export default App;
