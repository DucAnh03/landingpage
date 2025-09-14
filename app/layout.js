import "./styles/globals.scss";
import "antd/dist/reset.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Tải Tài Liệu Miễn Phí",
  description:
    "Bạn đã đăng ký nhận tài liệu, bây giờ bạn có thể tải bất kỳ file mà bạn cần.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
