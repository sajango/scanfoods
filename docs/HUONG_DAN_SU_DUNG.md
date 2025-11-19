# Hướng Dẫn Sử Dụng VNFoodScan

## Tính năng chụp ảnh và phân tích món ăn

### Cách sử dụng

1. **Mở ứng dụng**
   - Khởi chạy VNFoodScan trên thiết bị di động

2. **Cấp quyền truy cập** (lần đầu tiên)
   - Cho phép truy cập Camera
   - Cho phép truy cập Thư viện ảnh

3. **Chụp ảnh món ăn**
   - Nhấn vào tab "Chụp ảnh" ở thanh điều hướng dưới cùng
   - Căn chỉnh món ăn trong khung hướng dẫn
   - Nhấn nút chụp (nút tròn trắng lớn) để chụp ảnh

4. **Hoặc chọn ảnh từ thư viện**
   - Nhấn vào biểu tượng thư viện (góc trái dưới)
   - Chọn ảnh món ăn từ điện thoại

5. **Xem trước và phân tích**
   - Xem lại ảnh vừa chụp/chọn
   - Nhấn "Chụp lại" nếu muốn chụp ảnh khác
   - Nhấn "Phân tích" để gửi ảnh lên server

6. **Xem kết quả**
   - Đợi vài giây để hệ thống phân tích
   - Xem tên món ăn
   - Xem danh sách thành phần và khối lượng
   - Xem thông tin dinh dưỡng (Calories)

### Các nút chức năng

#### Màn hình Camera
- **Nút thư viện** (trái): Chọn ảnh từ điện thoại
- **Nút chụp** (giữa): Chụp ảnh món ăn
- **Nút đổi camera** (phải): Chuyển giữa camera trước/sau

#### Màn hình xem trước
- **Chụp lại**: Quay lại chụp ảnh mới
- **Phân tích**: Gửi ảnh để phân tích món ăn

#### Màn hình kết quả
- **Chụp ảnh khác**: Quay lại camera để chụp món ăn khác
- **Về trang chủ**: Quay về trang chủ

### Lưu ý

- **Chất lượng ảnh**: Chụp ảnh rõ nét, đủ sáng để kết quả chính xác hơn
- **Góc chụp**: Chụp từ phía trên, toàn cảnh món ăn
- **Đơn món**: Mỗi lần chụp nên chụp 1 món ăn
- **Kết nối mạng**: Cần có Internet để phân tích ảnh

### Xử lý lỗi

**"Không thể chụp ảnh"**
- Kiểm tra quyền truy cập Camera
- Khởi động lại ứng dụng

**"Không thể phân tích món ăn"**
- Kiểm tra kết nối Internet
- Thử lại sau vài giây
- Chụp ảnh rõ hơn

**Ảnh tải lên chậm**
- Kiểm tra tốc độ mạng
- Chụp ảnh với độ phân giải thấp hơn

## Thông tin kỹ thuật

### Yêu cầu hệ thống
- iOS 13.0+ hoặc Android 6.0+
- Kết nối Internet
- Camera hoặc thư viện ảnh

### Phiên bản hiện tại
- Version: 1.0.0
- Build: Expo SDK 54

### Chế độ thử nghiệm
⚠️ **Lưu ý**: Hiện tại ứng dụng đang sử dụng dữ liệu mẫu để test.

Kết quả phân tích hiện tại sẽ luôn trả về thông tin về "Phở Bò" với các thành phần và calories mẫu.

Để sử dụng tính năng phân tích thật, cần:
1. Có server API xử lý ảnh
2. Cấu hình địa chỉ API trong code
3. Rebuild ứng dụng

Chi tiết xem file `docs/API_INTEGRATION.md`

## Hỗ trợ

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra phần "Xử lý lỗi" ở trên
2. Xem log lỗi trong console (cho developers)
3. Liên hệ team phát triển

## Roadmap tính năng

Các tính năng dự kiến trong tương lai:
- [ ] Lưu lịch sử các món đã phân tích
- [ ] Tính tổng calories theo ngày
- [ ] Nhận diện nhiều món ăn trong một ảnh
- [ ] Gợi ý món ăn tương tự
- [ ] Chia sẻ kết quả lên mạng xã hội
