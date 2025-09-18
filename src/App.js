import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import axios from "axios";
import { RouteConfig } from "./Container/RouteConfig";
import NotFound from "./Config/NotFound";
import { getUserToken } from "./Config/User";

function App() {
  const token = getUserToken();
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  axios.defaults.headers.common["Content-Type"] = "application/json";
  console.log(getUserToken())
  return (
    <Router>
      <Routes>
        {RouteConfig.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </Router>
  );
}
export default App;
