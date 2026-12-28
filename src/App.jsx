import HomeScreen from "./screens/HomeScreen";
import Navbar from "./components/Navbar";
import Darkmode from "./utils/Darkmode";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import SingleProductScreen from "./screens/SingleProductScreen";
import { Container } from "@mui/material";
import RegisterScreen from "./screens/RegisterScreen";
import LoginScreen from "./screens/LoginScreen";
import CartSreen from "./screens/CartSreen";
import ProfileScreen from "./screens/ProfileScreen";
import CheckoutScreen from "./screens/CheckoutScreen";
import ProductPanel from "./screens/adminPanel/ProductPanel";
import UserPanel from "./screens/adminPanel/UserPanel";
import OrderPanel from "./screens/adminPanel/OrderPanel";

// Sends visitors to the login page (or home, for non-admins) before a protected screen renders.
const Protected = ({ admin = false, children }) => {
  const { userInfo } = useSelector((state) => state.user);
  const user = userInfo || JSON.parse(localStorage.getItem("userInfo") || "null");
  if (!user) return <Navigate to="/login" replace />;
  if (admin && !user.isAdmin) return <Navigate to="/" replace />;
  return children;
};

const NotFound = () => (
  <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
    <h1>Page not found</h1>
    <p>The page you are looking for does not exist.</p>
    <Link to="/">Back to the shop</Link>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Darkmode>
        <Navbar />
        <main id="body">
          <Container maxWidth="xl">
            <Routes>
              <Route path={"/"} element={<HomeScreen />} />
              <Route path={"/product/:_id"} element={<SingleProductScreen />} />
              <Route path={"/register"} element={<RegisterScreen />} />
              <Route path={"/login"} element={<LoginScreen />} />
              <Route path={"/cart"} element={<CartSreen />} />
              <Route path={"/profile"} element={<Protected><ProfileScreen /></Protected>} />
              <Route path={"/checkout"} element={<Protected><CheckoutScreen /></Protected>} />
              <Route path="/admin">
                <Route path="products" element={<Protected admin><ProductPanel /></Protected>} />
                <Route path="users" element={<Protected admin><UserPanel /></Protected>} />
                <Route path="orders" element={<Protected admin><OrderPanel /></Protected>} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Container>
        </main>
        <footer>
          <span>&copy; {new Date().getFullYear()} ProShop</span>
        </footer>
      </Darkmode>
    </BrowserRouter>
  );
}

export default App;
