import React, { useEffect } from "react";
import Layout from "../../common/Layout";
import UserSidebar from "../../common/UserSidebar";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import api from "../../common/api";

const EditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  /* ======================
     GET COURSE DETAILS
  ====================== */
  useEffect(() => {
    api.get(`/courses/${id}`).then((res) => {
      const course = res.data.data;

      setValue("title", course.title);
      setValue("category", course.category);
      setValue("level", course.level);
      setValue("language", course.language);
      setValue("description", course.description);
      setValue("price", course.price);
      setValue("cross_price", course.cross_price);
    });
  }, [id, setValue]);

  /* ======================
     UPDATE COURSE
  ====================== */
  const onSubmit = async (data) => {
    await api.put(`/courses/${id}`, data);
    alert("Course updated successfully");
  };

  return (
    <Layout>
      <section className="section-4">
        <div className="container pb-5 pt-3">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/account">Account</Link>
              </li>
              <li className="breadcrumb-item active">Edit Course</li>
            </ol>
          </nav>

          <div className="row">
            {/* SIDEBAR */}
            <div className="col-lg-3">
              <UserSidebar />
            </div>

            {/* MAIN */}
            <div className="col-lg-8">
              <div className="card shadow mb-4">
                <div className="card-body">
                  <h5 className="mb-3">Course Details</h5>

                  <form onSubmit={handleSubmit(onSubmit)}>
                    {/* TITLE */}
                    <div className="mb-3">
                      <label>Title</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("title", { required: true })}
                      />
                    </div>

                    {/* CATEGORY */}
                    <div className="mb-3">
                      <label>Category</label>
                      <select
                        className="form-control"
                        {...register("category")}
                      >
                        <option>Web Development</option>
                        <option>App Development</option>
                      </select>
                    </div>

                    {/* LEVEL */}
                    <div className="mb-3">
                      <label>Level</label>
                      <select className="form-control" {...register("level")}>
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
                      </select>
                    </div>

                    {/* LANGUAGE */}
                    <div className="mb-3">
                      <label>Language</label>
                      <select
                        className="form-control"
                        {...register("language")}
                      >
                        <option>English</option>
                        <option>Hindi</option>
                      </select>
                    </div>

                    {/* DESCRIPTION */}
                    <div className="mb-3">
                      <label>Description</label>
                      <textarea
                        rows="4"
                        className="form-control"
                        {...register("description")}
                      ></textarea>
                    </div>

                    {/* PRICING */}
                    <h6>Pricing</h6>

                    <div className="mb-3">
                      <label>Sell Price</label>
                      <input
                        type="number"
                        className="form-control"
                        {...register("price")}
                      />
                    </div>

                    <div className="mb-3">
                      <label>Cross Price</label>
                      <input
                        type="number"
                        className="form-control"
                        {...register("cross_price")}
                      />
                    </div>

                    <button className="btn btn-success">
                      Update Course Basic Details
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EditCourse;
