import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/pages/Home";
import Courses from "./components/pages/Courses";
import Detail from "./components/pages/Detail";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import MyCourses from "./components/account/MyCourses";
import WatchCourse from "./components/account/WatchCourse";
import ChangePassword from "./components/account/ChangePassword";
import Dashboard from "./components/account/Dashboard";
import CreateCourse from "./components/account/courses/CreateCourse";
import EditCourse from "./components/account/courses/EditCourse"; // ⭐ REQUIRED
//import MyLearning from "./components/account/MyLearning";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/detail" element={<Detail />} />
          <Route path="/account/login" element={<Login />} />
          <Route path="/account/register" element={<Register />} />
          <Route path="/account/my-courses" element={<MyCourses />} />
          {/*}<Route path="/account/my-learning" element={<MyLearning />} /> {*/}
          <Route path="/account/watch-course" element={<WatchCourse />} />
          <Route path="/account/change-password" element={<ChangePassword />} />
          <Route path="/account/dashboard" element={<Dashboard />} />

          <Route path="/account/courses/create" element={<CreateCourse />} />
          <Route path="/account/courses/edit/:id" element={<EditCourse />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
