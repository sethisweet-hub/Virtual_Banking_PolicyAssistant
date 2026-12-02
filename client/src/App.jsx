import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminDashboard from "./pages/AdminDashboard";
import Dashboard from "./pages/Dashboard";

import Chat from "./pages/Chat";
import ManageChats from "./pages/ManageChats";
import ManagePolicies from "./pages/ManagePolicies";
import ManageUsers from "./pages/ManageUsers";
import Analytics from "./pages/Analytics";
import ChatHistory from "./pages/ChatHistory";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Policies from "./pages/Policies";

import LoanEligibility from "./pages/LoanEligibility";
import EMICalculator from "./pages/EMICalculator";
import LoanComparison from "./pages/LoanComparison";
import DocumentChecklist from "./pages/DocumentChecklist";

import LoanApplication from "./pages/LoanApplication";
import LoanApplications from "./pages/LoanApplications";
import AdminLoanApplications from "./pages/AdminLoanApplications";

import Reports from "./pages/Reports";
import ManageContacts from "./pages/ManageContacts";
import Notifications from "./pages/Notifications";

import HomeLoan from "./pages/HomeLoan";
import EducationLoan from "./pages/EducationLoan";
import FinancialPlanning from "./pages/FinancialPlanning";

import { LanguageProvider } from "./context/LanguageContext";

import AdminUnansweredQuestions from "./pages/AdminUnansweredQuestions";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>

          {/* =========================
              PUBLIC PAGES
          ========================= */}

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />


          {/* =========================
              USER PAGES
          ========================= */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/chat"
            element={<Chat />}
          />

          <Route
            path="/history"
            element={<ChatHistory />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/policies"
            element={<Policies />}
          />

          <Route
            path="/loan-eligibility"
            element={<LoanEligibility />}
          />

          <Route
            path="/emi-calculator"
            element={<EMICalculator />}
          />

          <Route
            path="/loan-comparison"
            element={<LoanComparison />}
          />

          <Route
            path="/document-checklist"
            element={<DocumentChecklist />}
          />

          {/* Apply for new loan */}
          <Route
            path="/loan-application"
            element={<LoanApplication />}
          />

          {/* User's submitted applications */}
          <Route
            path="/loan-applications"
            element={<LoanApplications />}
          />

          <Route
            path="/home-loan"
            element={<HomeLoan />}
          />

          <Route
            path="/education-loan"
            element={<EducationLoan />}
          />

          <Route
            path="/financial-planning"
            element={<FinancialPlanning />}
          />


          {/* =========================
              ADMIN PAGES
          ========================= */}

          <Route
            path="/admin"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/policies"
            element={<ManagePolicies />}
          />

          <Route
            path="/admin/users"
            element={<ManageUsers />}
          />

          <Route
            path="/admin/chats"
            element={<ManageChats />}
          />

          <Route
            path="/admin/analytics"
            element={<Analytics />}
          />

          {/* ADMIN LOAN APPLICATIONS */}
          <Route
            path="/admin/loan-applications"
            element={<AdminLoanApplications />}
          />

          <Route
            path="/admin/reports"
            element={<Reports />}
          />

          <Route
            path="/admin/contacts"
            element={<ManageContacts />}
          />

          <Route
            path="/admin/notifications"
            element={<Notifications />}
          />

          <Route
  path="/admin/unanswered"
  element={<AdminUnansweredQuestions />}
/>

        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;