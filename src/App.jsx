import React, { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AnimatePresence } from "framer-motion";
import { fetchCart } from "./redux/cartSlice";
import { getAuthToken } from "./utils/auth";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import PageTransition from "./components/PageTransition";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ItemPage from "./pages/ItemPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import SuccessPage from "./pages/SuccessPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

const App = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const token = getAuthToken();

  useEffect(() => {
    if (token) {
      dispatch(fetchCart());
    }
  }, [dispatch, token, location.pathname]);

  return (
    <div className="ambient-canvas flex min-h-screen flex-col bg-[#121212] text-[#FAFAFA]">
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/login"
              element={
                <PublicOnlyRoute>
                  <PageTransition>
                    <LoginPage />
                  </PageTransition>
                </PublicOnlyRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicOnlyRoute>
                  <PageTransition>
                    <RegisterPage />
                  </PageTransition>
                </PublicOnlyRoute>
              }
            />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <PageTransition>
                    <HomePage />
                  </PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/catalog"
              element={
                <ProtectedRoute>
                  <PageTransition>
                    <CatalogPage />
                  </PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/catalog/:id"
              element={
                <ProtectedRoute>
                  <PageTransition>
                    <ItemPage />
                  </PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <PageTransition>
                    <CartPage />
                  </PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <PageTransition>
                    <CheckoutPage />
                  </PageTransition>
                </ProtectedRoute>
              }
            />
            <Route
              path="/success"
              element={
                <ProtectedRoute>
                  <PageTransition>
                    <SuccessPage />
                  </PageTransition>
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default App;
