// Dữ liệu đầy đủ cho Báo cáo thành tích & Dashboard Vận hành TMĐT năm 2026
// Nguồn: Bảng số liệu Excel (9 sheet) & Nhật ký công việc năm 2026 (Chi nhánh TP. Hồ Chí Minh)

const ECOM_DATA = {
  meta: {
    title: "Báo cáo thành tích vận hành TMĐT 2026",
    role: "Chuyên viên vận hành thương mại điện tử",
    department: "Phòng ban TMĐT — Chi nhánh TP. Hồ Chí Minh",
    note: "Các số liệu tổng năm và tổng quý được neo theo dữ liệu đầu vào; các bảng chi tiết theo tháng, SKU, kênh và chiến dịch là dữ liệu mô phỏng phục vụ trình bày dashboard."
  },

  annualKpis: [
    {
      id: "revenue",
      name: "Doanh số thương mại điện tử",
      actual: 5600,
      target: 5000,
      unit: "Triệu VNĐ",
      pct: 112.0,
      barScale: 1,
      markerAt: 89.3,
      badge: "Đạt 112,0%",
      status: "ok",
      note: "Vượt 600 triệu VNĐ so với mục tiêu năm; bứt phá mạnh ở Q4 (2.150 triệu VNĐ)."
    },
    {
      id: "newCustomers",
      name: "Khách hàng mới",
      actual: 5200,
      target: 4500,
      unit: "Khách hàng",
      pct: 115.6,
      barScale: 1,
      markerAt: 86.5,
      badge: "Đạt 115,6%",
      status: "ok",
      note: "Tăng trưởng liên tục từ 240 khách (T1) lên 830 khách (T12) nhờ social và Mega Sale."
    },
    {
      id: "fulfillment",
      name: "Tỷ lệ hoàn tất đơn hàng",
      actual: 98.7,
      target: 98.0,
      unit: "% bình quân",
      pct: 100.7,
      barScale: 0.987,
      markerAt: 98.0,
      badge: "Vượt ngưỡng >=98%",
      status: "ok",
      note: "Cải thiện đều từ 98,1% (T1) lên 99,3% (T12) dù sản lượng đơn tăng gấp 3,2 lần."
    },
    {
      id: "campaigns",
      name: "Chiến dịch trọng điểm",
      actual: 12,
      target: 3,
      unit: "Chiến dịch",
      pct: 400.0,
      barScale: 1,
      markerAt: 25.0,
      badge: "12 / 3 KPI",
      status: "ok",
      note: "100% chiến dịch có kế hoạch và báo cáo; 7/12 chiến dịch vượt mục tiêu, ROAS 6,46x đến 7,54x."
    }
  ],

  quarters: {
    ALL: {
      code: "ALL",
      label: "Cả năm 2026",
      months: ["T1","T2","T3","T4","T5","T6","T7","T8","T9","T10","T11","T12"],
      actual: 5600,
      target: 5000,
      pct: 112.0,
      orders: 18900,
      newCustomers: 5200,
      fulfillment: 98.7,
      returnRate: 2.34,
      marketing: 737,
      summary: "Vượt 12,0% mục tiêu doanh số năm, duy trì tỷ lệ hoàn tất đơn 98,7% trên 18.900 đơn hàng và hoàn thiện hệ thống chuẩn hóa 30 SKU."
    },
    Q1: {
      code: "Q1",
      label: "Quý 1 (T1–T3)",
      months: ["T1","T2","T3"],
      actual: 980,
      target: 1000,
      pct: 98.0,
      orders: 3200,
      newCustomers: 850,
      fulfillment: 98.3,
      returnRate: 2.7,
      marketing: 135,
      summary: "Khởi động kế hoạch năm, chuẩn hóa danh mục 30 SKU và bảng theo dõi dữ liệu chung. Tháng 3 đạt 102,6% nhờ chiến dịch 8/3."
    },
    Q2: {
      code: "Q2",
      label: "Quý 2 (T4–T6)",
      months: ["T4","T5","T6"],
      actual: 1150,
      target: 1100,
      pct: 104.5,
      orders: 3850,
      newCustomers: 1020,
      fulfillment: 98.6,
      returnRate: 2.43,
      marketing: 155,
      summary: "Chuyển từ giảm giá rộng sang flash sale theo khung giờ và combo bổ trợ; vượt mục tiêu quý 4,5% với điểm nhấn 6.6 Mid-year Sale."
    },
    Q3: {
      code: "Q3",
      label: "Quý 3 (T7–T9)",
      months: ["T7","T8","T9"],
      actual: 1320,
      target: 1250,
      pct: 105.6,
      orders: 4400,
      newCustomers: 1180,
      fulfillment: 98.9,
      returnRate: 2.23,
      marketing: 172,
      summary: "Tối ưu gian hàng, chuẩn hóa phản hồi Zalo và đào tạo 2 thực tập sinh từ T9; tỷ lệ hoàn tất đơn chạm 99,0%."
    },
    Q4: {
      code: "Q4",
      label: "Quý 4 (T10–T12)",
      months: ["T10","T11","T12"],
      actual: 2150,
      target: 1650,
      pct: 130.3,
      orders: 7450,
      newCustomers: 2150,
      fulfillment: 99.2,
      returnRate: 2.0,
      marketing: 275,
      summary: "Bùng nổ chuỗi Mega Sale 10.10, 11.11, 12.12: đóng góp 38,4% doanh số cả năm, tỷ lệ hoàn/đổi giảm xuống mức thấp nhất 1,9%."
    }
  },

  monthlySales: [
    { code: "T1", month: "Tháng 1", quarter: "Q1", actual: 280, target: 300, pct: 93.3, orders: 900, newCustomers: 240, returningOrders: 660, fulfillment: 98.1, returnRate: 2.8, lateRate: 1.78, aov: 311111, marketing: 42, visits: 85000, cvr: 1.06, title: "Khởi động kế hoạch năm", log: "Rà soát danh mục 30 SKU, thiết lập bảng theo dõi nguồn dữ liệu chung và chạy Tết Khởi Đầu.", opsNote: "Chuẩn hóa checklist đóng gói" },
    { code: "T2", month: "Tháng 2", quarter: "Q1", actual: 310, target: 320, pct: 96.9, orders: 980, newCustomers: 260, returningOrders: 720, fulfillment: 98.3, returnRate: 2.7, lateRate: 1.73, aov: 316327, marketing: 45, visits: 91000, cvr: 1.08, title: "Tối ưu khuyến mãi và phản hồi khách hàng", log: "Thử nghiệm combo theo giá trị giỏ hàng trong Valentine Deal; gom nhóm câu hỏi Zalo lặp lại.", opsNote: "Theo dõi đơn COD" },
    { code: "T3", month: "Tháng 3", quarter: "Q1", actual: 390, target: 380, pct: 102.6, orders: 1320, newCustomers: 350, returningOrders: 970, fulfillment: 98.4, returnRate: 2.6, lateRate: 1.67, aov: 295455, marketing: 48, visits: 105000, cvr: 1.26, title: "Tăng tốc chiến dịch 8/3", log: "Đẩy mạnh nhóm làm đẹp và thời trang cho 8/3; so sánh chuyển đổi theo từng khung giờ flash sale.", opsNote: "Tối ưu phản hồi khiếu nại" },
    { code: "T4", month: "Tháng 4", quarter: "Q2", actual: 350, target: 340, pct: 102.9, orders: 1180, newCustomers: 300, returningOrders: 880, fulfillment: 98.5, returnRate: 2.5, lateRate: 1.61, aov: 296610, marketing: 49, visits: 98000, cvr: 1.20, title: "Điều chỉnh nhịp bán sau Q1", log: "Chuyển sang deal ngắn theo khung giờ, giới hạn số lượng SKU và chuẩn hóa kiểm tra tồn kho trước ưu đãi.", opsNote: "Đối soát giao hàng hàng ngày" },
    { code: "T5", month: "Tháng 5", quarter: "Q2", actual: 370, target: 360, pct: 102.8, orders: 1240, newCustomers: 320, returningOrders: 920, fulfillment: 98.6, returnRate: 2.4, lateRate: 1.61, aov: 298387, marketing: 51, visits: 103000, cvr: 1.20, title: "Đẩy mạnh combo và nội dung sản phẩm", log: "Triển khai 5.5 Mega Deal, nâng cấp mô tả SKU có lượt xem cao và phân loại khách hàng theo hành vi.", opsNote: "Cập nhật cảnh báo tồn kho" },
    { code: "T6", month: "Tháng 6", quarter: "Q2", actual: 430, target: 400, pct: 107.5, orders: 1430, newCustomers: 400, returningOrders: 1030, fulfillment: 98.7, returnRate: 2.4, lateRate: 1.54, aov: 300699, marketing: 55, visits: 118000, cvr: 1.21, title: "Mid-year Sale và báo cáo giữa năm", log: "Kết hợp livestream, voucher cho 6.6 Mid-year Sale; tái phân bổ ngân sách vào combo có chuyển đổi tốt.", opsNote: "Phân ca xử lý đơn" },
    { code: "T7", month: "Tháng 7", quarter: "Q3", actual: 410, target: 390, pct: 105.1, orders: 1370, newCustomers: 360, returningOrders: 1010, fulfillment: 98.8, returnRate: 2.3, lateRate: 1.53, aov: 299270, marketing: 54, visits: 121000, cvr: 1.13, title: "Chuẩn bị mùa cao điểm", log: "Chạy Back to Work cho nhóm công sở và phụ kiện; thử nghiệm chăm sóc khách cũ bằng voucher quay lại.", opsNote: "Kiểm tra SKU bán nhanh" },
    { code: "T8", month: "Tháng 8", quarter: "Q3", actual: 430, target: 400, pct: 107.5, orders: 1430, newCustomers: 380, returningOrders: 1050, fulfillment: 98.9, returnRate: 2.2, lateRate: 1.47, aov: 300699, marketing: 57, visits: 128000, cvr: 1.12, title: "Tối ưu gian hàng và chuẩn bị thực tập sinh", log: "Rà soát gian hàng cho 8.8 Double Day; soạn tài liệu hướng dẫn và thư viện câu trả lời nhanh trên Zalo.", opsNote: "Bổ sung quy trình hoàn/đổi" },
    { code: "T9", month: "Tháng 9", quarter: "Q3", actual: 480, target: 460, pct: 104.3, orders: 1600, newCustomers: 440, returningOrders: 1160, fulfillment: 99.0, returnRate: 2.2, lateRate: 1.38, aov: 300000, marketing: 61, visits: 139000, cvr: 1.15, title: "Đào tạo và tăng trưởng Q3", log: "Đào tạo 2 thực tập sinh đăng sản phẩm và theo dõi đơn theo checklist; chạy 9.9 Mega Sale.", opsNote: "Đào tạo thực tập sinh theo dõi đơn" },
    { code: "T10", month: "Tháng 10", quarter: "Q4", actual: 620, target: 500, pct: 124.0, orders: 2050, newCustomers: 600, returningOrders: 1450, fulfillment: 99.1, returnRate: 2.1, lateRate: 1.37, aov: 302439, marketing: 78, visits: 175000, cvr: 1.17, title: "Chuẩn bị chuỗi Mega Sale", log: "Phân nhóm SKU chủ lực cho 10.10 Super Brand, dự báo tồn kho an toàn và tối ưu chi phí theo kênh.", opsNote: "Tăng ca chuẩn bị Mega Sale" },
    { code: "T11", month: "Tháng 11", quarter: "Q4", actual: 730, target: 550, pct: 132.7, orders: 2500, newCustomers: 720, returningOrders: 1780, fulfillment: 99.2, returnRate: 2.0, lateRate: 1.28, aov: 292000, marketing: 92, visits: 220000, cvr: 1.14, title: "Mega Sale 11.11", log: "Kiểm soát tồn kho sát giờ sale, xử lý 2.500 đơn hàng vẫn giữ tỷ lệ hoàn tất 99,2%.", opsNote: "Rà soát tồn kho trước giờ sale" },
    { code: "T12", month: "Tháng 12", quarter: "Q4", actual: 800, target: 600, pct: 133.3, orders: 2900, newCustomers: 830, returningOrders: 2070, fulfillment: 99.3, returnRate: 1.9, lateRate: 1.24, aov: 275862, marketing: 105, visits: 265000, cvr: 1.09, title: "12.12 và tổng kết năm", log: "Bùng nổ 12.12 Year End Sale đạt 800 triệu VNĐ; hoàn thiện bộ quy trình vận hành và báo cáo tổng kết.", opsNote: "Đối soát sau chiến dịch" }
  ],

  projects: [
    {
      id: "DA01",
      code: "Dự án 01",
      title: "Tối ưu lịch flash sale và combo sản phẩm",
      headlineMetric: "Q3 đạt 1.320 triệu — Q4 đạt 2.150 triệu VNĐ",
      problem: "Các chương trình khuyến mãi đầu năm và giữa năm có nhiều khung giờ thu hút lượt xem nhưng chưa tạo đủ đơn hàng như kỳ vọng.",
      action: "Thử nghiệm deal ngắn theo từng khung giờ, giới hạn số lượng ưu đãi theo nhóm SKU chủ lực, xây dựng combo bổ trợ và theo dõi tỷ lệ chuyển đổi sau từng khung.",
      result: "Hiệu quả bán hàng cải thiện rõ rệt từ Q3 (105,6% mục tiêu) và bứt phá mạnh ở Q4 (130,3% mục tiêu), đưa doanh số năm lên 5.600 triệu VNĐ.",
      metrics: ["Q3: 1.320 triệu VNĐ", "Q4: 2.150 triệu VNĐ", "12 chiến dịch trọng điểm", "ROAS bình quân 7,0x"]
    },
    {
      id: "DA02",
      code: "Dự án 02",
      title: "Chuẩn hóa phản hồi khách hàng trên Zalo",
      headlineMetric: "Giảm thao tác lặp, thống nhất giọng điệu tư vấn",
      problem: "Các câu hỏi về phí vận chuyển, giao hàng, COD, tồn kho và đổi trả lặp lại liên tục khiến nhóm phải gõ lại thủ công và dễ lệch thông tin.",
      action: "Phân loại các nhóm tình huống phổ biến, biên soạn thư viện mẫu trả lời nhanh và bổ sung quy tắc chuyển cấp cho các ca khiếu nại phức tạp.",
      result: "Rút ngắn thời gian phản hồi, giữ trải nghiệm tư vấn đồng nhất và giúp thực tập sinh mới tiếp nhận công việc nhanh chóng.",
      metrics: ["Tỷ lệ hoàn/đổi giảm 2,8% xuống 1,9%", "Tỷ lệ giao trễ giảm 1,78% xuống 1,24%", "Bộ mẫu phản hồi chuẩn hóa"]
    },
    {
      id: "DA03",
      code: "Dự án 03",
      title: "Hướng dẫn và đào tạo hai thực tập sinh vận hành",
      headlineMetric: "800 đầu việc hoàn thành 100% trong mùa cao điểm",
      problem: "Khối lượng đăng sản phẩm, kiểm tra hình ảnh và theo dõi trạng thái đơn tăng mạnh từ Q3 cần nhân sự hỗ trợ đáng tin cậy.",
      action: "Chia quy trình thành checklist cụ thể kèm ví dụ mẫu cho tiêu đề, ảnh đại diện, thuộc tính bắt buộc; giao việc theo mức độ và kiểm tra nghiệm thu.",
      result: "Hai thực tập sinh vận hành độc lập từ T9: TT01 hoàn tất 420 đầu việc đăng/kiểm tra SKU, TT02 hoàn tất 380 đầu việc theo dõi đơn hàng.",
      metrics: ["TT01: 420 / 420 đầu việc (100%)", "TT02: 380 / 380 đầu việc (100%)", "Giảm tải mùa Mega Sale Q4"]
    },
    {
      id: "DA04",
      code: "Dự án 04",
      title: "Kiểm soát tồn kho trong chuỗi Mega Sale",
      headlineMetric: "99,2% – 99,3% tỷ lệ hoàn tất đơn dịp 11.11 & 12.12",
      problem: "Lượng đơn tăng đột biến lên 2.500–2.900 đơn/tháng dễ gây lệch tồn kho thực tế so với nội dung quảng bá và phát sinh bán vượt tồn.",
      action: "Rà soát SKU chủ lực trước giờ sale, cập nhật số lượng khả dụng theo ca, gắn cảnh báo sắp hết hàng và phối hợp tạm điều chỉnh nội dung quảng bá.",
      result: "Hỗ trợ kho xử lý mượt cao điểm cuối năm, hạn chế tối đa tình trạng hủy đơn do hết hàng và giữ KPI hoàn tất vượt ngưỡng 98% mọi tháng.",
      metrics: ["30 SKU theo dõi sát", "2 SKU gắn cảnh báo tồn kho", "T11: 99,2% hoàn tất", "T12: 99,3% hoàn tất"]
    },
    {
      id: "DA05",
      code: "Dự án 05",
      title: "Chuẩn hóa báo cáo dữ liệu vận hành tập trung",
      headlineMetric: "9 bảng dữ liệu đồng bộ phục vụ dashboard HTML",
      problem: "Dữ liệu doanh số, đơn hàng, khách mới, kênh bán và chiến dịch trước đây nằm rời rạc ở nhiều bảng, khó đối chiếu khi ra quyết định.",
      action: "Thống nhất tên trường, kỳ báo cáo, định nghĩa chỉ số (tách biệt tỷ lệ hoàn tất đơn với tỷ lệ đạt doanh số) và chuẩn hóa cấu trúc 9 sheet nguồn.",
      result: "Tạo nền tảng dữ liệu minh bạch phục vụ theo dõi theo tháng, quý, kênh, SKU, chiến dịch và trình bày báo cáo tổng kết trực quan.",
      metrics: ["9 sheet chuẩn hóa", "12 kỳ báo cáo đồng nhất", "5 kênh & 30 SKU liên kết"]
    }
  ],

  channels: [
    { name: "Sàn TMĐT A", type: "Sàn thương mại", revenue: 2128, orders: 7560, newCustomers: 1631, share: 38, fulfillment: 98.8, returnRate: 2.4, cvr: 3.1, note: "Duy trì và tối ưu chuyển đổi" },
    { name: "Sàn TMĐT B", type: "Sàn thương mại", revenue: 1512, orders: 5292, newCustomers: 1274, share: 27, fulfillment: 98.5, returnRate: 2.8, cvr: 2.8, note: "Duy trì và tối ưu chuyển đổi" },
    { name: "Website chính thức", type: "Kênh sở hữu", revenue: 784, orders: 2268, newCustomers: 714, share: 14, fulfillment: 99.3, returnRate: 1.8, cvr: 2.2, note: "Tỷ lệ hoàn tất cao nhất, hoàn/đổi thấp nhất" },
    { name: "TikTok Shop", type: "Thương mại xã hội", revenue: 672, orders: 2268, newCustomers: 1071, share: 12, fulfillment: 99.1, returnRate: 2.1, cvr: 4.2, note: "Chuyển đổi cao nhất (4,2%), tăng tốc nội dung" },
    { name: "Facebook / Instagram", type: "Thương mại xã hội", revenue: 504, orders: 1512, newCustomers: 510, share: 9, fulfillment: 98.9, returnRate: 2.6, cvr: 3.6, note: "Tăng cường tối ưu nội dung tư vấn" }
  ],

  campaigns: [
    { id: "CP01", name: "Tết Khởi Đầu", month: "T1", activity: "Combo quà tặng và ưu đãi đầu năm", revenue: 129, cost: 18, orders: 425, roas: 7.17, cvr: 2.1, status: "Đạt" },
    { id: "CP02", name: "Valentine Deal", month: "T2", activity: "Gói quà đôi và nội dung gợi ý quà tặng", revenue: 142, cost: 20, orders: 468, roas: 7.10, cvr: 2.2, status: "Đạt" },
    { id: "CP03", name: "8/3 – Women’s Day", month: "T3", activity: "Ưu đãi sản phẩm làm đẹp và thời trang", revenue: 181, cost: 24, orders: 596, roas: 7.54, cvr: 2.4, status: "Vượt" },
    { id: "CP04", name: "4.4 Siêu Sale", month: "T4", activity: "Flash sale theo khung giờ", revenue: 155, cost: 22, orders: 511, roas: 7.05, cvr: 2.3, status: "Đạt" },
    { id: "CP05", name: "5.5 Mega Deal", month: "T5", activity: "Combo sản phẩm và voucher đơn hàng", revenue: 168, cost: 24, orders: 553, roas: 7.00, cvr: 2.5, status: "Đạt" },
    { id: "CP06", name: "6.6 Mid-year Sale", month: "T6", activity: "Livestream và mã giảm giá", revenue: 181, cost: 28, orders: 596, roas: 6.46, cvr: 2.6, status: "Vượt" },
    { id: "CP07", name: "Back to Work", month: "T7", activity: "Sản phẩm công sở và phụ kiện", revenue: 168, cost: 25, orders: 553, roas: 6.72, cvr: 2.5, status: "Đạt" },
    { id: "CP08", name: "8.8 Double Day", month: "T8", activity: "Tối ưu gian hàng và quảng cáo", revenue: 181, cost: 27, orders: 596, roas: 6.70, cvr: 2.6, status: "Vượt" },
    { id: "CP09", name: "9.9 Mega Sale", month: "T9", activity: "Đẩy combo và chăm sóc khách cũ", revenue: 207, cost: 31, orders: 682, roas: 6.68, cvr: 2.8, status: "Vượt" },
    { id: "CP10", name: "10.10 Super Brand", month: "T10", activity: "Tăng ngân sách cho SKU chủ lực", revenue: 258, cost: 38, orders: 850, roas: 6.79, cvr: 3.0, status: "Vượt" },
    { id: "CP11", name: "11.11 Mega Sale", month: "T11", activity: "Flash sale, livestream, kiểm soát tồn kho", revenue: 362, cost: 48, orders: 1192, roas: 7.54, cvr: 3.2, status: "Vượt" },
    { id: "CP12", name: "12.12 Year End Sale", month: "T12", activity: "Combo cuối năm và remarketing", revenue: 388, cost: 55, orders: 1278, roas: 7.05, cvr: 3.4, status: "Vượt" }
  ],

  products: [
    { sku: "SKU030", name: "Set quà tặng cuối năm", category: "Quà tặng", group: "Combo", revenue: 231, orders: 780, newCustomers: 215, share: 4.12, returnRate: 3.75, status: "Đang kinh doanh" },
    { sku: "SKU028", name: "Ốp lưng điện thoại", category: "Điện tử", group: "Phụ kiện", revenue: 222, orders: 749, newCustomers: 206, share: 3.96, returnRate: 3.25, status: "Đang kinh doanh" },
    { sku: "SKU011", name: "Tai nghe Bluetooth", category: "Điện tử", group: "Âm thanh", revenue: 218, orders: 736, newCustomers: 202, share: 3.89, returnRate: 3.50, status: "Đang kinh doanh" },
    { sku: "SKU021", name: "Son tint", category: "Làm đẹp", group: "Trang điểm", revenue: 215, orders: 726, newCustomers: 200, share: 3.84, returnRate: 3.00, status: "Đang kinh doanh" },
    { sku: "SKU019", name: "Kem dưỡng ẩm", category: "Làm đẹp", group: "Chăm sóc da", revenue: 211, orders: 712, newCustomers: 196, share: 3.77, returnRate: 2.50, status: "Đang kinh doanh" },
    { sku: "SKU008", name: "Túi đeo chéo mini", category: "Phụ kiện", group: "Túi", revenue: 207, orders: 699, newCustomers: 192, share: 3.70, returnRate: 2.75, status: "Đang kinh doanh" },
    { sku: "SKU022", name: "Kem chống nắng", category: "Làm đẹp", group: "Chăm sóc da", revenue: 207, orders: 699, newCustomers: 192, share: 3.70, returnRate: 3.25, status: "Đang kinh doanh" },
    { sku: "SKU015", name: "Bình giữ nhiệt 500ml", category: "Gia dụng", group: "Đồ uống", revenue: 204, orders: 688, newCustomers: 189, share: 3.64, returnRate: 3.00, status: "Đang kinh doanh" },
    { sku: "SKU002", name: "Áo sơ mi công sở", category: "Thời trang", group: "Áo", revenue: 200, orders: 675, newCustomers: 186, share: 3.57, returnRate: 2.75, status: "Đang kinh doanh" },
    { sku: "SKU027", name: "Balo laptop", category: "Phụ kiện", group: "Balo", revenue: 198, orders: 668, newCustomers: 184, share: 3.54, returnRate: 3.00, status: "Đang kinh doanh" },
    { sku: "SKU020", name: "Sữa rửa mặt dịu nhẹ", category: "Làm đẹp", group: "Chăm sóc da", revenue: 196, orders: 661, newCustomers: 182, share: 3.50, returnRate: 2.75, status: "Đang kinh doanh" },
    { sku: "SKU003", name: "Quần jean nữ", category: "Thời trang", group: "Quần", revenue: 194, orders: 655, newCustomers: 180, share: 3.46, returnRate: 3.00, status: "Đang kinh doanh" },
    { sku: "SKU013", name: "Giá đỡ điện thoại", category: "Điện tử", group: "Phụ kiện", revenue: 193, orders: 651, newCustomers: 179, share: 3.45, returnRate: 2.50, status: "Đang kinh doanh" },
    { sku: "SKU005", name: "Váy midi", category: "Thời trang", group: "Váy", revenue: 189, orders: 638, newCustomers: 176, share: 3.38, returnRate: 3.50, status: "Đang kinh doanh" },
    { sku: "SKU001", name: "Áo thun basic cotton", category: "Thời trang", group: "Áo", revenue: 185, orders: 624, newCustomers: 172, share: 3.30, returnRate: 2.50, status: "Đang kinh doanh" },
    { sku: "SKU017", name: "Máy xay mini", category: "Gia dụng", group: "Nhà bếp", revenue: 181, orders: 611, newCustomers: 168, share: 3.23, returnRate: 3.50, status: "Đang kinh doanh" },
    { sku: "SKU029", name: "Đồng hồ điện tử", category: "Điện tử", group: "Thiết bị đeo", revenue: 180, orders: 607, newCustomers: 167, share: 3.21, returnRate: 3.50, status: "Đang kinh doanh" },
    { sku: "SKU012", name: "Loa Bluetooth mini", category: "Điện tử", group: "Âm thanh", revenue: 178, orders: 601, newCustomers: 165, share: 3.18, returnRate: 3.75, status: "Đang kinh doanh" },
    { sku: "SKU007", name: "Túi tote canvas", category: "Phụ kiện", group: "Túi", revenue: 176, orders: 594, newCustomers: 163, share: 3.14, returnRate: 2.50, status: "Đang kinh doanh" },
    { sku: "SKU014", name: "Đèn bàn LED", category: "Gia dụng", group: "Chiếu sáng", revenue: 174, orders: 587, newCustomers: 162, share: 3.11, returnRate: 2.75, status: "Đang kinh doanh" },
    { sku: "SKU023", name: "Dầu gội phục hồi", category: "Làm đẹp", group: "Chăm sóc tóc", revenue: 172, orders: 580, newCustomers: 160, share: 3.07, returnRate: 3.50, status: "Đang kinh doanh" },
    { sku: "SKU004", name: "Quần jogger nam", category: "Thời trang", group: "Quần", revenue: 170, orders: 574, newCustomers: 158, share: 3.04, returnRate: 3.25, status: "Đang kinh doanh" },
    { sku: "SKU026", name: "Bình nước thể thao", category: "Thể thao", group: "Thể lực", revenue: 170, orders: 574, newCustomers: 158, share: 3.04, returnRate: 2.75, status: "Đang kinh doanh" },
    { sku: "SKU018", name: "Ga trải giường", category: "Gia dụng", group: "Phòng ngủ", revenue: 168, orders: 567, newCustomers: 156, share: 3.00, returnRate: 3.75, status: "Đang kinh doanh" },
    { sku: "SKU006", name: "Áo khoác chống nắng", category: "Thời trang", group: "Áo khoác", revenue: 167, orders: 564, newCustomers: 155, share: 2.98, returnRate: 3.75, status: "Theo dõi tồn kho" },
    { sku: "SKU024", name: "Bộ cọ trang điểm", category: "Làm đẹp", group: "Trang điểm", revenue: 165, orders: 557, newCustomers: 153, share: 2.95, returnRate: 3.75, status: "Đang kinh doanh" },
    { sku: "SKU009", name: "Ví nữ dáng dài", category: "Phụ kiện", group: "Ví", revenue: 163, orders: 550, newCustomers: 151, share: 2.91, returnRate: 3.00, status: "Đang kinh doanh" },
    { sku: "SKU016", name: "Hộp đựng thực phẩm", category: "Gia dụng", group: "Nhà bếp", revenue: 159, orders: 537, newCustomers: 148, share: 2.84, returnRate: 3.25, status: "Đang kinh doanh" },
    { sku: "SKU025", name: "Thảm yoga", category: "Thể thao", group: "Thể lực", revenue: 155, orders: 523, newCustomers: 144, share: 2.77, returnRate: 2.50, status: "Đang kinh doanh" },
    { sku: "SKU010", name: "Thắt lưng da PU", category: "Phụ kiện", group: "Phụ kiện", revenue: 152, orders: 513, newCustomers: 141, share: 2.71, returnRate: 3.25, status: "Theo dõi tồn kho" }
  ],

  team: [
    { id: "NV01", role: "Trưởng nhóm vận hành", scope: "Quản lý mục tiêu, phân bổ nguồn lực, duyệt kế hoạch", plan: 12, done: 12, rate: "100%", highlight: "Điều phối 12 chiến dịch và tổng hợp KPI", rating: "Hoàn thành" },
    { id: "NV02", role: "Chuyên viên vận hành", scope: "Quản lý SKU, nội dung sản phẩm, tồn kho, đơn hàng", plan: 30, done: 30, rate: "100%", highlight: "Theo dõi 30 SKU và chuẩn hóa checklist", rating: "Hoàn thành" },
    { id: "NV03", role: "Chuyên viên marketing", scope: "Lịch khuyến mãi, quảng cáo, báo cáo chiến dịch", plan: 12, done: 12, rate: "100%", highlight: "Phối hợp triển khai 12 chiến dịch", rating: "Hoàn thành" },
    { id: "TT01", role: "Thực tập sinh vận hành 1", scope: "Đăng sản phẩm, kiểm tra thông tin và hình ảnh", plan: 420, done: 420, rate: "100%", highlight: "Được hướng dẫn quy trình đăng sản phẩm", rating: "Đạt yêu cầu" },
    { id: "TT02", role: "Thực tập sinh vận hành 2", scope: "Theo dõi trạng thái đơn, tổng hợp lỗi giao hàng", plan: 380, done: 380, rate: "100%", highlight: "Hỗ trợ theo dõi đơn và cập nhật bảng theo dõi", rating: "Đạt yêu cầu" }
  ],

  roadmap2027: [
    { num: "01", title: "Livestream bán hàng định kỳ", desc: "Xây dựng lịch livestream cố định; thử nghiệm kịch bản, ưu đãi và theo dõi tỷ lệ nhấp đến đơn hàng." },
    { num: "02", title: "Tự động hóa báo cáo vận hành", desc: "Chuẩn hóa file nguồn, công thức đối soát và cảnh báo bất thường tự động theo ngày, tuần, tháng." },
    { num: "03", title: "Tăng tỷ lệ khách hàng quay lại", desc: "Phân nhóm theo lịch sử mua và danh mục quan tâm; triển khai chăm sóc sau mua cùng ưu đãi quay lại." },
    { num: "04", title: "Nâng cao quản trị tồn kho", desc: "Thiết lập mức tồn kho tối thiểu cho SKU chủ lực, lịch rà soát trước chiến dịch và quy trình ứng phó đột biến." },
    { num: "05", title: "Phát triển năng lực phân tích", desc: "Đánh giá sâu theo kênh, SKU và chiến dịch; trình bày nhận định gắn đề xuất hành động cụ thể." }
  ]
};
