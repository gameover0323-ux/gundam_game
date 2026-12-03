// Static unit text verified against 24616344af3235eb4195df7413ad45f2de7c8afc. Display only.
const normalizeClassic = s => s.trim().replace(/\s+/g," ");
const classicEntries = new Map([
  [
    "ガンダム(ﾏｸﾞﾈｯﾄｺｰﾃｨﾝｸﾞ)",
    "Gundam (Magnet Coating)"
  ],
  [
    "Zガンダム(バイオセンサー)",
    "Z Gundam (Bio Sensor)"
  ],
  [
    "Zガンダム",
    "Z Gundam"
  ],
  [
    "ウェイブライダー",
    "Waverider"
  ],
  [
    "シャイニングガンダム明鏡止水S",
    "Shining Gundam (Meikyo Shisui Super Mode)"
  ],
  [
    "シャイニングガンダムS",
    "Shining Gundam (Super Mode)"
  ],
  [
    "シャイニングガンダム",
    "Shining Gundam"
  ],
  [
    "ウイングガンダムゼロ(ネオバード)",
    "Wing Gundam Zero (Neo Bird)"
  ],
  [
    "ウイングガンダムゼロ",
    "Wing Gundam Zero"
  ],
  [
    "バルカン",
    "Súng Vulcan"
  ],
  [
    "バルカン砲",
    "Pháo Vulcan"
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
    "ハイパーナパーム",
    "Hyper Napalm"
  ],
  [
    "ガンダムハンマー",
    "Gundam Hammer"
  ],
  [
    "ハイパーバズーカ",
    "Hyper Bazooka"
  ],
  [
    "ビームサーベル投擲",
    "Ném kiếm beam"
  ],
  [
    "バイオセンサー",
    "Bio Sensor"
  ],
  [
    "突撃",
    "Lao tới"
  ],
  [
    "ハイパービームサーベル",
    "Hyper Beam Saber"
  ],
  [
    "体を通して出る力",
    "Sức mạnh tuôn trào qua cơ thể"
  ],
  [
    "ビームコンフューズ",
    "Beam Confuse"
  ],
  [
    "ウェイブライダー突撃",
    "Waverider lao tới"
  ],
  [
    "ハイメガキャノン",
    "High Mega Cannon"
  ],
  [
    "ハイパービームサーベル両断",
    "Hyper Beam Saber chém đôi"
  ],
  [
    "シャイニングショット",
    "Shining Shot"
  ],
  [
    "格闘攻撃",
    "Tấn công cận chiến"
  ],
  [
    "ビームソード",
    "Kiếm beam"
  ],
  [
    "シャイニングフィンガー",
    "Shining Finger"
  ],
  [
    "シャイニングフィンガー(照射)",
    "Shining Finger (phóng tia)"
  ],
  [
    "格闘連撃",
    "Liên kích cận chiến"
  ],
  [
    "シャイニングフィンガーソード",
    "Shining Finger Sword"
  ],
  [
    "超級覇王電影弾",
    "Siêu Cấp Bá Vương Điện Ảnh Đạn"
  ],
  [
    "シャイニングフィンガー追撃",
    "Shining Finger đánh tiếp"
  ],
  [
    "マシンキャノン",
    "Machine Cannon"
  ],
  [
    "バスターライフル",
    "Buster Rifle"
  ],
  [
    "ツインバスターライフル",
    "Twin Buster Rifle"
  ],
  [
    "奇襲",
    "Đột kích"
  ],
  [
    "変形ビームソード",
    "Kiếm beam khi biến hình"
  ],
  [
    "シールド",
    "Khiên"
  ],
  [
    "二刀流",
    "Song kiếm"
  ],
  [
    "ラストシューティング",
    "Last Shooting"
  ],
  [
    "追加武装",
    "Vũ khí bổ sung"
  ],
  [
    "ニュータイプ感性",
    "Trực giác Newtype"
  ],
  [
    "変形",
    "Biến hình"
  ],
  [
    "特性",
    "Đặc tính"
  ],
  [
    "見切り行動",
    "Hành động đọc đòn"
  ],
  [
    "精神統一",
    "Tập trung tinh thần"
  ],
  [
    "死中に活",
    "Tìm đường sống trong hiểm cảnh"
  ],
  [
    "水の一雫",
    "Một giọt nước"
  ],
  [
    "ゼロシステム",
    "ZERO System"
  ],
  [
    "バスターライフル・出力解放",
    "Buster Rifle: giải phóng công suất"
  ],
  [
    "ゼロシステム暴走",
    "ZERO System mất kiểm soát"
  ],
  [
    "パイロットセンス",
    "Trực giác phi công"
  ],
  [
    "ゼロシステム(回避)",
    "ZERO System (né)"
  ],
  [
    "ゼロシステム(命中)",
    "ZERO System (trúng đòn)"
  ],
  [
    "スーパーモード",
    "Super Mode"
  ],
  [
    "明鏡止水の心",
    "Tâm Meikyo Shisui"
  ],
  [
    "シールドを消費しきった時、任意で4の行動を4EX ビームサーベル 40ダメージ軽減不可×2回の格闘に変更できる。",
    "Khi đã dùng hết khiên, có thể đổi ô 4 thành 4EX Kiếm beam: 40 sát thương ×2, cận chiến, không thể giảm sát thương."
  ],
  [
    "HPが50以下の時、5の行動が5EX:ラスト・シューティング 150ダメージ、射撃、ビーム属性に変更される。→HP20以下になった状態で相手の攻撃を30ダメージ以上受けた場合、5の行動を発動し、相手のHPが0になった場合勝利する。",
    "Khi HP từ 50 trở xuống, ô 5 đổi thành 5EX Last Shooting: 150 sát thương, tầm xa, beam. Khi HP từ 20 trở xuống và nhận đòn gây ít nhất 30 sát thương, kích hoạt ô 5; nếu HP đối thủ về 0, bạn thắng."
  ],
  [
    "所持回避数を2使用して7,ガンダムハンマー 80ダメージの格闘攻撃もしくは8,ハイパーバズーカ 80ダメージの射撃攻撃を選択してこのターンのスロット行動として発動する。",
    "Tiêu hao 2 lượt né để chọn ô 7 Gundam Hammer (80 sát thương cận chiến) hoặc ô 8 Hyper Bazooka (80 sát thương tầm xa), rồi thực hiện như một hành động ô trong lượt này."
  ],
  [
    "3ターン毎に相手の次の出目を予想し、的中した場合回避数が3増加する",
    "Cứ mỗi 3 lượt, dự đoán kết quả quay tiếp theo của đối thủ. Nếu đoán đúng, tăng 3 lượt né."
  ],
  [
    "40ダメージ。射撃、ビーム属性。回避された時、次の1選択時に1EXになる。",
    "40 sát thương. Tầm xa, beam. Nếu bị né, ô 1 sẽ thành 1EX vào lần chọn ô 1 tiếp theo."
  ],
  [
    "5ターンの間、バイオセンサー状態に強化される。",
    "Cường hóa thành trạng thái Bio Sensor trong 5 lượt."
  ],
  [
    "HP80回復。1度使用すると6EXに切り替わる。",
    "Hồi 80 HP. Sau một lần dùng, chuyển thành 6EX."
  ],
  [
    "Zガンダムからウェイブライダーへ自由に変形できる。",
    "Có thể tự do biến hình từ Z Gundam sang Waverider."
  ],
  [
    "ウェイブライダーからZガンダムへ自由に変形できる。",
    "Có thể tự do biến hình từ Waverider sang Z Gundam."
  ],
  [
    "90ダメージ。格闘、ビーム属性。当たった時、バイオセンサー状態中3EXに切り替わる。",
    "90 sát thương. Cận chiến, beam. Khi trúng đòn, ô 3 đổi thành 3EX trong trạng thái Bio Sensor."
  ],
  [
    "10ダメージ。射撃属性。次のターンの攻撃が必中になる。",
    "10 sát thương. Tầm xa. Các đòn tấn công ở lượt tiếp theo không thể bị né."
  ],
  [
    "20ダメージ×5回。射撃、ビーム属性。命中回数分、相手の次のターンの攻撃を無効化する。",
    "20 sát thương ×5. Tầm xa, beam. Vô hiệu hóa số đòn tấn công của đối thủ trong lượt tiếp theo bằng số lần đánh trúng."
  ],
  [
    "200ダメージ。格闘属性。命中時50回復。",
    "200 sát thương. Cận chiến. Hồi 50 HP khi đánh trúng."
  ],
  [
    "30ダメージ×3回。射撃、ビーム属性。相手の次のターンの攻撃を命中回数分無効化する。",
    "30 sát thương ×3. Tầm xa, beam. Vô hiệu hóa số đòn tấn công của đối thủ trong lượt tiếp theo bằng số lần đánh trúng."
  ],
  [
    "110ダメージ。射撃属性。1度使用すると6に切り替わる。",
    "110 sát thương. Tầm xa. Sau một lần dùng, chuyển về ô 6."
  ],
  [
    "150ダメージ。格闘、ビーム属性。当たった時、バイオセンサー状態を3ターン延長する。",
    "150 sát thương. Cận chiến, beam. Khi đánh trúng, kéo dài Bio Sensor thêm 3 lượt."
  ],
  [
    "5ターン間スーパーモードに強化される。条件を満たしている場合、5ターン間明鏡止水スーパーモードに変更",
    "Cường hóa thành Super Mode trong 5 lượt. Nếu đủ điều kiện, chuyển thành Meikyo Shisui Super Mode trong 5 lượt."
  ],
  [
    "所持回避数を1消費して行動回数を1追加する。1ターンに2回まで。",
    "Tiêu hao 1 lượt né để nhận thêm 1 lượt hành động. Tối đa 2 lần mỗi lượt."
  ],
  [
    "所持回避数を3消費してスロットを選択する。",
    "Tiêu hao 3 lượt né để tự chọn ô hành động."
  ],
  [
    "瞑想 60回復",
    "Thiền định: hồi 60 HP"
  ],
  [
    "60回復。強化ターン+2。ゲーム中計4回発動で3EXに変化",
    "Hồi 60 HP, kéo dài cường hóa thêm 2 lượt. Sau tổng cộng 4 lần kích hoạt trong trận, đổi thành 3EX."
  ],
  [
    "170ダメージ。格闘。命中時強化ターン+3",
    "170 sát thương. Cận chiến. Khi đánh trúng, kéo dài cường hóa thêm 3 lượt."
  ],
  [
    "HP150以下の時にこの形態へ変化した場合、条件未達でも明鏡止水スーパーモードへ移行する。",
    "Nếu chuyển sang dạng này khi HP từ 150 trở xuống, chuyển tiếp thành Meikyo Shisui Super Mode dù chưa đủ điều kiện."
  ],
  [
    "80回復。強化ターン1ターン追加",
    "Hồi 80 HP, kéo dài cường hóa thêm 1 lượt."
  ],
  [
    "120ダメージ。格闘。さらに30ダメージ×任意消費回避数の追撃可能",
    "120 sát thương. Cận chiến. Có thể đánh tiếp 30 sát thương × số lượt né tự chọn tiêu hao."
  ],
  [
    "200ダメージ。格闘、軽減不可。命中時強化ターン+2ターン追加",
    "200 sát thương. Cận chiến, không thể giảm sát thương. Khi đánh trúng, kéo dài cường hóa thêm 2 lượt."
  ],
  [
    "所持回避数を5消費し、HP半減。その次にスロット行動で選ばれた攻撃行動に必中属性を付与する。攻撃系のコマンドではなかった場合、効果は保持される。",
    "Tiêu hao 5 lượt né và giảm HP của mình còn một nửa. Đòn tấn công tiếp theo được chọn từ ô hành động sẽ không thể bị né. Nếu quay ra ô không phải tấn công, hiệu ứng vẫn được giữ lại."
  ],
  [
    "スーパーモード発動 5ターン強化",
    "Kích hoạt Super Mode (5 lượt)"
  ],
  [
    "明鏡止水の心 5ターン強化",
    "Tâm Meikyo Shisui (5 lượt)"
  ],
  [
    "5ターン間明鏡止水スーパーモードに強化される。強化",
    "Cường hóa thành Meikyo Shisui Super Mode trong 5 lượt."
  ],
  [
    "3EX 明鏡止水の心 80回復",
    "3EX Tâm Meikyo Shisui: hồi 80 HP"
  ],
  [
    "80回復。5ターン間明鏡止水スーパーモードに強化される。強化",
    "Hồi 80 HP. Cường hóa thành Meikyo Shisui Super Mode trong 5 lượt."
  ],
  [
    "ゼロシステム発動(回避補正)",
    "Kích hoạt ZERO System (hỗ trợ né)"
  ],
  [
    "3ターンの間回避可能な全ての攻撃を回避数消費なしで回避可能にする。回避所持中は回避数を消費で必中効果も無効にして回避可にする。ただし、自分の被ダメージが1.5倍になる。両解放で被ダメージが2倍になる。",
    "Trong 3 lượt, né mọi đòn có thể né mà không tiêu hao lượt né. Nếu còn lượt né, có thể tiêu hao để vô hiệu hiệu ứng không thể né và né đòn đó. Tuy nhiên, sát thương nhận tăng 1,5 lần; nếu kích hoạt cả hai hệ thống thì tăng 2 lần."
  ],
  [
    "スロット行動前に6と6EXを任意で切り替える",
    "Tự do chuyển giữa ô 6 và 6EX trước khi quay ô hành động."
  ],
  [
    "5の行動時、回避3以上で回避を0にし、自機の任意HP消費の半分を追撃ダメージ加算可能",
    "Khi thực hiện ô 5 và còn ít nhất 3 lượt né, có thể đưa lượt né về 0 và tiêu hao một lượng HP tự chọn; cộng một nửa lượng HP tiêu hao vào sát thương đánh tiếp."
  ],
  [
    "任意タイミングでネオバード形態へ変形",
    "Biến hình sang Neo Bird vào thời điểm tự chọn."
  ],
  [
    "一度も6を引かずHP100以下で1回だけ使用可能。ゼロシステム回避/命中を同時に3ターン付与し、回避数を3に上書き",
    "Chỉ dùng 1 lần khi chưa từng quay ra ô 6 và HP từ 100 trở xuống. Kích hoạt đồng thời ZERO System (né/trúng đòn) trong 3 lượt và đặt số lượt né thành 3."
  ],
  [
    "40ダメージ。奇襲",
    "40 sát thương. Đột kích."
  ],
  [
    "突撃 40ダメージ + 80回復",
    "Lao tới: 40 sát thương + hồi 80 HP"
  ],
  [
    "40ダメージ。格闘 + 80回復",
    "40 sát thương. Cận chiến + hồi 80 HP."
  ],
  [
    "任意タイミングでMS形態へ変形",
    "Biến hình sang dạng MS vào thời điểm tự chọn."
  ],
  [
    "6EX ゼロシステム発動(命中補正)",
    "6EX Kích hoạt ZERO System (hỗ trợ đánh trúng)"
  ],
  [
    "3ターンの間、発動効果中の自分のフェイズ初めに相手の所持回避数を0にする。効果中自身の攻撃が必中状態になる。さらに、現在の所持回避数を3消費してこのターン使用した同じスロット行動をもう一度繰り出すことが可能。ただし、自分の被ダメージが1.5倍になる。両解放で被ダメージが2倍になる。",
    "Trong 3 lượt, đầu mỗi pha của mình, đưa lượt né của đối thủ về 0. Mọi đòn tấn công của mình không thể bị né. Có thể tiêu hao 3 lượt né để thực hiện lại cùng ô đã dùng trong lượt này. Tuy nhiên, sát thương nhận tăng 1,5 lần; nếu kích hoạt cả hai hệ thống thì tăng 2 lần."
  ],
  [
    "40ダメージ、ビーム、格闘+ヒット時のみ、MS形態へと移行。現在の所持回避数を、MS形態の回避ストック上限数を超えて倍にした状態で引き継ぎ、再度MS形態の上限値以下に消費されるまでその値を保持する。",
    "40 sát thương, beam, cận chiến. Chỉ khi đánh trúng mới trở về dạng MS. Nhân đôi số lượt né hiện có, kể cả vượt giới hạn của dạng MS; giữ mức đó cho đến khi tiêu hao về bằng hoặc thấp hơn giới hạn."
  ],
  [
    "EX ラストシューティング",
    "EX Last Shooting"
  ],
  [
    "ニュータイプ予測中",
    "Đang dự đoán Newtype"
  ],
  [
    "予測を設定した",
    "Đã đặt dự đoán"
  ],
  [
    "ラストシューティング発動！",
    "Last Shooting kích hoạt!"
  ],
  [
    "次ターン攻撃: 必中待機",
    "Lượt sau: chờ hiệu ứng không thể né"
  ],
  [
    "このターンの攻撃: 必中",
    "Đòn đánh lượt này không thể bị né"
  ],
  [
    "ウェイブライダー変形に失敗",
    "Biến hình Waverider thất bại"
  ],
  [
    "Zガンダムへの変形に失敗",
    "Biến hình về Z Gundam thất bại"
  ],
  [
    "バイオセンサー起動",
    "Đã kích hoạt Bio Sensor"
  ],
  [
    "バイオセンサー起動失敗",
    "Kích hoạt Bio Sensor thất bại"
  ],
  [
    "バイオセンサー状態を3ターン延長",
    "Kéo dài Bio Sensor thêm 3 lượt"
  ],
  [
    "次ターン中の攻撃が必中",
    "Đòn đánh lượt tiếp theo không thể bị né"
  ],
  [
    "バイオセンサー状態+1ターン",
    "Bio Sensor +1 lượt"
  ],
  [
    "完全回避されたため相手の回避を0にした",
    "Vì toàn bộ đòn bị né, đưa lượt né của đối thủ về 0"
  ],
  [
    "バイオセンサー解除",
    "Đã kết thúc Bio Sensor"
  ],
  [
    "水の一雫: 次の攻撃が必中",
    "Một giọt nước: đòn tiếp theo không thể bị né"
  ],
  [
    "死中に活発動",
    "Đã kích hoạt Tìm đường sống trong hiểm cảnh"
  ],
  [
    "明鏡止水移行失敗",
    "Chuyển sang Meikyo Shisui thất bại"
  ],
  [
    "明鏡止水発動",
    "Đã kích hoạt Meikyo Shisui"
  ],
  [
    "スーパーモード+2ターン",
    "Super Mode +2 lượt"
  ],
  [
    "スーパーモード+3ターン",
    "Super Mode +3 lượt"
  ],
  [
    "明鏡止水Sモード+1ターン",
    "Meikyo Shisui Super Mode +1 lượt"
  ],
  [
    "明鏡止水Sモード+2ターン",
    "Meikyo Shisui Super Mode +2 lượt"
  ],
  [
    "追撃しない",
    "Không đánh tiếp"
  ],
  [
    "強化形態解除",
    "Đã kết thúc dạng cường hóa"
  ],
  [
    "行動権が足りない",
    "Không đủ lượt hành động"
  ],
  [
    "ネオバード形態への変形に失敗",
    "Biến hình Neo Bird thất bại"
  ],
  [
    "MS形態への変形に失敗",
    "Biến hình MS thất bại"
  ],
  [
    "消費HPを入力",
    "Nhập HP muốn tiêu hao"
  ],
  [
    "MS形態へ復帰",
    "Trở về dạng MS"
  ],
  [
    "追撃する",
    "Đánh tiếp"
  ],
  [
    "追撃を終了",
    "Kết thúc đánh tiếp"
  ],
  [
    "【特性】相手からのダメージを30軽減する。 【特性】ビーム属性ダメージを半減する。 【特性】そのターンにZガンダム(バイオセンサー)が発動した攻撃を完全回避された時、相手の回避を0にする。",
    "[Đặc tính] Giảm 30 sát thương nhận từ đối thủ.\n[Đặc tính] Giảm một nửa sát thương thuộc tính beam.\n[Đặc tính] Nếu đối thủ né toàn bộ đòn tấn công mà Z Gundam (Bio Sensor) thực hiện trong lượt đó, đưa lượt né của đối thủ về 0."
  ],
  [
    "〖特性〗相手からのダメージを30軽減する。 〖特性〗ビーム属性ダメージを半減する。 〖特性〗そのターンにZガンダム(バイオセンサー)が発動した攻撃を完全回避された時、相手の回避を0にする。",
    "[Đặc tính] Giảm 30 sát thương nhận từ đối thủ.\n[Đặc tính] Giảm một nửa sát thương thuộc tính beam.\n[Đặc tính] Nếu đối thủ né toàn bộ đòn tấn công mà Z Gundam (Bio Sensor) thực hiện trong lượt đó, đưa lượt né của đối thủ về 0."
  ],
  [
    "バルカン 15ダメージ×3回",
    "Súng Vulcan: 15 sát thương ×3"
  ],
  [
    "15ダメージ×3。射撃",
    "15 sát thương ×3. Tầm xa."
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
    "ビームサーベル 40ダメージ×2回",
    "Kiếm beam: 40 sát thương ×2"
  ],
  [
    "40ダメージ×2。格闘、ビーム属性",
    "40 sát thương ×2. Cận chiến, beam."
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
    "ビームライフル 80ダメージ",
    "Súng beam: 80 sát thương"
  ],
  [
    "80ダメージ。射撃、ビーム属性",
    "80 sát thương. Tầm xa, beam."
  ],
  [
    "ハイパーナパーム 120ダメージ",
    "Hyper Napalm: 120 sát thương"
  ],
  [
    "120ダメージ + 軽減不可。射撃",
    "120 sát thương. không thể giảm sát thương, Tầm xa."
  ],
  [
    "ガンダムハンマー 80ダメージ",
    "Gundam Hammer: 80 sát thương"
  ],
  [
    "80ダメージ。格闘",
    "80 sát thương. Cận chiến."
  ],
  [
    "ハイパーバズーカ 80ダメージ",
    "Hyper Bazooka: 80 sát thương"
  ],
  [
    "80ダメージ。射撃",
    "80 sát thương. Tầm xa."
  ],
  [
    "相手の攻撃時、3回だけ1ターンに受けるダメージを半減する。",
    "Khi đối thủ tấn công, giảm một nửa sát thương nhận trong một lượt. Có thể dùng tối đa 3 lần."
  ],
  [
    "4EX ビームサーベル 40ダメージ×2回",
    "4EX Kiếm beam: 40 sát thương ×2"
  ],
  [
    "40ダメージ×2回 軽減不可。格闘",
    "40 sát thương ×2. không thể giảm sát thương, Cận chiến."
  ],
  [
    "150ダメージ。射撃、ビーム属性",
    "150 sát thương. Tầm xa, beam."
  ],
  [
    "ビームライフル 20ダメージ×3回",
    "Súng beam: 20 sát thương ×3"
  ],
  [
    "20ダメージ×3回。射撃、ビーム属性",
    "20 sát thương ×3. Tầm xa, beam."
  ],
  [
    "ビームサーベル 50ダメージ",
    "Kiếm beam: 50 sát thương"
  ],
  [
    "50ダメージ。格闘、ビーム属性",
    "50 sát thương. Cận chiến, beam."
  ],
  [
    "ビームサーベル投擲 40ダメージ",
    "Ném kiếm beam: 40 sát thương"
  ],
  [
    "回復 80",
    "Hồi 80 HP"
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
    "ビームライフル 15ダメージ×3回",
    "Súng beam: 15 sát thương ×3"
  ],
  [
    "15ダメージ×3回。射撃、ビーム属性",
    "15 sát thương ×3. Tầm xa, beam."
  ],
  [
    "バルカン砲 10ダメージ×3回",
    "Pháo Vulcan: 10 sát thương ×3"
  ],
  [
    "10ダメージ×3回。射撃属性",
    "10 sát thương ×3. Tầm xa."
  ],
  [
    "回復 50",
    "Hồi 50 HP"
  ],
  [
    "HP50回復",
    "Hồi 50 HP."
  ],
  [
    "突撃 60ダメージ",
    "Lao tới: 60 sát thương"
  ],
  [
    "60ダメージ。格闘属性",
    "60 sát thương. Cận chiến."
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
    "ハイパービームサーベル 90ダメージ",
    "Hyper Beam Saber: 90 sát thương"
  ],
  [
    "体を通して出る力 10ダメージ",
    "Sức mạnh tuôn trào qua cơ thể: 10 sát thương"
  ],
  [
    "ビームコンフューズ 20ダメージ×5回",
    "Beam Confuse: 20 sát thương ×5"
  ],
  [
    "ウェイブライダー突撃 200ダメージ",
    "Waverider lao tới: 200 sát thương"
  ],
  [
    "ビームコンフューズ 30ダメージ×3回",
    "Beam Confuse: 30 sát thương ×3"
  ],
  [
    "ハイメガキャノン 110ダメージ",
    "High Mega Cannon: 110 sát thương"
  ],
  [
    "3EX ハイパービームサーベル両断 150ダメージ",
    "3EX Hyper Beam Saber chém đôi: 150 sát thương"
  ],
  [
    "シャイニングショット 30ダメージ",
    "Shining Shot: 30 sát thương"
  ],
  [
    "30ダメージ。射撃",
    "30 sát thương. Tầm xa."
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
    "格闘攻撃 20ダメージ×2回",
    "Tấn công cận chiến: 20 sát thương ×2"
  ],
  [
    "20ダメージ×2回。格闘",
    "20 sát thương ×2. Cận chiến."
  ],
  [
    "ビームソード 40ダメージ",
    "Kiếm beam: 40 sát thương"
  ],
  [
    "40ダメージ。格闘、ビーム属性",
    "40 sát thương. Cận chiến, beam."
  ],
  [
    "シャイニングフィンガー 80ダメージ",
    "Shining Finger: 80 sát thương"
  ],
  [
    "回避 4回",
    "Né +4"
  ],
  [
    "回避4回",
    "Né +4"
  ],
  [
    "シャイニングフィンガー 120ダメージ",
    "Shining Finger: 120 sát thương"
  ],
  [
    "120ダメージ。格闘",
    "120 sát thương. Cận chiến."
  ],
  [
    "シャイニングフィンガー(照射) 140ダメージ",
    "Shining Finger (phóng tia): 140 sát thương"
  ],
  [
    "140ダメージ。射撃",
    "140 sát thương. Tầm xa."
  ],
  [
    "格闘連撃 20ダメージ×5回",
    "Liên kích cận chiến: 20 sát thương ×5"
  ],
  [
    "20ダメージ×5回。格闘",
    "20 sát thương ×5. Cận chiến."
  ],
  [
    "シャイニングフィンガーソード 170ダメージ",
    "Shining Finger Sword: 170 sát thương"
  ],
  [
    "格闘連撃 20ダメージ×6回",
    "Liên kích cận chiến: 20 sát thương ×6"
  ],
  [
    "20ダメージ×6回。格闘",
    "20 sát thương ×6. Cận chiến."
  ],
  [
    "回避 5回",
    "Né +5"
  ],
  [
    "回避5回",
    "Né +5"
  ],
  [
    "シャイニングフィンガーソード 200ダメージ",
    "Shining Finger Sword: 200 sát thương"
  ],
  [
    "超級覇王電影弾 30ダメージ×8回",
    "Siêu Cấp Bá Vương Điện Ảnh Đạn: 30 sát thương ×8"
  ],
  [
    "30ダメージ×8回。格闘",
    "30 sát thương ×8. Cận chiến."
  ],
  [
    "マシンキャノン 5ダメージ×8回",
    "Machine Cannon: 5 sát thương ×8"
  ],
  [
    "5ダメージ×8回。射撃、軽減不可",
    "5 sát thương ×8. Tầm xa, không thể giảm sát thương."
  ],
  [
    "ビームサーベル 30ダメージ×2回",
    "Kiếm beam: 30 sát thương ×2"
  ],
  [
    "30ダメージ×2回。格闘、ビーム属性",
    "30 sát thương ×2. Cận chiến, beam."
  ],
  [
    "バスターライフル 70ダメージ",
    "Buster Rifle: 70 sát thương"
  ],
  [
    "70ダメージ。射撃、ビーム属性",
    "70 sát thương. Tầm xa, beam."
  ],
  [
    "ツインバスターライフル 70ダメージ×2回",
    "Twin Buster Rifle: 70 sát thương ×2"
  ],
  [
    "70ダメージ×2回。射撃、ビーム属性、軽減不可",
    "70 sát thương ×2. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "マシンキャノン 10ダメージ×3回",
    "Machine Cannon: 10 sát thương ×3"
  ],
  [
    "10ダメージ×3回。射撃、軽減不可",
    "10 sát thương ×3. Tầm xa, không thể giảm sát thương."
  ],
  [
    "回避 2回",
    "Né +2"
  ],
  [
    "回避2回",
    "Né +2"
  ],
  [
    "奇襲 40ダメージ",
    "Đột kích: 40 sát thương"
  ],
  [
    "ツインバスターライフル 40ダメージ×2回",
    "Twin Buster Rifle: 40 sát thương ×2"
  ],
  [
    "40ダメージ×2回。射撃、ビーム",
    "40 sát thương ×2. Tầm xa, beam."
  ],
  [
    "6EX 変形ビームソード 40ダメージ",
    "6EX Kiếm beam khi biến hình: 40 sát thương"
  ]
]);
const classicNames = [["ガンダム(ﾏｸﾞﾈｯﾄｺｰﾃｨﾝｸﾞ)","Gundam (Magnet Coating)"],["ウイングガンダムゼロ(ネオバード)","Wing Gundam Zero (Neo Bird)"],["シャイニングガンダム明鏡止水S","Shining Gundam (Meikyo Shisui Super Mode)"],["Zガンダム(バイオセンサー)","Z Gundam (Bio Sensor)"],["シャイニングガンダムS","Shining Gundam (Super Mode)"],["シャイニングガンダム","Shining Gundam"],["ウイングガンダムゼロ","Wing Gundam Zero"],["ウェイブライダー","Waverider"],["Zガンダム","Z Gundam"]];
export function unitNameVi(s){for(const [ja,vi] of classicNames)s=s.split(ja).join(vi);return s;}
export function classicUnitVi(s){
  if(classicEntries.has(normalizeClassic(s)))return classicEntries.get(normalizeClassic(s));
  let m;
  if((m=s.match(/^(PLAYER [AB]) (追加武装選択|ニュータイプ感性|精神統一|ゼロシステム追撃|シャイニングフィンガー追撃)$/)))return m[1]+" – "+({"追加武装選択":"Chọn vũ khí bổ sung","ニュータイプ感性":"Trực giác Newtype","精神統一":"Tập trung tinh thần","ゼロシステム追撃":"ZERO System đánh tiếp","シャイニングフィンガー追撃":"Shining Finger đánh tiếp"}[m[2]]);
  if((m=s.match(/^(.+) ニュータイプ予測成功！回避\+3$/)))return unitNameVi(m[1])+" dự đoán Newtype thành công! +3 lượt né";
  if((m=s.match(/^(.+) ラストシューティング勝利！$/)))return unitNameVi(m[1])+" thắng bằng Last Shooting!";
  if((m=s.match(/^(.+) ([136])が([136])EXに変化$/)))return unitNameVi(m[1])+" đổi ô "+m[2]+" thành "+m[3]+"EX";
  if((m=s.match(/^攻撃無効(\d+)回付与$/)))return "Vô hiệu "+m[1]+" đòn tấn công";
  if((m=s.match(/^バイオセンサー残ターン:(\d+)$/)))return "Bio Sensor còn: "+m[1]+" lượt";
  if((m=s.match(/^(スーパーモード|明鏡止水Sモード) 残(\d+)ターン$/)))return (m[1]==="スーパーモード"?"Super Mode":"Meikyo Shisui Super Mode")+" còn "+m[2]+" lượt";
  if((m=s.match(/^ゼロシステム\((回避|命中)\)残り行動ターン:(\d+)$/)))return "ZERO System ("+(m[1]==="回避"?"né":"trúng đòn")+") còn "+m[2]+" lượt";
  if((m=s.match(/^(.+) ゼロシステムの効果が相手回避を0にした$/)))return unitNameVi(m[1])+" dùng ZERO System đưa lượt né đối thủ về 0";
  if((m=s.match(/^(\d+)消費$/)))return "Tiêu hao "+m[1];
  if((m=s.match(/^シャイニングフィンガー追撃 30ダメージ×(\d+)回$/)))return "Shining Finger đánh tiếp: 30 sát thương ×"+m[1];
  if((m=s.match(/^(\d+)回復$/)))return "Hồi "+m[1]+" HP";
  if(s.includes("\n")){const lines=s.split("\n");const translated=lines.map(x=>classicUnitVi(x));if(translated.every(x=>x!==null))return translated.join("\n");}
  return null;
}
