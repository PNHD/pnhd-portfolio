# Bàn giao pnhd-portfolio

## Ghi nhớ của Project (Claude ghi, 25/12/2026)

Repo này công khai, nên không ghi khoá, mật khẩu, thông tin cá nhân hay chuyện ứng tuyển cụ thể vào đây.

### Portfolio
- Công cụ video AI đúng của case Thiên Kim: **Kling 4.0, Seedance 2.5** và các model khác trên RunningHub, chọn theo từng cảnh. Công cụ ảnh còn có ComfyUI và Adobe Firefly. **Không ghi Dreamina nữa**; tài liệu và CV cũ có thể còn ghi sai, kiểm lại trước khi dùng.
- Chưa có mẫu Amazon, sản phẩm cao cấp và ghép ảnh Photoshop.

### Bộ mẫu nước hoa Hiên (tạm dừng 23/12/2026)
- Thương hiệu tự đặt, không có khách hàng. Founder dừng việc và chọn giữ lại file. Chỉ làm tiếp khi founder yêu cầu; không đề xuất lại tin tuyển dụng đã bỏ ngày 23/12.
- Brief: `docs/hien-concept-20261223/BRIEF.md` (chỉ có trên máy, chưa commit).
- Logo, script Blender, ảnh render thử: `E:\Projects\CAREER-OPS\portfolio-artifacts\hien-2026`. Ảnh chai nền trắng đã render thử được. Cảnh mưa chưa kiểm. Chưa có ảnh listing, PSD hay trang case.
- Bản 3D: https://claude.ai/artifact/EpA9bsQNeiViLLRFaSihDb (còn dở, riêng tư).

### Minh hoạ và icon (dự án `E:\Projects\PNHD-ICONS`)
- Tình trạng mới nhất đọc ở `PNHD-ICONS\BAN-GIAO.md` và `PNHD-ICONS\illustrations\NEXT.md`, không dựa vào ghi nhớ cũ.
- Trên site có `/icon-portfolio` và `/illustration-portfolio`. Theo `NEXT.md` (14/12), founder yêu cầu **không đưa thêm bộ minh hoạ mới lên site**.
- Mỗi bộ minh hoạ phải có **20 cảnh khác nhau thật**, không đổi màu cho đủ số. Một số sàn từ chối bộ 8 cảnh.
- Hướng được duyệt: riso có hạt, cùng Bauhaus, Mid-century, Linocut và cắt giấy kiểu Matisse. Các kiểu chung trong `styles.mjs` bị đánh giá là đơn giản, đại trà; không làm thêm nếu founder không yêu cầu.
- Hướng mới: làm một mẫu hoàn chỉnh cho founder duyệt ở cỡ thật rồi mới làm cả bộ.
- Chuyển động phải rõ và lệch nhịp, không lặp đều.

### career-ops
- Nằm ở `E:\Projects\CAREER-OPS\tooling-runtime`, chạy từ chính thư mục đó. File `VERSION` ngày 25/12 ghi 1.41.0.
- Thư mục này chứa dữ liệu cá nhân thật: không đưa lên repo công khai. Hỏi founder trước khi cập nhật hay cài lại.

### Nhánh đã đẩy lên GitHub, chưa gộp vào main
- `content/thien-kim-video-tools`: sửa "Kling / Dreamina" thành "Kling 4.0 / Seedance 2.5". Trên main, `src/components/thien-kim-system.tsx` vẫn ghi Dreamina.
- `fix/dependency-security-ci-20261104`: bản vá thư viện tháng 11 kèm bằng chứng kiểm tra. Main đã dùng Next.js 16.4.5, mới hơn bản 16.4.1 trong nhánh, nên nhánh này chỉ để lưu hồ sơ.
