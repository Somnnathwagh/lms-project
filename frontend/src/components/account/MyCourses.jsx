import React from "react";
import { Link } from "react-router-dom";
import Layout from "../common/Layout";
import UserSidebar from "../common/UserSidebar";
import EditCourse from "../common/EditCourse";

const MyCourses = () => {
  return (
    <Layout>
      <section className="section-4 py-5">
        <div className="container">
          <div className="row">
            {/* Heading */}
            <div className="col-12 mb-4">
              <div className="d-flex justify-content-between align-items-center">
                <h4 className="mb-0">My Courses</h4>
                <Link
                  to="/account/my-courses/create"
                  className="btn btn-primary"
                >
                  Create
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-3">
              <UserSidebar />
            </div>

            {/* Courses */}
            <div className="col-lg-9">
              <div className="row g-4">
                <EditCourse />
                <EditCourse />
                <EditCourse />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MyCourses;
