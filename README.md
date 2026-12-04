# Bài tập 35 - Form đăng ký

Form đăng ký responsive được xây dựng bằng HTML, CSS và JavaScript thuần. Mở `index.html` trong trình duyệt để chạy.

## Logic xử lý

1. JavaScript lắng nghe sự kiện `submit` và gọi `preventDefault()` để trình duyệt không tải lại trang.
2. Trước khi lưu, form kiểm tra tên, định dạng email, mật khẩu có ít nhất 8 ký tự (gồm chữ hoa, chữ thường và số), và trạng thái đồng ý điều khoản. Lỗi được hiển thị ngay dưới trường tương ứng.
3. Nếu hợp lệ, tên, email, trạng thái đồng ý và thời điểm đăng ký được thêm vào mảng trong LocalStorage. Form hiện thông báo thành công; mật khẩu không được lưu.

## Lưu ý bảo mật

LocalStorage chỉ phù hợp cho dữ liệu minh họa không nhạy cảm. JavaScript chạy trên cùng trang có thể đọc dữ liệu này, người dùng cũng có thể xem hoặc sửa nó trong trình duyệt; vì vậy không lưu mật khẩu, token, hay thông tin nhạy cảm vào LocalStorage. Bài tập này chỉ lưu tên và email trên thiết bị, không gửi dữ liệu đến máy chủ. Ứng dụng thực tế cần gửi mật khẩu qua HTTPS đến máy chủ và lưu dưới dạng băm bằng thuật toán chuyên dụng.

## Deploy Netlify

Đây là website tĩnh, không cần build. Tại Netlify, chọn **Add new site → Import an existing project**, kết nối repository chứa các file này, để trống **Build command** và đặt **Publish directory** là `.` (thư mục gốc). Sau khi deploy, đặt site ở chế độ public để chia sẻ đường dẫn `*.netlify.app`.
