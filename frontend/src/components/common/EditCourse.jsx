import React from "react";
import { FaUser, FaStar, FaLayerGroup } from "react-icons/fa";

const EditCourse = () => {
  return (
    <div className="col-md-4">
      <div className="card border-0 shadow-sm h-100">
        <div
          className="card-img-top bg-secondary text-white d-flex align-items-center justify-content-center"
          style={{ height: "160px" }}
        >
          Web Development
        </div>

        <div className="card-body">
          <h6 className="fw-bold">Web Development</h6>

          <div className="d-flex gap-3 text-muted small">
            <span>
              <FaLayerGroup /> Advance
            </span>
            <span>
              <FaUser /> 10
            </span>
            <span className="text-warning">
              <FaStar /> 5.0
            </span>
          </div>
        </div>

        <div className="card-footer bg-white border-0">
          <button className="btn btn-primary btn-sm">Edit</button>
        </div>
      </div>
    </div>
  );
};

export default EditCourse;
