import { useState } from "react";
import Login from "./Components/Login";
import Register from "./Components/Register";
import EmployeeDashboard from "./Components/EmployeeDashboard";
import HRDashboard from "./Components/HRDashboard";

function App() {
  const [page, setPage] = useState("login");

  if (page === "login")
    return (
      <Login
        onLogin={(role) => setPage(role)}
        onRegister={() => setPage("register")}
      />
    );

  if (page === "register")
    return <Register onBack={() => setPage("login")} />;

  if (page === "Employee")
    return <EmployeeDashboard onLogout={() => setPage("login")} />;

  if (page === "HR")
    return <HRDashboard onLogout={() => setPage("login")} />;
}

export default App;
