// Verified display strings: V2 and Strike, source 83f93b0ddaf25a87f1b5533f95dc2f8c7e7bffb4.
const packNormalize = s => s.trim().replace(/\s+/g," ");
const packEntries = new Map([
  [
    "V2ガンダム",
    "V2 Gundam"
  ],
  [
    "V2アサルトガンダム",
    "V2 Assault Gundam"
  ],
  [
    "V2バスターガンダム",
    "V2 Buster Gundam"
  ],
  [
    "V2ガンダム(キャノン装備)",
    "V2 Gundam (Cannon)"
  ],
  [
    "V2アサルトバスターガンダム",
    "V2 Assault Buster Gundam"
  ],
  [
    "V2アサルトバスターガンダム(キャノン装備)",
    "V2 Assault Buster Gundam (Cannon)"
  ],
  [
    "V2ガンダム（通常）",
    "V2 Gundam (thường)"
  ],
  [
    "ストライクガンダム",
    "Strike Gundam"
  ],
  [
    "エールストライクガンダム",
    "Aile Strike Gundam"
  ],
  [
    "ソードストライクガンダム",
    "Sword Strike Gundam"
  ],
  [
    "ランチャーストライクガンダム",
    "Launcher Strike Gundam"
  ],
  [
    "通常ストライク",
    "Strike thường"
  ],
  [
    "エールストライク",
    "Aile Strike"
  ],
  [
    "ソードストライク",
    "Sword Strike"
  ],
  [
    "ランチャーストライク",
    "Launcher Strike"
  ],
  [
    "バルカン",
    "Súng Vulcan"
  ],
  [
    "ビームサーベル",
    "Kiếm beam"
  ],
  [
    "ビームライフル",
    "Súng beam"
  ],
  [
    "光の翼",
    "Wings of Light"
  ],
  [
    "特性",
    "Đặc tính"
  ],
  [
    "シールド",
    "Khiên"
  ],
  [
    "換装",
    "Đổi trang bị"
  ],
  [
    "マルチプルアサルト追撃",
    "Multiple Assault đánh tiếp"
  ],
  [
    "牽制射撃",
    "Bắn kiềm chế"
  ],
  [
    "強襲格闘",
    "Đột kích cận chiến"
  ],
  [
    "ヴェスバー",
    "VSBR"
  ],
  [
    "メガビームシールド",
    "Mega Beam Shield"
  ],
  [
    "メガビームキャノン",
    "Mega Beam Cannon"
  ],
  [
    "ビームスプレーポッド",
    "Beam Spray Pod"
  ],
  [
    "チャージ",
    "Nạp năng lượng"
  ],
  [
    "大口径ビームサーベル",
    "Kiếm beam cỡ lớn"
  ],
  [
    "大口径ビームキャノン",
    "Pháo beam cỡ lớn"
  ],
  [
    "出力安定化",
    "Ổn định công suất"
  ],
  [
    "命中補正最大",
    "Hiệu chỉnh chính xác tối đa"
  ],
  [
    "マイクロミサイルポッド",
    "Micro Missile Pod"
  ],
  [
    "マルチプルランチャー",
    "Multiple Launcher"
  ],
  [
    "光の翼カウンター",
    "Wings of Light phản công"
  ],
  [
    "ｲｰｹﾞﾙｼｭﾃﾙﾝ",
    "Igelstellung"
  ],
  [
    "バズーカ",
    "Bazooka"
  ],
  [
    "高ｴﾈﾙｷﾞｰﾋﾞｰﾑﾗｲﾌﾙ",
    "Súng beam năng lượng cao"
  ],
  [
    "ｱｰﾏｰｼｭﾅｲﾀﾞｰ",
    "Armor Schneider"
  ],
  [
    "特性.PS装甲",
    "Đặc tính: giáp PS"
  ],
  [
    "ストライカーパック換装",
    "Đổi Striker Pack"
  ],
  [
    "キック",
    "Đá"
  ],
  [
    "OSチェック",
    "Kiểm tra OS"
  ],
  [
    "ﾏｲﾀﾞｽﾒｯｻｰ",
    "Midas Messer"
  ],
  [
    "アンカー捕縛",
    "Trói bằng neo"
  ],
  [
    "対艦刀ｼｭﾍﾞﾙﾄ・ｹﾞﾍﾞｰﾙ",
    "Kiếm chống hạm Schwert Gewehr"
  ],
  [
    "ｲｰｹﾞﾙｼｭﾃﾙﾝ牽制",
    "Igelstellung bắn kiềm chế"
  ],
  [
    "一閃",
    "Một nhát chém"
  ],
  [
    "覚醒",
    "Thức tỉnh"
  ],
  [
    "ｺﾝﾎﾞｳｪﾎﾟﾝﾎﾟｯﾄﾞ",
    "Combo Weapon Pod"
  ],
  [
    "タックル",
    "Húc"
  ],
  [
    "アグニ(砲撃)",
    "Agni (pháo kích)"
  ],
  [
    "アグニ(照射砲)",
    "Agni (chiếu tia)"
  ],
  [
    "アグニ(フルチャージ)",
    "Agni (nạp đầy)"
  ],
  [
    "アグニ(出力解放)",
    "Agni (giải phóng công suất)"
  ],
  [
    "対艦刀ｼｭﾍﾞﾙﾄ・ｹﾞﾍﾞｰﾙ連撃",
    "Schwert Gewehr liên kích"
  ],
  [
    "短期決戦",
    "Quyết chiến chớp nhoáng"
  ],
  [
    "アグニ出力解放",
    "Agni giải phóng công suất"
  ],
  [
    "通常",
    "Thường"
  ],
  [
    "次のターンの攻撃を無効化し、無効化成功時に80ダメージ格闘ビーム軽減不可で反撃。",
    "Vô hiệu hóa đòn tấn công trong lượt tiếp theo; khi vô hiệu thành công, phản công 80 sát thương cận chiến, beam, không thể giảm sát thương."
  ],
  [
    "A/B/C装備は初期3、最大10まで蓄積。未装備ならターン終了時+1、装備中はターン終了時-1。蓄積0で通常V2へ戻る。",
    "Mỗi trang bị A/B/C bắt đầu với 3 điểm tích lũy, tối đa 10. Cuối lượt, trang bị không dùng +1 điểm, trang bị đang dùng -1 điểm. Khi điểm về 0, trở lại V2 thường."
  ],
  [
    "3回まで、1ターン間の相手の攻撃ダメージを半減する。",
    "Dùng tối đa 3 lần, giảm một nửa sát thương tấn công của đối thủ trong 1 lượt."
  ],
  [
    "通常/A/B/C/AB/ABCへ換装。対象装備の蓄積がすべて3以上必要。換装時、通常換装はHP50回復、アサルトバスター系はHP100回復。",
    "Đổi sang dạng thường/A/B/C/AB/ABC. Tất cả trang bị cần dùng phải có ít nhất 3 điểm tích lũy. Khi đổi trang bị, hồi 50 HP với dạng thông thường hoặc 100 HP với các dạng Assault Buster."
  ],
  [
    "通常/A/B/C/AB/ABCへ換装。対象装備の蓄積がすべて3以上必要。",
    "Đổi sang dạng thường/A/B/C/AB/ABC. Tất cả trang bị cần dùng phải có ít nhất 3 điểm tích lũy."
  ],
  [
    "4の行動選択時、回避2消費で4EXを続けて発動。",
    "Khi chọn ô 4, tiêu hao 2 lượt né để kích hoạt tiếp 4EX."
  ],
  [
    "20ダメージ＋回避1＋回避ストック最大値+1。射撃",
    "20 sát thương +1 lượt né, tăng giới hạn né thêm 1. Tầm xa."
  ],
  [
    "回避3回＋補填分の回避ストック最大値増加",
    "Tăng 3 lượt né và tăng giới hạn né theo phần cần bổ sung."
  ],
  [
    "15ダメージ×所持回避数。0の時60ダメージ。格闘",
    "15 sát thương × số lượt né hiện có. Nếu có 0 lượt né, gây 60 sát thương. Cận chiến."
  ],
  [
    "50ダメージ＋回避2＋回避ストック最大値+2。格闘。ビーム。軽減不可",
    "50 sát thương +2 lượt né, tăng giới hạn né thêm 2. Cận chiến, beam, không thể giảm sát thương."
  ],
  [
    "所持回避数×20ダメージ。射撃。ビーム。0の時不発",
    "Số lượt né hiện có ×20 sát thương. Tầm xa, beam. Không phát động nếu có 0 lượt né."
  ],
  [
    "毎ターンHP-10、回避ストック最大値-1。最大値0でV2へ戻りHP50回復。A蓄積をターン終了時に-1し、0で通常V2へ戻る。",
    "Mỗi lượt mất 10 HP và giảm giới hạn né đi 1. Khi giới hạn về 0, trở lại V2 và hồi 50 HP. Cuối lượt giảm 1 điểm tích lũy A; về 0 thì trở lại V2 thường."
  ],
  [
    "3回のみ、相手の攻撃ダメージを1ターン間無効化する。アサルトと回数共有。",
    "Dùng tối đa 3 lần, vô hiệu hóa sát thương tấn công của đối thủ trong 1 lượt. Số lần dùng chung với Assault."
  ],
  [
    "回復 50＋回避 2回",
    "Hồi 50 HP +2 lượt né"
  ],
  [
    "HP50回復＋回避2",
    "Hồi 50 HP và tăng 2 lượt né."
  ],
  [
    "50ダメージ。格闘。ビーム。軽減不可。命中時50回復",
    "50 sát thương. Cận chiến, beam, không thể giảm sát thương. Hồi 50 HP khi đánh trúng."
  ],
  [
    "毎ターンHP-20。4EX追撃消費回避1。スロット3が50%で3EX。2ターン目以降20%で2EX、3回使用でV2へ戻る。B蓄積をターン終了時に-1し、0で通常V2へ戻る。",
    "Mỗi lượt mất 20 HP. Đánh tiếp 4EX tiêu hao 1 lượt né. Ô 3 có 50% xác suất thành 3EX. Từ lượt thứ 2, có 20% xác suất thành 2EX; dùng 3 lần thì trở lại V2. Cuối lượt giảm 1 điểm tích lũy B; về 0 thì trở lại V2 thường."
  ],
  [
    "4の行動選択時、回避2消費で4EXを続けて発動。バスター特性で消費1。",
    "Khi chọn ô 4, tiêu hao 2 lượt né để kích hoạt tiếp 4EX. Nhờ đặc tính Buster, chỉ tiêu hao 1 lượt né."
  ],
  [
    "回避 +1＋チャージ",
    "Né +1 và nạp năng lượng"
  ],
  [
    "回避1回＋キャノン系攻撃数値+5",
    "Tăng 1 lượt né và tăng chỉ số tấn công Cannon thêm 5."
  ],
  [
    "キャノン系攻撃数値+20",
    "Tăng chỉ số tấn công Cannon thêm 20."
  ],
  [
    "150ダメージ＋チャージ加算。格闘。ビーム",
    "150 sát thương + điểm nạp năng lượng. Cận chiến, beam."
  ],
  [
    "150ダメージ＋チャージ加算。射撃。ビーム",
    "150 sát thương + điểm nạp năng lượng. Tầm xa, beam."
  ],
  [
    "毎ターンHP-10。3回攻撃行動命中でV2へ戻りHP50回復。C蓄積をターン終了時に-1し、0で通常V2へ戻る。",
    "Mỗi lượt mất 10 HP. Khi 3 hành động tấn công đánh trúng, trở lại V2 và hồi 50 HP. Cuối lượt giảm 1 điểm tích lũy C; về 0 thì trở lại V2 thường."
  ],
  [
    "攻撃行動時に回避1消費で軽減不可付与。",
    "Khi tấn công, tiêu hao 1 lượt né để thêm thuộc tính không thể giảm sát thương."
  ],
  [
    "攻撃行動時に回避5消費で必中付与。",
    "Khi tấn công, tiêu hao 5 lượt né để thêm thuộc tính không thể né."
  ],
  [
    "30ダメージ×所持回避数。0の時80ダメージ。格闘。ビーム",
    "30 sát thương × số lượt né hiện có. Nếu có 0 lượt né, gây 80 sát thương. Cận chiến, beam."
  ],
  [
    "回復 30＋回避1＋上限+1",
    "Hồi 30 HP +1 lượt né +1 giới hạn né"
  ],
  [
    "HP30回復＋回避1＋回避ストック最大値+1",
    "Hồi 30 HP, tăng 1 lượt né và tăng giới hạn né thêm 1."
  ],
  [
    "30ダメージ×所持開始数＋1ターン攻撃無効化＋回避ストック最大値+1。格闘。ビーム",
    "30 sát thương × số lượt né lúc bắt đầu hành động; vô hiệu hóa tấn công trong 1 lượt và tăng giới hạn né thêm 1. Cận chiến, beam."
  ],
  [
    "毎ターン回避+1、回避ストック最大値-1、HP-30。最大値0でV2へ戻りHP50回復。A/B蓄積をターン終了時に各-1し、いずれか0で通常V2へ戻る。",
    "Mỗi lượt tăng 1 lượt né, giảm giới hạn né đi 1 và mất 30 HP. Khi giới hạn về 0, trở lại V2 và hồi 50 HP. Cuối lượt giảm 1 điểm tích lũy của mỗi trang bị A/B; nếu bất kỳ điểm nào về 0, trở lại V2 thường."
  ],
  [
    "4の行動選択時、回避1消費で4EXを続けて発動。",
    "Khi chọn ô 4, tiêu hao 1 lượt né để kích hoạt tiếp 4EX."
  ],
  [
    "150ダメージ＋チャージ加算。射撃。ビーム。次ターン相手射撃攻撃無効化",
    "150 sát thương + điểm nạp năng lượng. Tầm xa, beam. Vô hiệu hóa tấn công tầm xa của đối thủ trong lượt tiếp theo."
  ],
  [
    "回避4回＋補填分の回避ストック最大値増加",
    "Tăng 4 lượt né và tăng giới hạn né theo phần cần bổ sung."
  ],
  [
    "20ダメージ×所持回避数。0の時60ダメージ。格闘。ビーム",
    "20 sát thương × số lượt né hiện có. Nếu có 0 lượt né, gây 60 sát thương. Cận chiến, beam."
  ],
  [
    "10ダメージ×所持回避数の単発。ヒット時相手回避-3、回避ストック+3",
    "Một đòn gây 10 sát thương × số lượt né hiện có. Khi đánh trúng, đối thủ mất 3 lượt né, bản thân tăng 3 lượt né."
  ],
  [
    "毎ターン回避+1、回避ストック最大値-1、HP-50。最大値0でV2へ戻りHP50回復。A/B/C蓄積をターン終了時に各-1し、いずれか0で通常V2へ戻る。",
    "Mỗi lượt tăng 1 lượt né, giảm giới hạn né đi 1 và mất 50 HP. Khi giới hạn về 0, trở lại V2 và hồi 50 HP. Cuối lượt giảm 1 điểm tích lũy của mỗi trang bị A/B/C; nếu bất kỳ điểm nào về 0, trở lại V2 thường."
  ],
  [
    "回避4＋補填分の回避ストック最大値増加",
    "Tăng 4 lượt né và tăng giới hạn né theo phần cần bổ sung."
  ],
  [
    "回避6＋補填分の回避ストック最大値増加",
    "Tăng 6 lượt né và tăng giới hạn né theo phần cần bổ sung."
  ],
  [
    "PS耐久300。ビーム・軽減不可以外の攻撃を軽減する。",
    "Độ bền giáp PS là 300. Giảm sát thương từ các đòn không mang thuộc tính beam hoặc không thể giảm sát thương."
  ],
  [
    "通常、エール、ソード、ランチャーへ換装する。出撃後は3ターンのクールタイム。",
    "Đổi sang dạng thường, Aile, Sword hoặc Launcher. Sau khi xuất kích, phải chờ 3 lượt hồi chiêu."
  ],
  [
    "通常、エール、ソード、ランチャーへ換装する。",
    "Đổi sang dạng thường, Aile, Sword hoặc Launcher."
  ],
  [
    "S.E.E.D覚醒 5ターン",
    "Thức tỉnh S.E.E.D. (5 lượt)"
  ],
  [
    "5ターンの間、攻撃必中。回避数2倍。必中攻撃も回避可能。",
    "Trong 5 lượt, đòn đánh không thể bị né, số lượt né nhân đôi và có thể né cả đòn có thuộc tính không thể né."
  ],
  [
    "回避1消費。20回復。1ターン1回。",
    "Tiêu hao 1 lượt né, hồi 20 HP. Dùng 1 lần mỗi lượt."
  ],
  [
    "3回まで使用可能。このターンの被ダメージを半減する。",
    "Dùng tối đa 3 lần. Giảm một nửa sát thương nhận trong lượt này."
  ],
  [
    "10ダメージ。命中時相手ターンスキップ。格闘",
    "10 sát thương. Khi đánh trúng, đối thủ bị bỏ lượt. Cận chiến."
  ],
  [
    "5ダメージ×6回。相手が回避を所持している場合、必ず回避を1回以上消費させる。射撃",
    "5 sát thương ×6. Nếu đối thủ còn lượt né, buộc họ tiêu hao ít nhất 1 lượt né. Tầm xa."
  ],
  [
    "ソードの回避上限を永続0にし、7.一閃を放つ。ゲーム中1回。",
    "Đặt vĩnh viễn giới hạn né của dạng Sword về 0 và tung ô 7: Một nhát chém. Dùng 1 lần mỗi trận."
  ],
  [
    "3EX化。特殊行動5解禁。特殊行動2は永続封印。",
    "Chuyển ô 3 thành 3EX. Mở khóa hành động đặc biệt 5, khóa vĩnh viễn hành động đặc biệt 2."
  ],
  [
    "回避 1回+回復30",
    "Né +1, hồi 30 HP"
  ],
  [
    "回避1回+30回復",
    "Tăng 1 lượt né và hồi 30 HP."
  ],
  [
    "回避2以上で全消費。200ダメージ軽減不可。使用後1ターン行動不能、次換装まで被ダメ1.5倍。",
    "Khi có ít nhất 2 lượt né, tiêu hao toàn bộ. Gây 200 sát thương không thể giảm. Sau khi dùng, không thể hành động trong 1 lượt và nhận sát thương gấp 1,5 lần cho tới lần đổi trang bị tiếp theo."
  ],
  [
    "6の行動を選択した時実行可能。HP消費値の半分を単発ダメージへ加算。",
    "Có thể dùng khi chọn ô 6. Cộng một nửa lượng HP tiêu hao vào sát thương của đòn đơn."
  ],
  [
    "所持回避数を1使用して行動回数を1回分追加する。1ターン3回まで。",
    "Tiêu hao 1 lượt né để nhận thêm 1 lượt hành động. Tối đa 3 lần mỗi lượt."
  ],
  [
    "V2ガンダムへ換装解除",
    "Hủy trang bị, trở về V2 Gundam"
  ],
  [
    "すでにV2ガンダムです",
    "Đang ở dạng V2 Gundam thường"
  ],
  [
    "装備蓄積0：V2ガンダムへ強制換装解除",
    "Điểm trang bị về 0: buộc trở về V2 Gundam"
  ],
  [
    "光の翼：攻撃1ターン無効化待機",
    "Wings of Light: chờ vô hiệu tấn công trong 1 lượt"
  ],
  [
    "射撃攻撃無効化待機",
    "Chờ vô hiệu tấn công tầm xa"
  ],
  [
    "メガビームシールドは残り0",
    "Mega Beam Shield đã hết lượt dùng"
  ],
  [
    "直前に4の行動を選択していない",
    "Chưa chọn ô 4 ngay trước đó"
  ],
  [
    "選択可能な換装先がない",
    "Không có dạng trang bị nào khả dụng"
  ],
  [
    "V2 換装先選択",
    "V2: chọn dạng trang bị"
  ],
  [
    "メガビームシールドは展開中",
    "Mega Beam Shield đang hoạt động"
  ],
  [
    "出力安定化：次の攻撃に軽減不可付与",
    "Ổn định công suất: đòn tiếp theo không thể giảm sát thương"
  ],
  [
    "命中補正最大：次の攻撃に必中付与",
    "Hiệu chỉnh chính xác tối đa: đòn tiếp theo không thể bị né"
  ],
  [
    "V2アサルト特性：HP-10、回避ストック最大値-1",
    "Đặc tính V2 Assault: HP -10, giới hạn né -1"
  ],
  [
    "V2バスター特性：HP-20",
    "Đặc tính V2 Buster: HP -20"
  ],
  [
    "V2キャノン特性：HP-10",
    "Đặc tính V2 Cannon: HP -10"
  ],
  [
    "V2AB特性：回避+1、回避ストック最大値-1、HP-30",
    "Đặc tính V2 AB: né +1, giới hạn né -1, HP -30"
  ],
  [
    "V2ABC特性：回避+1、回避ストック最大値-1、HP-50",
    "Đặc tính V2 ABC: né +1, giới hạn né -1, HP -50"
  ],
  [
    "回避ストック最大値0：V2ガンダムへ変形、HP50回復",
    "Giới hạn né về 0: trở lại V2 Gundam, hồi 50 HP"
  ],
  [
    "光の翼：次の相手ターン中の全攻撃を無効化",
    "Wings of Light: vô hiệu mọi đòn tấn công trong lượt tiếp theo của đối thủ"
  ],
  [
    "牽制射撃：回避+1、回避ストック最大値+1",
    "Bắn kiềm chế: né +1, giới hạn né +1"
  ],
  [
    "光の翼：回避+2、回避ストック最大値+2",
    "Wings of Light: né +2, giới hạn né +2"
  ],
  [
    "ヴェスバー不発：所持回避0",
    "VSBR không phát động: không còn lượt né"
  ],
  [
    "HP50回復、回避+2",
    "Hồi 50 HP, né +2"
  ],
  [
    "HP30回復、回避+1、回避ストック最大値+1",
    "Hồi 30 HP, né +1, giới hạn né +1"
  ],
  [
    "光の翼：次の相手ターン中の全攻撃を無効化、回避ストック最大値+1",
    "Wings of Light: vô hiệu mọi đòn trong lượt tiếp theo của đối thủ, giới hạn né +1"
  ],
  [
    "次のターンの相手射撃攻撃無効化",
    "Vô hiệu tấn công tầm xa của đối thủ ở lượt tiếp theo"
  ],
  [
    "光の翼不発：所持回避0",
    "Wings of Light không phát động: không còn lượt né"
  ],
  [
    "2EXを3回使用：V2ガンダムへ変形、HP50回復",
    "Đã dùng 2EX 3 lần: trở lại V2 Gundam, hồi 50 HP"
  ],
  [
    "攻撃行動3回命中：V2ガンダムへ変形、HP50回復",
    "3 hành động tấn công đánh trúng: trở lại V2 Gundam, hồi 50 HP"
  ],
  [
    "光の翼命中：HP50回復",
    "Wings of Light đánh trúng: hồi 50 HP"
  ],
  [
    "光の翼命中：相手回避-3、自分回避+3",
    "Wings of Light đánh trúng: đối thủ né -3, bản thân né +3"
  ],
  [
    "20回被弾：V2ガンダムへ換装解除、HP50回復",
    "Đã trúng 20 đòn: hủy trang bị, trở về V2 Gundam, hồi 50 HP"
  ],
  [
    "メガビームシールド：攻撃無効",
    "Mega Beam Shield: vô hiệu tấn công"
  ],
  [
    "光の翼：攻撃無効",
    "Wings of Light: vô hiệu tấn công"
  ],
  [
    "大口径ビームキャノン：射撃攻撃無効",
    "Pháo beam cỡ lớn: vô hiệu tấn công tầm xa"
  ],
  [
    "PS装甲: フェイズシフトダウン",
    "Giáp PS: Phase Shift Down"
  ],
  [
    "ストライカーパック換装: 永続封印",
    "Đổi Striker Pack: khóa vĩnh viễn"
  ],
  [
    "一閃後: ソード回避上限0",
    "Sau Một nhát chém: giới hạn né Sword bằng 0"
  ],
  [
    "アンカー捕縛: 次の攻撃必中",
    "Trói bằng neo: đòn tiếp theo không thể bị né"
  ],
  [
    "ソード覚醒: 短期決戦解禁/換装封印",
    "Sword thức tỉnh: mở Quyết chiến chớp nhoáng / khóa đổi trang bị"
  ],
  [
    "常時効果",
    "Hiệu ứng thường trực"
  ],
  [
    "換装できません",
    "Không thể đổi trang bị"
  ],
  [
    "条件未達、またはこのターンの使用上限",
    "Chưa đủ điều kiện hoặc đã hết số lần dùng trong lượt"
  ],
  [
    "行動権1以上・回避2以上が必要",
    "Cần ít nhất 1 lượt hành động và 2 lượt né"
  ],
  [
    "ランチャーの6.アグニ(照射砲)選択中のみ実行可能",
    "Chỉ có thể dùng khi đang chọn ô 6 Agni (chiếu tia) của Launcher"
  ],
  [
    "OSチェック: 回避-1/20回復",
    "Kiểm tra OS: né -1, hồi 20 HP"
  ],
  [
    "ソード覚醒: 換装永続封印/短期決戦解禁",
    "Sword thức tỉnh: khóa vĩnh viễn đổi trang bị / mở Quyết chiến chớp nhoáng"
  ],
  [
    "ランチャー反動: 行動権-1。この行動は実行できない。",
    "Phản lực Launcher: mất 1 lượt hành động. Không thể thực hiện hành động này."
  ],
  [
    "S.E.E.D覚醒発動",
    "Đã kích hoạt thức tỉnh S.E.E.D."
  ],
  [
    "回避+1/30回復",
    "Né +1, hồi 30 HP"
  ],
  [
    "アンカー捕縛: 次攻撃必中を消費",
    "Trói bằng neo: đã tiêu hao hiệu ứng đòn tiếp theo không thể né"
  ],
  [
    "アンカー捕縛: 行動回数+1 / 次の攻撃必中",
    "Trói bằng neo: +1 lượt hành động / đòn tiếp theo không thể né"
  ],
  [
    "ｲｰｹﾞﾙｼｭﾃﾙﾝ牽制効果: 相手回避-1",
    "Igelstellung kiềm chế: đối thủ mất 1 lượt né"
  ],
  [
    "シールド: ダメージ半減",
    "Khiên: giảm một nửa sát thương"
  ],
  [
    "ランチャー反動: 被ダメージ1.5倍",
    "Phản lực Launcher: sát thương nhận gấp 1,5 lần"
  ],
  [
    "フェイズシフトダウン",
    "Phase Shift Down"
  ],
  [
    "換装先が不正です",
    "Dạng trang bị không hợp lệ"
  ],
  [
    "ストライカーパック換装は封印されています",
    "Đổi Striker Pack đã bị khóa"
  ],
  [
    "換装失敗",
    "Đổi trang bị thất bại"
  ],
  [
    "バルカン 15ダメージ×4回",
    "Súng Vulcan: 15 sát thương ×4"
  ],
  [
    "15ダメージ×4回。射撃",
    "15 sát thương ×4. Tầm xa."
  ],
  [
    "回避 +2",
    "Né +2"
  ],
  [
    "回避2回",
    "Né +2"
  ],
  [
    "ビームサーベル 50ダメージ",
    "Kiếm beam: 50 sát thương"
  ],
  [
    "50ダメージ。格闘。ビーム",
    "50 sát thương. Cận chiến, beam."
  ],
  [
    "ビームライフル 80ダメージ",
    "Súng beam: 80 sát thương"
  ],
  [
    "80ダメージ。射撃。ビーム",
    "80 sát thương. Tầm xa, beam."
  ],
  [
    "回復 60",
    "Hồi 60 HP"
  ],
  [
    "HP60回復",
    "Hồi 60 HP."
  ],
  [
    "牽制射撃 20ダメージ",
    "Bắn kiềm chế: 20 sát thương"
  ],
  [
    "回避 +3",
    "Né +3"
  ],
  [
    "ビームサーベル 60ダメージ",
    "Kiếm beam: 60 sát thương"
  ],
  [
    "60ダメージ。格闘。ビーム",
    "60 sát thương. Cận chiến, beam."
  ],
  [
    "光の翼 50ダメージ",
    "Wings of Light: 50 sát thương"
  ],
  [
    "メガビームキャノン 100ダメージ",
    "Mega Beam Cannon: 100 sát thương"
  ],
  [
    "100ダメージ。射撃。ビーム",
    "100 sát thương. Tầm xa, beam."
  ],
  [
    "ビームスプレーポッド 20ダメージ×3回",
    "Beam Spray Pod: 20 sát thương ×3"
  ],
  [
    "20ダメージ×3回。射撃。ビーム",
    "20 sát thương ×3. Tầm xa, beam."
  ],
  [
    "回復 80",
    "Hồi 80 HP"
  ],
  [
    "HP80回復",
    "Hồi 80 HP."
  ],
  [
    "大口径ビームサーベル 150ダメージ",
    "Kiếm beam cỡ lớn: 150 sát thương"
  ],
  [
    "大口径ビームキャノン 150ダメージ",
    "Pháo beam cỡ lớn: 150 sát thương"
  ],
  [
    "メガビームキャノン 120ダメージ",
    "Mega Beam Cannon: 120 sát thương"
  ],
  [
    "120ダメージ。射撃。ビーム",
    "120 sát thương. Tầm xa, beam."
  ],
  [
    "回復 100",
    "Hồi 100 HP"
  ],
  [
    "HP100回復",
    "Hồi 100 HP."
  ],
  [
    "回復 150",
    "Hồi 150 HP"
  ],
  [
    "HP150回復",
    "Hồi 150 HP."
  ],
  [
    "回避 +4",
    "Né +4"
  ],
  [
    "3EX 回避 +2",
    "3EX Né +2"
  ],
  [
    "2EX マイクロミサイルポッド 10ダメージ×8回",
    "2EX Micro Missile Pod: 10 sát thương ×8"
  ],
  [
    "10ダメージ×8回。射撃",
    "10 sát thương ×8. Tầm xa."
  ],
  [
    "2EX 回避 +4",
    "2EX Né +4"
  ],
  [
    "2EX 回避 +6",
    "2EX Né +6"
  ],
  [
    "80ダメージ。格闘。ビーム。軽減不可",
    "80 sát thương. Cận chiến, beam, không thể giảm sát thương."
  ],
  [
    "ｲｰｹﾞﾙｼｭﾃﾙﾝ 10ダメージ×4回",
    "Igelstellung: 10 sát thương ×4"
  ],
  [
    "10ダメージ×4回。射撃",
    "10 sát thương ×4. Tầm xa."
  ],
  [
    "バズーカ 50ダメージ",
    "Bazooka: 50 sát thương"
  ],
  [
    "50ダメージ。射撃",
    "50 sát thương. Tầm xa."
  ],
  [
    "回復 70",
    "Hồi 70 HP"
  ],
  [
    "70回復",
    "Hồi 70 HP."
  ],
  [
    "高ｴﾈﾙｷﾞｰﾋﾞｰﾑﾗｲﾌﾙ 60ダメージ",
    "Súng beam năng lượng cao: 60 sát thương"
  ],
  [
    "60ダメージ。射撃、ビーム",
    "60 sát thương. Tầm xa, beam."
  ],
  [
    "ｱｰﾏｰｼｭﾅｲﾀﾞｰ 20ダメージ×3回",
    "Armor Schneider: 20 sát thương ×3"
  ],
  [
    "20ダメージ×3回。格闘",
    "20 sát thương ×3. Cận chiến."
  ],
  [
    "回避 1回",
    "Né +1"
  ],
  [
    "回避1回",
    "Né +1"
  ],
  [
    "回避 3回",
    "Né +3"
  ],
  [
    "回避3回",
    "Né +3"
  ],
  [
    "ビームサーベル 30ダメージ×2回",
    "Kiếm beam: 30 sát thương ×2"
  ],
  [
    "30ダメージ×2回。格闘、ビーム",
    "30 sát thương ×2. Cận chiến, beam."
  ],
  [
    "回復 40",
    "Hồi 40 HP"
  ],
  [
    "40回復",
    "Hồi 40 HP."
  ],
  [
    "キック 90ダメージ",
    "Đá: 90 sát thương"
  ],
  [
    "90ダメージ。格闘",
    "90 sát thương. Cận chiến."
  ],
  [
    "回避 2回",
    "Né +2"
  ],
  [
    "ﾏｲﾀﾞｽﾒｯｻｰ 30ダメージ",
    "Midas Messer: 30 sát thương"
  ],
  [
    "30ダメージ×2回。射撃、ビーム",
    "30 sát thương ×2. Tầm xa, beam."
  ],
  [
    "アンカー捕縛 10ダメージ",
    "Trói bằng neo: 10 sát thương"
  ],
  [
    "対艦刀ｼｭﾍﾞﾙﾄ・ｹﾞﾍﾞｰﾙ 100ダメージ",
    "Kiếm chống hạm Schwert Gewehr: 100 sát thương"
  ],
  [
    "100ダメージ。格闘",
    "100 sát thương. Cận chiến."
  ],
  [
    "ｲｰｹﾞﾙｼｭﾃﾙﾝ牽制 5ダメージ×6回",
    "Igelstellung bắn kiềm chế: 5 sát thương ×6"
  ],
  [
    "ｺﾝﾎﾞｳｪﾎﾟﾝﾎﾟｯﾄﾞ 5ダメージ×10回",
    "Combo Weapon Pod: 5 sát thương ×10"
  ],
  [
    "5ダメージ×10回。射撃",
    "5 sát thương ×10. Tầm xa."
  ],
  [
    "タックル 70ダメージ",
    "Húc: 70 sát thương"
  ],
  [
    "70ダメージ。格闘",
    "70 sát thương. Cận chiến."
  ],
  [
    "アグニ(砲撃) 90ダメージ",
    "Agni (pháo kích): 90 sát thương"
  ],
  [
    "90ダメージ。射撃、ビーム、軽減不可",
    "90 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "アグニ(照射砲) 150ダメージ",
    "Agni (chiếu tia): 150 sát thương"
  ],
  [
    "150ダメージ。射撃、ビーム、軽減不可",
    "150 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "1EX ｲｰｹﾞﾙｼｭﾃﾙﾝ牽制 5ダメージ×6回",
    "1EX Igelstellung bắn kiềm chế: 5 sát thương ×6"
  ],
  [
    "3EX 対艦刀ｼｭﾍﾞﾙﾄ・ｹﾞﾍﾞｰﾙ連撃 30ダメージ×3回",
    "3EX Schwert Gewehr liên kích: 30 sát thương ×3"
  ],
  [
    "30ダメージ×3回。格闘",
    "30 sát thương ×3. Cận chiến."
  ],
  [
    "一閃 200ダメージ",
    "Một nhát chém: 200 sát thương"
  ],
  [
    "200ダメージ。格闘",
    "200 sát thương. Cận chiến."
  ],
  [
    "アグニ(フルチャージ) 200ダメージ",
    "Agni (nạp đầy): 200 sát thương"
  ],
  [
    "200ダメージ。射撃、軽減不可",
    "200 sát thương. Tầm xa, không thể giảm sát thương."
  ]
]);
const packNames = [["V2アサルトバスターガンダム(キャノン装備)","V2 Assault Buster Gundam (Cannon)"],["V2ガンダム(キャノン装備)","V2 Gundam (Cannon)"],["V2アサルトバスターガンダム","V2 Assault Buster Gundam"],["ランチャーストライクガンダム","Launcher Strike Gundam"],["エールストライクガンダム","Aile Strike Gundam"],["ソードストライクガンダム","Sword Strike Gundam"],["V2アサルトガンダム","V2 Assault Gundam"],["V2バスターガンダム","V2 Buster Gundam"],["V2ガンダム（通常）","V2 Gundam (thường)"],["ランチャーストライク","Launcher Strike"],["ストライクガンダム","Strike Gundam"],["エールストライク","Aile Strike"],["ソードストライク","Sword Strike"],["通常ストライク","Strike thường"],["V2ガンダム","V2 Gundam"]];
export function packNameVi(s){for(const [ja,vi] of packNames)s=s.split(ja).join(vi);return s;}
export function packUnitVi(s){
  const key=packNormalize(s);
  if(packEntries.has(key))return packEntries.get(key);
  let m;
  if((m=key.match(/^(.+)（([ABC]:\d+(?: \/ [ABC]:\d+)*)）$/))&&packNames.some(([ja])=>ja===m[1]))return packNameVi(m[1])+" ("+m[2]+")";
  if((m=key.match(/^(.+)：蓄積3未満の装備があるため換装不可$/)))return m[1]+": không thể đổi trang bị vì có điểm tích lũy dưới 3";
  if((m=key.match(/^(.+) に換装$/))&&packNames.some(([ja])=>ja===m[1]))return "Đã đổi sang "+packNameVi(m[1]);
  if((m=key.match(/^装備蓄積 (A:\d+\/\d+ B:\d+\/\d+ C:\d+\/\d+)$/)))return "Điểm trang bị "+m[1];
  if((m=key.match(/^回避ストック最大値現在 (\d+)$/)))return "Giới hạn né hiện tại: "+m[1];
  if((m=key.match(/^(?:V2)?被弾解除カウント[ ：](\d+\/\d+)$/)))return "Số đòn đã trúng trước khi hủy trang bị: "+m[1];
  if((m=key.match(/^V2キャノン加算値 \+(\d+)$/)))return "Cannon cộng thêm: +"+m[1];
  if((m=key.match(/^メガビームシールド展開中 残り:(\d+\/3)$/)))return "Mega Beam Shield đang bật, còn "+m[1];
  if((m=key.match(/^(?:V2キャノン)?攻撃命中:(\d+\/3)$/)))return "Số hành động đánh trúng: "+m[1];
  if((m=key.match(/^2EX使用:(\d+\/3)$/)))return "Đã dùng 2EX: "+m[1];
  if((m=key.match(/^メガビームシールド展開。残り(\d+)$/)))return "Bật Mega Beam Shield. Còn "+m[1]+" lần";
  if((m=key.match(/^マルチプルアサルト追撃：回避(\d+)消費$/)))return "Multiple Assault đánh tiếp: tiêu hao "+m[1]+" lượt né";
  if((m=key.match(/^回避\+(\d+)、補填分の回避ストック最大値増加$/)))return "Né +"+m[1]+", tăng giới hạn né theo phần cần bổ sung";
  if((m=key.match(/^チャージ：V2キャノン加算値\+20（現在\+(\d+)）$/)))return "Nạp: Cannon +20 (hiện +"+m[1]+")";
  if((m=key.match(/^回避\+1、V2キャノン加算値\+5（現在\+(\d+)）$/)))return "Né +1, Cannon +5 (hiện +"+m[1]+")";
  if((m=key.match(/^(PLAYER [AB]) ストライカーパック換装$/)))return m[1]+" – Đổi Striker Pack";
  if((m=key.match(/^PS装甲: (\d+\/300)$/)))return "Giáp PS: "+m[1];
  if((m=key.match(/^ストライカーパック換装CT: (\d+)$/)))return "Hồi chiêu đổi Striker Pack: "+m[1];
  if((m=key.match(/^S\.E\.E\.D覚醒 残(\d+)ターン$/)))return "S.E.E.D. còn "+m[1]+" lượt";
  if((m=key.match(/^短期決戦: 行動回数\+1（(\d+\/\d+)）$/)))return "Quyết chiến chớp nhoáng: +1 lượt hành động ("+m[1]+")";
  if((m=key.match(/^PS装甲: (\d+)を耐久で受け止め$/)))return "Giáp PS: hấp thụ "+m[1]+" sát thương bằng độ bền";
  return null;
}
