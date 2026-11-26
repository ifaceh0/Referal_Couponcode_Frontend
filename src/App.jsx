
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import LoginPage from "./pages/userPage/LoginPage";
import ClientPage from "./pages/userPage/ClientPage";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";
import DashboardHome from "./pages/shopkeeper/DashboardHome";
import ReferralCodes from "./pages/shopkeeper/ReferralCodes";
import CouponCodes from "./pages/shopkeeper/CouponCodes";
import InteractionPanel from "./pages/shopkeeper/InteractionPanel";
import Subscription from "./pages/shopkeeper/Subscription";
import Analytics from "./pages/shopkeeper/Analytics";
import SettingsPage from "./pages/shopkeeper/settings/SettingsPage";
import SubscriptionsPage from "./pages/Subscriptions/SubscriptionsPage";
import Home from "./pages/HomePage/Home";
import ScrollToTop from "./common/ScrollToTop";
// import Layout from "./Layout"
import Transactions from "./pages/shopkeeper/Transaction";
import Shopkeepers from "./pages/admin/Shopkeepers";
import UsersList from "./pages/admin/UsersList";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminLayout from "./layout/AdminLayout";
import ClientLayout from "./layout/ClientLayout";
import UserLayout from "./layout/UserLayout";
import GenerateCodes from "./pages/shopkeeper/GenerateCodes";
import ShopkeeperSignIn from "./pages/shopkeeper/signin/ShopkeeperSignIn";
// import ShopkeeperSignUp from "./pages/shopkeeper/signin/ShopkeeperSignUp";
import ShopkeeperDashboardLayout from "./layout/ShopkeeperDashboardLayout";
import GraphDashboard from "./components/Graphs/graphs";
import ToastTest from "./pages/shopkeeper/signin/s";
import SignUpToggle from "./pages/shopkeeper/signin/SignUpToggle";
import Scanner from "./pages/scanner/Scanner";
import ProductShowcase from "./home/ProductShowcase";
import FeatureDetailPage from "./home/FeatureDetailPage";
import Shop from "./pages/shop/Shop";
import Employee from "./pages/Employee/Employee";
import ShopEmployee from "./pages/shopkeeper/signin/ShopEmployee";
import ShopOwnerDashboard from "./components/Dashboard/ShopOwnerDashboard";
import ReferredCustomerDashboard from "./components/Dashboard/referredCustomerDashBoard";
import ReferrerDashboard from "./components/Dashboard/referrerDashboard";
import ForgotPassword from "./pages/shopkeeper/signin/ForgotPassword";
import PreviousShopsPage from "./pages/Employee/PreviousShopsPage";
import Resources from "./pages/HomePage/Resources";
import ContactPage from "./common/ContactPage";
import FAQPage from "./home/FAQPage";
import ReferralProgramsPage from "./pages/HomePage/ReferralProgramsPage";
import CouponsPage from "./pages/HomePage/CouponsPage";
import GuidesPage from "./pages/HomePage/GuidesPage";
import CouponHub from "./home/CouponHub";
import ReferralHub from "./home/ReferralHub";
// import UserSignIn from "./pages/shopkeeper/signin/UserSignIn";

//import UserSignUp from "./pages/shopkeeper/signin/UserSignUp";

import SsoLogin from "./pages/shopkeeper/signin/SsoLogin";
import JoinQrPage from "./pages/shopkeeper/JoinQrPage";

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* <Layout> */}
          {/* Routes for client pages with ClientLayout */}
          <Route
            path="/"
            element={
              <ClientLayout>
                <Outlet />
              </ClientLayout>
            }>
              <Route path="/" element={<Home />} />
              <Route path="/coupon-hub" element={<CouponHub />} />
              <Route path="/referral-hub" element={<ReferralHub />} />
              <Route path="/signin" element={<ShopkeeperSignIn />} />
              <Route path="/sso-login" element={<SsoLogin />} />
              <Route path="/signup/:role" element={<SignUpToggle/>} />
              <Route path="/t" element={<ToastTest />} />
              <Route path="/features" element={<ProductShowcase/>} />
              <Route path="/features/:id" element={<FeatureDetailPage/>} />
              <Route path="/signup/employee" element={<ShopEmployee />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/referral-programs" element={<ReferralProgramsPage />} />
              <Route path="/coupons"           element={<CouponsPage />} />
              <Route path="/guides"            element={<GuidesPage />} />
            </Route>
          <Route
            path="/:slug"
            element={
              <UserLayout>
                <Outlet />
              </UserLayout>
            }>
            <Route path="login" element={<LoginPage />} />
            <Route path="client" element={<ClientPage />} />
           
          </Route>
        {/* </Layout> */}

        {/* <Route path="subscriptions" element={<SubscriptionsPage />} />
          
          <Route
            path="/shopkeeper"
            element={
              <ShopkeeperDashboardLayout>
                <Outlet />
              </ShopkeeperDashboardLayout>
            }>

            <Route path="dashboard" element={<DashboardHome />} />
            <Route path="referral-codes" element={<ReferralCodes />} />
            <Route path="interaction-panel" element={<InteractionPanel />} />
            <Route path="subscription" element={<Subscription />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route> */}
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="subscriptions" element={<SubscriptionsPage />} />
        {/* Routes for shopkeeper pages with ShopkeeperDashboardLayout */}
        <Route
          path="/shopkeeper"
          element={
            <ShopkeeperDashboardLayout>
              <Outlet />
            </ShopkeeperDashboardLayout>
          }>
          <Route path="dashboard" element={<DashboardHome />} />
          <Route path="referral-codes" element={<ReferralCodes />} />
          <Route path="coupon-codes" element={<CouponCodes />} />
          <Route path="join-customer" element={<JoinQrPage />} />
          <Route path="interaction-panel" element={<InteractionPanel />} />
          <Route path="subscription" element={<Subscription />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="transaction" element={<Transactions />} />
          <Route path="generate-codes" element={<GenerateCodes />} />
          <Route path="g" element={<GraphDashboard />} />
          <Route path="scanner" element={<Scanner/>} />
          <Route path="shop" element={<Shop/>} />
          <Route path="employee" element={<Employee/>} />
          <Route path="shopkeeperownerdashboard" element={<ShopOwnerDashboard/>}/>
          <Route path="referredcustomerdashboard" element={<ReferredCustomerDashboard/>}/>
          <Route path="referrerdashboard" element={<ReferrerDashboard/>}/>
          <Route path="forgotpassword" element={<ForgotPassword/>}/>
          <Route path="inactive-shops" element={<PreviousShopsPage/>}/>
        </Route>

        {/* Routes for admin pages with AdminLayout */}
        <Route
          path="/admin"
          element={
            <AdminLayout>
              <Outlet />
            </AdminLayout>
          }>
          <Route path="shopkeepers" element={<Shopkeepers />} />
          <Route path="users" element={<UsersList />} />
          <Route path="settings" element={<AdminSettings />} />
          
        </Route>

        {/* Catch-all for 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router >
  );
};

export default App;
