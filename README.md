# E-commerce Backend API

Đây là hệ thống Backend cho nền tảng thương mại điện tử, được xây dựng bằng Node.js và Express, sử dụng Prisma ORM để làm việc với cơ sở dữ liệu MySQL.

## 🚀 Tính năng chính

Hệ thống cung cấp các API RESTful cho các chức năng:

*   **Xác thực & Phân quyền (Auth)**: Đăng ký, đăng nhập, bảo mật với JWT và bcrypt.
*   **Quản lý người dùng (Member)**: Thông tin cá nhân, cập nhật profile.
*   **Sản phẩm (Product)**: Quản lý danh mục, thương hiệu, và thông tin chi tiết sản phẩm.
*   **Bài viết (Blog)**: Quản lý bài viết và nội dung tin tức.
*   **Bình luận (Comment)**: Hệ thống bình luận cho sản phẩm và bài viết.
*   **Lịch sử (History)**: Ghi lại lịch sử giao dịch (mua hàng).

## 🛠️ Công nghệ sử dụng

Dự án sử dụng các công nghệ hiện đại và phổ biến:

*   **Runtime Environment**: [Node.js](https://nodejs.org/)
*   **Framework**: [Express.js](https://expressjs.com/)
*   **Database**: MySQL
*   **ORM**: [Prisma](https://www.prisma.io/)
*   **Authentication**: JSON Web Token (JWT)
*   **File Upload**: Multer

## ⚙️ Cài đặt và Hướng dẫn chạy

Để chạy dự án trên máy cục bộ, hãy làm theo các bước sau:

### 1. Yêu cầu tiên quyết

Đảm bảo bạn đã cài đặt các phần mềm sau:
*   [Node.js](https://nodejs.org/) (phiên bản 18 trở lên khuyến nghị)
*   [MySQL](https://www.mysql.com/)

### 2. Cài đặt

Clone dự án và di chuyển vào thư mục gốc:

```bash
git clone <repository-url>
cd <project-folder>
```

Cài đặt các gói thư viện (dependencies):

```bash
npm install
```

### 3. Cấu hình môi trường

Tạo file `.env` ở thư mục gốc và cấu hình kết nối cơ sở dữ liệu. Ví dụ:

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE_NAME"
# Ví dụ: mysql://root:123456@localhost:3306/bai1_db
```

### 4. Khởi tạo Database

Chạy lệnh Prisma để tạo bảng trong cơ sở dữ liệu:

```bash
npx prisma migrate dev --name init
# Hoặc nếu bạn muốn đồng bộ nhanh schema mà không tạo migration:
# npx prisma db push
```

### 5. Chạy dự án

Khởi động server development (sử dụng nodemon):

```bash
npm start
```

Server sẽ chạy tại địa chỉ: `http://localhost:3001`

## 📂 Cấu trúc dự án

*   `src/index.js`: Điểm khởi chạy của ứng dụng.
*   `src/models`: Định nghĩa các models (thường được Prisma generate).
*   `src/controllers`: Xử lý logic nghiệp vụ.
*   `src/router`: Định nghĩa các routes API.
*   `src/middlewares`: Các middleware xử lý trung gian (auth, upload...).
*   `schema.prisma`: File định nghĩa schema cơ sở dữ liệu của Prisma.

## 🔌 API Endpoints chính

Mặc định Base URL: `http://localhost:3001/api`

*   `GET /`: Kiểm tra server ("Hello, Express.js!").
*   `/api/member`: Các chức năng liên quan đến thành viên.
*   `/public`: Truy cập tài nguyên tĩnh (hình ảnh).

---
*Dự án được phát triển trong quá trình học tập NodeJS Fullstack.*
