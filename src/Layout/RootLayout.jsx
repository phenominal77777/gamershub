import { Navbar } from "../components/navbar";
import { Outlet } from "react-router-dom";

export const RootLayout = () => (
  <div>
    <Navbar />
    <main>
        <Navbar />
        <Outlet />
    </main>
  </div>
);