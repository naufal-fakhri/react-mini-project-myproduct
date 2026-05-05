import { createBrowserRouter } from "react-router-dom";

import LoginPage from "../pages/Login";
import HomePage from "../pages/Home";

import ProductDetail from "../pages/Products/Detail";
import ProductForm from "../pages/Products/Form";
import ProtectedRoute from "../container/ProtectedRoute";
import Layout from "../container/Layout";
import ProductList from "../pages/Products";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "products",
        element: <ProductList />,
      },
      {
        path: "products/:id",
        element: <ProductDetail />,
      },
      {
        path: "products/add",
        element: <ProductForm />,
      },
      {
        path: "products/edit/:id",
        element: <ProductForm />,
      },
    ],
  },
]);

export default router;
