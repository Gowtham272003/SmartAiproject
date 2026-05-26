import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ChatPage from "./pages/ChatPage";
import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import Profile from "./pages/Profile";
import ChatHistory from "./pages/ChatHistory";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/chat" element={<ChatPage />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-product" element={<AddProduct />} />
<Route path="/profile" element={<Profile />} />
<Route
    path="/chat-history"
    element={<ChatHistory />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;