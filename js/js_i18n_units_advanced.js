// Exia, Unicorn, G-Self: display strings from 7ef73e60a97978bacc3d59adec32bc1327d97ce2.
const advNorm=s=>s.trim().replace(/\s+/g," ");
const advMap=new Map([
  [
    "ガンダムエクシア",
    "Gundam Exia"
  ],
  [
    "GNｿｰﾄﾞﾗｲﾌﾙﾓｰﾄﾞ 30ダメージ×2回",
    "GN Sword (chế độ súng): 30 sát thương ×2"
  ],
  [
    "30ダメージ×2回。射撃、ビーム",
    "30 sát thương ×2. Tầm xa, beam."
  ],
  [
    "GNﾋﾞｰﾑｻｰﾍﾞﾙ 60ダメージ",
    "Kiếm beam GN: 60 sát thương"
  ],
  [
    "60ダメージ。格闘、ビーム",
    "60 sát thương. Cận chiến, beam."
  ],
  [
    "回避 +2",
    "Né +2"
  ],
  [
    "回避ストック+2",
    "Tăng 2 lượt né."
  ],
  [
    "GNソード 70ダメージ",
    "GN Sword: 70 sát thương"
  ],
  [
    "70ダメージ。格闘",
    "70 sát thương. Cận chiến."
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
    "GNダガー 20ダメージ",
    "GN Dagger: 20 sát thương"
  ],
  [
    "20ダメージ。相手に回避がある時にヒットすると行動回数+1。射撃、ビーム",
    "20 sát thương. Nếu đánh trúng khi đối thủ còn lượt né, nhận thêm 1 lượt hành động. Tầm xa, beam."
  ],
  [
    "セブンソードコンビネーション",
    "Seven Sword Combination"
  ],
  [
    "30ダメージ×任意消費回避数。最大7回。格闘",
    "30 sát thương × số lượt né tự chọn tiêu hao, tối đa 7 đòn. Cận chiến."
  ],
  [
    "ｾﾌﾞﾝｿｰﾄﾞｺﾝﾋﾞﾈｰｼｮﾝ",
    "Seven Sword Combination"
  ],
  [
    "使用すると次の自分ターンが行動不能になる。回避を1〜7消費し、消費数ぶん30ダメージ格闘攻撃を行う。",
    "Sau khi dùng, không thể hành động ở lượt tiếp theo của mình. Tiêu hao từ 1 đến 7 lượt né để tung số đòn cận chiến 30 sát thương tương ứng."
  ],
  [
    "シールド",
    "Khiên"
  ],
  [
    "エクシアリペア以外の4形態でゲーム中3回まで、1ターンに受けるダメージを半減する。",
    "Dùng tối đa 3 lần mỗi trận, dùng chung giữa 4 dạng ngoài Exia Repair. Giảm một nửa sát thương nhận trong 1 lượt."
  ],
  [
    "TRANS-AM発動",
    "Kích hoạt TRANS-AM"
  ],
  [
    "ガンダムエクシア（TRANS-AM）に変化する。自分ターン開始時にHP50減少。解除時は次の自分ターンが行動不能。",
    "Chuyển sang Gundam Exia (TRANS-AM). Đầu mỗi lượt của mình mất 50 HP. Khi kết thúc TRANS-AM, không thể hành động ở lượt tiếp theo của mình."
  ],
  [
    "アヴァランチユニット",
    "Trang bị Avalanche"
  ],
  [
    "行動権を1消費してアヴァランチエクシアに換装する。離脱解除で使用権を放棄した場合は使用不可。",
    "Tiêu hao 1 lượt hành động để đổi sang Avalanche Exia. Không thể dùng nếu đã từ bỏ quyền sử dụng dạng này bằng Thoát ly khẩn cấp."
  ],
  [
    "エクシアリペア",
    "Exia Repair"
  ],
  [
    "通常エクシア形態でHP0になる致命的ダメージを受けた時、エクシアリペアに換装する。",
    "Khi Exia dạng thường nhận sát thương chí tử làm HP về 0, chuyển sang Exia Repair."
  ],
  [
    "ガンダムエクシア(TRANS-AM)",
    "Gundam Exia (TRANS-AM)"
  ],
  [
    "GNｿｰﾄﾞﾗｲﾌﾙﾓｰﾄﾞ 30ダメージ×3回",
    "GN Sword (chế độ súng): 30 sát thương ×3"
  ],
  [
    "30ダメージ×3回。射撃、ビーム",
    "30 sát thương ×3. Tầm xa, beam."
  ],
  [
    "回避 +6",
    "Né +6"
  ],
  [
    "回避ストック+6",
    "Tăng 6 lượt né."
  ],
  [
    "GNﾋﾞｰﾑｻｰﾍﾞﾙｺﾝﾋﾞﾈｰｼｮﾝ 50ダメージ×3回",
    "Liên kích kiếm beam GN: 50 sát thương ×3"
  ],
  [
    "50ダメージ×3回。格闘、ビーム",
    "50 sát thương ×3. Cận chiến, beam."
  ],
  [
    "GNソード突貫 150ダメージ",
    "GN Sword đột phá: 150 sát thương"
  ],
  [
    "150ダメージ。格闘、軽減不可",
    "150 sát thương. Cận chiến, không thể giảm sát thương."
  ],
  [
    "連続斬撃",
    "Chém liên tiếp"
  ],
  [
    "20ダメージ×所持回避数。所持0なら90ダメージ単発。格闘",
    "20 sát thương × số lượt né hiện có. Nếu không còn lượt né, tung một đòn 90 sát thương. Cận chiến."
  ],
  [
    "ｾﾌﾞﾝｿｰﾄﾞｺﾝﾋﾞﾈｰｼｮﾝ 30ダメージ×7回",
    "Seven Sword Combination: 30 sát thương ×7"
  ],
  [
    "30ダメージ×7回。格闘",
    "30 sát thương ×7. Cận chiến."
  ],
  [
    "特性",
    "Đặc tính"
  ],
  [
    "自分ターン開始時にHP50減少。自壊ダメージでは敗北せずHP1で通常エクシアへ戻り、次の自分ターンが行動不能。",
    "Đầu mỗi lượt của mình mất 50 HP. Sát thương tự hủy không gây thua trận: còn 1 HP và trở về Exia thường, không thể hành động ở lượt tiếp theo của mình."
  ],
  [
    "TRANS-AM最大解放",
    "Giải phóng tối đa TRANS-AM"
  ],
  [
    "HP25を消費して行動権+1。1ターンに追加3回まで。",
    "Tiêu hao 25 HP để nhận thêm 1 lượt hành động. Tối đa 3 lần bổ sung mỗi lượt."
  ],
  [
    "俺がガンダムだ！",
    "Tôi là Gundam!"
  ],
  [
    "HP100を消費し、このターンに実際に与えた攻撃ダメージの半分を回復する。",
    "Tiêu hao 100 HP, sau đó hồi HP bằng một nửa sát thương tấn công thực tế đã gây trong lượt này."
  ],
  [
    "TRANS-AM解除",
    "Kết thúc TRANS-AM"
  ],
  [
    "通常エクシアに戻る。次の自分ターンが行動不能。",
    "Trở về Exia thường. Không thể hành động ở lượt tiếp theo của mình."
  ],
  [
    "アヴァランチエクシア",
    "Avalanche Exia"
  ],
  [
    "GNビームダガー 10ダメージ×2回",
    "Dao beam GN: 10 sát thương ×2"
  ],
  [
    "10ダメージ×2回。相手に回避がある状態でフルヒットすると行動回数+1。射撃、ビーム",
    "10 sát thương ×2. Nếu tất cả đòn đánh trúng khi đối thủ còn lượt né, nhận thêm 1 lượt hành động. Tầm xa, beam."
  ],
  [
    "GNビームサーベル 20ダメージ",
    "Kiếm beam GN: 20 sát thương"
  ],
  [
    "20ダメージ。ヒット時回避+1。格闘、ビーム",
    "20 sát thương. Khi đánh trúng, né +1. Cận chiến, beam."
  ],
  [
    "GNバルカン 5ダメージ×6回",
    "Súng Vulcan GN: 5 sát thương ×6"
  ],
  [
    "5ダメージ×6回。射撃、軽減不可",
    "5 sát thương ×6. Tầm xa, không thể giảm sát thương."
  ],
  [
    "回避 +4",
    "Né +4"
  ],
  [
    "回避ストック+4",
    "Tăng 4 lượt né."
  ],
  [
    "粒子放出",
    "Giải phóng hạt"
  ],
  [
    "現在の回避所持数が倍になる。0の時は次のターンが2回行動。強化",
    "Nhân đôi số lượt né hiện có. Nếu đang có 0 lượt né, được hành động 2 lần trong lượt tiếp theo. Cường hóa."
  ],
  [
    "GNロング＆ショートブレイド",
    "GN Long & Short Blade"
  ],
  [
    "10ダメージ×所持回避数。所持0なら20ダメージ+回避+1。格闘",
    "10 sát thương × số lượt né hiện có. Nếu không còn lượt né, gây 20 sát thương và né +1. Cận chiến."
  ],
  [
    "解除",
    "Hủy trang bị"
  ],
  [
    "行動権を1消費して通常エクシアに戻る。",
    "Tiêu hao 1 lượt hành động để trở về Exia thường."
  ],
  [
    "アヴァランチエクシア(TRANS-AM)に変化する。",
    "Chuyển sang Avalanche Exia (TRANS-AM)."
  ],
  [
    "離脱解除",
    "Thoát ly khẩn cấp"
  ],
  [
    "ゲーム中1度だけこの形態の使用権を放棄して、そのターンのダメージを無効化し通常エクシアに戻る。行動権は消費しない。",
    "Một lần mỗi trận, từ bỏ quyền dùng dạng này, vô hiệu hóa sát thương trong lượt đó và trở về Exia thường. Không tiêu hao lượt hành động."
  ],
  [
    "超加速回避",
    "Né siêu gia tốc"
  ],
  [
    "所持回避数が最大値を超えている時、必中攻撃を通常回避可能。",
    "Khi số lượt né hiện có vượt giới hạn, có thể né đòn mang thuộc tính không thể né bằng cách né thông thường."
  ],
  [
    "アヴァランチエクシア(TRANS-AM)",
    "Avalanche Exia (TRANS-AM)"
  ],
  [
    "GNビームダガー 30ダメージ×2回",
    "Dao beam GN: 30 sát thương ×2"
  ],
  [
    "30ダメージ×2回。相手に回避がある状態でフルヒットすると行動権+1。射撃、ビーム",
    "30 sát thương ×2. Nếu tất cả đòn đánh trúng khi đối thủ còn lượt né, nhận thêm 1 lượt hành động. Tầm xa, beam."
  ],
  [
    "GNビームサーベル 60ダメージ",
    "Kiếm beam GN: 60 sát thương"
  ],
  [
    "60ダメージ。ヒット時回避+3。格闘、ビーム",
    "60 sát thương. Khi đánh trúng, né +3. Cận chiến, beam."
  ],
  [
    "GNバルカン 15ダメージ×6回",
    "Súng Vulcan GN: 15 sát thương ×6"
  ],
  [
    "15ダメージ×6回。射撃、軽減不可",
    "15 sát thương ×6. Tầm xa, không thể giảm sát thương."
  ],
  [
    "回避 +12",
    "Né +12"
  ],
  [
    "回避ストック+12",
    "Tăng 12 lượt né."
  ],
  [
    "回避所持数が倍になる。0の時は次のターン2回行動。",
    "Nhân đôi số lượt né hiện có. Nếu đang có 0 lượt né, được hành động 2 lần trong lượt tiếp theo."
  ],
  [
    "10ダメージ×所持回避数。所持0なら60ダメージ+回避+1。格闘",
    "10 sát thương × số lượt né hiện có. Nếu không còn lượt né, gây 60 sát thương và né +1. Cận chiến."
  ],
  [
    "自分ターン開始時にHP50減少。自壊ダメージでは敗北せずHP1残り、次の自分ターンが行動不能。",
    "Đầu mỗi lượt của mình mất 50 HP. Sát thương tự hủy không gây thua trận: còn 1 HP và không thể hành động ở lượt tiếp theo của mình."
  ],
  [
    "TRANS-AM粒子解放",
    "Giải phóng hạt TRANS-AM"
  ],
  [
    "回避3を消費して行動権+1。1ターンに追加3回まで。",
    "Tiêu hao 3 lượt né để nhận thêm 1 lượt hành động. Tối đa 3 lần bổ sung mỗi lượt."
  ],
  [
    "TRANS-AM超回避",
    "Siêu né TRANS-AM"
  ],
  [
    "この形態では回避数があれば必中攻撃を通常回避可能。",
    "Ở dạng này, nếu còn lượt né, có thể né cả đòn mang thuộc tính không thể né bằng cách né thông thường."
  ],
  [
    "アヴァランチエクシアに戻る。次の自分ターンが行動不能。",
    "Trở về Avalanche Exia. Không thể hành động ở lượt tiếp theo của mình."
  ],
  [
    "回避 +1",
    "Né +1"
  ],
  [
    "回避ストック+1",
    "Tăng 1 lượt né."
  ],
  [
    "回復 20",
    "Hồi 20 HP"
  ],
  [
    "HP20回復",
    "Hồi 20 HP."
  ],
  [
    "GNソード 30ダメージ",
    "GN Sword: 30 sát thương"
  ],
  [
    "30ダメージ。格闘",
    "30 sát thương. Cận chiến."
  ],
  [
    "GNビームライフル 20ダメージ×2回",
    "Súng beam GN: 20 sát thương ×2"
  ],
  [
    "20ダメージ×2回。射撃、ビーム",
    "20 sát thương ×2. Tầm xa, beam."
  ],
  [
    "次のターンの効果が3倍になり、5が5EXになる。その次のターン休み。",
    "Hiệu ứng của lượt tiếp theo tăng gấp 3 và ô 5 đổi thành 5EX. Nghỉ ở lượt sau đó."
  ],
  [
    "突貫 50ダメージ",
    "Đột phá: 50 sát thương"
  ],
  [
    "50ダメージ。格闘、軽減不可",
    "50 sát thương. Cận chiến, không thể giảm sát thương."
  ],
  [
    "変形時、初期HP100。この形態で致命的ダメージを受けた時、1度だけHP1で耐える。",
    "Khi chuyển dạng, HP ban đầu là 100. Một lần duy nhất ở dạng này, khi nhận sát thương chí tử, sống sót với 1 HP."
  ],
  [
    "エクシアリペア専用。3回まで、1ターンに受けるダメージを半減する。",
    "Riêng Exia Repair. Dùng tối đa 3 lần, giảm một nửa sát thương nhận trong 1 lượt."
  ],
  [
    "離脱解除により使用権を放棄済み。",
    "Đã từ bỏ quyền sử dụng bằng Thoát ly khẩn cấp."
  ],
  [
    "回避 +3",
    "Né +3"
  ],
  [
    "回避ストック+3",
    "Tăng 3 lượt né."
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
    "GNソード 90ダメージ",
    "GN Sword: 90 sát thương"
  ],
  [
    "90ダメージ。格闘",
    "90 sát thương. Cận chiến."
  ],
  [
    "GNビームライフル 60ダメージ×2回",
    "Súng beam GN: 60 sát thương ×2"
  ],
  [
    "60ダメージ×2回。射撃、ビーム",
    "60 sát thương ×2. Tầm xa, beam."
  ],
  [
    "5EX TRANS-AM連撃 15ダメージ×10回",
    "5EX Liên kích TRANS-AM: 15 sát thương ×10"
  ],
  [
    "15ダメージ×10回。格闘",
    "15 sát thương ×10. Cận chiến."
  ],
  [
    "突貫 150ダメージ",
    "Đột phá: 150 sát thương"
  ],
  [
    "キャンセル",
    "Hủy"
  ],
  [
    "ユニコーンガンダム",
    "Unicorn Gundam"
  ],
  [
    "バルカン砲 10ダメージ×4回",
    "Pháo Vulcan: 10 sát thương ×4"
  ],
  [
    "10ダメージ×4回。射撃",
    "10 sát thương ×4. Tầm xa."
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
    "バズーカ砲 50ダメージ",
    "Bazooka: 50 sát thương"
  ],
  [
    "50ダメージ。射撃",
    "50 sát thương. Tầm xa."
  ],
  [
    "NT-D発動",
    "Kích hoạt NT-D"
  ],
  [
    "5ターン間デストロイモードに変形。強化",
    "Chuyển thành Destroy Mode trong 5 lượt. Cường hóa."
  ],
  [
    "ビームマグナム 90ダメージ",
    "Beam Magnum: 90 sát thương"
  ],
  [
    "90ダメージ。ヒット時、相手の回避を強制的に1消費する。射撃、ビーム",
    "90 sát thương. Khi đánh trúng, buộc đối thủ tiêu hao 1 lượt né. Tầm xa, beam."
  ],
  [
    "相手の攻撃時、3回だけ1ターンに受けるダメージを半減する。",
    "Khi đối thủ tấn công, giảm một nửa sát thương nhận trong 1 lượt. Dùng tối đa 3 lần."
  ],
  [
    "共振",
    "Cộng hưởng"
  ],
  [
    "相手が強化状態になったことを感知した時、強化1発動毎1回発動可能。50%でデストロイモードに変形。",
    "Khi phát hiện đối thủ vào trạng thái cường hóa, có thể kích hoạt 1 lần cho mỗi lần cường hóa của đối thủ. Có 50% xác suất chuyển thành Destroy Mode."
  ],
  [
    "覚悟",
    "Quyết tâm"
  ],
  [
    "回避を1消費すると、特殊行動2の数値が1上昇する。",
    "Tiêu hao 1 lượt né để tăng giá trị hành động đặc biệt 2 thêm 1."
  ],
  [
    "ユニコーンガンダム(デストロイモード)",
    "Unicorn Gundam (Destroy Mode)"
  ],
  [
    "デストロイスティンガー 120ダメージ",
    "Destroy Stinger: 120 sát thương"
  ],
  [
    "120ダメージ。格闘",
    "120 sát thương. Cận chiến."
  ],
  [
    "回復 90",
    "Hồi 90 HP"
  ],
  [
    "HP90回復",
    "Hồi 90 HP."
  ],
  [
    "波動 0ダメージ",
    "Sóng xung kích: 0 sát thương"
  ],
  [
    "0ダメージ。ヒット時、強化形態の場合通常形態に戻す。さらに行動権+1。サイコミュ属性",
    "0 sát thương. Khi đánh trúng, nếu đối thủ đang ở dạng cường hóa, đưa họ về dạng thường. Đồng thời nhận thêm 1 lượt hành động. Thuộc tính Psycommu."
  ],
  [
    "ビームマグナム 130ダメージ",
    "Beam Magnum: 130 sát thương"
  ],
  [
    "130ダメージ。ヒット時、相手の回避を強制的に1消費する。0未満にはならない。射撃、ビーム",
    "130 sát thương. Khi đánh trúng, buộc đối thủ tiêu hao 1 lượt né, không giảm dưới 0. Tầm xa, beam."
  ],
  [
    "乱撃",
    "Liên kích"
  ],
  [
    "40ダメージ×回避保持数。格闘",
    "40 sát thương × số lượt né hiện có. Cận chiến."
  ],
  [
    "相手の攻撃時、3回だけ1ターンに受けるダメージを半減する。変形する度に使用可能回数が1回復する。",
    "Khi đối thủ tấn công, giảm một nửa sát thương nhận trong 1 lượt, dùng tối đa 3 lần. Mỗi lần biến hình, hồi 1 lần sử dụng."
  ],
  [
    "覚醒",
    "Thức tỉnh"
  ],
  [
    "特殊行動2の数値を1消費して50%で覚醒。失敗時はデストロイモードの強化ターン数+1。",
    "Tiêu hao 1 điểm của hành động đặc biệt 2 để thức tỉnh với xác suất 50%. Nếu thất bại, kéo dài Destroy Mode thêm 1 lượt."
  ],
  [
    "ファンネル、ドラグーン、インコム、サイコミュ属性の武装または特殊行動を無効化する。",
    "Vô hiệu hóa vũ khí hoặc hành động đặc biệt mang thuộc tính Funnel, DRAGOON, INCOM hoặc Psycommu."
  ],
  [
    "平静",
    "Bình tâm"
  ],
  [
    "回避を2消費すると、特殊行動2の数値が1上昇する。",
    "Tiêu hao 2 lượt né để tăng giá trị hành động đặc biệt 2 thêm 1."
  ],
  [
    "ユニコーンガンダム(デストロイモード・覚醒)",
    "Unicorn Gundam (Destroy Mode – thức tỉnh)"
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
    "回避所持数倍加",
    "Nhân đôi lượt né"
  ],
  [
    "回避所持数を倍加する。",
    "Nhân đôi số lượt né hiện có."
  ],
  [
    "ビームマグナム 150ダメージ",
    "Beam Magnum: 150 sát thương"
  ],
  [
    "150ダメージ。ヒット時、相手の回避を強制的に1消費する。0未満にはならない。射撃、ビーム",
    "150 sát thương. Khi đánh trúng, buộc đối thủ tiêu hao 1 lượt né, không giảm dưới 0. Tầm xa, beam."
  ],
  [
    "ビームガトリング 20ダメージ×10回",
    "Beam Gatling: 20 sát thương ×10"
  ],
  [
    "20ダメージ×10回。射撃、ビーム",
    "20 sát thương ×10. Tầm xa, beam."
  ],
  [
    "ソフトチェストタッチ 40ダメージ×5回",
    "Soft Chest Touch: 40 sát thương ×5"
  ],
  [
    "40ダメージ×5回。フルヒット時追撃100ダメージ。格闘",
    "40 sát thương ×5. Nếu tất cả đòn đánh trúng, đánh tiếp 100 sát thương. Cận chiến."
  ],
  [
    "光 0ダメージ",
    "Ánh sáng: 0 sát thương"
  ],
  [
    "0ダメージ。ヒット時、相手の回避が0になり、強制的に強化形態を解除。さらに行動権+2、5ターン間相手の攻撃ダメージを半減する。サイコミュ属性",
    "0 sát thương. Khi đánh trúng, đưa lượt né đối thủ về 0 và buộc hủy dạng cường hóa. Đồng thời nhận thêm 2 lượt hành động và giảm một nửa sát thương tấn công của đối thủ trong 5 lượt. Thuộc tính Psycommu."
  ],
  [
    "毎ターン20回復。ファンネル、ドラグーン、インコム、サイコミュ属性を無効化する。",
    "Hồi 20 HP mỗi lượt. Vô hiệu hóa thuộc tính Funnel, DRAGOON, INCOM và Psycommu."
  ],
  [
    "心の光",
    "Ánh sáng tâm hồn"
  ],
  [
    "各形態の特殊行動2の数値=この形態の強化ターン。この形態への変化は強化属性/強化形態として扱われない。",
    "Giá trị hành động đặc biệt 2 ở các dạng bằng số lượt duy trì dạng này. Việc chuyển sang dạng này không được tính là thuộc tính cường hóa hoặc dạng cường hóa."
  ],
  [
    "武装変更",
    "Đổi vũ khí"
  ],
  [
    "行動前に3、4を3EX、4EXに自由に変更できる。",
    "Trước khi hành động, tự do đổi ô 3 và 4 thành 3EX và 4EX."
  ],
  [
    "シールドファンネル",
    "Shield Funnel"
  ],
  [
    "被弾時75%で自動半減。自分のターンの時は回避を1消費して30ダメージ射撃攻撃。",
    "Khi trúng đòn, có 75% xác suất tự động giảm một nửa sát thương. Trong lượt của mình, tiêu hao 1 lượt né để tấn công tầm xa 30 sát thương."
  ],
  [
    "亡霊は暗黒に帰れ！",
    "Hỡi bóng ma, hãy trở về bóng tối!"
  ],
  [
    "消費前の回避所持数と特殊行動2保持数で威力計算後、両方0にして覚醒を解除し、解放出力ビームトンファーを放つ。",
    "Tính sức mạnh dựa trên số lượt né và điểm hành động đặc biệt 2 trước khi tiêu hao, sau đó đưa cả hai về 0, kết thúc thức tỉnh và tung Beam Tonfa giải phóng công suất."
  ],
  [
    "バズーカ砲 75ダメージ×2回",
    "Bazooka: 75 sát thương ×2"
  ],
  [
    "75ダメージ×2回。射撃、軽減不可",
    "75 sát thương ×2. Tầm xa, không thể giảm sát thương."
  ],
  [
    "ガトリング砲 10ダメージ×12回",
    "Pháo Gatling: 10 sát thương ×12"
  ],
  [
    "10ダメージ×12回。射撃、軽減不可",
    "10 sát thương ×12. Tầm xa, không thể giảm sát thương."
  ],
  [
    "ソフトチェストタッチ追撃",
    "Soft Chest Touch đánh tiếp"
  ],
  [
    "G-セルフ",
    "G-Self"
  ],
  [
    "G-セルフ 宇宙用パック",
    "G-Self (Space Pack)"
  ],
  [
    "ビームライフル 60ダメージ",
    "Súng beam: 60 sát thương"
  ],
  [
    "60ダメージ。射撃、ビーム",
    "60 sát thương. Tầm xa, beam."
  ],
  [
    "シールドバルカン 10ダメージ×5回",
    "Vulcan trên khiên: 10 sát thương ×5"
  ],
  [
    "10ダメージ×5回。射撃",
    "10 sát thương ×5. Tầm xa."
  ],
  [
    "ビームサーベル 60ダメージ",
    "Kiếm beam: 60 sát thương"
  ],
  [
    "換装解放･リフレクター",
    "Mở khóa Reflector Pack"
  ],
  [
    "リフレクターパックに換装可能になる。解放済みの場合は5EXに変化する。",
    "Mở khóa đổi sang Reflector Pack. Nếu đã mở khóa, chuyển thành 5EX."
  ],
  [
    "シールド(宇宙用)",
    "Khiên (Space Pack)"
  ],
  [
    "ゲーム中3回のみ、1ターンに受けるダメージを半減する。回数0で2EX開放。",
    "Dùng tối đa 3 lần mỗi trận, giảm một nửa sát thương nhận trong 1 lượt. Khi hết số lần dùng, mở khóa 2EX."
  ],
  [
    "換装",
    "Đổi trang bị"
  ],
  [
    "現在解放されているパックに換装する。",
    "Đổi sang một Pack hiện đã mở khóa."
  ],
  [
    "G-セルフ 大気圏パック",
    "G-Self (Atmospheric Pack)"
  ],
  [
    "ビームライフル 70ダメージ",
    "Súng beam: 70 sát thương"
  ],
  [
    "70ダメージ。射撃、ビーム",
    "70 sát thương. Tầm xa, beam."
  ],
  [
    "ヘッドバルカン 10ダメージ×5回",
    "Vulcan trên đầu: 10 sát thương ×5"
  ],
  [
    "フォトン･シールド 30ダメージ",
    "Photon Shield: 30 sát thương"
  ],
  [
    "30ダメージ。格闘。ヒット時、次の攻撃ダメージを1回無効化する。",
    "30 sát thương. Cận chiến. Khi đánh trúng, vô hiệu hóa sát thương của 1 đòn tấn công tiếp theo."
  ],
  [
    "換装解放･トリッキー",
    "Mở khóa Tricky Pack"
  ],
  [
    "トリッキーパックに換装可能になる。解放済みの場合は5EXに変化する。",
    "Mở khóa đổi sang Tricky Pack. Nếu đã mở khóa, chuyển thành 5EX."
  ],
  [
    "シールド(トワサンガ)",
    "Khiên (Towasanga)"
  ],
  [
    "ゲーム中3回のみ、1ターンに受けるダメージを無効化する。",
    "Dùng tối đa 3 lần mỗi trận, vô hiệu hóa sát thương nhận trong 1 lượt."
  ],
  [
    "G-セルフ リフレクターパック",
    "G-Self (Reflector Pack)"
  ],
  [
    "ビームライフル連射 20ダメージ×3回",
    "Súng beam liên thanh: 20 sát thương ×3"
  ],
  [
    "20ダメージ×3回。射撃、ビーム",
    "20 sát thương ×3. Tầm xa, beam."
  ],
  [
    "トラクタービーム 20ダメージ",
    "Tractor Beam: 20 sát thương"
  ],
  [
    "20ダメージ。射撃、ビーム。ヒット時、相手回避-1",
    "20 sát thương. Tầm xa, beam. Khi đánh trúng, đối thủ mất 1 lượt né."
  ],
  [
    "アサルトパック調整完了",
    "Hoàn tất điều chỉnh Assault Pack"
  ],
  [
    "アサルトパックに換装可能になる。解放済みの場合は5EXに変化する。",
    "Mở khóa đổi sang Assault Pack. Nếu đã mở khóa, chuyển thành 5EX."
  ],
  [
    "Iフィールド",
    "I-Field"
  ],
  [
    "ビーム属性の武装ダメージを半減する。軽減不可の場合は軽減不可。",
    "Giảm một nửa sát thương vũ khí beam. Không giảm được đòn mang thuộc tính không thể giảm sát thương."
  ],
  [
    "シールド(リフレクター)",
    "Khiên (Reflector)"
  ],
  [
    "ゲーム中3回のみ、1ターンに受けるダメージを半減する。",
    "Dùng tối đa 3 lần mỗi trận, giảm một nửa sát thương nhận trong 1 lượt."
  ],
  [
    "リフレクター",
    "Reflector"
  ],
  [
    "相手のビームかつ射撃属性の攻撃を8回まで無効化し、次の自分の射撃攻撃に表記ダメージを上乗せする。",
    "Vô hiệu tối đa 8 đòn của đối thủ mang đồng thời thuộc tính beam và tầm xa, cộng sát thương ghi trên các đòn đó vào đòn tầm xa tiếp theo của mình."
  ],
  [
    "G-セルフ トリッキーパック",
    "G-Self (Tricky Pack)"
  ],
  [
    "フラッシュ･アタック 50ダメージ",
    "Flash Attack: 50 sát thương"
  ],
  [
    "50ダメージ。射撃。ヒット時、自分の行動回数+1",
    "50 sát thương. Tầm xa. Khi đánh trúng, nhận thêm 1 lượt hành động."
  ],
  [
    "ミサイル 10ダメージ×6回",
    "Tên lửa: 10 sát thương ×6"
  ],
  [
    "10ダメージ×6回。射撃",
    "10 sát thương ×6. Tầm xa."
  ],
  [
    "高トルクパック調整完了",
    "Hoàn tất điều chỉnh High Torque Pack"
  ],
  [
    "高トルクパックに換装可能になる。解放済みの場合は5EXに変化する。",
    "Mở khóa đổi sang High Torque Pack. Nếu đã mở khóa, chuyển thành 5EX."
  ],
  [
    "イリュージョンファンネル",
    "Illusion Funnel"
  ],
  [
    "行動権を1消費して回避数を2獲得する。",
    "Tiêu hao 1 lượt hành động để nhận 2 lượt né."
  ],
  [
    "G-セルフ 高トルクパック",
    "G-Self (High Torque Pack)"
  ],
  [
    "高トルクパンチ 100ダメージ",
    "Cú đấm High Torque: 100 sát thương"
  ],
  [
    "100ダメージ。格闘",
    "100 sát thương. Cận chiến."
  ],
  [
    "ロケットブースター",
    "Rocket Booster"
  ],
  [
    "次の攻撃アクションのダメージ数値に50加算する。複数回攻撃は全弾に50加算。",
    "Cộng 50 sát thương vào hành động tấn công tiếp theo. Nếu tấn công nhiều đòn, mỗi đòn đều được cộng 50."
  ],
  [
    "キック 80ダメージ",
    "Đá: 80 sát thương"
  ],
  [
    "80ダメージ。格闘",
    "80 sát thương. Cận chiến."
  ],
  [
    "奇襲攻撃 30ダメージ×2回",
    "Đột kích: 30 sát thương ×2"
  ],
  [
    "30ダメージ×2回。格闘。各ヒット時、相手回避-1",
    "30 sát thương ×2. Cận chiến. Mỗi đòn đánh trúng làm đối thủ mất 1 lượt né."
  ],
  [
    "高トルクパック突撃 150ダメージ",
    "High Torque Pack lao tới: 150 sát thương"
  ],
  [
    "150ダメージ。格闘、軽減不可、必中",
    "150 sát thương. Cận chiến, không thể giảm sát thương, không thể né."
  ],
  [
    "高トルクパック突撃",
    "High Torque Pack lao tới"
  ],
  [
    "HP-200して7.高トルクパック突撃を放つ。発動後、大気圏パックへ換装し、高トルクパックの換装権利を失う。",
    "Mất 200 HP để tung ô 7: High Torque Pack lao tới. Sau khi kích hoạt, đổi sang Atmospheric Pack và mất quyền đổi sang High Torque Pack."
  ],
  [
    "常にダメージを10軽減。ただしターン開始時HP-10。自壊ではHP1残る。",
    "Luôn giảm 10 sát thương nhận. Tuy nhiên đầu lượt mất 10 HP; sát thương tự hủy để lại 1 HP."
  ],
  [
    "G-セルフ アサルトパック",
    "G-Self (Assault Pack)"
  ],
  [
    "大型ビームキャノン 60ダメージ×2回",
    "Pháo beam cỡ lớn: 60 sát thương ×2"
  ],
  [
    "大型ビームキャノン(高出力) 90ダメージ×2回",
    "Pháo beam cỡ lớn (công suất cao): 90 sát thương ×2"
  ],
  [
    "90ダメージ×2回。射撃、ビーム",
    "90 sát thương ×2. Tầm xa, beam."
  ],
  [
    "ミサイルポッド 10ダメージ×8回",
    "Missile Pod: 10 sát thương ×8"
  ],
  [
    "10ダメージ×8回。射撃",
    "10 sát thương ×8. Tầm xa."
  ],
  [
    "一斉掃射 20ダメージ×12回",
    "Bắn đồng loạt: 20 sát thương ×12"
  ],
  [
    "20ダメージ×12回。射撃",
    "20 sát thương ×12. Tầm xa."
  ],
  [
    "緊急離脱",
    "Thoát ly khẩn cấp"
  ],
  [
    "この形態の換装権利を放棄して、このターンの攻撃を無効化する。その後、宇宙用パックに換装する。",
    "Từ bỏ quyền đổi sang dạng này để vô hiệu hóa tấn công trong lượt này. Sau đó đổi sang Space Pack."
  ],
  [
    "G-セルフ・パーフェクトパック",
    "G-Self (Perfect Pack)"
  ],
  [
    "ビームライフル 60ダメージ×3回",
    "Súng beam: 60 sát thương ×3"
  ],
  [
    "60ダメージ×3回。射撃、ビーム",
    "60 sát thương ×3. Tầm xa, beam."
  ],
  [
    "トラフィック・フィン 10ダメージ×5 + 回避2",
    "Traffic Fin: 10 sát thương ×5 +2 lượt né"
  ],
  [
    "10ダメージ×5回。射撃。さらに回避ストック+2",
    "10 sát thương ×5. Tầm xa. Đồng thời tăng 2 lượt né."
  ],
  [
    "アサルトモード 150ダメージ×2回",
    "Assault Mode: 150 sát thương ×2"
  ],
  [
    "150ダメージ×2回。射撃、ビーム",
    "150 sát thương ×2. Tầm xa, beam."
  ],
  [
    "高トルクモード 100ダメージ×3回",
    "High Torque Mode: 100 sát thương ×3"
  ],
  [
    "100ダメージ×3回。格闘、軽減不可",
    "100 sát thương ×3. Cận chiến, không thể giảm sát thương."
  ],
  [
    "フォトン･トルピード 100ダメージ×5回",
    "Photon Torpedo: 100 sát thương ×5"
  ],
  [
    "100ダメージ×5回。射撃。回避4以下の場合回避不可。1ヒット毎自機50回復、1ヒット毎相手回避-2",
    "100 sát thương ×5. Tầm xa. Không thể né nếu có từ 4 lượt né trở xuống. Mỗi đòn đánh trúng hồi 50 HP cho bản thân và làm đối thủ mất 2 lượt né."
  ],
  [
    "フォトン･サーチャー",
    "Photon Searcher"
  ],
  [
    "次の攻撃を必中化",
    "Đòn tấn công tiếp theo không thể bị né."
  ],
  [
    "特性 パーフェクトパック",
    "Đặc tính Perfect Pack"
  ],
  [
    "毎ターン開始時HP-50。HP50以下なら撃墜、または1ターン休み＋大気圏パックへ強制換装。",
    "Đầu mỗi lượt mất 50 HP. Nếu HP từ 50 trở xuống, bị hạ hoặc nghỉ 1 lượt và buộc đổi sang Atmospheric Pack."
  ],
  [
    "フォトン装甲シールド",
    "Khiên giáp photon"
  ],
  [
    "3回だけ1ターンに受けるダメージを半減。ビーム属性なら無効化し、表記ダメージ合計値の半分回復。",
    "Dùng tối đa 3 lần, giảm một nửa sát thương nhận trong 1 lượt. Nếu là beam, vô hiệu hóa và hồi HP bằng một nửa tổng sát thương ghi trên đòn đánh."
  ],
  [
    "リフレクターモード",
    "Reflector Mode"
  ],
  [
    "相手のビームかつ射撃攻撃を8回まで無効化し、次の自分の射撃攻撃に表記ダメージを上乗せする。",
    "Vô hiệu tối đa 8 đòn tầm xa mang thuộc tính beam của đối thủ, cộng sát thương ghi trên các đòn đó vào đòn tầm xa tiếp theo của mình."
  ],
  [
    "回避3消費。次のスロット行動で攻撃が出た時、全弾必中属性を付与する。",
    "Tiêu hao 3 lượt né. Khi lần quay ô tiếp theo ra tấn công, tất cả đòn được thêm thuộc tính không thể né."
  ],
  [
    "全方位レーザー",
    "Laser đa hướng"
  ],
  [
    "スロット6をフォトン･トルピード/全方位レーザーで自由に切り替える。",
    "Tự do chuyển ô 6 giữa Photon Torpedo và Laser đa hướng."
  ],
  [
    "6EX 全方位レーザー",
    "6EX Laser đa hướng"
  ],
  [
    "相手の回避を0にする＋再行動。射撃、ビーム",
    "Đưa lượt né của đối thủ về 0 và hành động thêm. Tầm xa, beam."
  ],
  [
    "2EX ビームサーベル最大パワー 100ダメージ",
    "2EX Kiếm beam công suất tối đa: 100 sát thương"
  ],
  [
    "100ダメージ。格闘、ビーム",
    "100 sát thương. Cận chiến, beam."
  ],
  [
    "5EX 機動性上昇",
    "5EX Tăng cơ động"
  ],
  [
    "宇宙用パックの回避ストック最大値を1増加させる。",
    "Tăng giới hạn né của Space Pack thêm 1."
  ],
  [
    "大気圏パックの回避ストック最大値を1増加させる。",
    "Tăng giới hạn né của Atmospheric Pack thêm 1."
  ],
  [
    "5EX ビームライフル出力解放 100ダメージ",
    "5EX Súng beam giải phóng công suất: 100 sát thương"
  ],
  [
    "100ダメージ。射撃、ビーム、軽減不可",
    "100 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "5EX ジャマー",
    "5EX Jammer"
  ],
  [
    "相手の回避所持数を0にする。",
    "Đưa số lượt né của đối thủ về 0."
  ],
  [
    "次の自分ターン行動不能",
    "Không thể hành động ở lượt tiếp theo của mình"
  ],
  [
    "アヴァランチ使用権放棄",
    "Đã từ bỏ quyền dùng Avalanche"
  ],
  [
    "リペアTRANS-AM待機",
    "Chờ Repair TRANS-AM"
  ],
  [
    "リペアTRANS-AM中",
    "Repair TRANS-AM đang hoạt động"
  ],
  [
    "アヴァランチ使用権を放棄済み",
    "Đã từ bỏ quyền dùng Avalanche"
  ],
  [
    "このターンは追加上限",
    "Đã đạt giới hạn hành động bổ sung trong lượt"
  ],
  [
    "HPが足りない",
    "Không đủ HP"
  ],
  [
    "離脱解除は使用済み",
    "Đã dùng Thoát ly khẩn cấp"
  ],
  [
    "アヴァランチエクシアに換装",
    "Đã đổi sang Avalanche Exia"
  ],
  [
    "アヴァランチ解除",
    "Đã hủy Avalanche"
  ],
  [
    "アヴァランチTRANS-AM発動",
    "Đã kích hoạt Avalanche TRANS-AM"
  ],
  [
    "離脱解除：このターンの被ダメージを半減し、アヴァランチ使用権を放棄",
    "Thoát ly khẩn cấp: giảm một nửa sát thương nhận trong lượt này và từ bỏ quyền dùng Avalanche"
  ],
  [
    "TRANS-AM解除。次の自分ターン行動不能",
    "Kết thúc TRANS-AM. Không thể hành động ở lượt tiếp theo của mình."
  ],
  [
    "エクシアリペア TRANS-AM発動",
    "Đã kích hoạt Exia Repair TRANS-AM"
  ],
  [
    "リペアTRANS-AM終了。次の自分ターン行動不能",
    "Kết thúc Repair TRANS-AM. Không thể hành động ở lượt tiếp theo của mình."
  ],
  [
    "次の自分ターン、リペアTRANS-AM発動",
    "Kích hoạt Repair TRANS-AM ở lượt tiếp theo của mình"
  ],
  [
    "粒子放出：統合回避倍加",
    "Giải phóng hạt: nhân đôi lượt né chung"
  ],
  [
    "粒子放出：回避倍加",
    "Giải phóng hạt: nhân đôi lượt né"
  ],
  [
    "粒子放出：回避0のため行動権+1",
    "Giải phóng hạt: vì né bằng 0, nhận thêm 1 lượt hành động"
  ],
  [
    "回避+1",
    "Né +1"
  ],
  [
    "GNダガー命中：行動回数+1",
    "GN Dagger đánh trúng: +1 lượt hành động"
  ],
  [
    "GNビームダガーフルヒット：行動回数+1",
    "Mọi đòn dao beam GN đánh trúng: +1 lượt hành động"
  ],
  [
    "エクシアリペアへ換装",
    "Đã đổi sang Exia Repair"
  ],
  [
    "エクシアリペアはHP1で耐えた",
    "Exia Repair sống sót với 1 HP"
  ],
  [
    "選択値が不正",
    "Giá trị lựa chọn không hợp lệ"
  ],
  [
    "特殊行動2の保持数がありません",
    "Không còn điểm hành động đặc biệt 2"
  ],
  [
    "覚醒した",
    "Đã thức tỉnh"
  ],
  [
    "デストロイモードの強化ターン+1",
    "Destroy Mode +1 lượt"
  ],
  [
    "特殊行動が見つかりません",
    "Không tìm thấy hành động đặc biệt"
  ],
  [
    "未使用の相手の強化発動がありません",
    "Không có lần cường hóa nào của đối thủ chưa được sử dụng"
  ],
  [
    "共振成功。デストロイモードに変形",
    "Cộng hưởng thành công. Chuyển thành Destroy Mode."
  ],
  [
    "共振せず",
    "Cộng hưởng thất bại"
  ],
  [
    "シールドファンネル射出",
    "Phóng Shield Funnel"
  ],
  [
    "NT-D発動。5ターン間デストロイモード",
    "Kích hoạt NT-D: Destroy Mode trong 5 lượt"
  ],
  [
    "乱撃：回避無所持 60ダメージ",
    "Liên kích: không còn lượt né, 60 sát thương"
  ],
  [
    "フルヒット追撃：100ダメージ",
    "Mọi đòn đánh trúng: đánh tiếp 100 sát thương"
  ],
  [
    "覚醒終了。デストロイモードへ移行",
    "Kết thúc thức tỉnh. Chuyển sang Destroy Mode."
  ],
  [
    "NT-D終了。ユニコーンモードへ戻った。",
    "Kết thúc NT-D. Trở về Unicorn Mode."
  ],
  [
    "シールドファンネル：ダメージ半減",
    "Shield Funnel: giảm một nửa sát thương"
  ],
  [
    "パーフェクトパック反動：HP-50。大気圏パックへ強制換装",
    "Phản lực Perfect Pack: HP -50. Buộc đổi sang Atmospheric Pack."
  ],
  [
    "パーフェクトパック特性：HP-50",
    "Đặc tính Perfect Pack: HP -50"
  ],
  [
    "パーフェクトパック反動：HP1で大気圏パックへ強制換装",
    "Phản lực Perfect Pack: còn 1 HP, buộc đổi sang Atmospheric Pack"
  ],
  [
    "フォトン･サーチャー待機",
    "Chờ Photon Searcher"
  ],
  [
    "slot6:全方位レーザー",
    "Ô 6: Laser đa hướng"
  ],
  [
    "フォトン･シールド無効:1回",
    "Photon Shield: vô hiệu 1 đòn"
  ],
  [
    "使用回数がない",
    "Đã hết số lần dùng"
  ],
  [
    "パーフェクトパック中は手動換装できない",
    "Không thể đổi trang bị thủ công khi dùng Perfect Pack"
  ],
  [
    "換装先がない",
    "Không có dạng trang bị khả dụng"
  ],
  [
    "未解放",
    "Chưa mở khóa"
  ],
  [
    "使用回数が残っていない",
    "Đã hết số lần dùng"
  ],
  [
    "シールド(宇宙用)展開",
    "Bật khiên (Space Pack)"
  ],
  [
    "シールド(トワサンガ)展開",
    "Bật khiên (Towasanga)"
  ],
  [
    "シールド(リフレクター)展開",
    "Bật khiên (Reflector)"
  ],
  [
    "フォトン装甲シールド展開",
    "Bật khiên giáp photon"
  ],
  [
    "イリュージョンファンネル：回避+2",
    "Illusion Funnel: né +2"
  ],
  [
    "緊急離脱：攻撃無効化",
    "Thoát ly khẩn cấp: vô hiệu tấn công"
  ],
  [
    "パーフェクトパック反動：このターンは行動不能",
    "Phản lực Perfect Pack: không thể hành động trong lượt này"
  ],
  [
    "高トルクパック特性：HP-10",
    "Đặc tính High Torque Pack: HP -10"
  ],
  [
    "高トルクパック特性：HP1で維持",
    "Đặc tính High Torque Pack: giữ lại 1 HP"
  ],
  [
    "リフレクターパック解放",
    "Đã mở khóa Reflector Pack"
  ],
  [
    "トリッキーパック解放",
    "Đã mở khóa Tricky Pack"
  ],
  [
    "アサルトパック解放",
    "Đã mở khóa Assault Pack"
  ],
  [
    "高トルクパック解放",
    "Đã mở khóa High Torque Pack"
  ],
  [
    "宇宙用パック回避上限+1",
    "Giới hạn né Space Pack +1"
  ],
  [
    "大気圏パック回避上限+1",
    "Giới hạn né Atmospheric Pack +1"
  ],
  [
    "ロケットブースター：次の攻撃アクション威力+50",
    "Rocket Booster: sức mạnh hành động tấn công tiếp theo +50"
  ],
  [
    "ジャマー：相手回避0",
    "Jammer: đưa lượt né đối thủ về 0"
  ],
  [
    "全方位レーザー：相手回避0＋再行動",
    "Laser đa hướng: lượt né đối thủ về 0 và hành động thêm"
  ],
  [
    "Gセルフ攻撃補助を消費",
    "Đã tiêu hao hiệu ứng hỗ trợ tấn công G-Self"
  ],
  [
    "フォトン･シールド：攻撃無効",
    "Photon Shield: vô hiệu tấn công"
  ],
  [
    "緊急離脱：攻撃無効",
    "Thoát ly khẩn cấp: vô hiệu tấn công"
  ],
  [
    "フォトン装甲シールド：ダメージ半減",
    "Khiên giáp photon: giảm một nửa sát thương"
  ],
  [
    "リフレクター：射撃ビーム無効化",
    "Reflector: vô hiệu tấn công beam tầm xa"
  ],
  [
    "シールド(トワサンガ)：攻撃無効",
    "Khiên (Towasanga): vô hiệu tấn công"
  ],
  [
    "Iフィールド：ビーム半減",
    "I-Field: giảm một nửa sát thương beam"
  ],
  [
    "高トルクパック特性：-10",
    "Đặc tính High Torque Pack: giảm 10 sát thương"
  ],
  [
    "現在のパックです",
    "Đây là Pack đang dùng"
  ],
  [
    "波動",
    "Sóng xung kích"
  ],
  [
    "光",
    "Ánh sáng"
  ],
  [
    "トラフィック・フィン",
    "Traffic Fin"
  ],
  [
    "宇宙用パック",
    "Space Pack"
  ],
  [
    "大気圏パック",
    "Atmospheric Pack"
  ],
  [
    "リフレクターパック",
    "Reflector Pack"
  ],
  [
    "トリッキーパック",
    "Tricky Pack"
  ],
  [
    "高トルクパック",
    "High Torque Pack"
  ],
  [
    "アサルトパック",
    "Assault Pack"
  ],
  [
    "パーフェクトパック",
    "Perfect Pack"
  ]
]);
const advNames=[["ユニコーンガンダム(デストロイモード・覚醒)","Unicorn Gundam (Destroy Mode – thức tỉnh)"],["アヴァランチエクシア(TRANS-AM)","Avalanche Exia (TRANS-AM)"],["ユニコーンガンダム(デストロイモード)","Unicorn Gundam (Destroy Mode)"],["ガンダムエクシア(TRANS-AM)","Gundam Exia (TRANS-AM)"],["G-セルフ リフレクターパック","G-Self (Reflector Pack)"],["G-セルフ・パーフェクトパック","G-Self (Perfect Pack)"],["G-セルフ トリッキーパック","G-Self (Tricky Pack)"],["G-セルフ 高トルクパック","G-Self (High Torque Pack)"],["G-セルフ アサルトパック","G-Self (Assault Pack)"],["G-セルフ 宇宙用パック","G-Self (Space Pack)"],["G-セルフ 大気圏パック","G-Self (Atmospheric Pack)"],["アヴァランチエクシア","Avalanche Exia"],["ユニコーンガンダム","Unicorn Gundam"],["ガンダムエクシア","Gundam Exia"],["エクシアリペア","Exia Repair"],["G-セルフ","G-Self"]];
const advPacks={"宇宙用":"Space","大気圏":"Atmospheric","リフレクター":"Reflector","トリッキー":"Tricky","高トルク":"High Torque","アサルト":"Assault","パーフェクト":"Perfect"};
export function advancedNameVi(s){for(const [ja,vi] of advNames)s=s.split(ja).join(vi);return s;}
export function advancedUnitVi(s,translate){
 const k=advNorm(s);if(advMap.has(k))return advMap.get(k);
 let m;
 if((m=k.match(/^(.+) TRANS-AM自壊 HP-50$/)))return advancedNameVi(m[1])+" tự hủy TRANS-AM: HP -50";
 if((m=k.match(/^(.+) は自壊寸前でTRANS-AM解除。HP1で次ターン行動不能$/)))return advancedNameVi(m[1])+" kết thúc TRANS-AM ngay trước khi tự hủy. Còn 1 HP, không thể hành động lượt tiếp theo.";
 if((m=k.match(/^セブンソードコンビネーション 30ダメージ×(\d+)回$/)))return "Seven Sword Combination: 30 sát thương ×"+m[1];
 if((m=k.match(/^(PLAYER [AB]) セブンソードコンビネーション$/)))return m[1]+" – Seven Sword Combination";
 if((m=k.match(/^俺がガンダムだ！ HP(\d+)回復$/)))return "Tôi là Gundam! Hồi "+m[1]+" HP";
 if((m=k.match(/^(.+) は行動不能$/)))return advancedNameVi(m[1])+" không thể hành động";
 if((m=k.match(/^セブンソードコンビネーション：回避(\d+)消費$/)))return "Seven Sword Combination: tiêu hao "+m[1]+" lượt né";
 if((m=k.match(/^特殊行動2保持数\+1（現在(\d+)）$/)))return "Điểm hành động đặc biệt 2 +1 (hiện "+m[1]+")";
 if((m=k.match(/^(.+)の回避-1$/)))return advancedNameVi(m[1])+" mất 1 lượt né";
 if((m=k.match(/^特殊2保持:(\d+)$/)))return "Điểm kỹ năng 2: "+m[1];
 if((m=k.match(/^シールド:(\d+)$/)))return "Khiên: "+m[1];
 if((m=k.match(/^NT-D(覚醒)? 残(\d+)ターン$/)))return "NT-D"+(m[1]?" thức tỉnh":"")+" còn "+m[2]+" lượt";
 if((m=k.match(/^シールド発動。残り(\d+)$/)))return "Bật khiên. Còn "+m[1]+" lần";
 if((m=k.match(/^解放出力ビームトンファー：(\d+)ダメージ。覚醒終了$/)))return "Beam Tonfa giải phóng công suất: "+m[1]+" sát thương. Kết thúc thức tỉnh.";
 if((m=k.match(/^乱撃：40ダメージ×(\d+)回$/)))return "Liên kích: 40 sát thương ×"+m[1];
 if((m=k.match(/^(?:波動：)?(.+)の行動権\+([12])$/))&&!s.includes("\n"))return (k.startsWith("波動：")?"Sóng xung kích: ":"")+advancedNameVi(m[1])+" +"+m[2]+" lượt hành động";
 if((m=k.match(/^光：(.+)の回避を0にした。$/)))return "Ánh sáng: đưa lượt né của "+advancedNameVi(m[1])+" về 0.";
 if((m=k.match(/^(.+)はサイコミュ系攻撃を無効化した$/)))return advancedNameVi(m[1])+" đã vô hiệu đòn tấn công hệ Psycommu";
 if((m=k.match(/^(PLAYER [AB]) Gセルフ換装$/)))return m[1]+" – Đổi Pack G-Self";
 if((m=k.match(/^解放:(.+)$/))&&m[1].split("/").every(x=>advPacks[x]))return "Đã mở khóa: "+m[1].split("/").map(x=>advPacks[x]).join("/");
 if((m=k.match(/^回避上限補正:(.+)\+(\d+)$/))&&advPacks[m[1]])return "Giới hạn né "+advPacks[m[1]]+": +"+m[2];
 if((m=k.match(/^(宇宙用シールド|トワサンガシールド|リフレクター盾|フォトン装甲盾):(\d+\/3)$/)))return ({"宇宙用シールド":"Khiên Space","トワサンガシールド":"Khiên Towasanga","リフレクター盾":"Khiên Reflector","フォトン装甲盾":"Khiên giáp photon"}[m[1]])+": "+m[2];
 if((m=k.match(/^リフレクター蓄積:(\d+) \/ (\d+\/8)$/)))return "Reflector tích lũy: "+m[1]+" sát thương / "+m[2]+" đòn";
 if((m=k.match(/^ロケットブースター:(\d+)回$/)))return "Rocket Booster: "+m[1]+" lần";
 if((m=k.match(/^(.+)パックへ換装$/))&&advPacks[m[1]])return "Đã đổi sang "+advPacks[m[1]]+" Pack";
 if((m=k.match(/^フォトン･トルピード：(\d+)ヒット、HP(\d+)回復、相手回避-(\d+)$/)))return "Photon Torpedo: "+m[1]+" đòn trúng, hồi "+m[2]+" HP, đối thủ né -"+m[3];
 if((m=k.match(/^フォトン装甲シールド：ビーム無効＋HP(\d+)回復$/)))return "Khiên giáp photon: vô hiệu beam, hồi "+m[1]+" HP";
 if(typeof translate==="function"){
 const modifiers=[["。フォトン･サーチャーにより必中付与。"," Photon Searcher: thêm thuộc tính không thể né."],["。ロケットブースター/リフレクター蓄積により威力加算。"," Cộng sức mạnh từ Rocket Booster/điểm tích lũy Reflector."]];
 for(const [ja,vi] of modifiers)if(k.endsWith(ja)){const raw=k.slice(0,-ja.length);const translated=translate(raw);if(translated!==raw)return translated+vi;}
 if((m=k.match(/^(.+) \+(\d+)$/))&&advMap.has(m[1]))return translate(m[1])+" +"+m[2];
 }
 return null;
}
