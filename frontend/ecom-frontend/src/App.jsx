import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Signup from "./SignUp";
import Dashboard from "./Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import Users from "./Users";
import Product from "./Product";
import PublicRoute from "./PublicRoute";
import AdminDashboard from "./AdminDashboard";
import AdminDashUser from "./AdminDashUser"
import AdminDashProduct from "./AdminDashProduct"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/adminDashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>}>
          <Route path="users" element={<AdminDashUser />} />
          <Route path="products" element={<AdminDashProduct />} />
        </Route>

        <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['member']}><Dashboard /></ProtectedRoute>}>
          {/* <Route path="/dashboard/users" element={<Users />} /> */}
          <Route path="/dashboard/products" element={<Product />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;




