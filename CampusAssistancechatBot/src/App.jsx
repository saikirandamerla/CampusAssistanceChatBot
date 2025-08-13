import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./page/userlogin.jsx";
import UserDashboard from "./page/userPage.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/user" element={<UserDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
