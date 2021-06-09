<!-- AUTO-GENERATED-CONTENT:START (STARTER) -->
<h1 align="center">
  Frontend của hệ thống
</h1>

### Mục lục
1. [Công nghệ, thư viện](#library)
2. [Cài đặt](#setting)
3. [Bắt đầu](#start)
4. [Triển khai](#deploy)
5. [Ghi chú](#note)

---
### Công nghệ, thư viện <a name="library"></a>
- **React**: Xây dựng giao diện, tham khảo: [docs](https://reactjs.org/docs/getting-started.html)
- **React-Context**: Cung cấp cơ chế lưu trữ và quản lý state một cách thuận tiện và dễ dàng, tham khảo: [docs](https://reactjs.org/docs/context.html)
- **Gatsby**: Được xây dựng dựa trên react, giúp việc xây dựng trang web và ứng dụng trở nên dễ dàng hơn, tham khảo: [docs](https://www.gatsbyjs.com/)
- **DevExtreme**: Một framework rất thú vị, có thể sử dụng với nhiều công nghệ khác nhau, hỗ trợ tích hợp với các thư viện phía client: [docs](https://js.devexpress.com/Documentation/), [demo](https://js.devexpress.com/Demos/WidgetsGallery/)

---
### Cài đặt <a name="setting"></a>
1. **Cài đặt Gatsby CLI**
```shell
npm install -g gatsby-cli
```
2. **Cài đặt Firebase CLI**
```shell
npm install -g firebase-tools
```
* Ghi chú: Nếu sử dụng ubuntu và chạy lỗi thì có thể thử chạy lại với sudo  

---
### 🚀 Bắt đầu <a name="start"></a>
* Yêu cầu: nodejs phiên bản 14 hoặc hơn
1. **Cài đặt thư viện** 
```shell
npm install
```
2. **Chạy chương trình** 
```shell
npm run develop
``` 
hoặc 
```shell
gatsby develop
```
3. **Chạy các Unit Test**
```shell
npm run test
```
4. **Xây dựng chương trình**
```shell
npm run build
```
hoặc
```shell
gatsby build
```

---
### Triển khai <a name="deploy"></a>
- hệ thống được triển khai trên Firebase Hosting
1. Đăng nhập vào firebase bằng tài khoản google
```shell
firebase login
```
2. Di chuyển đến thư mục dữ án và thiết lập firebase cho dự án
```shell
firebase init
```
3. Cập nhật lại file firebase.json
```json
{
  "hosting": {
    "public": "public",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "headers": [
      {
        "source": "**/*",
        "headers": [
          {
            "key": "cache-control",
            "value": "public, max-age=0, must-revalidate"
          }
        ]
      },
      {
        "source": "static/**",
        "headers": [
          {
            "key": "cache-control",
            "value": "public, max-age=31536000, immutable"
          }
        ]
      },
      {
        "source": "**/*.@(css|js)",
        "headers": [
          {
            "key": "cache-control",
            "value": "public, max-age=31536000, immutable"
          }
        ]
      },
      {
        "source": "sw.js",
        "headers": [
          {
            "key": "cache-control",
            "value": "public, max-age=0, must-revalidate"
          }
        ]
      },
      {
        "source": "page-data/**",
        "headers": [
          {
            "key": "cache-control",
            "value": "public, max-age=0, must-revalidate"
          }
        ]
      }
    ]
  }
}
```
5. Build chương trình
6. Triển khai lên Firebase Hosting
```shell
firebase deploy
```

#### **lưu ý**:
- thông tin chi tiết tại [đây](https://www.gatsbyjs.com/docs/how-to/previews-deploys-hosting/deploying-to-firebase/)
- Mọi bước trong việc triển khai lên firebase đã được tự động hóa bằng github actions.
- Trang web được triển khai tại [đây](https://graduate-4dd37.web.app/)

---
### Ghi chú <a name="note"></a>
- backend của chương trình có thể tìm ở [đây](https://github.com/phamhongphuc1999/GraduateBackend)
- Chương trình tham khảo đăng nhập bằng tài khoản microsoft theo mô hình client-server tại [đây](https://github.com/Azure-Samples/ms-identity-javascript-react-tutorial/tree/main/3-Authorization-II/1-call-api)

<!-- AUTO-GENERATED-CONTENT:END -->
