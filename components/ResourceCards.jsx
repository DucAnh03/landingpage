"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { DownloadOutlined } from "@ant-design/icons";

const resources = {
  ai: [
    {
      title: "Prompt kiến trúc nội thất - Lora",
      desc: "Sử dụng tạo ảnh 3D cho kiến trúc nội thất",
      image:
        "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop",
    },
    {
      title: "ChatGPT For Business Prompts",
      desc: "Mẫu prompts chất lượng khi dùng ChatGPT",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    },
    {
      title: "AI Image Generation Guide",
      desc: "Hướng dẫn tạo ảnh bằng AI từ cơ bản đến nâng cao",
      image:
        "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&h=400&fit=crop",
    },
  ],
  marketing: [
    {
      title: "Plan Marketing Tổng Thể",
      desc: "Giúp bạn lên chiến dịch, kế hoạch marketing dễ dàng.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    },
    {
      title: "Content Marketing Planning Template",
      desc: "Mẫu này chứa bảng lập kế hoạch cho một năm nhất định.",
      image:
        "https://images.unsplash.com/photo-1553028826-f4804151e596?w=600&h=400&fit=crop",
    },
    {
      title: "Social Media Strategy Guide",
      desc: "Chiến lược marketing trên mạng xã hội hiệu quả",
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    },
  ],
  quantri: [
    {
      title: "Quản trị dự án với Agile",
      desc: "Phương pháp quản lý dự án hiện đại và hiệu quả",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    },
    {
      title: "Leadership & Management",
      desc: "Kỹ năng lãnh đạo và quản lý nhóm chuyên nghiệp",
      image:
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop",
    },
  ],
  seo: [
    {
      title: "SEO Fundamentals 2024",
      desc: "Những kiến thức cơ bản về SEO cập nhật mới nhất",
      image:
        "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&h=400&fit=crop",
    },
    {
      title: "Technical SEO Checklist",
      desc: "Danh sách kiểm tra SEO kỹ thuật chi tiết",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    },
  ],
  media: [
    {
      title: "5GB nhạc không bản quyền",
      desc: "Nhạc EDM, Travel, Vlog, Wedding, Nhạc Nền.",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    },
    {
      title: "Phần Mềm CeltX",
      desc: "Viết kịch bản phim chuẩn quốc tế",
      image:
        "https://images.unsplash.com/photo-1489844097929-c8d5b91c456e?w=600&h=400&fit=crop",
    },
    {
      title: "Hướng Dẫn Quay Phim Cơ Bản",
      desc: "Cung cấp kiến thức nền tảng về quay phim",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    },
  ],
};

export default function ResourceCards({ category }) {
  const cardsRef = useRef(null);
  const currentResources = resources[category] || resources.ai;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reset all cards first
      gsap.set(".resource-card", {
        opacity: 0,
        y: 50,
        scale: 0.9,
        rotationX: 15,
      });

      // Animate cards entrance with stagger
      gsap.to(".resource-card", {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 0.8,
        stagger: {
          amount: 0.4,
          from: "start",
        },
        ease: "back.out(1.4)",
        delay: 0.2,
      });

      // Add hover animations
      const cards = gsap.utils.toArray(".resource-card");

      cards.forEach((card) => {
        const image = card.querySelector(".card-image");
        const title = card.querySelector(".card-title");
        const btn = card.querySelector(".download-btn");

        // Mouse enter
        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -12,
            scale: 1.02,
            duration: 0.4,
            ease: "power2.out",
          });

          gsap.to(image, {
            scale: 1.1,
            duration: 0.6,
            ease: "power2.out",
          });

          gsap.to(title, {
            color: "#dc2626",
            duration: 0.3,
          });

          gsap.to(btn, {
            backgroundColor: "#dc2626",
            color: "#ffffff",
            scale: 1.05,
            duration: 0.3,
          });
        });

        // Mouse leave
        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.4,
            ease: "power2.out",
          });

          gsap.to(image, {
            scale: 1,
            duration: 0.6,
            ease: "power2.out",
          });

          gsap.to(title, {
            color: "#111827",
            duration: 0.3,
          });

          gsap.to(btn, {
            backgroundColor: "#f3f4f6",
            color: "#374151",
            scale: 1,
            duration: 0.3,
          });
        });
      });
    }, cardsRef);

    return () => ctx.revert();
  }, [category]);

  const handleDownload = (title, event) => {
    // Add download animation
    const btn = event.target.closest(".download-btn");

    gsap.to(btn, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
      onComplete: () => {
        // Add download logic here
        console.log(`Downloading: ${title}`);
      },
    });
  };

  return (
    <div ref={cardsRef} className="cards-grid">
      {currentResources.map((resource, index) => (
        <div key={`${category}-${index}`} className="resource-card">
          <div className="image-container">
            <img
              src={resource.image}
              alt={resource.title}
              className="card-image"
              loading="lazy"
            />
            <div className="image-overlay"></div>
          </div>
          <div className="card-content">
            <h3 className="card-title">{resource.title}</h3>
            <p className="card-desc">{resource.desc}</p>
            <button
              className="download-btn"
              onClick={(event) => handleDownload(resource.title, event)}
            >
              <DownloadOutlined />
              <span>Tải File</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
