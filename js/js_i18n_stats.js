// Display-only labels for account, statistics and matchmaking.
const labels = new Map([
  ["設定","Cài đặt"],
  ["プレイヤー設定","Cài đặt người chơi"],
  ["用語辞典","Từ điển thuật ngữ"],
  ["用語辞典：ON","Từ điển thuật ngữ: BẬT"],
  ["用語辞典：OFF","Từ điển thuật ngữ: TẮT"],
  ["パスワード変更","Đổi mật khẩu"],
  ["ログイン中のみ設定できます","Bạn cần đăng nhập để thay đổi cài đặt."],
  ["ログイン中のみ変更できます","Bạn cần đăng nhập để thay đổi mật khẩu."],
  ["現在のパスワードを入力してください","Vui lòng nhập mật khẩu hiện tại."],
  ["パスワードは半角英数字のみです","Mật khẩu chỉ được chứa chữ cái Latin không dấu (A–Z, a–z) và chữ số (0–9)."],
  ["現在のパスワードが違います","Mật khẩu hiện tại không đúng."],
  ["新しいパスワードを入力してください","Vui lòng nhập mật khẩu mới."],
  ["新しいパスワードは半角英数字のみです","Mật khẩu mới chỉ được chứa chữ cái Latin không dấu (A–Z, a–z) và chữ số (0–9)."],
  ["確認のため、新しいパスワードをもう一度入力してください","Vui lòng nhập lại mật khẩu mới để xác nhận."],
  ["新しいパスワードが一致しません","Mật khẩu mới không khớp."],
  ["パスワード変更に失敗しました","Không thể đổi mật khẩu."],
  ["パスワードを変更しました","Đã đổi mật khẩu."],
  ["プレイヤーIDを入力してください","Vui lòng nhập ID người chơi."],
  ["パスワードを入力してください","Vui lòng nhập mật khẩu."],
  ["ログインに失敗しました","Đăng nhập thất bại."],
  ["ログインしました","Đã đăng nhập."],
  ["登録するプレイヤーIDを半角英数字で入力してください","Vui lòng nhập ID muốn đăng ký, chỉ dùng chữ cái Latin không dấu (A–Z, a–z) và chữ số (0–9)."],
  ["設定するパスワードを半角英数字で入力してください","Vui lòng đặt mật khẩu, chỉ dùng chữ cái Latin không dấu (A–Z, a–z) và chữ số (0–9)."],
  ["プレイヤー名を入力してください","Vui lòng nhập tên người chơi."],
  ["登録に失敗しました","Đăng ký thất bại."],
  ["プレイヤー登録しました","Đã đăng ký tài khoản người chơi."],
  ["ログアウトしました","Đã đăng xuất."],
  ["IDとパスワードは半角英数字のみです","ID và mật khẩu chỉ được chứa chữ cái Latin không dấu (A–Z, a–z) và chữ số (0–9)."],
  ["未登録IDです","ID này chưa được đăng ký."],
  ["パスワードが違います","Mật khẩu không đúng."],
  ["登録が確認されました。ログインしてください。","ID này đã được đăng ký. Vui lòng đăng nhập."],
  ["アカウントリスト閲覧権限がありません","Bạn không có quyền xem danh sách tài khoản."],
  ["ストーリーモード","Chế độ cốt truyện"],
  [
    "戦績確認",
    "Thành tích"
  ],
  [
    "閉じる",
    "Đóng"
  ],
  [
    "プレイヤーカード",
    "Thẻ người chơi"
  ],
  [
    "ゲスト参戦中",
    "Đang chơi với tư cách khách"
  ],
  [
    "戦績は保存されません",
    "Thành tích sẽ không được lưu"
  ],
  [
    "ログイン",
    "Đăng nhập"
  ],
  [
    "新規登録",
    "Đăng ký"
  ],
  [
    "ログアウト",
    "Đăng xuất"
  ],
  [
    "記録なし",
    "Chưa có dữ liệu"
  ],
  [
    "勝率",
    "Tỷ lệ thắng"
  ],
  [
    "撃破",
    "Tiêu diệt"
  ],
  [
    "使用回数",
    "Số lần sử dụng"
  ],
  [
    "総合",
    "Tổng cộng"
  ],
  [
    "オフライン",
    "Ngoại tuyến"
  ],
  [
    "オンライン",
    "Trực tuyến"
  ],
  [
    "CPU個別戦績",
    "Thành tích theo từng CPU"
  ],
  [
    "オフライン対プレイアブル戦績",
    "Thành tích đối đầu máy chơi được (ngoại tuyến)"
  ],
  [
    "オンライン対プレイヤーID戦績",
    "Thành tích đối đầu theo ID người chơi (trực tuyến)"
  ],
  [
    "2v2戦績",
    "Thành tích 2 đấu 2"
  ],
  [
    "通常2v2",
    "2 đấu 2 ngoại tuyến"
  ],
  [
    "CPU2v2",
    "2 đấu CPU"
  ],
  [
    "オンライン2v2",
    "2 đấu 2 online"
  ],
  [
    "機体別使用戦績",
    "Thành tích theo từng máy"
  ],
  [
    "まだ戦績がありません",
    "Chưa có thành tích"
  ],
  [
    "総合CPU撃破数",
    "Tổng số CPU đã hạ"
  ],
  [
    "総合プレイアブル撃破数",
    "Tổng số máy chơi được đã hạ"
  ],
  [
    "総合ボス撃破数",
    "Tổng số Boss đã hạ"
  ],
  [
    "総合オンライン撃破数",
    "Tổng số đối thủ online đã hạ"
  ],
  [
    "出会ったプレイヤー一覧",
    "Danh sách người chơi đã gặp"
  ],
  [
    "プレイヤーカスタム・通知設定",
    "Tùy chỉnh người chơi và thông báo"
  ],
  [
    "称号なし",
    "Không có danh hiệu"
  ],
  [
    "対戦回数",
    "Số trận đối đầu"
  ],
  [
    "名前",
    "Tên"
  ],
  [
    "登録日",
    "Ngày đăng ký"
  ],
  [
    "称号",
    "Danh hiệu"
  ],
  [
    "最終遭遇",
    "Lần gặp cuối"
  ],
  [
    "不明",
    "Không rõ"
  ],
  [
    "ログインしていません",
    "Bạn chưa đăng nhập"
  ],
  [
    "称号カスタム",
    "Tùy chỉnh danh hiệu"
  ],
  [
    "装備中：最大10個",
    "Đang trang bị: tối đa 10 danh hiệu"
  ],
  [
    "取得済み称号",
    "Danh hiệu đã nhận"
  ],
  [
    "ランダムマッチ募集通知",
    "Thông báo tìm đối thủ ngẫu nhiên"
  ],
  [
    "誰かがランダムマッチを募集した時に通知する場面を選びます。",
    "Chọn màn hình nhận thông báo khi có người tìm đối thủ ngẫu nhiên."
  ],
  [
    "タイトル画面",
    "Màn hình chính"
  ],
  [
    "vsCPU中",
    "Khi đấu CPU"
  ],
  [
    "vsボス中",
    "Khi đấu Boss"
  ],
  [
    "プレイヤーカード設定",
    "Cài đặt thẻ người chơi"
  ],
  [
    "一言コメント（最大20文字・10文字で自動改行）",
    "Lời giới thiệu (tối đa 20 ký tự, tự xuống dòng sau 10 ký tự)"
  ],
  [
    "コメント保存",
    "Lưu lời giới thiệu"
  ],
  [
    "お気に入り機体（最大3機）",
    "Máy yêu thích (tối đa 3 máy)"
  ],
  [
    "称号一覧",
    "Danh sách danh hiệu"
  ],
  [
    "トロフィーカスタム",
    "Tùy chỉnh cúp"
  ],
  [
    "戦績に戻る",
    "Quay lại thành tích"
  ],
  [
    "装備できる称号は10個までです",
    "Chỉ có thể trang bị tối đa 10 danh hiệu"
  ],
  [
    "保存に失敗しました",
    "Lưu thất bại"
  ],
  [
    "称号カスタムに戻る",
    "Quay lại tùy chỉnh danh hiệu"
  ],
  [
    "全部外す",
    "Tháo tất cả"
  ],
  [
    "実際にその機体で撃破したボスのトロフィーだけ装備できます",
    "Chỉ có thể trang bị cúp của Boss đã đánh bại bằng chính máy này"
  ],
  [
    "装備可能なボストロフィーがありません",
    "Không có cúp Boss nào có thể trang bị"
  ],
  [
    "この機体ではまだ装備できないトロフィーです",
    "Máy này chưa thể trang bị cúp đó"
  ],
  [
    "アカウントリスト",
    "Danh sách tài khoản"
  ],
  [
    "登録数",
    "Số tài khoản"
  ],
  [
    "権限",
    "Quyền hạn"
  ],
  [
    "お気に入り",
    "Yêu thích"
  ],
  [
    "コメント",
    "Lời giới thiệu"
  ],
  [
    "登録アカウントなし",
    "Chưa có tài khoản đăng ký"
  ],
  [
    "意見・要望一覧",
    "Danh sách góp ý và đề xuất"
  ],
  [
    "renderFeedbackViewer が渡されていません",
    "Thiếu chức năng renderFeedbackViewer"
  ],
  [
    "意見・要望一覧の表示に失敗しました：",
    "Không thể hiển thị danh sách góp ý và đề xuất:"
  ],
  [
    "最初から所持",
    "Có sẵn từ đầu"
  ],
  [
    "ベータテストに参加",
    "Tham gia thử nghiệm beta"
  ],
  [
    "最初から所持、または期間限定称号",
    "Danh hiệu có sẵn từ đầu hoặc giới hạn thời gian"
  ],
  [
    "未設定",
    "Chưa thiết lập"
  ],
  [
    "一言",
    "Lời giới thiệu"
  ],
  [
    "お気に入り機体",
    "Máy yêu thích"
  ],
  [
    "誰かがランダムマッチを募集しました。",
    "Có người đang tìm đối thủ ngẫu nhiên."
  ],
  [
    "今すぐ駆けつけますか？",
    "Bạn có muốn tham gia ngay không?"
  ],
  [
    "募集者：",
    "Người đang tìm đối thủ:"
  ],
  [
    "はい",
    "Có"
  ],
  [
    "いいえ",
    "Không"
  ],
  [
    "プレイヤー",
    "Người chơi"
  ],
  [
    "募集は終了しました",
    "Đã kết thúc tìm đối thủ"
  ],
  [
    "ランダムマッチ開始エラー：",
    "Lỗi bắt đầu ghép trận ngẫu nhiên:"
  ],
  [
    "マッチングが解除されました",
    "Đã hủy ghép trận"
  ],
  [
    "ランダムマッチ",
    "Ghép trận ngẫu nhiên"
  ],
  [
    "マッチング相手を探しています...",
    "Đang tìm đối thủ..."
  ],
  [
    "キャンセル",
    "Hủy"
  ],
  [
    "ランダムマッチ成立",
    "Đã tìm được đối thủ"
  ],
  [
    "あなた",
    "Bạn"
  ],
  [
    "対戦相手",
    "Đối thủ"
  ],
  [
    "相手",
    "Đối thủ"
  ],
  [
    "ゲスト",
    "Khách"
  ],
  [
    "生存確認チャット 50文字まで",
    "Chat xác nhận có mặt (tối đa 50 ký tự)"
  ],
  [
    "送信",
    "Gửi"
  ],
  [
    "相手からの返答待ちです",
    "Đang chờ đối thủ phản hồi"
  ],
  [
    "準備OKを押してください",
    "Hãy nhấn Sẵn sàng"
  ],
  [
    "相手は準備OKです",
    "Đối thủ đã sẵn sàng"
  ],
  [
    "準備OK",
    "Sẵn sàng"
  ],
  [
    "再抽選",
    "Tìm lại đối thủ"
  ],
  [
    "ランダムマッチへ駆けつけています…",
    "Đang tham gia ghép trận ngẫu nhiên…"
  ],
  [
    "ランダムマッチはプレイヤー登録・ログイン中のみ利用できます",
    "Bạn cần đăng ký và đăng nhập để ghép trận ngẫu nhiên"
  ],
  [
    "再抽選が選択されました",
    "Đã chọn tìm lại đối thủ"
  ],
  [
    "再抽選します",
    "Đang tìm lại đối thủ"
  ]
]);
const names = new Map([
  [
    "ガンダム(ﾏｸﾞﾈｯﾄｺｰﾃｨﾝｸﾞ)",
    "Gundam (Magnet Coating)"
  ],
  [
    "Zガンダム",
    "Z Gundam"
  ],
  [
    "シャイニングガンダム",
    "Shining Gundam"
  ],
  [
    "ウイングガンダムゼロ",
    "Wing Gundam Zero"
  ],
  [
    "V2ガンダム",
    "V2 Gundam"
  ],
  [
    "ストライクガンダム",
    "Strike Gundam"
  ],
  [
    "フリーダムガンダム",
    "Freedom Gundam"
  ],
  [
    "ガンダムエクシア",
    "Gundam Exia"
  ],
  [
    "ユニコーンガンダム",
    "Unicorn Gundam"
  ],
  [
    "Gセルフ",
    "G-Self"
  ],
  [
    "G-セルフ",
    "G-Self"
  ],
  [
    "ガンダム・バルバトス",
    "Gundam Barbatos"
  ],
  [
    "ガンダム・エアリアル",
    "Gundam Aerial"
  ],
  [
    "ジェガンD型",
    "Jegan Type D"
  ],
  [
    "ガンダムキャリバーン",
    "Gundam Calibarn"
  ],
  [
    "ヅダ",
    "Zudah"
  ],
  [
    "ザクⅡ(一般兵)",
    "Zaku II (lính thường)"
  ],
  [
    "グフ",
    "Gouf"
  ],
  [
    "モビルジン",
    "Mobile GINN"
  ],
  [
    "デビルガンダム",
    "Devil Gundam"
  ],
  [
    "デビルガンダム(第1形態)",
    "Devil Gundam (Dạng 1)"
  ],
  [
    "エクストリームガンダム",
    "Extreme Gundam"
  ],
  [
    "フロスト兄弟",
    "Anh em Frost"
  ],
  [
    "ガンダムヴァサーゴ(チェストブレイク)",
    "Gundam Virsago (Chest Break)"
  ],
  [
    "ガンダムアシュタロン(ハーミットクラブ)",
    "Gundam Ashtaron (Hermit Crab)"
  ],
  [
    "クリエイトガンダムリベラル",
    "Create Gundam Liberal"
  ]
]);
export function statsTextVi(value) {
  if (labels.has(value)) return labels.get(value);
  if (names.has(value)) return names.get(value);
  let m;
  if ((m = value.match(/^(?:CPU\s*)(.+)$/)) && names.has(m[1])) return "CPU " + names.get(m[1]);
  if ((m = value.match(/^(.+)のCPU$/)) && names.has(m[1])) return "CPU " + names.get(m[1]);
  if ((m = value.match(/^(.+)を(\d+)(回使用|機撃破|回撃破|回達成)$/))) {
    const name = statsTextVi(m[1]) || m[1];
    const verbs = {"回使用":"Sử dụng","機撃破":"Đánh bại","回撃破":"Đánh bại","回達成":"Hoàn thành"};
    return verbs[m[3]] + " " + name + " " + m[2] + " lần";
  }
  if ((m = value.match(/^(.+)(使用|撃破)$/))) {
    const name = statsTextVi(m[1]);
    if (name) return (m[2] === "使用" ? "Sử dụng " : "Đánh bại ") + name;
  }
  return null;
}
