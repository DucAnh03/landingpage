"use client";
import { useState, useRef, useEffect } from "react";
import { Menu, Drawer, Button, Input } from "antd";
import {
  MenuOutlined,
  SearchOutlined,
  DownOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import Link from "next/link";

const menuItems = [
  {
    key: "trang-chu",
    label: "Trang Chủ",
    href: "/",
  },
  {
    key: "dich-vu",
    label: "Dịch Vụ",
    href: "/dich-vu",
    children: [
      { key: "web-design", label: "Web Design", href: "/dich-vu/web-design" },
      { key: "seo-service", label: "SEO Service", href: "/dich-vu/seo" },
      {
        key: "digital-marketing",
        label: "Digital Marketing",
        href: "/dich-vu/digital-marketing",
      },
      { key: "branding", label: "Branding", href: "/dich-vu/branding" },
    ],
  },
  {
    key: "khoa-hoc",
    label: "Khóa Học",
    href: "/khoa-hoc",
    children: [
      {
        key: "marketing-online",
        label: "Marketing Online",
        href: "/khoa-hoc/marketing-online",
      },
      { key: "seo-co-ban", label: "SEO Cơ Bản", href: "/khoa-hoc/seo-co-ban" },
      { key: "ai-tools", label: "AI Tools", href: "/khoa-hoc/ai-tools" },
      {
        key: "content-writing",
        label: "Content Writing",
        href: "/khoa-hoc/content-writing",
      },
    ],
  },
  {
    key: "portfolio",
    label: "Portfolio",
    href: "/portfolio",
  },
  {
    key: "blog",
    label: "Blog",
    href: "/blog",
  },
  {
    key: "tai-nguyen",
    label: "Tài Nguyên",
    href: "/tai-nguyen",
    children: [
      { key: "ebook", label: "Ebook", href: "/tai-nguyen/ebook" },
      { key: "template", label: "Template", href: "/tai-nguyen/template" },
      { key: "tools", label: "Tools", href: "/tai-nguyen/tools" },
    ],
  },
];

// Sample search data
const searchData = [
  {
    title: "Prompt kiến trúc nội thất - Lora",
    category: "AI",
    type: "resource",
  },
  { title: "ChatGPT For Business Prompts", category: "AI", type: "resource" },
  { title: "Plan Marketing Tổng Thể", category: "Marketing", type: "resource" },
  {
    title: "Content Marketing Planning Template",
    category: "Marketing",
    type: "resource",
  },
  { title: "SEO Fundamentals 2024", category: "SEO", type: "resource" },
];

export default function Header({ onSearch }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const searchRef = useRef(null);

  // Handle search
  useEffect(() => {
    if (searchQuery.length >= 2) {
      const filtered = searchData.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSelect = (item) => {
    setSearchQuery(item.title);
    setSearchOpen(false);
    if (onSearch) {
      onSearch(item);
    }
  };

  const renderNavItem = (item, index) => (
    <div
      key={item.key}
      className="nav-item"
      onMouseEnter={() => item.children && setActiveDropdown(item.key)}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <Link href={item.href} className="nav-link">
        <span>{item.label}</span>
        {item.children && <DownOutlined className="dropdown-icon" />}
      </Link>

      {item.children && activeDropdown === item.key && (
        <div className="dropdown-menu">
          {item.children.map((child) => (
            <Link key={child.key} href={child.href} className="dropdown-item">
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      <header className="header">
        <div className="header-container">
          {/* Logo */}
          <Link href="/" className="logo">
            <div className="logo-circle">
              <div className="logo-dot"></div>
            </div>
            <span className="logo-text">QN</span>
          </Link>

          {/* Navigation */}
          <nav className="main-nav">
            {menuItems.map((item, index) => renderNavItem(item, index))}
          </nav>

          {/* Right Section */}
          <div className="header-actions">
            {/* Search */}
            <div className="search-container" ref={searchRef}>
              <button
                className={`search-btn ${searchOpen ? "active" : ""}`}
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <SearchOutlined />
              </button>

              {searchOpen && (
                <div className="search-dropdown">
                  <Input
                    placeholder="Tìm kiếm tài liệu..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                    autoFocus
                    bordered={false}
                  />

                  {searchResults.length > 0 && (
                    <div className="search-results">
                      {searchResults.map((item, index) => (
                        <div
                          key={index}
                          className="search-result-item"
                          onClick={() => handleSearchSelect(item)}
                        >
                          <div className="result-title">{item.title}</div>
                          <div className="result-category">{item.category}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {searchQuery.length >= 2 && searchResults.length === 0 && (
                    <div className="search-no-results">
                      Không tìm thấy kết quả
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              icon={<MenuOutlined />}
            />
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <Drawer
        title="Menu"
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        width={300}
      >
        <div className="mobile-search">
          <Input
            placeholder="Tìm kiếm..."
            prefix={<SearchOutlined />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Menu
          mode="inline"
          items={menuItems.map((item) => ({
            key: item.key,
            label: item.label,
            children: item.children?.map((child) => ({
              key: child.key,
              label: child.label,
            })),
          }))}
          onClick={() => setMobileMenuOpen(false)}
        />
      </Drawer>

      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: white;
          border-bottom: 1px solid #e5e7eb;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .header-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          color: #111827;
          font-weight: 700;
          font-size: 1.25rem;
        }

        .logo-circle {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #dc2626, #f97316);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-dot {
          width: 10px;
          height: 10px;
          background: white;
          border-radius: 50%;
        }

        .logo-text {
          font-weight: 800;
        }

        .main-nav {
          display: none;
          align-items: center;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .main-nav {
            display: flex;
          }
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.5rem 0;
          color: #6b7280;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s ease;
          text-transform: uppercase;
          font-size: 0.875rem;
          letter-spacing: 0.5px;
        }

        .nav-link:hover {
          color: #111827;
        }

        .dropdown-icon {
          font-size: 0.75rem;
          margin-left: 0.25rem;
          transition: transform 0.2s ease;
        }

        .nav-item:hover .dropdown-icon {
          transform: rotate(180deg);
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          min-width: 200px;
          background: white;
          border-radius: 8px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
          border: 1px solid #e5e7eb;
          padding: 0.5rem 0;
          margin-top: 0.5rem;
          opacity: 0;
          visibility: hidden;
          transition: all 0.2s ease;
          z-index: 1000;
        }

        .nav-item:hover .dropdown-menu {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0);
        }

        .dropdown-item {
          display: block;
          padding: 0.75rem 1rem;
          color: #374151;
          text-decoration: none;
          transition: all 0.2s ease;
          font-weight: 500;
          font-size: 0.875rem;
        }

        .dropdown-item:hover {
          color: #dc2626;
          background: rgba(220, 38, 38, 0.05);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .search-container {
          position: relative;
        }

        .search-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: #f3f4f6;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          color: #6b7280;
        }

        .search-btn:hover {
          background: #e5e7eb;
          color: #374151;
        }

        .search-btn.active {
          background: #dc2626;
          color: white;
        }

        .search-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          width: 300px;
          background: white;
          border-radius: 8px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
          border: 1px solid #e5e7eb;
          margin-top: 0.5rem;
          z-index: 1000;
          overflow: hidden;
        }

        .search-input {
          padding: 1rem;
          border: none;
          width: 100%;
        }

        .search-input:focus {
          box-shadow: none;
        }

        .search-results {
          max-height: 250px;
          overflow-y: auto;
        }

        .search-result-item {
          padding: 0.75rem 1rem;
          cursor: pointer;
          border-bottom: 1px solid #f3f4f6;
          transition: background 0.2s ease;
        }

        .search-result-item:hover {
          background: #f9fafb;
        }

        .search-result-item:last-child {
          border-bottom: none;
        }

        .result-title {
          font-weight: 600;
          color: #111827;
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }

        .result-category {
          font-size: 0.75rem;
          color: #6b7280;
        }

        .search-no-results {
          padding: 1rem;
          text-align: center;
          color: #6b7280;
          font-size: 0.875rem;
        }

        .cta-button {
          background: #10b981;
          border-color: #10b981;
          border-radius: 25px;
          height: 40px;
          padding: 0 1.5rem;
          font-weight: 600;
          font-size: 0.875rem;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          display: none;
        }

        @media (min-width: 768px) {
          .cta-button {
            display: inline-flex;
          }
        }

        .cta-button:hover {
          background: #059669;
          border-color: #059669;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }

        .mobile-menu-btn {
          display: block;
          border: none;
          background: none;
          padding: 0.5rem;
        }

        @media (min-width: 768px) {
          .mobile-menu-btn {
            display: none;
          }
        }

        .mobile-search {
          margin-bottom: 1rem;
        }

        @media (max-width: 767px) {
          .header-container {
            padding: 0 1rem;
            height: 60px;
          }

          .logo-text {
            font-size: 1.125rem;
          }
        }
      `}</style>
    </>
  );
}
