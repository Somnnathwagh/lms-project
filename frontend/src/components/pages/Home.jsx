import React from "react";
import Layout from "../common/Layout";
import Hero from "../common/Hero";
import FeaturedCategories from "../common/FeaturedCategories";
import FeacturedCourses from "../common/FeacturedCourses";

const Home = () => {
  return (
    <Layout>
      <Hero />
      <FeaturedCategories />
      <FeacturedCourses/>
    </Layout>
  );
};

export default Home;
