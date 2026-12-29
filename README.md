# Arthur-App Backend

Nền móng backend NestJS cho ứng dụng học tiếng Anh. Bước hiện tại kết nối PostgreSQL trên Neon qua Prisma 7, chưa tạo bảng nghiệp vụ.

## Chạy local

Yêu cầu Node.js 24 LTS từ 24.11 và npm. Có thể dùng `.nvmrc` để chọn phiên bản với trình quản lý Node phù hợp.

```sh
npm ci
```

Sao chép `.env.example` thành `.env`. Điền `DATABASE_URL` bằng URL pooled và `DATABASE_URL_UNPOOLED` bằng URL direct từ Neon. Tệp `.env` được bỏ qua bởi Git. Sau đó chạy

```sh
npm run prisma:generate
npm run start:dev
```

Ứng dụng mặc định lắng nghe cổng 3000. `PORT` thay đổi cổng và `FRONTEND_URLS` lưu danh sách URL frontend dự kiến, phân cách bằng dấu phẩy. `NODE_ENV` nhận `development`, `test` hoặc `production`.

- `GET /api/v1/ping` trả văn bản `ok`.
- `GET /health` chạy `SELECT 1` trên Neon và trả `{"status":"ok","database":"up"}` khi thành công. Khi database không phản hồi, API trả HTTP 503.
- Swagger ở `/api/docs` khi không chạy production.

## Kiểm tra và chạy bản build

Khi ứng dụng đang chạy, có thể thử trong PowerShell

```powershell
Invoke-RestMethod http://localhost:3000/health
Invoke-RestMethod http://localhost:3000/api/v1/ping
```

```sh
npm run build
npm run prisma:validate
npm run lint
npm test
npm run test:e2e
npm run start:prod
```

## Cấu trúc

`src/modules` chứa health cùng các module rỗng auth, users, lessons, vocabulary và progress. Controller tiếp nhận HTTP, service xử lý nghiệp vụ. Khi cần chia sẻ chức năng, module cung cấp service qua `exports` và module sử dụng khai báo `imports`.

`src/config` kiểm tra biến môi trường. `src/common` chứa bộ xử lý lỗi và vị trí dành cho guard, interceptor. `src/prisma` cung cấp PrismaService qua PrismaModule. `src/app-setup.ts` cấu hình ứng dụng dùng chung cho bootstrap và kiểm thử.

## Kết nối Prisma 7 và Neon

Ứng dụng dùng `@prisma/adapter-neon` với URL pooled. Prisma CLI đọc URL direct từ `prisma.config.ts`. Client được sinh ở định dạng ESM vào `src/generated/prisma` khi chạy `npm run prisma:generate` hoặc build. Schema hiện chỉ có generator và datasource.

Kiểm thử `test:e2e` gọi Neon thật nên cần `.env` hợp lệ và kết nối mạng. Chưa có migration hoặc bảng nghiệp vụ.

Tham khảo [Hướng dẫn Neon với Prisma](https://neon.com/docs/guides/prisma) và [Prisma ORM 7](https://www.prisma.io/docs/orm/v7).

## Deploy trên Render

Tạo Web Service từ branch `main`. Đặt Build Command thành `npm ci --include=dev && npm run build` và Start Command thành `npm start`.

Trong mục Environment của Web Service, đặt `NODE_ENV=production` và `DATABASE_URL` bằng URL pooled của Neon. `DATABASE_URL_UNPOOLED` là URL direct dành cho Prisma CLI khi chạy migration sau này. `FRONTEND_URLS` lưu danh sách origin frontend phân cách bằng dấu phẩy. Ứng dụng hiện chưa áp dụng biến này cho CORS. Render cung cấp `PORT`; ứng dụng đọc giá trị đó khi khởi động.

Đặt Health Check Path thành `/health`. Không đưa `.env` hoặc chuỗi kết nối vào Git. Sau khi deploy, kiểm tra `/health` trên URL Render cấp.
