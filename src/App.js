import React, { useMemo, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";   // ✅ removed unused `toast`
import "react-toastify/dist/ReactToastify.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import Filters from "./components/Filters";
import TransactionsList from "./components/TransactionsList";
import AddTransactionModal from "./components/AddTransactionModal";
import useLocalTransactions from "./hooks/useLocalTransactions";
import { exportTransactionsToCsv } from "./utils/exportCsv";
import Login from "./components/Login";
import MainDashboard from "./components/MainDashboard";
import TransactionsPage from "./components/TransactionsPage";
import CategoriesPage from "./components/CategoriesPage";
import AnalyticsPage from "./components/AnalyticsPage";
import SettingsPage from "./components/SettingsPage";

// ❌ Removed unused Dashboard component

// Protected Route Component
function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("authToken");
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

// Main App Component with Router
export default function App() {
  return (
    <>
      <Routes>
        {/* Login Route - accessible without authentication */}
        <Route path="/login" element={<Login />} />

        {/* Protected Dashboard Route */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainDashboard />
            </ProtectedRoute>
          }
        />

        {/* Transactions page (protected) */}
        <Route
          path="/transactions"
          element={
            <ProtectedRoute>
              <TransactionsPage />
            </ProtectedRoute>
          }
        />

        {/* Categories page (protected) */}
        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <CategoriesPage />
            </ProtectedRoute>
          }
        />

        {/* Analytics page (protected) */}
        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <AnalyticsPage />
            </ProtectedRoute>
          }
        />

        {/* Settings page (protected) */}
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />

        {/* Redirect any unknown routes to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* ✅ Toast container stays */}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}
