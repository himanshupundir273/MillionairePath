import React from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import Banner from "../components/Banner";
import Testimonials from "../components/Testimonials";
import CourseCurriculum from "../components/CourseCurriculum";
import VideoTestimonials from "../components/VideoTestimonials";
import FAQ from "../components/FAQ";
import LearnersTestimonials from "../components/LearnersTestimonials";
import MoneyBackGuarantee from "../components/MoneyBackGuarantee";
import Footer from "../components/Footer";
import ContactUs from "../components/ContactUs";

const Home = () => {
    return (
        <div>
            <Header />
            <HeroSection />
            <Banner />
            <Testimonials />
            <CourseCurriculum />
            <VideoTestimonials />
            <FAQ />
            <LearnersTestimonials />
            <MoneyBackGuarantee />
            <ContactUs/>
            <Footer />
        </div>
        )
}
export default Home;