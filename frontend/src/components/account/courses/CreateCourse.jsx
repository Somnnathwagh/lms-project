import React, { useEffect, useState } from "react";
import Layout from "../../common/Layout";
import UserSidebar from "../../common/UserSidebar";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import api from "../../common/api";

const CreateCourse = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [levels, setLevels] = useState([]);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");
        if (res.data.status === 200) setCategories(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };

    const fetchLevels = async () => {
      try {
        const res = await api.get("/levels");
        if (res.data.status === 200) setLevels(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchCategories();
    fetchLevels();
  }, []);

  const onSubmit = async (data) => {
    try {
      const res = await api.post("/courses", data);
      if (res.data.status === 200) {
        alert(res.data.message);
        navigate(`/account/courses/edit/${res.data.course_id}`);
      }
    } catch (error) {
      if (error.response?.status === 400) {
        const serverErrors = error.response.data.errors;
        Object.keys(serverErrors).forEach((field) => {
          setError(field, { type: "server", message: serverErrors[field][0] });
        });
      }
    }
  };

  return (
    <Layout>
      <div className="container mt-4">
        <div className="row">
          <div className="col-lg-3">
            <UserSidebar />
          </div>
          <div className="col-lg-9">
            <div className="card p-4">
              <h5>Course Details</h5>
              <form onSubmit={handleSubmit(onSubmit)}>
                {/* Title */}
                <div className="mb-3">
                  <label>Title</label>
                  <input
                    type="text"
                    {...register("title", { required: "Title required" })}
                    className={`form-control ${errors.title ? "is-invalid" : ""}`}
                  />
                  {errors.title && (
                    <div className="invalid-feedback">
                      {errors.title.message}
                    </div>
                  )}
                </div>

                {/* Category */}
                <div className="mb-3">
                  <label>Category</label>
                  <select {...register("category_id")} className="form-control">
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.category_name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Level */}
                <div className="mb-3">
                  <label>Level</label>
                  <select {...register("level_id")} className="form-control">
                    <option value="">Select Level</option>
                    {levels.map((lvl) => (
                      <option key={lvl.id} value={lvl.id}>
                        {lvl.level_name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Language */}
                <div className="mb-3">
                  <label>Language</label>
                  <input
                    type="text"
                    {...register("language")}
                    className="form-control"
                  />
                </div>

                {/* Description */}
                <div className="mb-3">
                  <label>Description</label>
                  <textarea
                    rows={4}
                    {...register("description")}
                    className="form-control"
                  />
                </div>

                {/* Pricing */}
                <div className="mb-3">
                  <label>Sell Price</label>
                  <input
                    type="number"
                    {...register("sell_price")}
                    className="form-control"
                  />
                </div>
                <div className="mb-3">
                  <label>Cross Price</label>
                  <input
                    type="number"
                    {...register("cross_price")}
                    className="form-control"
                  />
                </div>

                <button className="btn btn-success">Create Course</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CreateCourse;
