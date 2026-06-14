import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import RiskQueue from "./pages/RiskQueue";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />
        <Route path="/risks" element={<RiskQueue />} />

      </Routes>


    </BrowserRouter>

  );
}

export default App;