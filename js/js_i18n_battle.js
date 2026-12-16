import { onlineTextVi } from "./js_i18n_online.js";
import { cpuUnitVi } from "./js_i18n_units_cpu.js";
import { cpuSelectVi } from "./js_i18n_cpu_select.js";
import { statsTextVi } from "./js_i18n_stats.js";
import { finalUnitVi, finalNameVi } from "./js_i18n_units_final.js";
import { advancedUnitVi, advancedNameVi } from "./js_i18n_units_advanced.js";
import { packUnitVi, packNameVi } from "./js_i18n_units_packs.js";
import { classicUnitVi, unitNameVi } from "./js_i18n_units_classic.js";
// Phase 2: display-only localization. Game state, IDs, effects, and network data are never translated.
const STORAGE_KEY = "gbs_display_language";
let language = "ja";
try { if (localStorage.getItem(STORAGE_KEY) === "vi") language = "vi"; } catch {}
export function setDisplayLanguage(value) { language = value === "vi" ? "vi" : "ja"; }
export function getDisplayLanguage() { return language; }
const normalize = s => s.trim().replace(/\s+/g, " ");
const dictionary = new Map([
  ["会心！ダメージ2倍", "Chí mạng! Sát thương gấp đôi"],
  [
    "機体選択",
    "Chọn Mobile Suit"
  ],
  [
    "タイトルに戻る",
    "Về tiêu đề"
  ],
  [
    "決定",
    "Xác nhận"
  ],
  [
    "閉じる",
    "Đóng"
  ],
  [
    "クリア",
    "Xóa"
  ],
  [
    "ランダム",
    "Ngẫu nhiên"
  ],
  [
    "CPU機体",
    "Mobile Suit CPU"
  ],
  [
    "初心者向けCPU",
    "CPU cho người mới"
  ],
  [
    "プレイアブル機体",
    "Mobile Suit có thể chơi"
  ],
  [
    "デバッグ権限",
    "Quyền debug"
  ],
  [
    "この編成で開始",
    "Bắt đầu với đội hình này"
  ],
  [
    "PLAYER A の機体を選択",
    "Chọn Mobile Suit cho PLAYER A"
  ],
  [
    "PLAYER B の機体を選択",
    "Chọn Mobile Suit cho PLAYER B"
  ],
  [
    "PLAYER A チームの機体を2機選択",
    "Chọn 2 Mobile Suit cho đội A"
  ],
  [
    "PLAYER B チームの機体を2機選択",
    "Chọn 2 Mobile Suit cho đội B"
  ],
  [
    "チャレンジボスを選択",
    "Chọn Boss thử thách"
  ],
  [
    "CPUチームの機体を選択（1体だけならこの編成で開始）",
    "Chọn Mobile Suit cho đội CPU (có thể bắt đầu với chỉ 1 đơn vị)"
  ],
  [
    "チャレンジボスを選択（1体だけならこの編成で開始）",
    "Chọn Boss (có thể bắt đầu với chỉ 1 đơn vị)"
  ],
  [
    "テストモード: OFF",
    "Chế độ thử: OFF"
  ],
  [
    "テストモード: ON",
    "Chế độ thử: ON"
  ],
  [
    "行動",
    "Lượt"
  ],
  [
    "統行",
    "Lượt đội"
  ],
  [
    "スロット行動実行",
    "Quay ô hành động"
  ],
  [
    "1単独行動",
    "Máy 1 hành động"
  ],
  [
    "2単独行動",
    "Máy 2 hành động"
  ],
  [
    "シミュレーション",
    "Mô phỏng"
  ],
  [
    "ターン終了",
    "Kết thúc lượt"
  ],
  [
    "回避",
    "Né tránh"
  ],
  [
    "被弾",
    "Chịu đòn"
  ],
  [
    "援護防御",
    "Đỡ đòn hộ"
  ],
  [
    "説明",
    "Chi tiết"
  ],
  [
    "実行",
    "Dùng"
  ],
  [
    "スロット",
    "Ô hành động"
  ],
  [
    "特殊行動",
    "Hành động đặc biệt"
  ],
  [
    "ステータス表示",
    "Xem trạng thái"
  ],
  [
    "フォーカス機体",
    "Đơn vị chính"
  ],
  [
    "統合型",
    "Đội hình hợp nhất"
  ],
  [
    "分散型",
    "Đội hình tách riêng"
  ],
  [
    "統合型へ",
    "Hợp nhất"
  ],
  [
    "分散型へ",
    "Tách riêng"
  ],
  [
    "挑発",
    "Khiêu khích"
  ],
  [
    "決戦",
    "Quyết đấu"
  ],
  [
    "決闘",
    "Quyết đấu"
  ],
  [
    "打破",
    "Phá thế trận"
  ],
  [
    "チーム未設定",
    "Chưa thiết lập đội"
  ],
  [
    "空き",
    "Trống"
  ],
  [
    "[全滅]",
    "[Bị tiêu diệt]"
  ],
  [
    "[撃墜]",
    "[Bị hạ]"
  ],
  [
    "[撃墜] 特殊行動不可",
    "[Bị hạ] Không thể dùng kỹ năng"
  ],
  [
    "[撃墜] スロット行動不可",
    "[Bị hạ] Không thể hành động"
  ],
  [
    "HP:[統合中]",
    "HP: [Đã hợp nhất]"
  ],
  [
    "HP:[撃墜]",
    "HP: [Bị hạ]"
  ],
  [
    "回避:[統合中]",
    "Né: [Đã hợp nhất]"
  ],
  [
    "回避:[撃墜]",
    "Né: [Bị hạ]"
  ],
  [
    "回避:-",
    "Né: -"
  ],
  [
    "[射]",
    "[Xa]"
  ],
  [
    "[格]",
    "[Gần]"
  ],
  [
    "[必]",
    "[Không né]"
  ],
  [
    "[不]",
    "[Không giảm]"
  ],
  [
    "[ビ]",
    "[Beam]"
  ],
  [
    "[月光蝶]",
    "[Moonlight Butterfly]"
  ],
  [
    "攻撃解決済み",
    "Đã xử lý xong đòn tấn công"
  ],
  [
    "攻撃無効",
    "Vô hiệu hóa đòn tấn công"
  ],
  [
    "回避不可",
    "Không thể né"
  ],
  [
    "回避失敗",
    "Né thất bại"
  ],
  [
    "援護防御は2on2専用",
    "Đỡ đòn hộ chỉ dùng trong 2 đấu 2"
  ],
  [
    "援護防御は分散型のみ使用可能",
    "Chỉ có thể đỡ đòn hộ khi đội hình tách riêng"
  ],
  [
    "援護防御失敗：相方は撃墜されている",
    "Không thể đỡ đòn hộ: đồng đội đã bị hạ"
  ],
  [
    "援護防御失敗：相方の回避が足りない",
    "Không thể đỡ đòn hộ: đồng đội không đủ lượt né"
  ],
  [
    "追加攻撃",
    "Tấn công bổ sung"
  ],
  [
    "カウンター攻撃",
    "Phản công"
  ],
  [
    "予約アクション",
    "Hành động đã lên lịch"
  ],
  [
    "HPが足りません",
    "Không đủ HP"
  ],
  [
    "行動不能",
    "Không thể hành động"
  ],
  [
    "連続スロット行動",
    "Quay ô liên tiếp"
  ],
  [
    "行動完了",
    "Đã hoàn thành hành động"
  ],
  [
    "この行動はまだ未対応",
    "Hành động này chưa được hỗ trợ"
  ],
  [
    "特殊行動データが見つからない",
    "Không tìm thấy dữ liệu kỹ năng"
  ],
  [
    "このタイミングでは実行できない",
    "Không thể dùng vào lúc này"
  ],
  [
    "行動権が足りません",
    "Không đủ lượt hành động"
  ],
  [
    "追撃",
    "Tấn công tiếp"
  ],
  [
    "選択完了",
    "Đã chọn xong"
  ],
  [
    "データストーム：このターンは行動停止",
    "Data Storm: không thể hành động trong lượt này"
  ],
  [
    "データストーム：行動停止中",
    "Data Storm: đang bị khóa hành động"
  ],
  [
    "データストーム：全行動権無効（ターン送り可能）",
    "Data Storm: vô hiệu mọi lượt hành động (có thể kết thúc lượt)"
  ],
  [
    "残り行動数が足りない",
    "Không đủ lượt hành động còn lại"
  ],
  [
    "使用可能なスロットがない",
    "Không có ô hành động khả dụng"
  ],
  [
    "QTEを解決してからターン終了してください",
    "Hãy xử lý hết các đòn tấn công (QTE) trước khi kết thúc lượt"
  ],
  [
    "予約攻撃",
    "Tấn công đã lên lịch"
  ],
  [
    "観戦中は特殊行動を実行できません",
    "Không thể dùng kỹ năng khi đang xem trận"
  ],
  [
    "相手側の特殊行動は操作できません",
    "Không thể điều khiển kỹ năng của đối thủ"
  ],
  [
    "観戦者は選択操作できません",
    "Khán giả không thể chọn hành động"
  ],
  [
    "選択権のあるプレイヤーのみ操作できます",
    "Chỉ người chơi có quyền lựa chọn mới được thao tác"
  ],
  [
    "現在は挑発できません",
    "Hiện không thể khiêu khích"
  ],
  [
    "挑発対象が見つかりません",
    "Không tìm thấy mục tiêu khiêu khích"
  ],
  [
    "現在は決戦できません",
    "Hiện không thể quyết đấu"
  ],
  [
    "決戦する自軍機体が見つかりません",
    "Không tìm thấy đơn vị của mình để quyết đấu"
  ],
  [
    "相手から受けている挑発がありません",
    "Bạn chưa bị đối thủ khiêu khích"
  ],
  [
    "相手のフォーカス機体が見つかりません",
    "Không tìm thấy đơn vị chính của đối thủ"
  ],
  [
    "CPU側の挑発・決戦・打破は手動操作できません",
    "Không thể điều khiển khiêu khích, quyết đấu hoặc phá thế trận của CPU"
  ],
  [
    "打破システムを参照できません",
    "Không thể truy cập hệ thống phá thế trận"
  ],
  [
    "QTE中・選択中は型を切り替えられません",
    "Không thể đổi đội hình khi đang xử lý đòn đánh hoặc lựa chọn"
  ],
  [
    "スロット行動後はこのターン中、型を切り替えられません",
    "Sau khi quay ô, không thể đổi đội hình trong lượt này"
  ],
  [
    "挑発・決戦中は統合型へ切り替えられません",
    "Không thể hợp nhất đội hình khi đang khiêu khích hoặc quyết đấu"
  ],
  [
    "テストモードはデバッグアカウント専用です",
    "Chế độ thử chỉ dành cho tài khoản debug"
  ],
  [
    "テストモードON",
    "Đã bật chế độ thử"
  ],
  [
    "テストモードOFF",
    "Đã tắt chế độ thử"
  ],
  [
    "自機のみ操作可能",
    "Chỉ có thể điều khiển đơn vị của mình"
  ],
  [
    "回避が足りません",
    "Không đủ lượt né"
  ],
  [
    "型変更は自分ターン中のみ可能",
    "Chỉ đổi đội hình trong lượt của mình"
  ],
  [
    "フォーカス変更は自分ターン中、かつQTE中でない時のみ可能",
    "Chỉ đổi đơn vị chính trong lượt của mình và khi không có QTE"
  ],
  [
    "決戦中はフォーカス機体を変更できません",
    "Không thể đổi đơn vị chính khi quyết đấu"
  ],
  [
    "相手のターンです",
    "Đang là lượt của đối thủ"
  ],
  [
    "行動可能な機体がいません",
    "Không có đơn vị nào có thể hành động"
  ],
  [
    "統合行動権を参照できません",
    "Không thể truy cập lượt hành động chung"
  ],
  [
    "統合行動権が足りません",
    "Không đủ lượt hành động chung"
  ],
  [
    "統合型では単独スロット行動は使用できません",
    "Không thể quay ô riêng khi đội hình hợp nhất"
  ],
  [
    "統合型専用のスロット指定行動です",
    "Hành động chọn ô này chỉ dành cho đội hình hợp nhất"
  ],
  [
    "統合型スロットの使用機体を特定できません",
    "Không xác định được đơn vị sử dụng ô hợp nhất"
  ],
  [
    "追加武装の使用機体を特定できません",
    "Không xác định được đơn vị dùng vũ khí bổ sung"
  ],
  [
    "ルプス･ビームライフル 70ダメージ",
    "Súng beam Lupus: 70 sát thương"
  ],
  [
    "ラケルタ･ビームサーベル 30ダメージ×2回",
    "Kiếm beam Lacerta: 30 sát thương ×2"
  ],
  [
    "回避 3回",
    "Né +3"
  ],
  [
    "回復 50",
    "Hồi 50 HP"
  ],
  [
    "S.E.E.D.覚醒 3ターン強化",
    "Thức tỉnh S.E.E.D. (3 lượt)"
  ],
  [
    "クスィフィアス 80ダメージ+回避1回",
    "Xiphias: 80 sát thương +1 lượt né"
  ],
  [
    "70ダメージ。射撃、ビーム属性",
    "70 sát thương. Tầm xa, beam."
  ],
  [
    "30ダメージ×2回。格闘、ビーム属性",
    "30 sát thương ×2. Cận chiến, beam."
  ],
  [
    "回避3回",
    "Tăng 3 lượt né."
  ],
  [
    "HP50回復",
    "Hồi 50 HP."
  ],
  [
    "3ターン間、全回避・全必中状態。効果中はS.E.E.D.発動スロットへ変化。",
    "Trong 3 lượt, né được mọi đòn và tất cả đòn đánh đều không thể bị né. Trong thời gian này, bộ ô hành động chuyển sang S.E.E.D."
  ],
  [
    "80ダメージ。射撃。さらに回避+1",
    "80 sát thương tầm xa. Đồng thời tăng 1 lượt né."
  ],
  [
    "シールド",
    "Khiên"
  ],
  [
    "アンビデクストラスハルバード",
    "Ambidextrous Halberd"
  ],
  [
    "バレルロール",
    "Barrel Roll"
  ],
  [
    "相手の攻撃時、3回だけ1ターンに受けるダメージを半減する。",
    "Khi đối thủ tấn công, giảm một nửa sát thương nhận trong một lượt. Có thể dùng tối đa 3 lần."
  ],
  [
    "所持回避数が最大の時、20％の確率で成功すると行動数が1増える。1ターンに1回のみ。",
    "Khi số lượt né đạt tối đa, có 20% xác suất tăng 1 lượt hành động. Chỉ dùng 1 lần mỗi lượt."
  ],
  [
    "所持回避数が6以上の時、所持回避数を6消費してもう一度行動出来る。",
    "Khi có ít nhất 6 lượt né, tiêu hao 6 lượt né để được hành động thêm một lần."
  ],
  [
    "1EX ラケルタ連撃 20ダメージ×所持回避数",
    "1EX Lacerta liên kích: 20 sát thương × số lượt né"
  ],
  [
    "20ダメージ×所持回避数。格闘、ビーム属性、S.E.E.D.中は必中。",
    "20 sát thương × số lượt né hiện có. Cận chiến, beam. Không thể né khi S.E.E.D. đang hoạt động."
  ],
  [
    "2EX バラエーナ 50ダメージ×2回",
    "2EX Balaena: 50 sát thương ×2"
  ],
  [
    "50ダメージ×2回。射撃、ビーム属性、S.E.E.D.中は必中。",
    "50 sát thương ×2. Tầm xa, beam. Không thể né trong S.E.E.D."
  ],
  [
    "3EX 回避 4回",
    "3EX Né +4"
  ],
  [
    "回避4回",
    "Tăng 4 lượt né."
  ],
  [
    "4EX 回復 80",
    "4EX Hồi 80 HP"
  ],
  [
    "HP80回復",
    "Hồi 80 HP."
  ],
  [
    "5EX S.E.E.D.覚醒 2ターン延長",
    "5EX Kéo dài S.E.E.D. thêm 2 lượt"
  ],
  [
    "S.E.E.D.覚醒の残りターン+2",
    "Tăng 2 lượt S.E.E.D. còn lại."
  ],
  [
    "6EX ハイマットフルバースト 160ダメージ",
    "6EX HiMAT Full Burst: 160 sát thương"
  ],
  [
    "160ダメージ。射撃、ビーム属性、S.E.E.D.中は必中。",
    "160 sát thương. Tầm xa, beam. Không thể né trong S.E.E.D."
  ],
  [
    "S.E.E.D.追撃",
    "Tấn công tiếp S.E.E.D."
  ],
  [
    "覚醒キャンセル",
    "Hủy thức tỉnh"
  ],
  [
    "S.E.E.D.残りターンを1消費して行動回数を1追加する。",
    "Tiêu hao 1 lượt S.E.E.D. còn lại để nhận thêm 1 lượt hành động."
  ],
  [
    "残り覚醒ターンが2ターン以上の時、覚醒を中断して回避数値を倍加する。超過分は赤上限になる。",
    "Khi còn ít nhất 2 lượt thức tỉnh, kết thúc thức tỉnh để nhân đôi số lượt né. Phần vượt giới hạn sẽ thành giới hạn đỏ."
  ],
  [
    "シールド展開中：被ダメージ半減",
    "Khiên đang bật: giảm một nửa sát thương nhận"
  ],
  [
    "特殊行動データが見つかりません",
    "Không tìm thấy dữ liệu kỹ năng"
  ],
  [
    "シールド残数がありません",
    "Đã hết số lần dùng khiên"
  ],
  [
    "条件未達",
    "Chưa đủ điều kiện"
  ],
  [
    "1ターンにつき2回までです",
    "Tối đa 2 lần mỗi lượt"
  ],
  [
    "S.E.E.D.残りターンが足りません",
    "Không đủ lượt S.E.E.D. còn lại"
  ],
  [
    "シールド発動：このターンの被ダメージを半減",
    "Bật khiên: giảm một nửa sát thương nhận trong lượt này"
  ],
  [
    "成功：行動回数+1",
    "Thành công: +1 lượt hành động"
  ],
  [
    "失敗",
    "Thất bại"
  ],
  [
    "S.E.E.D.追撃：S.E.E.D.残り1ターン消費、行動回数+1",
    "Tấn công tiếp S.E.E.D.: tiêu hao 1 lượt S.E.E.D., +1 lượt hành động"
  ],
  [
    "覚醒キャンセル：S.E.E.D.終了、回避数値を倍加",
    "Hủy thức tỉnh: kết thúc S.E.E.D., nhân đôi lượt né"
  ],
  [
    "S.E.E.D.覚醒発動",
    "Đã kích hoạt thức tỉnh S.E.E.D."
  ],
  [
    "S.E.E.D.覚醒 残りターン+2",
    "Thức tỉnh S.E.E.D.: +2 lượt còn lại"
  ],
  [
    "クスィフィアス：回避+1",
    "Xiphias: +1 lượt né"
  ],
  [
    "シールド：ダメージ半減",
    "Khiên: giảm một nửa sát thương"
  ],
  [
    "回避が足りない",
    "Không đủ lượt né"
  ],
  [
    "S.E.E.D.覚醒解除",
    "Đã kết thúc thức tỉnh S.E.E.D."
  ],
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
    "フリーダムガンダム(S.E.E.D.発動)",
    "Freedom Gundam (S.E.E.D.)"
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
    "ジェガンD型",
    "Jegan Type D"
  ],
  [
    "ユニコーンガンダム",
    "Unicorn Gundam"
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
    "ガンダムキャリバーン",
    "Gundam Calibarn"
  ],
  [
    "ヅダ",
    "Zudah"
  ],
  [
    "クリエイトガンダムリベラル",
    "Create Gundam Liberal"
  ],
  [
    "強さ☆☆☆\n回避を消費した追加行動、\n読み成功で回避数補充、\n終盤の押し込みや足掻きの出来る\n堅実な機体。\nポテンシャルが引き出せれば\n更に上位の機体と戦える。",
    "Sức mạnh ☆☆☆\nMột đơn vị ổn định: tiêu hao lượt né để hành động thêm, đọc đúng tình huống để bổ sung lượt né và có khả năng dồn ép hoặc chống trả vào cuối trận. Nếu phát huy hết tiềm năng, có thể đấu với đối thủ mạnh hơn."
  ],
  [
    "強さ☆☆☆\nウェイブライダー変形による回避所持数\n大幅補填が可能であり、各種のスロット\n強化による搦手も豊富。\nまた、バイオセンサー発動時の防御性能、\n高い攻撃力、回避消滅効果が魅力。\n運用と運次第で格上とも渡り合える。",
    "Sức mạnh ☆☆☆\nBiến hình Waverider giúp bổ sung rất nhiều lượt né, cùng nhiều chiến thuật nhờ cường hóa các ô hành động. Khi Bio Sensor kích hoạt, khả năng phòng thủ, tấn công và xóa lượt né của địch rất mạnh. Tùy cách chơi và vận may, có thể đấu ngang với đối thủ mạnh hơn."
  ],
  [
    "強さ☆☆☆\nスーパーモードを発動するまでは貧弱。\nスーパーモード中は強さが飛躍的に上がる。\nさらに、条件を達成して明鏡止水を\n発動すれば、その性能は☆☆☆☆をも\n圧倒するほど。",
    "Sức mạnh ☆☆☆\nKhá yếu trước khi kích hoạt Super Mode. Khi Super Mode hoạt động, sức mạnh tăng vọt. Nếu đạt điều kiện kích hoạt Meikyo Shisui, sức mạnh có thể áp đảo cả đơn vị ☆☆☆☆."
  ],
  [
    "強さ☆☆☆☆\nゼロシステム2種による強力なバフ効果、\nツインバスターライフルの決め撃ち性能、\n変形、そして変形中6EXで回避を\n倍加して立ち回る、☆☆☆☆の中でも\n安定を求めたスタイルの機体。\nゼロシステム中は被ダメが増加し、\n撃たれ弱いため、被弾しないように\n立ち回る必要がある。",
    "Sức mạnh ☆☆☆☆\nHai dạng ZERO System có hiệu ứng cường hóa mạnh, Twin Buster Rifle dùng để kết liễu, cùng khả năng biến hình và nhân đôi lượt né bằng 6EX khi biến hình. Đây là đơn vị ☆☆☆☆ thiên về ổn định. Khi ZERO System hoạt động, sát thương nhận tăng; cần tránh trúng đòn."
  ],
  [
    "強さ☆☆☆☆☆\n通常形態も標準的に強いものの、\n各換装先もかなりの鬼畜性能。\nデメリット効果もうまくうち消せば\n隙のないヤバ機体である。\n☆☆☆☆☆機体全般に言える事だが\n☆☆☆機体以下相手にはいじめに\nなるかもしれない…。",
    "Sức mạnh ☆☆☆☆☆\nDạng cơ bản đã mạnh, các dạng trang bị khác cũng cực kỳ mạnh. Nếu khắc phục được nhược điểm, V2 gần như không có sơ hở. Như các đơn vị ☆☆☆☆☆ khác, có thể quá áp đảo trước đối thủ ☆☆☆ trở xuống."
  ],
  [
    "強さ☆☆☆☆\nストライカーパックを交換しながら\n状況に対応する機体。エールで覚醒、\nソードで決めに行き、ランチャーで\n火力を取る。\n初手ターンは生ストライクなので注意。\nS.E.E.D.覚醒をどう活かすかが決め手。",
    "Sức mạnh ☆☆☆☆\nThay đổi Striker Pack tùy tình huống: Aile để thức tỉnh, Sword để kết liễu, Launcher để gây sát thương. Lưu ý lượt đầu ở dạng Strike cơ bản. Cách tận dụng thức tỉnh S.E.E.D. là chìa khóa."
  ],
  [
    "強さ☆☆☆☆☆\n覚醒中の性能は群を抜いており、\n扱いと出目しだいでは格上の\n機体に渡り合う。攻撃回数が\n少なめだが、代償で回数を\n増やせるため、ここぞと言う時に\n狩り取れる。",
    "Sức mạnh ☆☆☆☆☆\nSức mạnh vượt trội khi thức tỉnh. Tùy cách chơi và kết quả quay, có thể đối đầu với đơn vị mạnh hơn. Số lần tấn công khá ít, nhưng có thể trả tài nguyên để tăng lượt hành động và kết liễu đúng lúc."
  ],
  [
    "強さ☆☆☆\n慎重に攻めるか、大胆に攻めるか。\n回避を増やして相手を翻弄するか。\nハイリスクハイリターンの攻めが\n得意な機体。また、心もとないが\nエクシアリペアでの粘りも可能。\n俺がガンダムだ。",
    "Sức mạnh ☆☆☆\nTấn công thận trọng hay táo bạo? Tăng lượt né để làm đối thủ rối loạn? Mạnh về chiến thuật rủi ro cao, lợi ích lớn. Exia Repair cũng có thể giúp cầm cự dù khá yếu. Tôi là Gundam!"
  ],
  [
    "強さ☆☆☆\n本当は強さ☆☆だが、しっかり考えた\n運用を行えば格上と渡り合える、\n自由度が高い代わりに性能が低い\n玄人向け機体。\n全てを熟知して扱えば☆☆☆☆にも\n迫ることができる。",
    "Sức mạnh ☆☆☆\nThực ra sức mạnh khoảng ☆☆, nhưng nếu chơi có tính toán vẫn có thể đấu với đối thủ mạnh hơn. Linh hoạt nhưng chỉ số thấp, dành cho người chơi kinh nghiệm. Khi nắm vững mọi khả năng, có thể tiến gần mức ☆☆☆☆."
  ],
  [
    "強さ☆☆☆☆\nビームマグナムによる回避の強制、\n強力なNT-Dで立ち回る機体。普段も\nそこまで貧弱ではないが、本当に\n決めに行くのであれば、回避を特殊\n行動で使用し、覚醒値を溜めて\nNT-D覚醒を決めに行こう。",
    "Sức mạnh ☆☆☆☆\nÉp đối thủ né bằng Beam Magnum và tận dụng NT-D mạnh mẽ. Dạng thường không quá yếu, nhưng để kết liễu, hãy dùng lượt né cho kỹ năng đặc biệt, tích điểm thức tỉnh và kích hoạt NT-D."
  ],
  [
    "強さ☆☆☆☆☆\n宇宙用、大気圏パックからスタートし、\nスロットによって解放される換装先を\n状況に応じて使いこなし、全ての換装先を\n解禁した時に使えるパーフェクトパックで\n無慈悲に蹂躙する。\nパーフェクトパックは史上最強の性能を誇る。",
    "Sức mạnh ☆☆☆☆☆\nBắt đầu với Space Pack và Atmospheric Pack. Mở khóa các bộ trang bị qua ô hành động, dùng tùy tình huống. Khi mở khóa tất cả, Perfect Pack có thể áp đảo đối phương và sở hữu sức mạnh vượt trội."
  ],
  [
    "強さ☆☆☆\nHPがもりもり減る代わりに回避に\n特化した機体。常に相手に多く\nダメージを重ねなければ苦しい\n試合になるが、耐性による相性も\n押し付けて試合を優位に進めよう。",
    "Sức mạnh ☆☆☆\nChuyên né tránh đổi lại HP giảm nhiều. Nếu không liên tục gây sát thương lớn, trận đấu sẽ khó khăn. Hãy tận dụng khả năng kháng đòn để chiếm ưu thế."
  ],
  [
    "強さ☆☆☆☆☆\n非常に高い回避性能、無効化性能を\n持ち、HP実数値より遥かに高い防御\n性能をもつ。自動的に保護してくれる\nシステムが多いため、プレイヤーが\n考えることも少なく、手数も火力も\n高めである。",
    "Sức mạnh ☆☆☆☆☆\nKhả năng né và vô hiệu hóa đòn đánh rất cao, phòng thủ thực tế vượt xa chỉ số HP. Nhiều hệ thống bảo vệ tự động giúp giảm gánh nặng thao tác, số đòn đánh và sát thương cũng cao."
  ],
  [
    "強さ☆☆☆☆\n序盤は非常に貧弱だが、覚悟で\nスコアを上げるほど性能が飛躍する。\n機体HPとは別にパイロットHPの管理が\n必要な玄人向け機体。スコアXでは\n敵味方を巻き込む戦場支配が可能。",
    "Sức mạnh ☆☆☆☆\nRất yếu ở đầu trận, nhưng sức mạnh tăng vọt khi tăng Score bằng quyết tâm. Ngoài HP máy, còn cần quản lý HP phi công; phù hợp với người chơi kinh nghiệm. Score X cho phép kiểm soát chiến trường, ảnh hưởng cả hai bên."
  ],
  [
    "強さ☆☆\n高機動を活かした戦術を取る機体。\n回避をリソースに色々なことができ、\n活用次第では格上を上回る戦闘が\n可能。しかし、ふとした時に加速が\n高まりすぎて自爆してしまう。",
    "Sức mạnh ☆☆\nTận dụng cơ động cao và dùng lượt né làm tài nguyên cho nhiều chiến thuật. Có thể vượt qua đối thủ mạnh hơn nếu dùng tốt. Tuy nhiên, tăng tốc quá mức có thể tự nổ."
  ],
  [
    "強さ？？？\nストーリーモードの性能そのまま。\n自分だけのカスタムで自慢したり\nガチ～ネタ戦闘を楽しもう。\nクリエイトガンダムラボで性能を\n確認しておこう。",
    "Sức mạnh ???\nGiữ nguyên hiệu năng từ chế độ cốt truyện. Hãy khoe máy tùy chỉnh của riêng bạn và tận hưởng các trận đấu nghiêm túc hoặc vui nhộn. Kiểm tra hiệu năng tại Create Gundam Lab."
  ]
].map(([ja, vi]) => [normalize(ja), vi]));
for (const [ja, vi] of [["打破賭け：PLAYER A の結果待ち","Phá thế trận: chờ kết quả của PLAYER A"],["PLAYER A端末でシミュレーション結果を確定します。","Kết quả mô phỏng được xác định trên thiết bị của PLAYER A."],["打破賭け：0〜10を選択","Phá thế trận: chọn từ 0 đến 10"],["未選択","Chưa chọn"],["0 放棄","0 Bỏ cược"],["自分側のベットのみ選択できます","Chỉ được chọn mức cược của mình"],["打破賭け 結果","Kết quả Phá thế trận"],["素点","Điểm gốc"],["回復減算","Trừ hồi HP"],["ベット","Cược"],["勝者","Bên thắng"],["取得ボーナス行動権","Lượt hành động thưởng"],["同点：賭け直し可能","Hòa: có thể cược lại"],["機目","Máy"],["加算ダメージ","Sát thương cộng"],["賭け直す","Cược lại"]]) dictionary.set(normalize(ja),vi);
const unitNames = [["フリーダムガンダム(S.E.E.D.発動)","Freedom Gundam (S.E.E.D.)"],["ガンダム(ﾏｸﾞﾈｯﾄｺｰﾃｨﾝｸﾞ)","Gundam (Magnet Coating)"],["クリエイトガンダムリベラル","Create Gundam Liberal"],["シャイニングガンダム","Shining Gundam"],["ウイングガンダムゼロ","Wing Gundam Zero"],["ガンダム・バルバトス","Gundam Barbatos"],["ガンダム・エアリアル","Gundam Aerial"],["ガンダムキャリバーン","Gundam Calibarn"],["ストライクガンダム","Strike Gundam"],["フリーダムガンダム","Freedom Gundam"],["ユニコーンガンダム","Unicorn Gundam"],["ガンダムエクシア","Gundam Exia"],["V2ガンダム","V2 Gundam"],["ジェガンD型","Jegan Type D"],["Zガンダム","Z Gundam"],["G-セルフ","G-Self"],["ヅダ","Zudah"]];
function displayName(text) {
  for (const [ja, vi] of unitNames) if (text === ja) return vi;
  return text;
}
function namesInLine(text) {
  for (const name of ["ザクⅡ(一般兵)", "グフ", "モビルジン"]) text = text.split(name).join(statsTextVi(name) || name);
  text = finalNameVi(text);
  text = advancedNameVi(text);
  text = packNameVi(text);
  text = unitNameVi(text);
  for (const [ja, vi] of unitNames) text = text.split(ja).join(vi);
  return text;
}
export function tr(value) {
  if (language !== "vi" || typeof value !== "string") return value;
  const s = normalize(value);
  if (!s) return value;
  if (dictionary.has(s)) return dictionary.get(s);
  const onlineText = onlineTextVi(value);
  if (onlineText !== null) return onlineText;
  const cpuSelect = cpuSelectVi(value);
  if (cpuSelect !== null) return cpuSelect;
  const cpu = cpuUnitVi(value, tr);
  if (cpu !== null) return cpu;
  const statsText = statsTextVi(s);
  if (statsText !== null) return statsText;
  const final = finalUnitVi(value, tr);
  if (final !== null) return final;
  const advanced = advancedUnitVi(value, tr);
  if (advanced !== null) return advanced;
  const pack = packUnitVi(value);
  if (pack !== null) return pack;
  const classic = classicUnitVi(value);
  if (classic !== null) return classic;
  let m;
  if ((m=s.match(/^(\d+)発目：\s*(\d+(?:\.\d+)?)ダメージ$/))) return "Đòn "+m[1]+": "+m[2]+" sát thương";
  if ((m=s.match(/^回避:\s*(.*)$/))) return "Né: "+m[1];
  if ((m=s.match(/^会心(\d+(?:\.\d+)?)%$/))) return "Chí mạng "+m[1]+"%";
  if ((m=s.match(/^攻撃無効蓄積:(\d+)$/))) return "Tích lũy vô hiệu: "+m[1];
  if ((m=s.match(/^統合HP:(.*)$/))) return "HP chung: "+m[1];
  if ((m=s.match(/^統合回避:(.*)$/))) return "Né chung: "+m[1];
  if ((m=s.match(/^現在:(.*)$/))) return "Hiện tại: "+m[1];
  if ((m=s.match(/^現在(PLAYER [AB])操作待機中$/))) return "Chờ "+m[1]+" hành động";
  if ((m=s.match(/^(PLAYER [AB]|CPU|BOSS): 未選択$/))) return m[1]+": Chưa chọn";
  if ((m=s.match(/^選択中: (.+)$/))) return "Đang chọn: "+namesInLine(m[1]);
  if ((m=s.match(/^(.+) に決定$/))) return "Chọn "+namesInLine(m[1]);
  if ((m=s.match(/^(PLAYER [AB]|CPU|BOSS): (.+)$/))) return m[1]+": "+namesInLine(m[2]);
  if ((m=s.match(/^(.*?)\s*\[(統合型|分散型|撃墜|全滅)\]$/))) return namesInLine(m[1])+" ["+(dictionary.get(m[2])||dictionary.get("["+m[2]+"]")?.slice(1,-1)||m[2])+"]";
  if ((m=s.match(/^(.+?)\s*の(行動|連続行動|特殊追撃|追撃|予約攻撃|予約アクション)$/))) {
    const labels={"行動":"hành động","連続行動":"hành động liên tiếp","特殊追撃":"tấn công tiếp đặc biệt","追撃":"tấn công tiếp","予約攻撃":"tấn công đã lên lịch","予約アクション":"hành động đã lên lịch"};
    return namesInLine(m[1])+" – "+labels[m[2]];
  }
  if ((m=s.match(/^(.+?)\s*の回避が\s*(\d+)\s*増加$/))) return namesInLine(m[1])+" tăng "+m[2]+" lượt né";
  if ((m=s.match(/^(.+?)\s*が\s*(\d+)\s*回復$/))) return namesInLine(m[1])+" hồi "+m[2]+" HP";
  if ((m=s.match(/^(.+?)は撃墜された$/))) return namesInLine(m[1])+" đã bị hạ";
  if ((m=s.match(/^(.+?)\s*は行動を完了$/))) return namesInLine(m[1])+" đã hoàn thành hành động";
  if ((m=s.match(/^(.+?)が援護防御：回避1消費、(\d+)ダメージ$/))) return namesInLine(m[1])+" đỡ đòn hộ: tiêu hao 1 lượt né, nhận "+m[2]+" sát thương";
  if ((m=s.match(/^(.+?)\s*が\s*([12])番機を挑発しました$/))) return m[1]+" đã khiêu khích đơn vị "+m[2];
  if ((m=s.match(/^(.+?)\s*が決戦を受けました$/))) return m[1]+" đã chấp nhận quyết đấu";
  if ((m=s.match(/^シールド \(残り:(\d+)\)( \[展開中\])?$/))) return "Khiên (còn "+m[1]+")"+(m[2]?" [Đang bật]":"");
  if ((m=s.match(/^シールド残り:(\d+)\/3$/))) return "Khiên còn: "+m[1]+"/3";
  if ((m=s.match(/^S\.E\.E\.D\.覚醒 残(\d+)ターン$/))) return "S.E.E.D. còn "+m[1]+" lượt";
  if ((m=s.match(/^バレルロール：回避6消費、行動回数\+1（(\d+)\/2）$/))) return "Barrel Roll: tiêu hao 6 lượt né, +1 lượt hành động ("+m[1]+"/2)";
  if ((m=s.match(/^1EX ラケルタ連撃 20ダメージ×(\d+)回$/))) return "1EX Lacerta liên kích: 20 sát thương ×"+m[1];
  if ((m=s.match(/^20ダメージ×(\d+)回。格闘、ビーム属性、S\.E\.E\.D\.中は橙必中。$/))) return "20 sát thương ×"+m[1]+". Cận chiến, beam. Không thể né trong S.E.E.D. (màu cam).";
  if ((m=s.match(/^出目: (.+)$/))) return "Kết quả: "+tr(m[1]);
  if ((m=s.match(/^(\d+)回目スロット行動：(\d+)\.(.+)$/))) return "Lần quay "+m[1]+": "+m[2]+". "+tr(m[3]);
  if ((m=s.match(/^(\d+\.)\s*(.+)$/))) return m[1]+" "+tr(m[2]);
  if ((m=s.match(/^(?:(\d+EX)\s+)?回避\s*(\d+)回$/))) return (m[1]?m[1]+" ":"")+"Né +"+m[2];
  if ((m=s.match(/^(?:(\d+EX)\s+)?回復\s*(\d+)$/))) return (m[1]?m[1]+" ":"")+"Hồi "+m[2]+" HP";
  if ((m=s.match(/^HP(\d+)回復$/))) return "Hồi "+m[1]+" HP";
  if ((m=s.match(/^(.+)\s+(\d+)ダメージ(?:×(\d+)回)?$/))) return m[1]+": "+m[2]+" sát thương"+(m[3]?" ×"+m[3]:"");
  if ((m=s.match(/^(\d+)ダメージ(?:×(\d+)回)?。?(射撃|格闘)(?:、ビーム属性)?$/))) return m[1]+" sát thương"+(m[2]?" ×"+m[2]:"")+". "+(m[3]==="射撃"?"Tầm xa":"Cận chiến")+(s.includes("ビーム属性")?", beam":"")+".";
  if (value.includes("\n")) return value.split("\n").map(line => tr(line)).join("\n");
  return displayName(value);
}
export function translateTree(root) {
  if (language !== "vi" || !root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.nodeValue;
    const translated = tr(original);
    if (translated !== original) node.nodeValue = original.match(/^\s*/)[0] + translated + original.match(/\s*$/)[0];
  }
}
