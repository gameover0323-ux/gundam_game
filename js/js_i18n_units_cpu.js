// CPU-specific display strings. No combat data changes.
const entries = new Map([
  [
    "CPU特性",
    "Đặc tính CPU"
  ],
  [
    "ヒートホーク",
    "Heat Hawk"
  ],
  [
    "ザクマシンガン",
    "Súng máy Zaku"
  ],
  [
    "ザクバズーカ",
    "Bazooka Zaku"
  ],
  [
    "ヒートホーク連斬",
    "Heat Hawk liên trảm"
  ],
  [
    "ヒートロッド",
    "Heat Rod"
  ],
  [
    "ヒートサーベル",
    "Heat Saber"
  ],
  [
    "フィンガーバルカン",
    "Finger Vulcan"
  ],
  [
    "ヒートロッド捕縛",
    "Heat Rod trói buộc"
  ],
  [
    "突撃銃",
    "Súng trường tấn công"
  ],
  [
    "重斬刀",
    "Kiếm chém hạng nặng"
  ],
  [
    "強襲突撃銃",
    "Súng trường đột kích"
  ],
  [
    "強襲重斬刀",
    "Kiếm đột kích hạng nặng"
  ],
  [
    "ガンダム・バルバトス(第4形態)",
    "Gundam Barbatos (Dạng 4)"
  ],
  [
    "10%の確率で与えるダメージが2倍になる。",
    "Có 10% xác suất nhân đôi sát thương gây ra."
  ],
  [
    "相手が攻撃行動をしてこなかった時の次のターン、最大2回までスロット行動をする。",
    "Nếu đối thủ không tấn công, lượt tiếp theo có thể quay ô tối đa 2 lần."
  ],
  [
    "1ターンの総合ヒット数×5ダメージの単発追撃ダメージを無属性で追加する。",
    "Thêm một đòn không thuộc tính, sát thương bằng tổng số đòn trúng trong lượt ×5."
  ],
  [
    "特性：攻撃時、まれに与ダメージが大きく上がる",
    "Đặc tính: đôi khi tăng mạnh sát thương khi tấn công."
  ],
  [
    "攻撃時、まれに与えるダメージが大きく上がる。",
    "Khi tấn công, đôi khi sát thương gây ra tăng mạnh."
  ],
  [
    "ザクⅡ特性：与ダメージ上昇",
    "Đặc tính Zaku II: tăng sát thương gây ra."
  ],
  [
    "特性：相手が攻撃しなかった次のターン、最大2回まで行動",
    "Đặc tính: nếu đối thủ không tấn công, lượt sau hành động tối đa 2 lần."
  ],
  [
    "ヒートロッド捕縛：次攻撃必中",
    "Heat Rod trói buộc: đòn tiếp theo không thể né."
  ],
  [
    "相手が攻撃行動をしなかった次のターン、追加でスロット行動を1回行う。ヒートロッドが命中すると相手の回避を崩し、次の攻撃を必中にすることがある。",
    "Nếu đối thủ không tấn công, lượt sau được quay ô thêm 1 lần. Heat Rod trúng đòn có thể phá lượt né của đối thủ hoặc khiến đòn tiếp theo không thể né."
  ],
  [
    "グフ特性：相手が攻撃行動をしなかったため、追加スロット1回",
    "Đặc tính Gouf: đối thủ không tấn công, thêm 1 lần quay ô."
  ],
  [
    "ヒートロッド捕縛：この攻撃が必中化",
    "Heat Rod trói buộc: đòn này không thể né."
  ],
  [
    "ヒートロッド：被弾により相手の所持回避消滅",
    "Heat Rod: trúng đòn, xóa lượt né đối thủ."
  ],
  [
    "ヒートロッド捕縛：次の攻撃が必中になる",
    "Heat Rod trói buộc: đòn tiếp theo không thể né."
  ],
  [
    "特性：攻撃の手数が多いほど追撃が強くなる",
    "Đặc tính: càng nhiều đòn tấn công, đòn tiếp càng mạnh."
  ],
  [
    "攻撃のヒット数に応じて、追加の無属性追撃を行う。多段攻撃ほど追撃ダメージが伸びる。",
    "Thêm đòn không thuộc tính theo số đòn trúng. Càng nhiều đòn, sát thương đòn tiếp càng cao."
  ],
  [
    "10ダメージ。格闘。被弾すると所持回避消滅",
    "10 sát thương. Cận chiến. Khi trúng, xóa toàn bộ lượt né."
  ],
  [
    "30ダメージ。格闘。被弾すると次の攻撃が必中になる",
    "30 sát thương. Cận chiến. Khi trúng, đòn tiếp theo không thể né."
  ],
  [
    "一定ターンごとに追加武装で追撃する。HPが減ると回復行動を行い、瀕死時にはラストシューティングで反撃する。",
    "Định kỳ tấn công tiếp bằng vũ khí bổ sung. Hồi HP khi HP giảm, phản công bằng Last Shooting khi gần bị hạ."
  ],
  [
    "戦闘中にZガンダム形態とウェイブライダー形態を切り替えることがある。バイオセンサー発動中は防御性能が上がり、攻撃を完全回避されると相手の回避を0にする。",
    "Có thể đổi giữa Z Gundam và Waverider. Khi Bio Sensor hoạt động, tăng phòng thủ; nếu đối thủ né toàn bộ đòn, đưa lượt né đối thủ về 0."
  ],
  [
    "回避を消費して追加行動する。HPが減ると明鏡止水スーパーモードを狙い、強化状態を維持しながら攻めてくる。",
    "Tiêu hao lượt né để hành động thêm. Khi HP giảm, tìm cách kích hoạt Meikyo Shisui Super Mode và tấn công khi đang cường hóa."
  ],
  [
    "ゼロシステムを切り替えながら戦う。命中補正中は相手の回避を崩し、条件が揃うと追撃や変形を行う。HPが減るとゼロシステムが暴走する。",
    "Chiến đấu bằng cách chuyển ZERO System. Khi tăng độ chính xác, phá lượt né đối thủ; khi đủ điều kiện, đánh tiếp hoặc biến hình. Khi HP giảm, ZERO System mất kiểm soát."
  ],
  [
    "戦況に応じてストライカーパックを換装する。エールは回避と回復、ソードは連続行動、ランチャーは高火力射撃を狙う。PS装甲で実弾や格闘に強い。",
    "Đổi Striker Pack theo tình huống. Aile ưu tiên né và hồi HP, Sword hành động liên tiếp, Launcher bắn hỏa lực mạnh. Giáp PS chống tốt đạn vật lý và cận chiến."
  ],
  [
    "10%で1ターンダメージ半減。S.E.E.D.中は回避使用率100%。条件成立時に追加行動・覚醒キャンセルを自動抽選する。",
    "10% xác suất giảm một nửa sát thương trong 1 lượt. Trong S.E.E.D., tỷ lệ dùng né 100%. Khi đủ điều kiện, tự xét xác suất hành động thêm hoặc hủy thức tỉnh."
  ],
  [
    "回避が多い時、確率でセブンソードコンビネーションを発動する。確率でダメージを半減し、TRANS-AMやアヴァランチ換装も行う。通常形態でHP0になるとエクシアリペアになる。",
    "Khi có nhiều lượt né, có xác suất dùng Seven Sword Combination. Có xác suất giảm một nửa sát thương, kích hoạt TRANS-AM hoặc đổi sang Avalanche. Khi HP dạng thường về 0, chuyển sang Exia Repair."
  ],
  [
    "行動前にHP50減少するが、自壊では撃墜されない。HP25消費で行動回数を増やし、最大4回分のスロット行動を行う。確率でダメージ半減や回復を行い、HPが低い時は通常エクシアに戻る。",
    "Trước khi hành động, mất 50 HP nhưng không bị hạ do tự hủy. Tiêu hao 25 HP để tăng lượt hành động, tối đa 4 lần quay ô. Có xác suất giảm nửa sát thương hoặc hồi HP; khi HP thấp trở về Exia thường."
  ],
  [
    "確率で通常エクシアへ解除、またはアヴァランチTRANS-AMへ移行する。確率でダメージを半減し、回避が最大値を超えている時は必中攻撃を通常回避できる。致命ダメージ時は離脱解除でダメージを無効化する。",
    "Có xác suất trở về Exia thường hoặc chuyển sang Avalanche TRANS-AM. Có xác suất giảm nửa sát thương; khi lượt né vượt giới hạn có thể né thường đòn không thể né. Khi nhận sát thương chí tử, hủy dạng để vô hiệu sát thương."
  ],
  [
    "行動前にHP50減少するが、自壊では撃墜されない。回避3消費ごとに行動回数を増やし、最大4回分のスロット行動を行う。確率でダメージを半減し、必中攻撃も通常回避できる。",
    "Trước khi hành động, mất 50 HP nhưng không bị hạ do tự hủy. Mỗi 3 lượt né tiêu hao tăng lượt hành động, tối đa 4 lần quay ô. Có xác suất giảm nửa sát thương và có thể né thường cả đòn không thể né."
  ],
  [
    "変形時HP100。この形態で致命的なダメージを受けた時、1度だけHP1で耐える。さらに3回まで1ターンに受けるダメージを半減する。",
    "Khi biến hình, HP là 100. Khi nhận sát thương chí tử ở dạng này, sống sót với 1 HP một lần. Ngoài ra, giảm một nửa sát thương nhận trong 1 lượt, tối đa 3 lần."
  ],
  [
    "相手の強化に反応してNT-Dや覚醒を狙う。回避を消費して覚醒保持を増やし、デストロイモードや覚醒状態で攻撃性能と防御性能が上がる。",
    "Phản ứng với cường hóa của đối thủ để kích hoạt NT-D hoặc thức tỉnh. Tiêu hao lượt né để tăng tích trữ thức tỉnh; Destroy Mode và thức tỉnh tăng tấn công và phòng thủ."
  ],
  [
    "大ダメージ時にHPを削って回避を補充し、致命ダメージもHP5以下まで阿頼耶識で回避する。HP250以上ではHP50消費でスロット行動を追加する。ビームを半減し、第6形態では最初の3回まで攻撃ターンを無効化する。",
    "Khi nhận sát thương lớn, tiêu hao HP để bổ sung lượt né; dùng Alaya-Vijnana né cả đòn chí tử đến khi HP còn 5 trở xuống. Khi HP từ 250 trở lên, tiêu hao 50 HP để quay ô thêm. Giảm nửa sát thương beam; dạng 6 vô hiệu lượt tấn công tối đa 3 lần đầu."
  ],
  [
    "回避0で確率無効、回避1以上なら100以上の総合ダメージを最大3回無効化する。100ダメージごとに回避倍加し、回避割合に応じてガンビット連携を行う。スコアシックス中は赤上限時に回避を消費して強化ターンを延長する。",
    "Khi né bằng 0, có xác suất vô hiệu. Khi né từ 1 trở lên, vô hiệu tổng sát thương từ 100 trở lên tối đa 3 lần. Mỗi 100 sát thương thì nhân đôi lượt né; phối hợp Gunbit theo tỷ lệ né. Trong Score Six, khi đạt giới hạn đỏ, tiêu hao né để kéo dài cường hóa."
  ],
  [
    "状況に応じてEWAC・スターク・エスコート装備を使い分ける。リミッター解除や援護射撃、シールド、防御バリアで粘り強く戦う。",
    "Dùng trang bị EWAC, Stark hoặc Escort tùy tình huống. Chiến đấu bền bỉ với mở giới hạn, bắn yểm trợ, khiên và rào chắn."
  ],
  [
    "加速状態では高確率でエンジンカットを行う。確率でダメージを半減し、回避が多い時は回避を消費して追加スロット行動を行う。行動権が余って回避が無い時は翻弄で回避を補充し、必中攻撃も回避2消費で回避できる。",
    "Khi tăng tốc, có xác suất cao ngắt động cơ. Có xác suất giảm nửa sát thương; khi nhiều lượt né, tiêu hao né để quay ô thêm. Khi dư lượt hành động nhưng hết né, dùng quấy rối để bổ sung né; có thể né đòn không thể né bằng 2 lượt né."
  ],
  [
    "パイロットHPに応じてスコア上昇・休息・精神混濁を判断する。スコアXでは虹色の光やGUND-ビット連携、データストームを自動使用する。",
    "Quyết định tăng Score, nghỉ ngơi hoặc rối loạn tinh thần theo HP phi công. Trong Score X, tự dùng ánh sáng cầu vồng, phối hợp GUND-Bit và Data Storm."
  ],
  [
    "CPU特性：3ターンに1回、追加武装を同時発動",
    "Đặc tính CPU: mỗi 3 lượt kích hoạt đồng thời vũ khí bổ sung."
  ],
  [
    "CPU特性：HP200未満で4命中時に50回復",
    "Đặc tính CPU: HP dưới 200, hồi 50 HP khi ô 4 trúng."
  ],
  [
    "3ターンに1回、追加武装を同時発動する。HP200未満で4命中時に50回復する。HP50以下でラストシューティング補正。",
    "Mỗi 3 lượt kích hoạt đồng thời vũ khí bổ sung. HP dưới 200, hồi 50 HP khi ô 4 trúng. HP từ 50 trở xuống, hiệu chỉnh Last Shooting."
  ],
  [
    "CPU特性：HP50回復",
    "Đặc tính CPU: hồi 50 HP."
  ],
  [
    "CPUガンダムMC：ニュータイプ予測を自動設定",
    "CPU Gundam MC: tự đặt dự đoán Newtype."
  ],
  [
    "CPU Z特性：ウェイブライダーへ変形",
    "Đặc tính CPU Z: biến hình sang Waverider."
  ],
  [
    "CPU Z特性：Zガンダムへ変形",
    "Đặc tính CPU Z: biến hình sang Z Gundam."
  ],
  [
    "CPU特性：10分の1で変形",
    "Đặc tính CPU: xác suất biến hình 1/10."
  ],
  [
    "10分の1で変形する。バイオセンサー中は被ダメージを軽減し、攻撃を完全回避された時に相手の回避を0にする。",
    "Biến hình với xác suất 1/10. Trong Bio Sensor, giảm sát thương nhận; nếu toàn bộ đòn bị né, đưa lượt né đối thủ về 0."
  ],
  [
    "CPU特性：回避消費で追加行動",
    "Đặc tính CPU: tiêu hao né để hành động thêm."
  ],
  [
    "回避を消費して追加行動する。HP条件で明鏡止水スーパーモードを狙う。",
    "Tiêu hao lượt né để hành động thêm. Khi đủ điều kiện HP, tìm cách kích hoạt Meikyo Shisui Super Mode."
  ],
  [
    "ゼロシステム切替、ツインバスター追撃、10%軽減、10%変形、HP100以下暴走。",
    "Chuyển ZERO System, đánh tiếp bằng Twin Buster, giảm sát thương 10%, biến hình 10%, mất kiểm soát khi HP từ 100 trở xuống."
  ],
  [
    "ウイングゼロ特性：HP100以下、ゼロシステム暴走。6/6EX同時発動、回避3",
    "Đặc tính Wing Zero: HP từ 100 trở xuống, ZERO System mất kiểm soát. Kích hoạt đồng thời 6/6EX, né 3."
  ],
  [
    "両解放：被ダメージ2倍",
    "Giải phóng cả hai: sát thương nhận gấp đôi."
  ],
  [
    "6EX ゼロシステム発動(命中補正)",
    "6EX kích hoạt ZERO System (hiệu chỉnh độ chính xác)"
  ],
  [
    "3ターンの間強化。1ターン目の自分フェイズ初めに相手回避0。効果中自身の攻撃が必中。回避3消費で同じスロット行動をもう一度繰り出す。",
    "Cường hóa 3 lượt. Đầu lượt của mình ở lượt đầu tiên, đưa né đối thủ về 0. Trong hiệu lực, đòn của mình không thể né. Tiêu hao 3 lượt né để lặp lại cùng hành động ô."
  ],
  [
    "40ダメージ。ヒット時のみMS形態へ移行。現在の所持回避数をMS形態の回避上限を超えて倍にして引き継ぐ。",
    "40 sát thương. Chỉ khi trúng, chuyển sang dạng MS. Nhân đôi lượt né hiện có và giữ lại dù vượt giới hạn dạng MS."
  ],
  [
    "CPU特性：戦況に応じて換装",
    "Đặc tính CPU: đổi trang bị theo tình huống."
  ],
  [
    "CPU特性：10%で1ターンダメージ半減",
    "Đặc tính CPU: 10% xác suất giảm nửa sát thương trong 1 lượt."
  ],
  [
    "CPU特性：条件成立時に追加行動",
    "Đặc tính CPU: hành động thêm khi đủ điều kiện."
  ],
  [
    "10%で1ターンダメージ半減。条件成立時、行動回数を増やして追加スロット行動する。",
    "10% xác suất giảm nửa sát thương trong 1 lượt. Khi đủ điều kiện, tăng lượt hành động và quay ô thêm."
  ],
  [
    "CPU特性：セブンソード・TRANS-AM・アヴァランチ換装",
    "Đặc tính CPU: Seven Sword, TRANS-AM, đổi Avalanche."
  ],
  [
    "CPU特性：TRANS-AM連続行動・低HP時解除",
    "Đặc tính CPU: TRANS-AM hành động liên tiếp, hủy khi HP thấp."
  ],
  [
    "CPU特性：離脱解除・TRANS-AM移行・超加速回避",
    "Đặc tính CPU: hủy dạng thoát hiểm, chuyển TRANS-AM, né siêu tốc."
  ],
  [
    "CPU特性：回避消費連続行動・必中通常回避",
    "Đặc tính CPU: tiêu hao né để hành động liên tiếp, né thường đòn không thể né."
  ],
  [
    "CPU特性：HP1耐久・リペア専用シールド",
    "Đặc tính CPU: sống sót với HP 1, khiên riêng Repair."
  ],
  [
    "CPU特性：20%シールド・30%上位換装・3%下位換装・条件一致リフレクター確定",
    "Đặc tính CPU: khiên 20%, đổi dạng cao hơn 30%, dạng thấp hơn 3%, Reflector chắc chắn nếu đủ điều kiện."
  ],
  [
    "各20%で防御特殊を展開。解禁済み上位形態へ30%、下位形態へ3%で換装。リフレクター/リフレクターモードは条件一致時に確定で発動。",
    "Mỗi kỹ năng phòng thủ có 20% xác suất kích hoạt. Đổi sang dạng cao hơn đã mở khóa với 30%, dạng thấp hơn với 3%. Reflector/Reflector Mode chắc chắn kích hoạt nếu đủ điều kiện."
  ],
  [
    "CPU特性：阿頼耶識回避・HP消費連続行動・ナノラミネート",
    "Đặc tính CPU: né Alaya-Vijnana, tiêu hao HP để hành động liên tiếp, Nanolaminate."
  ],
  [
    "大ダメージや致命ダメージ時に阿頼耶識で回避。HP250以上でHP50消費の追加行動。第4形態は確率で第6形態、第6形態は条件付きで決戦形態へ移行する。",
    "Né bằng Alaya-Vijnana khi sát thương lớn hoặc chí tử. HP từ 250 trở lên, tiêu hao 50 HP để hành động thêm. Dạng 4 có xác suất chuyển dạng 6; dạng 6 chuyển dạng quyết chiến khi đủ điều kiện."
  ],
  [
    "CPU特性：相手の強化に反応してNT-Dを狙う",
    "Đặc tính CPU: phản ứng cường hóa đối thủ để kích hoạt NT-D."
  ],
  [
    "CPU特性：回避を消費して覚醒保持を増やす",
    "Đặc tính CPU: tiêu hao né để tăng tích trữ thức tỉnh."
  ],
  [
    "CPU特性：高回避・自動無効・ガンビット連携",
    "Đặc tính CPU: né cao, tự vô hiệu, phối hợp Gunbit."
  ],
  [
    "回避0で確率無効、回避1以上なら100以上の総合ダメージを最大3回無効化。100ダメージごとに回避倍加。回避割合に応じて、回避1消費で20ダメージのガンビット連携を1ターン最大3回まで追加し、スコアシックス中は赤上限時に強化ターンを延長する。",
    "Khi né bằng 0, có xác suất vô hiệu; khi né từ 1 trở lên, vô hiệu tổng sát thương từ 100 trở lên tối đa 3 lần. Mỗi 100 sát thương, nhân đôi né. Theo tỷ lệ né, tiêu hao 1 né để thêm đòn Gunbit 20 sát thương tối đa 3 lần mỗi lượt; trong Score Six, kéo dài cường hóa khi đạt giới hạn đỏ."
  ],
  [
    "CPU特性：装備を使い分ける",
    "Đặc tính CPU: linh hoạt đổi trang bị."
  ],
  [
    "CPU特性：加速管理・確率半減・追加スロット行動",
    "Đặc tính CPU: quản lý tăng tốc, xác suất giảm nửa sát thương, quay ô thêm."
  ],
  [
    "加速時はエンジンカットで暴走を抑える。確率で被ダメージを半減し、回避が多い時は回避を消費して追加スロット行動を行う。回避0かつ行動権2以上なら翻弄で回避を補充する。必中攻撃も回避2消費で回避可能。",
    "Khi tăng tốc, ngắt động cơ để tránh mất kiểm soát. Có xác suất giảm nửa sát thương; nếu nhiều né, tiêu hao né để quay ô thêm. Khi né bằng 0 và có ít nhất 2 lượt hành động, dùng quấy rối để bổ sung né. Có thể né đòn không thể né bằng 2 lượt né."
  ],
  [
    "CPU特性：スコア上昇・休息・自動追撃・データストーム",
    "Đặc tính CPU: tăng Score, nghỉ ngơi, tự đánh tiếp, Data Storm."
  ]
]);
for (const [ja, vi] of [
  [
    "CPUガンダムハンマー",
    "CPU Gundam Hammer"
  ],
  [
    "CPUハイパーバズーカ",
    "CPU Hyper Bazooka"
  ],
  [
    "ウイングゼロ：ゼロシステム発動(回避補正)",
    "Wing Zero: kích hoạt ZERO System (tăng né)"
  ],
  [
    "ウイングゼロ：ゼロシステム発動(命中補正)",
    "Wing Zero: kích hoạt ZERO System (tăng chính xác)"
  ],
  [
    "ウイングゼロ：ゼロシステム命中補正。相手回避0",
    "Wing Zero: hiệu chỉnh chính xác ZERO System. Né đối thủ về 0."
  ],
  [
    "ウイングゼロ：回避3消費、同じスロット行動を再攻撃",
    "Wing Zero: tiêu hao 3 né, lặp lại đòn của ô."
  ],
  [
    "ウイングゼロ：突撃 80回復",
    "Wing Zero: lao tới, hồi 80 HP."
  ],
  [
    "ウイングゼロ：変形ビームソード命中。MS形態へ移行、回避倍化",
    "Wing Zero: kiếm beam biến hình trúng đòn. Chuyển dạng MS, nhân đôi né."
  ],
  [
    "ウイングゼロ特性：ネオバード形態へ変形",
    "Đặc tính Wing Zero: biến hình Neo Bird."
  ],
  [
    "ウイングゼロ特性：10%判定成功、被ダメージ20%軽減",
    "Đặc tính Wing Zero: xác suất 10% thành công, giảm 20% sát thương nhận."
  ],
  [
    "ウイングゼロ：両解放により被ダメージ2倍",
    "Wing Zero: giải phóng cả hai, sát thương nhận gấp đôi."
  ],
  [
    "ウイングゼロ：ゼロシステム中、被ダメージ1.5倍",
    "Wing Zero: trong ZERO System, sát thương nhận ×1,5."
  ],
  [
    "CPU V2：換装先CT中のため通常形態",
    "CPU V2: trang bị đang hồi chiêu, trở về dạng thường."
  ],
  [
    "CPU マルチプルランチャー",
    "CPU Multiple Launcher"
  ],
  [
    "CPU V2：マルチプルアサルト追撃",
    "CPU V2: đòn tiếp Multiple Assault."
  ],
  [
    "CPU V2：シールドでダメージ半減",
    "CPU V2: khiên giảm một nửa sát thương."
  ],
  [
    "シャイニング特性：回避3消費、スロット6を強制発動",
    "Đặc tính Shining: tiêu hao 3 né, buộc kích hoạt ô 6."
  ],
  [
    "シャイニング特性：回避1消費、追加スロット行動",
    "Đặc tính Shining: tiêu hao 1 né, quay ô thêm."
  ],
  [
    "シャイニングS特性：相手回避0、回避3消費、スロット6を強制発動",
    "Đặc tính Shining S: né đối thủ về 0, tiêu hao 3 né, buộc kích hoạt ô 6."
  ],
  [
    "CPU自動追撃：",
    "CPU tự động đánh tiếp:"
  ],
  [
    "エール特性：OSチェック 回避-1/20回復",
    "Đặc tính Aile: kiểm tra OS, né -1 / hồi 20 HP."
  ],
  [
    "ソード特性：覚醒。以後ソードストライクから換装しない",
    "Đặc tính Sword: thức tỉnh. Không đổi khỏi Sword Strike nữa."
  ],
  [
    "ランチャー特性：アグニ反動でこのターン行動不能",
    "Đặc tính Launcher: phản lực Agni khiến không thể hành động trong lượt này."
  ],
  [
    "アンカー捕縛：行動回数+1 / 次攻撃必中待機",
    "Neo trói buộc: +1 lượt hành động / đòn tiếp không thể né."
  ],
  [
    "ｲｰｹﾞﾙｼｭﾃﾙﾝ牽制効果：相手回避-1",
    "Hiệu ứng kiềm chế Igelstellung: né đối thủ -1."
  ],
  [
    "ソード特性：一閃 200ダメージ",
    "Đặc tính Sword: chém chớp nhoáng, 200 sát thương."
  ],
  [
    "ランチャー特性：アグニ(フルチャージ) 200ダメージ",
    "Đặc tính Launcher: Agni (nạp đầy), 200 sát thương."
  ],
  [
    "CPUフリーダム特性：覚醒キャンセル、回避数値を倍加",
    "Đặc tính CPU Freedom: hủy thức tỉnh, nhân đôi lượt né."
  ],
  [
    "CPUフリーダム特性：アンビデクストラスハルバード成功、追加行動",
    "Đặc tính CPU Freedom: Ambidextrous Halberd thành công, hành động thêm."
  ],
  [
    "CPUフリーダム追加行動：ハルバード分",
    "CPU Freedom: hành động thêm từ Halberd."
  ],
  [
    "CPUフリーダム特性：バレルロール、回避6消費で追加行動",
    "Đặc tính CPU Freedom: Barrel Roll, tiêu hao 6 né để hành động thêm."
  ],
  [
    "CPUフリーダム追加行動：バレルロール分",
    "CPU Freedom: hành động thêm từ Barrel Roll."
  ],
  [
    "CPUフリーダム特性：S.E.E.D.追撃、強化ターン1消費で追加行動",
    "Đặc tính CPU Freedom: đòn tiếp S.E.E.D., tiêu hao 1 lượt cường hóa để hành động thêm."
  ],
  [
    "CPUフリーダム追加行動：S.E.E.D.追撃分",
    "CPU Freedom: hành động thêm từ đòn tiếp S.E.E.D."
  ],
  [
    "CPUフリーダム特性：ダメージ半減",
    "Đặc tính CPU Freedom: giảm một nửa sát thương."
  ],
  [
    "CPUエクシア：TRANS-AM発動",
    "CPU Exia: kích hoạt TRANS-AM."
  ],
  [
    "CPUエクシア：アヴァランチエクシアへ換装",
    "CPU Exia: đổi sang Avalanche Exia."
  ],
  [
    "CPU TRANS-AM：HP25消費 行動権+1",
    "CPU TRANS-AM: tiêu hao 25 HP, +1 lượt hành động."
  ],
  [
    "CPUエクシア：TRANS-AM解除。次ターン行動不能",
    "CPU Exia: hủy TRANS-AM, không thể hành động lượt sau."
  ],
  [
    "CPUアヴァランチエクシア：解除",
    "CPU Avalanche Exia: hủy dạng."
  ],
  [
    "CPUアヴァランチエクシア：TRANS-AM発動",
    "CPU Avalanche Exia: kích hoạt TRANS-AM."
  ],
  [
    "CPUアヴァランチTRANS-AM：回避3消費 行動権+1",
    "CPU Avalanche TRANS-AM: tiêu hao 3 né, +1 lượt hành động."
  ],
  [
    "CPUエクシアリペア：ダメージ半減",
    "CPU Exia Repair: giảm một nửa sát thương."
  ],
  [
    "CPUエクシア：ダメージ半減",
    "CPU Exia: giảm một nửa sát thương."
  ],
  [
    "CPUエクシア：TRANS-AM自壊 HP-50",
    "CPU Exia: tự hủy TRANS-AM, HP -50."
  ],
  [
    "CPUエクシア：自壊寸前で通常エクシアへ戻る。次ターン行動不能",
    "CPU Exia: trở về dạng thường trước khi tự hủy. Không thể hành động lượt sau."
  ],
  [
    "CPUアヴァランチTRANS-AM：自壊寸前でアヴァランチへ戻る。次ターン行動不能",
    "CPU Avalanche TRANS-AM: trở về Avalanche trước khi tự hủy. Không thể hành động lượt sau."
  ],
  [
    "CPUエクシアは行動不能",
    "CPU Exia không thể hành động."
  ],
  [
    "CPUエクシア：エクシアリペアへ換装",
    "CPU Exia: đổi sang Exia Repair."
  ],
  [
    "CPUエクシアリペア：HP1で耐えた",
    "CPU Exia Repair: sống sót với 1 HP."
  ],
  [
    "CPUアヴァランチエクシア：離脱解除 ダメージ無効・アヴァランチ使用権放棄",
    "CPU Avalanche Exia: hủy dạng thoát hiểm, vô hiệu sát thương và mất quyền dùng Avalanche."
  ],
  [
    "CPU Gセルフ：シールド(宇宙用)展開",
    "CPU G-Self: triển khai khiên (vũ trụ)."
  ],
  [
    "CPU Gセルフ：シールド(トワサンガ)展開",
    "CPU G-Self: triển khai khiên (Towasanga)."
  ],
  [
    "CPU Gセルフ：シールド(リフレクター)展開",
    "CPU G-Self: triển khai khiên (Reflector)."
  ],
  [
    "CPU Gセルフ：フォトン装甲シールド展開",
    "CPU G-Self: triển khai khiên giáp photon."
  ],
  [
    "CPU阿頼耶識軌道：致命ダメージを強制回避",
    "CPU Alaya-Vijnana: buộc né sát thương chí tử."
  ],
  [
    "CPUバルバトス：HP50消費 スロット行動+1",
    "CPU Barbatos: tiêu hao 50 HP, +1 lần quay ô."
  ],
  [
    "CPU決戦バルバトス：回避3消費 スロット行動+1",
    "CPU Barbatos quyết chiến: tiêu hao 3 né, +1 lần quay ô."
  ],
  [
    "CPUバルバトス：第6形態へ換装",
    "CPU Barbatos: đổi sang dạng 6."
  ],
  [
    "CPUバルバトス：決戦形態へ移行",
    "CPU Barbatos: chuyển sang dạng quyết chiến."
  ],
  [
    "CPUユニコーン：覚醒回復20",
    "CPU Unicorn: thức tỉnh, hồi 20 HP."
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
    "CPUユニコーン：強化反応。NT-D発動",
    "CPU Unicorn: phản ứng cường hóa, kích hoạt NT-D."
  ],
  [
    "CPUユニコーン：強化反応不発。覚醒保持+1",
    "CPU Unicorn: phản ứng cường hóa không thành, tích trữ thức tỉnh +1."
  ],
  [
    "CPUユニコーン：強化反応。覚醒",
    "CPU Unicorn: phản ứng cường hóa, thức tỉnh."
  ],
  [
    "CPUユニコーン：NT-D残ターン+1。覚醒保持+1",
    "CPU Unicorn: NT-D còn thêm 1 lượt, tích trữ thức tỉnh +1."
  ],
  [
    "CPUユニコーン：覚醒保持値に反応。覚醒",
    "CPU Unicorn: phản ứng với tích trữ thức tỉnh, thức tỉnh."
  ],
  [
    "NT-D発動。5ターン間デストロイモード",
    "Kích hoạt NT-D. Destroy Mode trong 5 lượt."
  ],
  [
    "回避所持数倍加",
    "Nhân đôi lượt né hiện có."
  ],
  [
    "ソフトチェストタッチ追撃",
    "Đòn tiếp Soft Chest Touch"
  ],
  [
    "フルヒット追撃：100ダメージ",
    "Đòn tiếp khi trúng toàn bộ: 100 sát thương."
  ],
  [
    "ユニコーン特性：ダメージ半減",
    "Đặc tính Unicorn: giảm một nửa sát thương."
  ],
  [
    "デストロイモード特性：ダメージ半減",
    "Đặc tính Destroy Mode: giảm một nửa sát thương."
  ],
  [
    "シールドファンネル：ダメージ半減",
    "Shield Funnel: giảm một nửa sát thương."
  ],
  [
    "CPUエアリアル：ガンビット連携",
    "CPU Aerial: phối hợp Gunbit."
  ],
  [
    "CPUエアリアル：データストーム補助 強化ターン+1",
    "CPU Aerial: hỗ trợ Data Storm, +1 lượt cường hóa."
  ],
  [
    "CPUエアリアル：コンポジットガンビットシールド 総合ダメージ無効",
    "CPU Aerial: Composite Gunbit Shield vô hiệu tổng sát thương."
  ],
  [
    "EWAC捕捉・援護射撃 80ダメージ",
    "EWAC khóa mục tiêu, bắn yểm trợ: 80 sát thương"
  ],
  [
    "EWAC捕捉・援護射撃",
    "EWAC khóa mục tiêu, bắn yểm trợ"
  ],
  [
    "CPUジェガンD型：捕捉・援護射撃を予約",
    "CPU Jegan Type D: lên lịch khóa mục tiêu và bắn yểm trợ."
  ],
  [
    "CPUジェガンD型：EWACを装備",
    "CPU Jegan Type D: trang bị EWAC."
  ],
  [
    "CPUジェガンD型：リミッター解除",
    "CPU Jegan Type D: mở giới hạn."
  ],
  [
    "CPUジェガンD型：6をスターク換装へ切替",
    "CPU Jegan Type D: đổi ô 6 sang trang bị Stark."
  ],
  [
    "CPUジェガンD型：6EXをエスコート換装へ切替",
    "CPU Jegan Type D: đổi ô 6EX sang trang bị Escort."
  ],
  [
    "CPUスタークジェガン：加速 回避-4 行動権+1",
    "CPU Stark Jegan: tăng tốc, né -4, +1 lượt hành động."
  ],
  [
    "CPUスタークジェガン：撹乱 回避+3",
    "CPU Stark Jegan: gây nhiễu, né +3."
  ],
  [
    "CPUエスコートジェガン：強襲 回避-2 行動権+1",
    "CPU Escort Jegan: đột kích, né -2, +1 lượt hành động."
  ],
  [
    "CPU EWAC：索敵予測相当 HP100回復",
    "CPU EWAC: hiệu ứng tương đương dự đoán trinh sát, hồi 100 HP."
  ],
  [
    "CPUジェガンD型：6使用権を放棄して全ダメージ無効",
    "CPU Jegan Type D: bỏ quyền dùng ô 6 để vô hiệu mọi sát thương."
  ],
  [
    "CPUジェガンD型：6EX使用権を放棄して全ダメージ無効",
    "CPU Jegan Type D: bỏ quyền dùng ô 6EX để vô hiệu mọi sát thương."
  ],
  [
    "CPU EWAC：離脱解除 全ダメージ無効・EWAC破棄",
    "CPU EWAC: hủy dạng thoát hiểm, vô hiệu mọi sát thương và bỏ EWAC."
  ],
  [
    "CPUヅダ：突撃 回避-5 スロット行動+2",
    "CPU Zudah: lao tới, né -5, +2 lần quay ô."
  ],
  [
    "CPUヅダ：翻弄 行動権-1 回避+1",
    "CPU Zudah: quấy rối, -1 lượt hành động, né +1."
  ],
  [
    "CPUヅダ：攻撃ダメージ半減",
    "CPU Zudah: giảm một nửa sát thương tấn công."
  ],
  [
    "CPUキャリバーン：パイロットHP温存のため行動放棄",
    "CPU Calibarn: bỏ hành động để giữ HP phi công."
  ],
  [
    "撃墜済み",
    "Đã bị hạ"
  ]
]) entries.set(ja, vi);
export function cpuUnitVi(text, tr) {
  const s = text.trim().replace(/\s+/g, " ");
  if (entries.has(s)) return entries.get(s);
  let m;
  if ((m=s.match(/^難易度\s*(☆+)$/))) return "Độ khó "+m[1];
  if ((m=s.match(/^回避\s*\+\s*(\d+)回?$/))) return "Né +"+m[1];
  if ((m=s.match(/^(.*?)\s+(\d+)ダメージ(?:×(\d+)回?)?$/)) && entries.has(m[1])) return entries.get(m[1])+": "+m[2]+" sát thương"+(m[3]?" ×"+m[3]:"");
  if ((m=s.match(/^(\d+)ダメージ(?:×(\d+)回?)?。?(射撃|格闘)(?:、軽減不可)?$/))) return m[1]+" sát thương"+(m[2]?" ×"+m[2]:"")+". "+(m[3]==="射撃"?"Tầm xa":"Cận chiến")+(s.includes("軽減不可")?", không thể giảm sát thương":"")+".";
  if ((m=s.match(/^グフ特性：追加行動 (\d+)\.(.+)$/))) return "Đặc tính Gouf: hành động thêm "+m[1]+". "+tr(m[2]);
  if ((m=s.match(/^モビルジン特性：総合ヒット数(\d+)×5。無属性追撃(\d+)ダメージ$/))) return "Đặc tính Mobile GINN: tổng số đòn "+m[1]+" ×5. Đòn tiếp không thuộc tính: "+m[2]+" sát thương";
  if ((m=s.match(/^CPU特性：(.+)を同時発動$/))) return "Đặc tính CPU: đồng thời kích hoạt "+tr(m[1]);
  if ((m=s.match(/^(シャイニング|ストライク|フリーダム|CPUエアリアル)追加行動：(\d+)\.(.+)$/))) return ({"シャイニング":"Shining","ストライク":"Strike","フリーダム":"Freedom","CPUエアリアル":"CPU Aerial"}[m[1]])+": hành động thêm "+m[2]+". "+tr(m[3]);
  if ((m=s.match(/^ゼロシステム(回避|命中) 残(\d+)ターン$/))) return "ZERO System ("+(m[1]==="回避"?"né":"chính xác")+") còn "+m[2]+" lượt";
  if ((m=s.match(/^ウイングゼロ特性：HP(\d+)・回避(\d+)消費、HP1残し追撃 (\d+)ダメージ$/))) return "Đặc tính Wing Zero: tiêu hao "+m[1]+" HP và "+m[2]+" né, giữ 1 HP, đánh tiếp "+m[3]+" sát thương";
  if ((m=s.match(/^CPU V2：(.+)へ換装$/))) return "CPU V2: đổi sang "+tr(m[1]);
  if ((m=s.match(/^CPU V2：メガビームシールド発動（残り(\d+)）$/))) return "CPU V2: kích hoạt Mega Beam Shield (còn "+m[1]+")";
  if ((m=s.match(/^ストライクCPU特性：(.+)へ換装$/))) return "Đặc tính CPU Strike: đổi sang "+tr(m[1]);
  if ((m=s.match(/^ランチャー特性：アグニ出力解放 追撃(\d+)ダメージ(待機)?$/))) return "Đặc tính Launcher: giải phóng công suất Agni, "+(m[2]?"chờ ":"")+"đòn tiếp "+m[1]+" sát thương";
  if ((m=s.match(/^短期決戦：回避-1 追加行動（(\d+)\/(\d+)）$/))) return "Quyết chiến nhanh: né -1, hành động thêm ("+m[1]+"/"+m[2]+")";
  if ((m=s.match(/^CPUエクシア：セブンソードコンビネーション 回避(\d+)消費$/))) return "CPU Exia: Seven Sword Combination, tiêu hao "+m[1]+" né";
  if ((m=s.match(/^CPUエクシア：俺がガンダムだ！ HP(\d+)回復$/))) return "CPU Exia: Tôi là Gundam! Hồi "+m[1]+" HP";
  if ((m=s.match(/^CPU阿頼耶識軌道：HP(\d+)消費して回避$/))) return "CPU Alaya-Vijnana: tiêu hao "+m[1]+" HP để né";
  if ((m=s.match(/^覚醒保持\+1（現在(\d+)）$/))) return "Tích trữ thức tỉnh +1 (hiện có "+m[1]+")";
  if ((m=s.match(/^CPUユニコーン：(.+)$/))) { const v=tr(m[1]); if(v!==m[1])return "CPU Unicorn: "+v; }
  if ((m=s.match(/^乱撃：40ダメージ×(\d+)回$/))) return "Loạn kích: 40 sát thương ×"+m[1];
  if ((m=s.match(/^(.+)の回避-1$/))) return tr(m[1])+": né -1";
  if ((m=s.match(/^(.+)の行動権\+(\d+)$/))) return tr(m[1])+": +"+m[2]+" lượt hành động";
  if ((m=s.match(/^光：(.+)の回避を0にした。$/))) return "Ánh sáng: đưa né của "+tr(m[1])+" về 0.";
  if ((m=s.match(/^(.+)はサイコミュ系攻撃を無効化した$/))) return tr(m[1])+" đã vô hiệu đòn Psycommu";
  if ((m=s.match(/^CPUスタークジェガン：リミッター解除 赤上限(\d+) 所持回避(\d+)$/))) return "CPU Stark Jegan: mở giới hạn, giới hạn đỏ "+m[1]+", né hiện có "+m[2];
  if ((m=s.match(/^(.+)：シールド半減を起動$/))) return tr(m[1])+": kích hoạt khiên giảm nửa sát thương";
  if ((m=s.match(/^CPUヅダ：エンジンカット HP(\d+)回復$/))) return "CPU Zudah: ngắt động cơ, hồi "+m[1]+" HP";
  if ((m=s.match(/^CPU精神混濁：パイロットHP-(\d+)$/))) return "CPU rối loạn tinh thần: HP phi công -"+m[1];
  if ((m=s.match(/^CPU Gセルフ：(.+) (宇宙用|大気圏|リフレクター|トリッキー|高トルク|アサルト|パーフェクト)パック$/))) {
    const reason={"換装":"đổi trang bị","HP200以上により再換装":"đổi lại vì HP từ 200","パーフェクト抽選":"xét xác suất Perfect","反動後ランダム換装":"đổi ngẫu nhiên sau phản lực","上位形態抽選":"xét xác suất dạng cao hơn","下位形態低確率抽選":"xét xác suất thấp dạng thấp hơn"}[m[1]];
    const pack={"宇宙用":"Space","大気圏":"Atmospheric","リフレクター":"Reflector","トリッキー":"Tricky","高トルク":"High Torque","アサルト":"Assault","パーフェクト":"Perfect"}[m[2]];
    if(reason) return "CPU G-Self: "+reason+" – "+pack+" Pack";
  }
  return null;
}
