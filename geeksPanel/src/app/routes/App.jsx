import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../../widgets/header/Header";
import Login from "../../pages/login/Login";
import Home from "../../pages/home/Home";
import ListLap from "../../pages/listLap/ListLap";
import AddLap from "../../pages/addLap/AddLap";
import AddSite from "../../pages/addSite/AddSite";
import Access from "../../pages/access/Access";
import Users from "../../pages/users/Users";
import AddUser from "../../pages/addUser/AddUser";
import Control from "../../pages/control/Control";
import Notification from "../../pages/notification/Notification";
import Demonstration from "../../pages/demonstration/Demonstration";
import NotFound from "../../pages/notFound/NotFound";
import "../styles/app.scss";

const App = () => {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    const sync = () => setIsAuth(!!localStorage.getItem("token"));
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  return (
    <BrowserRouter>
      {isAuth && <Header />}

      <Routes>
        <Route path="/login" element={!isAuth ? <Login /> : <Navigate to="/" />} />
        <Route path="/" element={isAuth ? <Home /> : <Navigate to="/login" />} />

        <Route path="/listLap" element={<ListLap />} />
        <Route path="/add" element={<AddLap />} />

        <Route path="/access" element={<Access />} />
        <Route path="/addSite" element={<AddSite />} />

        <Route path="/users" element={<Users />} />
        <Route path="/addUser" element={<AddUser />} />

        <Route path="/control" element={<Control />} />
        <Route path="/notification" element={<Notification />} />
        <Route path="/demonstration" element={<Demonstration />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
