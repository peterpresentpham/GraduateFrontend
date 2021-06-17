<!-- AUTO-GENERATED-CONTENT:START (STARTER) -->
<h1 align="center">
  Frontend của hệ thống
</h1>

### Mục lục
1. [Giới thiệu](#introduct)
2. [Công nghệ, thư viện](#library)
3. [Cài đặt](#setting)
4. [Cấu hình firebase cho dự án](#config-firebase)
5. [Cấu hình Azure Active Directory](#config-azure)
6. [Bắt đầu](#start)
7. [Triển khai](#deploy)
8. [Ghi chú](#note)

---
### Giới thiệu <a name="introduct"></a>
```text
Hệ thống hỗ trợ đánh giá chất lượng giảng viên, sinh viên tại trường Đại học Bách khoa Hà Nội
```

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

### Cấu hình firebase cho dự án <a name="config-firebase"></a>
1. **Tạo file .env và điền đầy đủ thông tin xác thực của firebase**
```shell
FIREBASE_APIKEY=""
FIREBASE_APPID=""
FIREBASE_AUTHDOMAIN=""
FIREBASE_DATABASEURL=""
FIREBASE_MESSAGINGSENDERID=""
FIREBASE_PROJECTID=""
FIREBASE_STORAGEBUCKET=""
```

---
### Cấu hình Azure Active Directory <a name="config-azure"></a>
1. Điều hướng đến [Azure portal](https://portal.azure.com/) và chọn dịch vụ Azure AD.
2. Chọn App Registrations, sau đó chọn New registration.
3. Trong trang Đăng ký ứng dụng xuất hiện, hãy nhập thông tin đăng ký ứng dụng của bạn:
- Trong phần Name, nhập một tên ứng dụng sẽ được hiển thị cho người dùng msal-react-api.
- trong Supported account types, chọn Accounts in this organizational directory only.

4. Chọn Register để tạo ứng dụng.
5. Chọn Save để lưu thay đổi.
6. Chạy lệnh copy file
```shell
cp config/microsoftTemplateConfig.js config/microsoftLoginConfig.js
```
7. Tìm từ khóa Enter_the_Application_Id_Here và thay thế giá trị hiện có bằng ID ứng dụng (clientId) của ứng dụng msal-react-spa được sao chép từ cổng Azure.
8. Tìm từ khóa Enter_the_Tenant_Info_Herevà thay thế giá trị hiện có bằng Azure AD tenant ID.
9. Tìm từ khóa Enter_the_Web_Api_Scope_Herevà thay thế giá trị hiện có bằng URI ID APP của dự án API web mà bạn đã đăng ký trước đó, ví dụ: `api://****-****-********-********/access_as_user`

#### Hướng dẫn chi tiết có thể  được tìm thấy ở [đây](https://github.com/Azure-Samples/ms-identity-javascript-react-tutorial/tree/main/3-Authorization-II/1-call-api)

---
### 🚀 Bắt đầu <a name="start"></a>
0. Yêu cầu: 
- phiên bản của Node lớn hơn hoặc bằng 14
- có một firebase project
1. **Clone repository của dự án**
```shell
git clone https://github.com/phamhongphuc1999/GraduateFrontend
cd GraduateFrontend
```
2. **Cài đặt thư viện và phụ thuộc của dự án** 
```shell
npm install
```
3. **Chạy chương trình** 
```shell
npm run develop
``` 
hoặc 
```shell
gatsby develop
```
4. **Chạy các Unit Test**
```shell
npm run test
```
5. **Xây dựng chương trình**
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
5. Build chương trình(tham khảo tại [đây](#start))
6. Triển khai lên Firebase Hosting
```shell
firebase deploy
```

#### **lưu ý**:
- thông tin chi tiết tại [đây](https://www.gatsbyjs.com/docs/how-to/previews-deploys-hosting/deploying-to-firebase/)
- Mọi bước trong việc triển khai lên firebase đã được tự động hóa bằng github actions(main.yml trong thư mục .github\workflows).
- Trang web được triển khai tại [đây](https://graduate-4dd37.web.app/)

---
### Ghi chú <a name="note"></a>
- backend của chương trình có thể tìm ở [đây](https://github.com/phamhongphuc1999/GraduateBackend)
- Chương trình tham khảo đăng nhập bằng tài khoản microsoft theo mô hình client-server tại [đây](https://github.com/Azure-Samples/ms-identity-javascript-react-tutorial/tree/main/3-Authorization-II/1-call-api)

<!-- AUTO-GENERATED-CONTENT:END -->
