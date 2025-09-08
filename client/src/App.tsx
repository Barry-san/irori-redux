import { AppRoutes } from "./routes";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "./common/Navbar";
import AuthContext from "./context/AuthContext";

function App() {
  return (
    <BrowserRouter>
      <AuthContext>
        <Navbar />
        <AppRoutes />
      </AuthContext>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
