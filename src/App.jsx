import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/Authprovider";
import clouddy from "./assets/cloudyy.jpg";

const App = () => {
  const { userdata, setUserData, loaded } = useContext(AuthContext);

  const [user, setUser] = useState(null); // {role, email}
  const [loggedinuser, setLoggedinuser] = useState(null); // employee object

  // ✅ Refresh userdata from localStorage
  const refreshUserData = () => {
    const employees = JSON.parse(localStorage.getItem("employees")) || [];
    const admin = JSON.parse(localStorage.getItem("admin")) || {
      email: "admin@example.com",
      password: "123",
      name: "Admin User",
      role: "admin",
    };
    setUserData({ employees, admin });
  };

  // Load logged user after page refresh
  useEffect(() => {
    if (!loaded) return;

    const logged = localStorage.getItem("loggeduser");
    if (logged) {
      const parsed = JSON.parse(logged);
      refreshUserData(); // get latest employees/tasks

      setUser({ role: parsed.role, email: parsed.employee?.email });

      if (parsed.role === "employee") {
        const employees = JSON.parse(localStorage.getItem("employees")) || [];
        const freshEmp = employees.find(
          (emp) => emp.email === parsed.employee?.email
        );
        setLoggedinuser(freshEmp);
      }
    }
  }, [loaded]);

  const handleLogin = (email, password) => {
    refreshUserData(); // always load latest data before login

    const employees = JSON.parse(localStorage.getItem("employees")) || [];
    const employee = employees.find(
      (emp) => emp.email === email && emp.password === password
    );

    const admin = JSON.parse(localStorage.getItem("admin"));

    if (employee) {
      setUser({ role: "employee", email: employee.email });

      // ✅ Always grab fresh employee object
      const freshEmp = employees.find((emp) => emp.email === employee.email);

      setLoggedinuser(freshEmp);

      localStorage.setItem(
        "loggeduser",
        JSON.stringify({ role: "employee", employee: freshEmp })
      );
    } else if (admin?.email === email && admin?.password === password) {
      setUser({ role: "admin", email: admin.email });
      setLoggedinuser(null);
      localStorage.setItem("loggeduser", JSON.stringify({ role: "admin" }));
    } else {
      alert("Invalid credentials");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setLoggedinuser(null);
    localStorage.removeItem("loggeduser"); // ✅ only remove session
    // ❌ Do NOT use localStorage.clear()
  };

  if (!loaded) return <p>Loading...</p>;

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${clouddy})` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-6">
        {!user ? (
          <Login handleLogin={handleLogin} />
        ) : user.role === "employee" ? (
          <EmployeeDashboard
            employee={loggedinuser}
            handleLogout={handleLogout}
          />
        ) : user.role === "admin" ? (
          <AdminDashboard
            admin={userdata?.admin}
            employees={userdata?.employees}
            handleLogout={handleLogout}
          />
        ) : null}
      </div>
    </div>
  );
};

export default App;
