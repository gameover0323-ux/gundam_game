// Vietnamese glossary; titles are the exact Japanese page keys in js_spec_tutorial_controller.js.
const pages = new Map([
  [
    "行動権",
    {
      "title": "Lượt hành động",
      "body": "Con số ở mục Hành động giữa màn hình chiến đấu (hoặc hành động chung trong đội hợp nhất). Có lượt hành động thì có thể quay ô. Thông thường nhận 1 lượt hành động khi bắt đầu lượt."
    }
  ],
  [
    "ターン",
    {
      "title": "Lượt",
      "body": "Số phía trên lượt hành động là số lượt đã qua. Người chơi A và B hành động tạo thành một lượt. Hiệu lực một lượt thường kéo dài từ lượt của A đến lượt tiếp theo của A."
    }
  ],
  [
    "スロット行動",
    {
      "title": "Hành động ô",
      "body": "Hành động cơ bản được gán vào các ô 1–6 của mỗi máy. Chạm tên vũ khí để xem thông số chi tiết. Hãy kiểm tra thuộc tính và hiệu ứng phụ của vũ khí khi đấu."
    }
  ],
  [
    "シミュレーション",
    {
      "title": "Mô phỏng",
      "body": "Xem kết quả nếu quay ô ngay lúc này. Về cơ bản là cầu may; hãy dùng để điều chỉnh số ngẫu nhiên."
    }
  ],
  [
    "HP",
    {
      "title": "HP",
      "body": "Độ bền của mỗi máy. Không thể hồi vượt giới hạn. Trong 2 đấu 2, đội hợp nhất có thể gộp HP. Khi HP về 0, máy bị hạ và thua."
    }
  ],
  [
    "回避",
    {
      "title": "Né",
      "body": "Dưới HP có dạng ○/△: ○ là số lượt né hiện có, △ là giới hạn tích trữ. Màu đỏ là giới hạn đỏ, màu vàng là giới hạn vàng. Phần vượt giới hạn bị cắt khi kết thúc lượt. Nếu biến hình hoặc kỹ năng tạm thời tăng giới hạn, giới hạn đỏ được giữ lại (xem mục Giới hạn đỏ). Trong QTE, tiêu hao 1 lượt né để vô hiệu đòn đánh. Không thể né thông thường đòn có thuộc tính không thể né."
    }
  ],
  [
    "赤上限",
    {
      "title": "Giới hạn đỏ",
      "body": "Khi biến hình sang dạng có giới hạn né thấp hơn số né hiện có, số né được giữ tạm thời. Giới hạn bằng số né hiện có và giảm theo khi tiêu hao. Có thể tích nhiều lượt né ở một dạng rồi chuyển sang dạng có giới hạn thấp."
    }
  ],
  [
    "金上限",
    {
      "title": "Giới hạn vàng",
      "body": "Khi lượt né vượt giới hạn đỏ và đạt 25, chữ chuyển sang màu vàng. Đây là giới hạn cứng, phần vượt bị cắt ngay. Trong đội hợp nhất 2 đấu 2, hai giới hạn cộng lại thành tối đa 50."
    }
  ],
  [
    "会心",
    {
      "title": "Chí mạng",
      "body": "Tỷ lệ ban đầu là 5%. Theo mô tả gốc, khi chọn nhận đòn, nếu chí mạng kích hoạt thì sát thương gấp đôi. Tiêu hao 1 lượt né để tăng tỷ lệ chí mạng 4 điểm phần trăm trong 3 lượt bằng cách chạm nút tỷ lệ chí mạng. Hãy tận dụng lượt né dư sẽ bị cắt."
    }
  ],
  [
    "特殊行動",
    {
      "title": "Hành động đặc biệt",
      "body": "Cách hành động riêng của mỗi máy ngoài quay ô. Đọc mô tả và sử dụng thành thạo để có chiến thuật thay vì chỉ dựa vào may mắn. Muốn thắng máy mạnh hơn, cần dùng đúng lúc."
    }
  ],
  [
    "EXスロット",
    {
      "title": "Ô EX",
      "body": "Ô thay thế ô thường khi dùng hành động đặc biệt hoặc đạt điều kiện. Khi đủ điều kiện, ô chuyển đỏ và hiệu năng thay đổi rõ rệt. Điều kiện tùy từng máy."
    }
  ],
  [
    "QTE",
    {
      "title": "QTE",
      "body": "Các nút thao tác khi có đòn tấn công. Có nhận đòn, né và đôi khi hành động đặc biệt. Trong đội phân tán 2 đấu 2 còn có đỡ đòn hộ. Xem từng mục để biết thêm."
    }
  ],
  [
    "被弾",
    {
      "title": "Nhận đòn",
      "body": "Sát thương trừ vào HP. Né có thể vô hiệu đòn; nếu nhận đòn thì chịu sát thương trừ khi có kỹ năng hay đặc tính bảo vệ. Khi không có khiên hoặc kỹ năng giảm sát thương, có thể phải nhận đòn. Hãy giữ lượt né cho đòn nguy hiểm."
    }
  ],
  [
    "攻撃属性",
    {
      "title": "Thuộc tính tấn công",
      "body": "Thuộc tính riêng của từng đòn, liên quan đến nhận đòn và né. Hiển thị trong QTE dưới dạng [ký hiệu]. Thuộc tính được thêm bởi kỹ năng hiển thị màu cam. Xem các mục tiếp theo."
    }
  ],
  [
    "[射]",
    {
      "title": "[射] Tầm xa",
      "body": "Thuộc tính tầm xa. Kích hoạt các phản đòn đối phó tấn công tầm xa."
    }
  ],
  [
    "[格]",
    {
      "title": "[格] Cận chiến",
      "body": "Thuộc tính cận chiến. Kích hoạt các phản đòn đối phó cận chiến."
    }
  ],
  [
    "[必]",
    {
      "title": "[必] Không thể né",
      "body": "Đòn không thể né bằng lượt né thông thường."
    }
  ],
  [
    "[不]",
    {
      "title": "[不] Không thể giảm sát thương",
      "body": "Về cơ bản không thể giảm sát thương của đòn này."
    }
  ],
  [
    "[ビ]",
    {
      "title": "[ビ] Beam",
      "body": "Thuộc tính beam. Có thể bị tác động bởi lớp phủ chống beam hoặc I-Field."
    }
  ],
  [
    "2on2：分散型",
    {
      "title": "2 đấu 2: Đội phân tán",
      "body": "Một kiểu đội 2 đấu 2. Dùng riêng máy trọng tâm và máy đồng đội. Máy trọng tâm có chữ đỏ và nhận toàn bộ QTE. Có thể chọn đỡ đòn hộ. Cũng có thể dùng khiêu khích, quyết đấu và phá thế trận; rất quan trọng khi muốn hạ từng máy."
    }
  ],
  [
    "2on2：統合型",
    {
      "title": "2 đấu 2: Đội hợp nhất",
      "body": "Gộp HP, lượt né và lượt hành động, coi hai máy như một. Hành động bổ sung có lợi cho cả đồng đội, có thể dùng lượt né của đồng đội và chia sẻ HP tiêu hao. Bền và hỏa lực cao. Tuy nhiên không thể đối phó khiêu khích, quyết đấu và phá thế trận theo kiểu này; hãy dùng chúng để phá đội hợp nhất."
    }
  ],
  [
    "2on2：フォーカス",
    {
      "title": "2 đấu 2: Trọng tâm",
      "body": "Máy trọng tâm nhận QTE. Đội hợp nhất cũng có thể chỉ định máy chịu đòn chính. Máy trọng tâm có chữ đỏ, đồng đội chữ trắng; đội hợp nhất cả hai đều đỏ. Khi đặt trọng tâm, kỹ năng phòng thủ của máy đó được dùng khi nhận đòn hoặc né."
    }
  ],
  [
    "2on2：援護防御",
    {
      "title": "2 đấu 2: Đỡ đòn hộ",
      "body": "Dùng trong đội phân tán. Tiêu hao 1 lượt né của đồng đội để giảm một nửa sát thương của đòn đó. Đồng đội nhận đòn đơn thay máy trọng tâm. Cũng giảm một nửa sát thương trong khiêu khích hoặc quyết đấu."
    }
  ],
  [
    "2on2：挑発",
    {
      "title": "2 đấu 2: Khiêu khích",
      "body": "Chỉ dùng trong đội phân tán. Chỉ định máy trọng tâm của đối thủ, chữ của máy đó chuyển xanh lam. Nếu đối thủ không chọn máy đó làm trọng tâm và chuyển sang phân tán thì nhận sát thương gấp 1,5 lần. Vẫn có thể chiến đấu không tuân theo. Hiệu lực 5 lượt, đồng thời mở quyết đấu."
    }
  ],
  [
    "2on2：決戦",
    {
      "title": "2 đấu 2: Quyết đấu",
      "body": "Chỉ dùng trong đội phân tán. Chọn máy quyết đấu của mình và khóa máy trọng tâm hiện tại của đối thủ. Cả hai máy bị khóa; sát thương vào máy trọng tâm của hai bên gấp đôi trong 5 lượt. Chữ chuyển hồng và có thể dùng phá thế trận."
    }
  ],
  [
    "2on2：打破",
    {
      "title": "2 đấu 2: Phá thế trận",
      "body": "Chỉ dùng trong đội phân tán. Hai máy quyết đấu cược số từ 0 đến 10, mô phỏng số lượt đã chọn. Bên gây tổng sát thương cao hơn thắng; giữ lại cường hóa và lượt né thu được. Hồi HP trừ vào tổng sát thương đối phương. Bên thắng nhận lượt hành động thưởng, càng nhiều cược càng nhiều thưởng. Sau đó hủy quyết đấu và có 5 lượt hồi chiêu. Rất thú vị, hãy thử!"
    }
  ],
  [
    "オンライン対戦",
    {
      "title": "Đấu trực tuyến",
      "body": "Hộp văn bản ở đầu màn hình là chat, hiện phía trên nhật ký chiến đấu và bị ghi đè khi gửi tin mới. Hòa bình nếu được chấp nhận sẽ hủy trận đấu; đầu hàng là thua vô điều kiện. Mất kết nối ngoài ý muốn cũng tính là đầu hàng. Đối thủ từng gặp được lưu trong thẻ người chơi."
    }
  ]
]);
const labels = new Map([["もっとくわしくコラム","Tìm hiểu thêm"],["用語","Thuật ngữ"],["用語説明","Giải thích thuật ngữ"],["閉じる","Đóng"],["前へ","Trước"],["次へ","Tiếp"]]);
export function getGlossaryPageVi(title) { return pages.get(title) || null; }
export function glossaryLabelVi(text) { return labels.get(text) || text; }
