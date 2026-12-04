# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CD-CNTT18A01
- Mã lớp: CD-CNTT18A
- Ngày thực hiện: 2026-12-04
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Ứng dụng nhận một đoạn văn bản bất kỳ do người dùng nhập. Kết quả trên màn hình là đoạn văn bản được lưu thành công hoặc dòng thông báo “Chưa lưu nội dung” nếu chưa có dữ liệu.

### 1.2. Các state và vai trò

note: Chứa văn bản đang được nhập trong ô ghi chú.
savedNote: Chứa văn bản đã được lưu để hiển thị kết quả trên màn hình

### 1.3. Luồng nhập / Lưu / Xóa

Khi người dùng gõ văn bản, giá trị note sẽ thay đổi theo nội dung nhập.
Khi bấm Lưu, chương trình kiểm tra văn bản sau khi loại bỏ khoảng trắng thừa ở hai đầu. Nếu còn nội dung thì lưu lại, ngược lại không thay đổi dữ liệu đã lưu.
Khi bấm Xóa, chương trình làm trống ô nhập và đưa kết quả về trạng thái ban đầu

### 1.4. Đầu vào không hợp lệ và cách xử lý

Ví dụ, khi tôi nhập toàn dấu cách rồi nhấn nút Lưu, ứng dụng sẽ kiểm tra nội dung sau khi loại bỏ khoảng trắng. Nếu nội dung rỗng thì không lưu và vẫn giữ nguyên kết quả đã lưu trước đó.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@doanmainhatanh/forest-notes

### Ghi chú triển khai

Tôi xây dựng ứng dụng bằng React Native trên Expo Snack, sử dụng useState để quản lý nội dung nhập và nội dung đã lưu. Giao diện được thiết kế theo phong cách thiên nhiên với hình ảnh rừng cây và tông màu xanh lá. Ứng dụng sử dụng trim() để loại bỏ khoảng trắng thừa trước khi lưu. Tôi đã chạy thử trên Web và kiểm tra thành công chức năng Lưu và Xóa. Ứng dụng không sử dụng API hay cơ sở dữ liệu.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Khi chương trình render, hàm increase() sẽ tự chạy mặc dù chưa nhấn nút Tăng. Việc này làm state count thay đổi liên tục, khiến giao diện render nhiều lần và có thể dẫn đến lỗi Too many re-renders.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập chưa có nội dung.

**Hành động:**

Nhập “Đoàn Mai Nhật Anh - Ôn tập React Native” rồi nhấn Lưu.

**Kết quả mong đợi:**

Hiển thị nội dung vừa lưu.

**Kết quả quan sát:**

Ứng dụng hiển thị đúng nội dung đã nhập.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Nội dung đã lưu là “Đoàn Mai Nhật Anh - Ôn tập React Native”, ô nhập đang rỗng.

**Hành động:**

Tôi để trống ô nhập rồi nhấn Lưu.

**Kết quả mong đợi:**

Không lưu chuỗi rỗng và giữ nguyên nội dung cũ.

**Kết quả quan sát:**

Màn hình vẫn hiển thị “Nội dung đã lưu: Đoàn Mai Nhật Anh - Ôn tập React Native”.

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Nội dung đã lưu là “Đoàn Mai Nhật Anh - Ôn tập React Native”.

**Hành động:**

Tôi nhập 5 dấu cách vào ô nhập rồi nhấn Lưu.

**Kết quả mong đợi:**

Không lưu nội dung mới và giữ nguyên nội dung trước đó.

**Kết quả quan sát:**

Nội dung “Đoàn Mai Nhật Anh - Ôn tập React Native” vẫn được giữ nguyên.

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập và vùng kết quả đang có nội dung.

**Hành động:**

Tôi nhấn nút Xóa

**Kết quả mong đợi:**

Xóa toàn bộ nội dung và đưa ứng dụng về trạng thái ban đầu.

**Kết quả quan sát:**

Ô nhập đã trống và màn hình hiển thị “Chưa lưu nội dung”.

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/doannhatanh90-netizen/React-Native/tree/main/dmna
- Commit khi hết giờ: 4558eb5
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
