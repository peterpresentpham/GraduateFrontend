# HUST Evaluate: frontend

Giao diện web của hệ thống hỗ trợ đánh giá chất lượng giảng viên và sinh viên tại Đại học Bách khoa Hà Nội. Đồ án tốt nghiệp năm 2021, viết lại với Vite và TypeScript ở phiên bản 2.

Phần API nằm ở repo GraduateBackend (hiện để riêng tư).

![Thống kê đánh giá của giảng viên](documents/images/screenshots/teacher-courses.png)

## Chức năng

- **Sinh viên**: xem học phần, điểm, biểu đồ GPA/CPA; đánh giá giảng viên trong kỳ hiện tại.
- **Giảng viên**: nhập điểm (trực tiếp hoặc từ Excel), xem thống kê và phản hồi, quản lý công bố khoa học, xem kết quả đánh giá.
- **Quản trị viên**: xem đánh giá giảng viên, danh sách giảng viên và sinh viên, sửa bộ câu hỏi, duyệt công bố.

Các bảng đều xuất được ra Excel. Giao diện có tiếng Việt và tiếng Anh, cùng ba chủ đề màu.

## Công nghệ

React 19, TypeScript, Vite, React Router, TanStack Query, TanStack Table, Recharts, Tailwind CSS, i18next, Vitest, Playwright.

## Chạy trên máy

Cần Node.js 24 trở lên và backend đang chạy ở `http://localhost:8080` với dữ liệu mẫu.

```shell
npm ci
npm run dev
```

Mở <http://localhost:5173>, đăng nhập bằng `admin`, `teacher1` hoặc `student1`, mật khẩu `Demo12345`.

## Cấu hình

Muốn đổi cấu hình, chạy `cp .env.example .env` rồi sửa. Các giá trị này nằm trong mã gửi tới trình duyệt, không đặt bí mật ở đây.

| Biến                                                   | Ý nghĩa                                                    |
| ------------------------------------------------------ | ---------------------------------------------------------- |
| `VITE_API_URL`                                         | Địa chỉ API, gồm cả `/v1`                                  |
| `VITE_MICROSOFT_CLIENT_ID`, `VITE_MICROSOFT_TENANT_ID` | Đăng nhập Microsoft. Để trống thì ẩn nút                   |
| `VITE_FIREBASE_*`                                      | Firebase Storage cho ảnh đại diện. Để trống thì ẩn nút tải |

Với đăng nhập Microsoft, tạo App registration loại single-page application trong Microsoft Entra, khai báo redirect URI là `<địa chỉ trang web>/auth-redirect.html`, và đặt cùng client ID, tenant ID ở backend.

## Kiểm thử

```shell
npm run lint
npm test
npm run build
```

Test trên trình duyệt cần backend với dữ liệu mẫu và có ghi dữ liệu vào đó:

```shell
npx playwright install chromium
npm run test:e2e
```

## Docker

```shell
docker build --build-arg VITE_API_URL=https://api.example.com/v1 -t graduate-frontend .
docker run --rm -p 5173:8080 graduate-frontend
```

## Tài liệu đồ án

Thư mục [documents](documents) có báo cáo, sơ đồ use case, sơ đồ tuần tự và thiết kế cơ sở dữ liệu của bản gốc năm 2021.

## Giấy phép

[0BSD](LICENSE)
