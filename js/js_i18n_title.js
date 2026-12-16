import { refreshOnlineRoomStatus } from "./js_online_display.js";
import { setDisplayLanguage, tr } from "./js_i18n_battle.js";
// GUNDAM BATTLE SLOT: title-screen localization, phase 1.
// Source: main @ 1676cd5c9bdd42fa389ac72afe67292110f4c6f3, index.html.
// Only static title text is translated. Do not translate battle state or logs here.
const STORAGE_KEY = "gbs_display_language";
const normalize = (s) => s.trim().replace(/\s+/g, " ");
const pairs = [
  [
    "ストーリーモード",
    "Chế độ cốt truyện"
  ],
  [
    "1on1",
    "1 đấu 1"
  ],
  [
    "2on2",
    "2 đấu 2"
  ],
  [
    "1vsCPU",
    "1 đấu CPU"
  ],
  [
    "2vsCPU",
    "2 đấu CPU"
  ],
  [
    "このゲームを遊び尽くすためのストーリーモード。育成要素やチュートリアルもあります。 ※現在チャプター1フリー戦闘直後にチャプター2戦闘ができない不具合の改善を試みてます。 御手数ですがチャプター1クリア後はページを再更新してください。",
    "Khám phá toàn bộ trò chơi qua chế độ cốt truyện, có cả hệ thống phát triển nhân vật và hướng dẫn. Hiện đang sửa lỗi không thể vào trận chiến Chương 2 ngay sau trận tự do ở Chương 1. Vui lòng tải lại trang sau khi hoàn thành Chương 1."
  ],
  [
    "1画面で二機操作できるモード。ひとりでの研究や友人がそばにいる時におすすめ。",
    "Điều khiển hai đơn vị trên cùng một màn hình. Phù hợp để tự thử nghiệm chiến thuật hoặc chơi cùng bạn bè ở bên cạnh."
  ],
  [
    "1vsボス",
    "1 đấu Boss"
  ],
  [
    "2vsボス",
    "2 đấu Boss"
  ],
  [
    "特別なボスキャラクターと戦うチャレンジソロモード。腕試しに。",
    "Chế độ thử thách một người, đối đầu với các Boss đặc biệt. Hãy thử sức mình!"
  ],
  [
    "CPUとの対戦モード。初めは初心者向けから。慣れてきたら強い機体と戦ってみよう",
    "Chế độ đấu với máy (CPU). Hãy bắt đầu với đối thủ dành cho người mới, rồi thử sức với các đơn vị mạnh hơn khi đã quen."
  ],
  [
    "オンライン1on1",
    "1 đấu 1 online"
  ],
  [
    "オンライン2on2",
    "2 đấu 2 online"
  ],
  [
    "4桁のオンラインパスを友人に教えるだけで対戦できます。従来の招待URLも利用できます。",
    "Chỉ cần gửi mã phòng 4 chữ số cho bạn bè để đấu online. Vẫn có thể dùng liên kết mời cũ."
  ],
  ["4桁パスで参加", "Vào phòng bằng mã 4 chữ số"],
  [
    "遊び方説明",
    "Hướng dẫn chơi"
  ],
  [
    "ガンダムバトルスロットは、相手のHPをバトエン形式の6つの項目をランダムに選択して、勝利を目指す、スマホ用ブラウザバトルゲームです。",
    "Gundam Battle Slot là trò chơi đối kháng trên trình duyệt điện thoại. Mỗi lần hành động, một trong sáu ô được chọn ngẫu nhiên theo kiểu bút chì chiến đấu (Battle Pencil). Mục tiêu là đánh bại đối thủ bằng cách giảm HP của họ."
  ],
  [
    "HPの下に表示されるのは、回避所持数。数字の数分、1につき1回の攻撃を回避できます。",
    "Số dưới HP là số lượt né tránh hiện có. Mỗi lượt né cho phép tránh một đòn tấn công."
  ],
  [
    "スロット項目の武装一覧はタップすると武器の詳細が見れます。",
    "Chạm vào tên vũ khí trong các ô hành động để xem thông tin chi tiết."
  ],
  [
    "特殊行動は、スロットとは関係ない特殊能力です。説明を理解して適切なタイミングで実行出来れば勝利に大きく働きますが、使わなくてもゲームは成立します。",
    "Hành động đặc biệt là kỹ năng không phụ thuộc vào việc quay ô hành động. Hiểu rõ kỹ năng và sử dụng đúng thời điểm sẽ giúp bạn dễ giành chiến thắng hơn, nhưng bạn vẫn có thể chơi mà không dùng chúng."
  ],
  [
    "スロット行動ボタンを押すと、スロット行動が出ます。相手は、その出た結果を見て対応をします。",
    "Nhấn nút Quay ô hành động để nhận kết quả ngẫu nhiên. Đối thủ sẽ lựa chọn cách ứng phó dựa trên kết quả đó."
  ],
  [
    "シミュレーションは、もし今スロット行動を押していたら何の出目が出たのか？というリハーサルができます。ランダムなので、気休めになればいいですね。",
    "Mô phỏng cho phép quay thử một ô hành động. Kết quả chỉ là ngẫu nhiên, không đảm bảo lần quay thật sẽ giống như vậy."
  ],
  [
    "出来る行動が終わったら、任意でターン終了を押します。相手のターンになるので、相手の行動を処理しましょう。",
    "Khi đã thực hiện xong các hành động muốn làm, nhấn Kết thúc lượt. Sau đó đến lượt đối thủ; hãy xử lý các hành động của họ."
  ],
  [
    "まずは1vs1の戦いに慣れましょう！",
    "Hãy làm quen với các trận đấu 1 đấu 1 trước nhé!"
  ],
  [
    "2on2ルールはこちら",
    "Xem luật đấu 2 đấu 2 tại đây"
  ],
  [
    "モード説明",
    "Các chế độ chơi"
  ],
  [
    "1on1、2on2",
    "1 đấu 1, 2 đấu 2"
  ],
  [
    "ひとつの端末でふたりで遊ぶモード。1on1は1機ずつ、2on2は2機ずつ選んで戦うモードです。",
    "Hai người chơi trên cùng một thiết bị. Mỗi người chọn một đơn vị ở chế độ 1 đấu 1 hoặc hai đơn vị ở chế độ 2 đấu 2."
  ],
  [
    "1vsボス、2vsボス",
    "1 đấu Boss, 2 đấu Boss"
  ],
  [
    "1人用のチャレンジモード。プレイヤーや他のCPUとは全然違う、ボスキャラと戦えます。",
    "Chế độ thử thách một người. Bạn sẽ đối đầu với những Boss rất khác so với người chơi và các đối thủ CPU thông thường."
  ],
  [
    "1vsCPU、2vsCPU",
    "1 đấu CPU, 2 đấu CPU"
  ],
  [
    "1人用のシミュレーションバトルモード。人操作の要らないCPUとガチマッチが出来ます。初心者向け機体はザク、グフ、モビルジンの順で手強くなっています。",
    "Chế độ đấu mô phỏng một người. Bạn có thể đấu nghiêm túc với CPU mà không cần người thứ hai điều khiển. Các đối thủ dành cho người mới có độ khó tăng dần: Zaku, Gouf, Mobile GINN."
  ],
  [
    "オンライン1on1、オンライン2on2",
    "1 đấu 1 online, 2 đấu 2 online"
  ],
  [
    "Webページ上で、離れた友人と遊べるモードです。部屋を作成し、そのIDを教えて入力することでマッチングできます。2on2はまだ未整備です。",
    "Chơi cùng bạn bè ở xa trên trình duyệt. Tạo phòng, gửi mã phòng cho bạn bè để họ nhập mã và tham gia trận đấu. Chế độ 2 đấu 2 vẫn đang được hoàn thiện."
  ],
  [
    "2on2モードの説明",
    "Hướng dẫn chế độ 2 đấu 2"
  ],
  [
    "2機を選ぶと、フォーカス機体、パートナー機体で別れます。戦型に分散型、統合型があり、それぞれ特徴があります。",
    "Sau khi chọn hai đơn vị, một đơn vị sẽ là mục tiêu chính và đơn vị còn lại là đồng đội. Có hai đội hình: tách riêng và hợp nhất, mỗi đội hình có đặc điểm riêng."
  ],
  [
    "分散型",
    "Đội hình tách riêng"
  ],
  [
    "HPが別々に別れ、自分の選んだフォーカス機体のみが相手の行動の処理をします。援護防御を選択すると、パートナー機体の回避を1消費して、パートナー機体がそのダメージの半分のダメージを受けます。また、「挑発」を使用できます。",
    "HP của hai đơn vị được tính riêng. Chỉ đơn vị được chọn làm mục tiêu chính xử lý hành động của đối thủ. Khi chọn Đỡ đòn hộ, đồng đội tiêu hao một lượt né và nhận một nửa sát thương thay cho đơn vị chính. Bạn cũng có thể dùng Khiêu khích."
  ],
  [
    "統合型",
    "Đội hình hợp nhất"
  ],
  [
    "HPと回避所持数が統合され、相手の行動の処理を2機分のHPと回避数で処理します。各機の特性も1機体として扱い、特殊行動効果も重複します。解除時は、統合直前に保持していたHP、回避の比率通りに振り分けされます。",
    "HP và số lượt né của hai đơn vị được hợp nhất để xử lý hành động của đối thủ. Đặc tính của cả hai được áp dụng như một đơn vị, và hiệu ứng hành động đặc biệt có thể cộng dồn. Khi tách riêng trở lại, HP và lượt né được phân bổ theo tỷ lệ trước khi hợp nhất."
  ],
  [
    "挑発",
    "Khiêu khích"
  ],
  [
    "挑発を行うと、5ターン間発動者のフォーカス機体がロックされ、相手に分散型とフォーカス機体の指定要求ができます。要求された機体の文字色は青くなります。要求通りにしない場合、相手からの攻撃ダメージが1.5倍になります。",
    "Khi dùng Khiêu khích, đơn vị chính của người kích hoạt bị khóa trong 5 lượt. Bạn có thể yêu cầu đối thủ chuyển sang đội hình tách riêng và chỉ định đơn vị chính của họ. Tên đơn vị được chỉ định chuyển sang màu xanh dương. Nếu không làm theo yêu cầu, sát thương nhận từ đối phương tăng lên 1,5 lần."
  ],
  [
    "決闘",
    "Quyết đấu"
  ],
  [
    "挑発を発動中に選ぶとお互いのフォーカス機体同士のダメージ数値が2倍になります。",
    "Chọn Quyết đấu khi Khiêu khích đang có hiệu lực để tăng gấp đôi sát thương giữa hai đơn vị chính."
  ],
  [
    "打破",
    "Phá thế trận"
  ],
  [
    "両者が任意で発動可能。0～10までのボタンから選択し、その回数分スロット行動のシミュレーションを行います。ダメージ合計が多かった方にボーナス行動権が付与され、勝者側から先行になり仕切り直します。",
    "Cả hai bên có thể chọn kích hoạt Phá thế trận. Chọn một số từ 0 đến 10 để mô phỏng số lần quay tương ứng. Bên có tổng sát thương cao hơn được thưởng lượt hành động và đi trước khi trận đấu tiếp tục."
  ],
  [
    "打破シミュレーションのダメージはそのまま加算、回復は相手ダメージ量をその分マイナス、回避そのほかはハズレ扱いです。ただし、仕切り直し時に回避数などは引き継がれます。",
    "Trong mô phỏng Phá thế trận, sát thương được cộng trực tiếp; hồi HP trừ một lượng tương ứng khỏi tổng sát thương của đối thủ; né tránh và các kết quả khác được tính là không trúng kết quả có lợi. Tuy nhiên, khi trận đấu tiếp tục, các giá trị như số lượt né vẫn được giữ lại."
  ],
  [
    "シミュレーション中の強化状態のターンは消費されます。逆に、シミュレーション中に強化状態になった場合はそのまま仕切り直し時に継続されます。",
    "Thời gian còn lại của trạng thái cường hóa vẫn bị tiêu hao trong mô phỏng. Nếu kích hoạt trạng thái cường hóa trong mô phỏng, trạng thái đó tiếp tục có hiệu lực khi trận đấu tiếp tục."
  ],
  [
    "ボーナス行動権は賭けたターン数比率によって変化し、最大は+5ターン、最低保証は+1ターンです。打破後、挑発の再使用には5ターンのクールタイムが発生します。",
    "Số lượt hành động thưởng thay đổi theo tỷ lệ số lượt đã cược, tối đa +5 lượt và tối thiểu +1 lượt. Sau Phá thế trận, phải chờ 5 lượt mới có thể dùng lại Khiêu khích."
  ],
  [
    "アップデート情報",
    "Thông tin cập nhật"
  ],
  [
    "2025/7/10 ストーリーモードチャプター3まで実装。 アップデート開始、アップデート中はエラーで動作が止まる場合があります。 動く状態の時は遊んでも大丈夫です。安心して遊んでください。",
    "10/07/2025: Đã triển khai chế độ cốt truyện đến Chương 3. Trong quá trình cập nhật, trò chơi có thể dừng do lỗi. Nếu trò chơi hoạt động bình thường, bạn vẫn có thể yên tâm chơi."
  ],
  [
    "アップデート一覧",
    "Danh sách cập nhật"
  ],
  [
    "・同行機体の不具合修正 ・同行機体のドロップ修正 ・同行機体条件が分かるようになりました ・クリエイトガンダムリベラルの全モード使用権解放 ・ストーリーショップ機能の追加 不具合情報気軽に見つけたらガンガンください。",
    "• Sửa lỗi đơn vị đồng hành\n• Sửa lỗi phần thưởng rơi ra của đơn vị đồng hành\n• Hiển thị điều kiện để có đơn vị đồng hành\n• Mở quyền dùng Create Gundam Liberal trong mọi chế độ\n• Thêm cửa hàng cốt truyện\nNếu phát hiện lỗi, hãy báo cho chúng tôi nhé!"
  ]
];
const dictionary = new Map(pairs.map(([ja, vi]) => [normalize(ja), vi]));
const title = document.getElementById("title");
const jaButton = document.getElementById("gbsLanguageJa");
const viButton = document.getElementById("gbsLanguageVi");
const notice = document.getElementById("gbsLanguageNotice");
if (title && jaButton && viButton && notice) {
  // Exclude player/account state, generated story screens and battle screens.
  const roots = title.querySelectorAll(".titleModeBlock, .howToBox, .updateInfoBox");
  const originals = new Map();
  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (dictionary.has(normalize(node.nodeValue))) originals.set(node, node.nodeValue);
    }
  }
  const fixedBattleText = [["#select > h2","機体選択"],["#backFromSelectBtn","タイトルに戻る"],["#executeSlotBtn","スロット行動実行"],["#executeUnit1SlotBtn","1単独行動"],["#executeUnit2SlotBtn","2単独行動"],["#simulateSlotBtn","シミュレーション"],["#endTurnBtn","ターン終了"]];
  fixedBattleText.push(
    ["#playerStatsPanel > h2", "戦績確認"], ["#closePlayerStatsBtn", "閉じる"],
    ["#playerStatsBtn", "戦績確認"], [".player-card-panel > h2", "プレイヤーカード"],
    ["#playerLoginBtn", "ログイン"], ["#playerRegisterBtn", "新規登録"],
    ["#playerLogoutBtn", "ログアウト"]
  );
  fixedBattleText.push(
    ["#onlineRoom > h2", "オンライン対戦 β"], ["#createOnlineRoomBtn", "部屋を作る"],
    ["#joinOnlineRoomBtn", "部屋に入る"], ["#spectateOnlineRoomBtn", "観戦する"],
    ["#randomSpectateRoomBtn", "ランダム観戦"], ["#backFromOnlineRoomBtn", "タイトルに戻る"],
    ["#onlinePassJoinHeading", "4桁パスで参加"], ["#onlinePassJoinHelp", "友達から教えてもらった4桁のパスを入力してください。"],
    ["#joinOnlinePassBtn", "パスで参加"], ["#onlinePassHostHeading", "部屋を作る"], ["#onlineHostModeLabel", "対戦形式"],
    ["#onlinePassShareHelp", "この4桁を友達に教えてください。"], ["#copyOnlinePassBtn", "パスをコピー"], ["#onlineLegacySummary", "従来方式・観戦"]
  );
  const apply = (language) => {
    setDisplayLanguage(language);
    document.dispatchEvent(new Event("gbs-display-language-change"));
    for (const [selector, original] of fixedBattleText) {
      const el = document.querySelector(selector);
      if (el) el.textContent = tr(original);
    }
    const roomInput = document.getElementById("onlineRoomIdInput");
    if (roomInput) roomInput.placeholder = tr("部屋IDを入力");
    refreshOnlineRoomStatus(document.getElementById("onlineRoomStatus"));
    const vi = language === "vi";
    for (const [node, original] of originals) {
      if (!node.isConnected) continue;
      const translation = dictionary.get(normalize(original));
      node.nodeValue = vi ? original.match(/^\s*/)[0] + translation + original.match(/\s*$/)[0] : original;
    }
    for (const root of roots) root.lang = vi ? "vi" : "ja";
    notice.hidden = !vi;
    jaButton.setAttribute("aria-pressed", String(!vi));
    viButton.setAttribute("aria-pressed", String(vi));
    jaButton.disabled = !vi;
    viButton.disabled = vi;
  };
  let saved = "ja";
  try { saved = localStorage.getItem(STORAGE_KEY) || "ja"; } catch {}
  apply(saved);
  const selectLanguage = (language) => {
    apply(language);
    try { localStorage.setItem(STORAGE_KEY, language); } catch {}
  };
  jaButton.addEventListener("click", () => selectLanguage("ja"));
  viButton.addEventListener("click", () => selectLanguage("vi"));
}
