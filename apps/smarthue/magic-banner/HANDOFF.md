# SmartHue · Unwrap Your Magic

Banner trên iPhone và DUO gập: [banner_3 trong Figma SmartHue](https://www.figma.com/design/bjvffzfTWFFVR4PvEV7iyT/-SmartHue----Paywall?node-id=1417-50157&t=BGFGCBdn7u26HWlG-1).

Mẫu đối chiếu là [frame 1417:122619 trong Figma](https://www.figma.com/design/bjvffzfTWFFVR4PvEV7iyT/?node-id=1417-122619). Mở index.html để xem bản HTML và preview.png để xem ảnh Chrome ở 342 × 96 px.

## Bố cục SwiftUI

- Trên DUO gập, khung 342 × 96 pt. Trên iPhone, chiều rộng bằng chiều rộng màn trừ 32 pt, chiều cao 96 pt, bo 24 pt. Nền chuyển ngang từ #3F0000 sang #FF6565.
- Import assets/ChristmasGift.imageset vào Assets.xcassets. Đặt Image("ChristmasGift") ở kích thước 230 × 96 pt, căn trailing trong khung. Clip theo góc bo của banner. Ảnh đã có quà, ánh sáng và tuyết.
- Đặt viền trong 2 pt màu #FEEAAB, mờ dần sang phải theo mẫu HTML.
- Cột chữ bắt đầu tại x = 16, y = 12. Tag 57 × 25 pt. Từ đáy tag đến khung tiêu đề là 10 pt. Xếp dòng giá ngay dưới khung tiêu đề.

## Chữ

| Nội dung | Font SF Pro | Chiều cao dòng |
| --- | --- | --- |
| PRO | 12 pt, wght 760, wdth 132 | 17 pt |
| Unwrap Your Magic | 14 pt, Bold | 20 pt |
| With 1tr/month. Auto-Renewal | 12 pt, Regular | 17 pt |

Giữ dòng giá trên một dòng, màu #EBEBF5 với opacity 60%. Trong bản HTML, nét chữ PRO dịch xuống 1 px để căn giữa tag. Khi dựng native, đối chiếu nét chữ với preview.png ở cùng kích thước.

## Quy ước làm tròn

Bản bàn giao dùng tracking 0, viền 2 pt và chiều cao dòng nguyên. Figma dùng tracking −0,4 px, viền 1,5 px và line height 140%. Vì vậy độ dài chữ và độ phủ viền có sai khác nhỏ. Screenshot tham chiếu triển khai được chụp bằng Chrome trên macOS.

## Thiết bị hiển thị

Hiện trên iPhone thường và trên màn ngoài của iPhone DUO khi gập hoàn toàn. Ẩn trên DUO mở, DUO gập một phần và iPad. Dev lấy trạng thái thiết bị từ host app. HTML dùng tham số device để mô phỏng trạng thái, mặc định là iPhone thường.

## Demo trong Home

Vị trí và chiều rộng của banner phụ thuộc thiết bị, xem thông số bên dưới. Khi không đủ điều kiện, bỏ toàn bộ slot và khoảng cách của nó khỏi layout. Mở review.html để so các thiết bị.

### DUO gập · Home/Main

Theo Figma 25919:4994, màn ngoài 466 × 678 pt có cột nội dung 382 pt và thanh bên phải 84 pt. Banner bắt đầu tại (20, 145), kích thước 342 × 96 pt. Bộ lọc ở y = 89, cao 44 pt. Khoảng cách từ bộ lọc tới banner và từ banner tới panel đều là 12 pt. Panel cao 200 pt. Hai thẻ dưới panel bắt đầu tại y = 469. Mở review.html?device=466x678 để xem.

### iPhone · Home

Figma 25976:4043. Trên iPhone rộng 393 pt, banner ở (16, 191), rộng 361 pt, cao 96 pt. Với các chiều rộng khác giữ lề ngang 16 pt. Bộ lọc nằm dưới banner 16 pt; panel ở y = 354, cao 216 pt. Cuộn để xem hàng thẻ thứ hai.

### Bộ chọn màn demo

Chín kích thước iPhone: 440 × 956, 420 × 912, 430 × 932, 402 × 874, 393 × 852, 390 × 844, 414 × 896, 375 × 812, 375 × 667. DUO chỉ có màn ngoài gập hoàn toàn 466 × 678 pt.

Mở review.html để chọn màn. Tab Dev giữ thiết bị đang xem và hiển thị thông số cùng tài nguyên bàn giao.
