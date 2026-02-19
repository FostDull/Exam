import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginForm from "./components/LoginForm";
import Home from "./Home";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="min-h-screen w-full bg-gray-50 text-slate-900 selection:bg-indigo-500/30">
        <Routes>
          <Route
            path="/login"
            element={
              <div className="min-h-screen flex items-center justify-center p-4">
                <LoginForm />
              </div>
            }
          />

          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
