// Online display text only. Keep room IDs, profile names, messages and Firebase state unchanged.
const labels = new Map([
  ["4桁パスで参加","Vào phòng bằng mã 4 chữ số"],
  ["友達から教えてもらった4桁のパスを入力してください。","Nhập mã 4 chữ số mà bạn bè đã gửi cho bạn."],
  ["パスで参加","Vào phòng bằng mã"],
  ["対戦形式","Chế độ đấu"],
  ["この4桁を友達に教えてください。","Gửi mã 4 chữ số này cho bạn bè."],
  ["パスをコピー","Sao chép mã"],
  ["従来方式・観戦","Cách cũ / Xem trận đấu"],
  ["残り時間","Thời gian còn lại"],
  ["パスの有効期限が切れました。招待URLは引き続き利用できます。","Mã đã hết hạn. Bạn vẫn có thể dùng liên kết mời."],
  ["ランダムマッチを終了してから操作してください","Hãy kết thúc ghép trận ngẫu nhiên trước."],
  ["通信エラー。もう一度お試しください","Lỗi kết nối. Vui lòng thử lại."],
  ["オンラインパスを発行できません。従来の招待URLをご利用ください","Không thể tạo mã phòng. Vui lòng dùng liên kết mời cũ."],
  ["4桁のオンラインパスを入力してください","Vui lòng nhập mã phòng gồm 4 chữ số."],
  ["少し待ってから再入力してください","Vui lòng đợi một chút rồi thử lại."],
  ["パスが無効、期限切れ、または参加済みです","Mã không hợp lệ, đã hết hạn hoặc phòng đã có người vào."],
  ["コピーしました","Đã sao chép."],
  ["表示された番号を長押ししてコピーしてください","Nhấn giữ mã đang hiển thị để sao chép."],
  ["部屋を終了できませんでした。通信状態をご確認ください","Không thể đóng phòng. Vui lòng kiểm tra kết nối."],
  [
    "オンライン対戦 β",
    "Đấu trực tuyến β"
  ],
  [
    "部屋を作る",
    "Tạo phòng"
  ],
  [
    "部屋IDを入力",
    "Nhập ID phòng"
  ],
  [
    "部屋に入る",
    "Vào phòng"
  ],
  [
    "観戦する",
    "Xem trận đấu"
  ],
  [
    "ランダム観戦",
    "Xem trận ngẫu nhiên"
  ],
  [
    "部屋未作成",
    "Chưa tạo phòng"
  ],
  [
    "部屋作成に失敗しました",
    "Không thể tạo phòng."
  ],
  [
    "部屋IDを入力してください",
    "Vui lòng nhập ID phòng."
  ],
  [
    "部屋が見つかりません",
    "Không tìm thấy phòng."
  ],
  [
    "部屋に参加しました。機体選択へ移動します。",
    "Đã vào phòng. Đang chuyển đến màn hình chọn Mobile Suit."
  ],
  [
    "招待URLから部屋IDを読み込みました。「部屋に入る」を押してください。",
    "Đã đọc ID phòng từ liên kết mời. Hãy nhấn «Vào phòng»."
  ],
  [
    "オンライン部屋情報が取得できません",
    "Không lấy được thông tin phòng trực tuyến."
  ],
  [
    "オンラインバトル開始",
    "Bắt đầu trận đấu trực tuyến"
  ],
  [
    "この部屋はオンライン2on2部屋ではありません",
    "Đây không phải phòng đấu trực tuyến 2on2."
  ],
  [
    "オンライン2on2部屋に参加しました。機体選択へ移動します。",
    "Đã vào phòng trực tuyến 2on2. Đang chuyển đến màn hình chọn Mobile Suit."
  ],
  [
    "オンライン2on2招待URLから部屋IDを読み込みました。「部屋に入る」を押してください。",
    "Đã đọc ID phòng 2on2 từ liên kết mời. Hãy nhấn «Vào phòng»."
  ],
  [
    "オンライン2on2部屋情報が取得できません",
    "Không lấy được thông tin phòng trực tuyến 2on2."
  ],
  [
    "オンライン2on2では2機まで選択済みです",
    "Đã chọn đủ 2 Mobile Suit cho 2on2."
  ],
  [
    "オンライン2on2バトル開始",
    "Bắt đầu trận đấu trực tuyến 2on2"
  ],
  [
    "観戦者",
    "Khán giả"
  ],
  [
    "名無し",
    "Không tên"
  ],
  [
    "[PLAYER Aチャット]",
    "[Chat PLAYER A]"
  ],
  [
    "[PLAYER Bチャット]",
    "[Chat PLAYER B]"
  ],
  [
    "[観戦者チャット]",
    "[Chat khán giả]"
  ],
  [
    "[観戦者チャット] まだ発言はありません",
    "[Chat khán giả] Chưa có tin nhắn."
  ],
  [
    "50文字まで",
    "Tối đa 50 ký tự"
  ],
  [
    "観戦チャット 50文字まで",
    "Chat khán giả, tối đa 50 ký tự"
  ],
  [
    "退室",
    "Rời phòng"
  ],
  [
    "和平",
    "Hòa bình"
  ],
  [
    "降伏",
    "Đầu hàng"
  ],
  [
    "同期",
    "Đồng bộ"
  ],
  [
    "和平成立",
    "Đã hòa bình"
  ],
  [
    "和平拒否",
    "Từ chối hòa bình"
  ],
  [
    "観戦中はPLAYERチャットを送信できません",
    "Không thể gửi chat của người chơi khi đang xem trận đấu."
  ],
  [
    "自分側のチャット欄だけ送信できます",
    "Chỉ có thể gửi chat ở ô của mình."
  ],
  [
    "観戦中は状況送信できません",
    "Không thể gửi trạng thái khi đang xem trận đấu."
  ],
  [
    "状況送信機能が未接続です",
    "Chức năng gửi trạng thái chưa được kết nối."
  ],
  [
    "現在の状況を送信しました",
    "Đã gửi trạng thái hiện tại."
  ],
  [
    "観戦中は和平交渉できません",
    "Không thể đề nghị hòa bình khi đang xem trận đấu."
  ],
  [
    "和平交渉しますか？",
    "Bạn muốn đề nghị hòa bình?"
  ],
  [
    "相手に和平交渉中です",
    "Đang đề nghị đối thủ hòa bình."
  ],
  [
    "観戦中は和平に応答できません",
    "Không thể trả lời đề nghị hòa bình khi đang xem trận đấu."
  ],
  [
    "和平成立しました",
    "Hai bên đã đồng ý hòa bình."
  ],
  [
    "和平を拒否しました",
    "Đã từ chối hòa bình."
  ],
  [
    "和平交渉が来ました。",
    "Đối thủ đề nghị hòa bình."
  ],
  [
    "和平するとこの戦闘の戦績はなかったことになります。",
    "Nếu đồng ý hòa bình, trận đấu này sẽ không được tính vào thành tích."
  ],
  [
    "和平する",
    "Đồng ý hòa bình"
  ],
  [
    "和平しない",
    "Từ chối hòa bình"
  ],
  [
    "和平成立した！",
    "Hai bên đã hòa bình!"
  ],
  [
    "タイトルにもどる",
    "Về màn hình tiêu đề"
  ],
  [
    "タイトルへ戻る",
    "Về màn hình tiêu đề"
  ],
  [
    "観戦中は降伏できません",
    "Không thể đầu hàng khi đang xem trận đấu."
  ],
  [
    "降伏しますか？",
    "Bạn muốn đầu hàng?"
  ],
  [
    "観戦許可にする",
    "Cho phép khán giả"
  ],
  [
    "観戦お断りにする",
    "Không cho phép khán giả"
  ],
  [
    "キック",
    "Mời ra khỏi phòng"
  ],
  [
    "この観戦から退出させられました",
    "Bạn đã bị mời ra khỏi trận đang xem."
  ],
  [
    "この部屋は観戦不可になりました",
    "Phòng này không còn cho phép khán giả."
  ],
  [
    "観戦する部屋IDがありません",
    "Chưa nhập ID phòng muốn xem."
  ],
  [
    "この部屋は現在観戦できません",
    "Hiện không thể xem trận đấu trong phòng này."
  ],
  [
    "ランダム観戦の部屋一覧取得関数が未接続です",
    "Chức năng lấy danh sách phòng để xem ngẫu nhiên chưa được kết nối."
  ],
  [
    "現在観戦できる試合がありません",
    "Hiện không có trận đấu nào để xem."
  ],
  [
    "観戦する試合を選んでください",
    "Hãy chọn trận đấu muốn xem."
  ],
  [
    "この試合を観戦",
    "Xem trận này"
  ],
  [
    "[あなた]",
    "[Bạn]"
  ],
  [
    "[相手]",
    "[Đối thủ]"
  ],
  [
    "同期確認中です。通信を再確認してください。",
    "Đang kiểm tra đồng bộ. Vui lòng kiểm tra lại kết nối."
  ],
  [
    "通信同期中です。もう一度操作してください。",
    "Đang đồng bộ qua mạng. Vui lòng thao tác lại."
  ],
  [
    "打破賭けを先に解決してください。",
    "Hãy hoàn tất cược Phá thế trận trước."
  ],
  [
    "同時操作を検出しました。最新の戦闘状態に戻しました。操作をやり直してください。",
    "Phát hiện thao tác đồng thời. Đã khôi phục trạng thái chiến đấu mới nhất. Vui lòng thao tác lại."
  ],
  [
    "通信エラー：最新の戦闘状態を確認しました。操作をやり直してください。",
    "Lỗi kết nối: đã kiểm tra trạng thái chiến đấu mới nhất. Vui lòng thao tác lại."
  ],
  [
    "通信エラー：同期を確認できません。再接続を確認してください。",
    "Lỗi kết nối: không thể xác nhận đồng bộ. Vui lòng kiểm tra kết nối lại."
  ],
  [
    "同期データを適用できません。手動同期を行ってください。",
    "Không thể áp dụng dữ liệu đồng bộ. Vui lòng đồng bộ thủ công."
  ],
  [
    "同期しました",
    "Đã đồng bộ"
  ],
  [
    "行動解決済み",
    "Đã xử lý hành động"
  ],
  [
    "QTE中・選択中は型を切り替えられません",
    "Không thể đổi đội hình trong QTE hoặc khi đang chọn."
  ],
  [
    "スロット行動後はこのターン中、型を切り替えられません",
    "Không thể đổi đội hình trong lượt này sau khi quay ô."
  ],
  [
    "挑発・決戦中は統合型へ切り替えられません",
    "Không thể chuyển sang đội hợp nhất khi đang khiêu khích hoặc quyết đấu."
  ],
  [
    "型変更は自分ターン中のみ可能",
    "Chỉ có thể đổi đội hình trong lượt của mình."
  ],
  [
    "フォーカス変更は自分ターン中、かつQTE中でない時のみ可能",
    "Chỉ có thể đổi máy trọng tâm trong lượt của mình và ngoài QTE."
  ],
  [
    "決戦中はフォーカス機体を変更できません",
    "Không thể đổi máy trọng tâm khi đang quyết đấu."
  ],
  [
    "打破システムを参照できません",
    "Không thể truy cập hệ thống Phá thế trận."
  ]
]);
export function onlineTextVi(value) {
  const s = value.trim().replace(/\s+/g," ");
  if (labels.has(s)) return labels.get(s);
  let m;
  if ((m=s.match(/^(オンライン(?:2on2)?|ランダム)マッチ成立。あなたはPLAYER ([AB])です。$/))) return (m[1]==="ランダム"?"Đã ghép trận ngẫu nhiên":m[1]==="オンライン2on2"?"Đã ghép trận trực tuyến 2on2":"Đã ghép trận trực tuyến")+". Bạn là PLAYER "+m[2]+".";
  if ((m=value.trim().match(/^(オンライン2on2)?部屋作成中\.\.\.\s*部屋ID：(.*)$/))) return "Đang tạo phòng"+(m[1]?" trực tuyến 2on2":"")+"...\nID phòng: "+m[2];
  if ((m=s.match(/^(オンライン2on2)?部屋を作成しました。あなたはPLAYER Aです。部屋ID：(.*)$/))) return "Đã tạo phòng"+(m[1]?" trực tuyến 2on2":"")+". Bạn là PLAYER A. ID phòng: "+m[2];
  if ((m=s.match(/^PLAYER B が参加しました。(2on2)?機体選択へ移動します。部屋ID：(.*)$/))) return "PLAYER B đã vào phòng. Đang chuyển đến màn hình chọn Mobile Suit"+(m[1]?" 2on2":"")+". ID phòng: "+m[2];
  if ((m=s.match(/^PLAYER B の参加待ちです。部屋ID：(.*)$/))) return "Đang chờ PLAYER B vào phòng. ID phòng: "+m[1];
  if ((m=value.match(/^(オンライン2on2)?部屋(作成|参加)エラー：([\s\S]*)$/))) return "Lỗi "+(m[2]==="作成"?"tạo":"vào")+" phòng"+(m[1]?" trực tuyến 2on2":"")+": "+m[3];
  if ((m=s.match(/^観戦中(?:です。| )部屋ID：(.*)$/))) return "Đang xem trận đấu. ID phòng: "+m[1];
  if ((m=s.match(/^ROOM ID：(.*?) \/ 観戦者 (\d+)人$/))) return "ID phòng: "+m[1]+" / "+m[2]+" khán giả";
  if ((m=s.match(/^ROOM ID：(.*)$/))) return "ID phòng: "+m[1];
  if ((m=s.match(/^観戦者：(\d+)人$/))) return "Khán giả: "+m[1];
  if ((m=s.match(/^和平交渉中：PLAYER ([AB])$/))) return "Đề nghị hòa bình: PLAYER "+m[1];
  if ((m=s.match(/^PLAYER ([AB]) が(和平交渉を申し込みました|和平を拒否しました|降伏しました|退室しました)$/))) return "PLAYER "+m[1]+({"和平交渉を申し込みました":" đã đề nghị hòa bình.","和平を拒否しました":" đã từ chối hòa bình.","降伏しました":" đã đầu hàng.","退室しました":" đã rời phòng."}[m[2]]);
  if ((m=s.match(/^PLAYER ([AB]) の勝利！$/))) return "PLAYER "+m[1]+" chiến thắng!";
  return null;
}
