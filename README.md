# Tiền Đi Đâu – Sổ chi tiêu

PWA một file (`index.html`), không cần build. Dữ liệu lưu trong `localStorage` của trình duyệt.

## Tính năng
- Lịch tháng với heatmap chi tiêu, ghi thu/chi, mục tự tạo, nhập nhanh, lặp lại hàng tuần/tháng
- Ngân sách tháng, trần chi theo mục, gợi ý tiết kiệm, biểu đồ 6 tháng
- **Tìm kiếm theo khoảng ngày** (kèm lọc loại, mục, từ khóa không dấu) và **xuất CSV**
- Sao lưu/khôi phục JSON, chạy offline (service worker)

## Chạy thử
Mở `index.html` hoặc chạy `python3 -m http.server` rồi vào http://localhost:8000.

## Đồng bộ Google Drive
Dữ liệu được lưu trong thư mục ẩn của app trên Drive của bạn (quyền `drive.appdata`, app không thấy file nào khác). Gộp dữ liệu theo từng khoản nên dùng nhiều máy không ghi đè nhau.

Cần tạo Client ID một lần:
1. Vào [Google Cloud Console](https://console.cloud.google.com) → tạo project → *APIs & Services* → bật **Google Drive API**.
2. *OAuth consent screen*: loại External, thêm email của bạn vào *Test users*.
3. *Credentials* → *Create credentials* → **OAuth client ID** → *Web application*. Thêm vào *Authorized JavaScript origins* địa chỉ nơi bạn host app (ví dụ `https://<user>.github.io`).
4. Trong app bấm **☁️ Đồng bộ** → dán Client ID → đăng nhập Google. Làm tương tự trên máy khác.

Lưu ý: app phải chạy qua `https://` (không phải `file://`).
