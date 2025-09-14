"use client";
import Header from "../components/Header";
import HeroSlider from "../components/HeroSlider";
import CategoryTabs from "../components/CategoryTabs";
import ResourceCards from "../components/ResourceCards";
import { useState } from "react";

export default function Page() {
  const [activeTab, setActiveTab] = useState("ai");

  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <div className="eyebrow"></div>
              <h1 className="title">TẢI TÀI LIỆU MIỄN PHÍ</h1>
              <p className="subtitle">
                Bạn đã đăng ký nhận tài liệu, bây giờ bạn có thể tải bất kỳ file
                mà bạn cần.
              </p>
            </div>
          </div>
        </section>

        <section className="container">
          <HeroSlider />
          <CategoryTabs activeTab={activeTab} setActiveTab={setActiveTab} />
          <ResourceCards category={activeTab} />
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-logo">
            <div className="logo-dot"></div>
            <span className="logo-text">QN</span>
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} QN. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
