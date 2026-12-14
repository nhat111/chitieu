# Tiền Đi Đâu – Sổ chi tiêu

PWA một file (`index.html`), không cần build. Dữ liệu lưu trong `localStorage` của trình duyệt.

## Tính năng
- Lịch tháng với heatmap chi tiêu, ghi thu/chi, mục tự tạo, nhập nhanh, lặp lại hàng tuần/tháng
- Ngân sách tháng, trần chi theo mục, gợi ý tiết kiệm, biểu đồ 6 tháng
- **Tìm kiếm theo khoảng ngày** (kèm lọc loại, mục, từ khóa không dấu) và **xuất CSV**
- Sao lưu/khôi phục JSON (có màn **❓ Hướng dẫn** trong app), chạy offline (service worker)
- **Tự báo khi có bản mới**: mở app là kiểm tra, bấm “Cập nhật” là xong, không cần xóa cài lại

## Chạy thử
Mở `index.html` hoặc chạy `python3 -m http.server` rồi vào http://localhost:8000.

## Cập nhật app (cho người dùng)
Không cần xóa app cài lại. Khi mở app (có mạng), nếu có bản mới sẽ hiện thanh **“✨ Đã có phiên bản mới”** → bấm **Cập nhật**. Không thấy thì tắt hẳn app rồi mở lại. Dữ liệu giữ nguyên.

> ⚠️ Xóa app khỏi màn hình chính (nhất là iPhone) sẽ **xóa luôn dữ liệu**. Nếu buộc phải cài lại: **📋 Sao lưu** → xóa/cài lại → **📥 Khôi phục**.

## Sao lưu & khôi phục
- **Sao lưu**: bấm 📋 Sao lưu → iPhone chọn “Lưu vào Tệp” (iCloud Drive) hoặc gửi Zalo/Mail cho chính mình; Android lưu Drive hoặc thư mục Download. File: `tien-di-dau-YYYY-MM-DD.json`.
- **Khôi phục**: bấm 📥 Khôi phục → chọn file `.json`. Dữ liệu hiện tại sẽ bị **thay thế** (app hỏi xác nhận trước).

## Khi phát hành bản mới (cho dev)
Chỉ cần push `index.html` mới; app tự phát hiện thay đổi. Nếu sửa `sw.js` hoặc danh sách file cache, tăng hằng `V` trong `sw.js` (ví dụ `tdd-v7`).
