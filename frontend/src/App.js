import { Route,Routes } from "react-router-dom";
import ProtectRoute from "./Pages/ProtectRoute";
import Home from './Pages/Home';
import Register from './Pages/Register';
import Login from "./Pages/Login";
import Cart from "./Pages/Cart";
import Logout from "./Pages/Logout";
import AdminHome from "./Pages/AdminHome";
import AdminRoute from './Pages/AdminRoute';
import AddProduct from "./Pages/AdminAddProducts";
import DetailPage from "./Pages/DetailPage";
import Address from "./Pages/Address";
import AdminCustomerOrders from "./Pages/AdminOrders";
import AdminGetSingleUserDetails from "./Pages/AdminOrderDetail";
import AdminEditProduct from "./Pages/AdminEditProduct";
import HandleEditProduct from "./Pages/AdminhandleEdit";
import ForgotPassword from "./Pages/Forgotpassword";
import OTP from "./Pages/OTP";
import ResetPassword from "./Pages/ResetPassword";
import AdminSales from './Pages/AdminSales';
import OrderHistory from "./Pages/OrderHistory";
import SingleOrderDetails from "./Pages/Singleorderdetail";
import AddReview from "./Pages/AddReview";
import StripeCheckOut from "./Pages/Stripe";
import {AuthProvider} from "./Services/AuthContext";
import SelectPaymentMethod from "./Pages/SelectPaymentMethod";
import OrderConfirmation from "./Pages/OrderConfirmation";
import { CheckOutProvider } from "./Services/checkOutContext";
import AddressRouteGuard from "./Guard/AddressGuard";
function App() {

  return (
   <div>
   <AuthProvider>
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgotpassword" element={<ForgotPassword />} />
      <Route path="/verify-otp" element={<OTP />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/home" element={<ProtectRoute> <Home />  </ProtectRoute>}/>
      <Route path='/cart' element={<ProtectRoute> <Cart /> </ProtectRoute>} />
      <Route path="/stripecheckout" element={<ProtectRoute> <StripeCheckOut /> </ProtectRoute>} />
      <Route path='/paymentmethod' element={<ProtectRoute><SelectPaymentMethod /></ProtectRoute>} />
      <Route path="/orderHistory" element={<ProtectRoute><OrderHistory /></ProtectRoute>} />
      <Route path="/singleorderdetail/:id" element={<ProtectRoute><SingleOrderDetails /></ProtectRoute>} />
      <Route path="/orderconfirmation" element={<ProtectRoute><OrderConfirmation /></ProtectRoute>} />
      <Route path="/add-review/:id" element={<ProtectRoute> <AddReview /> </ProtectRoute>} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/address" element={<ProtectRoute><Address /> </ProtectRoute>} />
      <Route path= "/detailpage/:id" element={<ProtectRoute><DetailPage /></ProtectRoute>} />
      <Route path="/adminhome" element={<AdminRoute>  <AdminHome /> </AdminRoute>} />
      <Route path="/adminaddproducts" element={<AdminRoute> <AddProduct /> </AdminRoute>} />
      <Route path="/admincustomerorders" element={<AdminRoute> <AdminCustomerOrders /> </AdminRoute>} />
      <Route path="/adminsingleorderdetail/:id" element={<AdminRoute> <AdminGetSingleUserDetails/> </AdminRoute>} />
      <Route path='/admin-edit-product' element={<AdminRoute> <AdminEditProduct/> </AdminRoute>} />
      <Route path='/admin-handle-edit-product/:id' element={<AdminRoute> <HandleEditProduct/> </AdminRoute>} />
      <Route path='/admin-get-sales' element={<AdminRoute> <AdminSales/> </AdminRoute>} />
    </Routes>
    </AuthProvider>
   </div> 
  )     
}

export default App;
