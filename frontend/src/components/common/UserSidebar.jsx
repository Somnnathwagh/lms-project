import React from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaBook,
  FaGraduationCap,
  FaKey,
  FaSignOutAlt,
} from "react-icons/fa";

const UserSidebar = () => {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-0">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <Link
              to="/account/dashboard"
              className="text-decoration-none text-dark"
            >
              <FaHome className="me-2" /> Dashboard
            </Link>
          </li>

          <li className="list-group-item">
            <Link
              to="/account/my-learning"
              className="text-decoration-none text-dark"
            >
              <FaGraduationCap className="me-2" /> My Learning
            </Link>
          </li>

          <li className="list-group-item fw-bold">
            <Link
              to="/account/my-courses"
              className="text-decoration-none text-dark"
            >
              <FaBook className="me-2" /> My Courses
            </Link>
          </li>

          <li className="list-group-item">
            <Link
              to="/account/change-password"
              className="text-decoration-none text-dark"
            >
              <FaKey className="me-2" /> Change Password
            </Link>
          </li>

          <li className="list-group-item text-danger">
            <Link to="/logout" className="text-decoration-none text-danger">
              <FaSignOutAlt className="me-2" /> Logout
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default UserSidebar;
