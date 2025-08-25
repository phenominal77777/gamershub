import { Landing } from "./pages/Landing";
import { Popular } from "./pages/popular";
import { Recently } from "./pages/recently";
import { Collections } from "./pages/collections";
import { Login } from "./pages/Login";
import { RootLayout } from "./Layout/RootLayout";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";

const App = () => {

  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout />}>
        <Route index element={<Landing />} />
        <Route path='popular' element={<Popular />} />
        <Route path='recently' element={<Recently />} />
        <Route path='collections' element={<Collections />} />
              <Route path='login' element={<Login />} />
      </Route>
    )
  )

   return (
    <RouterProvider router={router} />
   );
 };
 export default App;