// Barbatos, Aerial, Jegan D, Zudah, Calibarn. Display only. Verified source 18fd136750d2c729540b3ffc2738a7d0e84520c7.
const finalNorm=s=>s.trim().replace(/\s+/g," ");
const finalEntries=new Map([
  [
    "ガンダム・バルバトス",
    "Gundam Barbatos"
  ],
  [
    "ガンダム・バルバトス(第4形態)",
    "Gundam Barbatos (Dạng 4)"
  ],
  [
    "滑空砲 50ダメージ",
    "Pháo nòng trơn: 50 sát thương"
  ],
  [
    "50ダメージ。射撃",
    "50 sát thương. Tầm xa."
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
    "メイス投擲 80ダメージ",
    "Ném chùy: 80 sát thương"
  ],
  [
    "80ダメージ。命中時6が6EXになる。射撃",
    "80 sát thương. Khi đánh trúng, ô 6 đổi thành 6EX. Tầm xa."
  ],
  [
    "太刀攻撃 30ダメージ×3回",
    "Tấn công bằng thái đao: 30 sát thương ×3"
  ],
  [
    "30ダメージ×3回。格闘",
    "30 sát thương ×3. Cận chiến."
  ],
  [
    "居合",
    "Iai (rút kiếm)"
  ],
  [
    "次の相手のスロット行動が攻撃の場合、その攻撃を無効化して次の自分ターン開始時に70ダメージ格闘で反撃。重複可。",
    "Nếu lần quay ô tiếp theo của đối thủ là tấn công, vô hiệu hóa đòn đó và phản công 70 sát thương cận chiến vào đầu lượt tiếp theo của mình. Có thể cộng dồn."
  ],
  [
    "メイス乱撃 40ダメージ×3回",
    "Liên kích chùy: 40 sát thương ×3"
  ],
  [
    "40ダメージ×3回。格闘",
    "40 sát thương ×3. Cận chiến."
  ],
  [
    "阿頼耶識軌道",
    "Kích hoạt Alaya-Vijnana"
  ],
  [
    "残りHPを半分使用し、回避数+2。赤上限として上限超過保持可能。HP5以下では使用不可。",
    "Tiêu hao một nửa HP còn lại, tăng 2 lượt né. Có thể giữ phần vượt giới hạn dưới dạng giới hạn đỏ. Không dùng được khi HP từ 5 trở xuống."
  ],
  [
    "阿頼耶識軌道・代償",
    "Alaya-Vijnana: đánh đổi"
  ],
  [
    "HP50を消費してスロット1〜6を自由に選んで実行する。次の自分ターンは行動不能。",
    "Tiêu hao 50 HP để tự chọn và thực hiện ô 1–6. Không thể hành động ở lượt tiếp theo của mình."
  ],
  [
    "追加装甲",
    "Giáp bổ sung"
  ],
  [
    "行動権を1消費してガンダム・バルバトス(第6形態)に換装する。戻ることはできない。",
    "Tiêu hao 1 lượt hành động để đổi sang Gundam Barbatos (Dạng 6). Không thể trở lại."
  ],
  [
    "阿頼耶識軌道・連撃",
    "Alaya-Vijnana: liên kích"
  ],
  [
    "攻撃QTE中または直前の攻撃後、回避1を消費して同じ攻撃を1発追加する。6EXの追加分は40ダメージ。",
    "Trong QTE tấn công hoặc ngay sau đòn tấn công vừa thực hiện, tiêu hao 1 lượt né để thêm một đòn giống đòn đó. Đòn bổ sung của 6EX gây 40 sát thương."
  ],
  [
    "特性:ナノラミネート装甲",
    "Đặc tính: giáp Nanolaminate"
  ],
  [
    "ビーム属性ダメージを常に半減する。軽減不可属性は軽減不可。",
    "Luôn giảm một nửa sát thương beam. Không giảm được đòn mang thuộc tính không thể giảm sát thương."
  ],
  [
    "ガンダム・バルバトス(第6形態)",
    "Gundam Barbatos (Dạng 6)"
  ],
  [
    "170m機関砲 20ダメージ×3回",
    "Pháo máy 170m: 20 sát thương ×3"
  ],
  [
    "20ダメージ×3回。格闘",
    "20 sát thương ×3. Cận chiến."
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
    "レンチメイス殴打 80ダメージ",
    "Đập bằng Wrench Mace: 80 sát thương"
  ],
  [
    "80ダメージ。格闘",
    "80 sát thương. Cận chiến."
  ],
  [
    "パーツ鹵獲",
    "Chiếm đoạt linh kiện"
  ],
  [
    "前の相手の行動が攻撃の場合、射撃なら相手の射撃武器を2ターン無効化。格闘ならHP50回復し相手に50ダメージ。",
    "Nếu hành động trước đó của đối thủ là tấn công: với đòn tầm xa, vô hiệu vũ khí tầm xa của đối thủ trong 2 lượt; với đòn cận chiến, hồi 50 HP và gây 50 sát thương cho đối thủ."
  ],
  [
    "レンチメイス挟撃 15ダメージ×6回",
    "Kẹp bằng Wrench Mace: 15 sát thương ×6"
  ],
  [
    "15ダメージ×6回。格闘",
    "15 sát thương ×6. Cận chiến."
  ],
  [
    "特性・ナノラミネート追加装甲",
    "Đặc tính: giáp Nanolaminate bổ sung"
  ],
  [
    "相手の攻撃時、1ターンに受けるダメージを無効化する効果が3回まで強制発動する。軽減不可は通る。",
    "Khi đối thủ tấn công, tự động kích hoạt hiệu ứng vô hiệu hóa sát thương nhận trong 1 lượt, tối đa 3 lần. Đòn không thể giảm sát thương vẫn xuyên qua."
  ],
  [
    "阿頼耶識軌道・決戦",
    "Alaya-Vijnana: quyết chiến"
  ],
  [
    "残りHPが半分以下の時、追加装甲回数を0にして決戦形態へ移行する。",
    "Khi HP còn từ một nửa trở xuống, đưa số lần giáp bổ sung về 0 và chuyển sang dạng quyết chiến."
  ],
  [
    "ガンダム・バルバトス(決戦)",
    "Gundam Barbatos (Quyết chiến)"
  ],
  [
    "太刀〈いなし〉 30ダメージ",
    "Thái đao (gạt đòn): 30 sát thương"
  ],
  [
    "30ダメージ。命中時、相手の回避を0にする。格闘",
    "30 sát thương. Khi đánh trúng, đưa lượt né của đối thủ về 0. Cận chiến."
  ],
  [
    "太刀〈斬撃〉40ダメージ×2回",
    "Thái đao (chém): 40 sát thương ×2"
  ],
  [
    "40ダメージ×2回。格闘",
    "40 sát thương ×2. Cận chiến."
  ],
  [
    "太刀〈腕落とし〉10ダメージ",
    "Thái đao (chặt tay): 10 sát thương"
  ],
  [
    "10ダメージ。命中後、次の相手の攻撃が格闘だった時、相手の格闘を2ターン無効化する。格闘",
    "10 sát thương. Sau khi đánh trúng, nếu đòn tiếp theo của đối thủ là cận chiến, vô hiệu cận chiến của đối thủ trong 2 lượt. Cận chiến."
  ],
  [
    "太刀〈刺突〉",
    "Thái đao (đâm)"
  ],
  [
    "相手回避がある時120ダメージ格闘。相手回避0の時240ダメージ格闘、軽減不可。",
    "Nếu đối thủ còn lượt né, gây 120 sát thương cận chiến. Nếu đối thủ có 0 lượt né, gây 240 sát thương cận chiến không thể giảm."
  ],
  [
    "阿頼耶識軌道・全開",
    "Alaya-Vijnana: toàn công suất"
  ],
  [
    "回避3消費で行動権+1。又は回避6以上所持時、回避を全消費して相手の回避を0にする。",
    "Tiêu hao 3 lượt né để nhận thêm 1 lượt hành động. Hoặc nếu có ít nhất 6 lượt né, tiêu hao toàn bộ để đưa lượt né của đối thủ về 0."
  ],
  [
    "特性:装甲解除",
    "Đặc tính: tháo giáp"
  ],
  [
    "自分の受けるダメージが常に2倍になる。",
    "Sát thương bản thân nhận luôn tăng gấp 2."
  ],
  [
    "6EX メイスギミック打突 150ダメージ",
    "6EX Đâm bằng cơ cấu chùy: 150 sát thương"
  ],
  [
    "回避不可150ダメージ。格闘。使用すると通常6へ戻る。",
    "150 sát thương không thể né. Cận chiến. Sau khi dùng, trở về ô 6 thường."
  ],
  [
    "ガンダム・エアリアル",
    "Gundam Aerial"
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
    "ビームライフル 50ダメージ",
    "Súng beam: 50 sát thương"
  ],
  [
    "50ダメージ。射撃、ビーム",
    "50 sát thương. Tầm xa, beam."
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
    "回避 +4",
    "Né +4"
  ],
  [
    "回避ストック+4",
    "Tăng 4 lượt né."
  ],
  [
    "エスカッシャン 120ダメージ",
    "Escutcheon: 120 sát thương"
  ],
  [
    "120ダメージ。射撃、ビーム、軽減不可",
    "120 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "ﾊﾟｰﾒｯﾄｽｺｱ･ｼｯｸｽ",
    "Permet Score Six"
  ],
  [
    "6ターンの間エアリアル・スコアシックスに強化される。",
    "Cường hóa thành Aerial Score Six trong 6 lượt."
  ],
  [
    "ガンビット 20ダメージ",
    "Gunbit: 20 sát thương"
  ],
  [
    "20ダメージ。射撃、ビーム",
    "20 sát thương. Tầm xa, beam."
  ],
  [
    "ガンビットシールド行動",
    "Phòng thủ bằng Gunbit"
  ],
  [
    "回避ストックが0の時に攻撃を受ける際、50%の確率で自動的に攻撃を無効化する。",
    "Khi bị tấn công và có 0 lượt né, có 50% xác suất tự động vô hiệu hóa đòn tấn công."
  ],
  [
    "コンポジットガンビットシールド",
    "Khiên Gunbit tổng hợp"
  ],
  [
    "相手の攻撃時、3回だけ1ターンに受けるダメージを無効化する。スコアシックスになるたびに使用回数が1回復する。",
    "Khi đối thủ tấn công, vô hiệu hóa sát thương nhận trong 1 lượt, tối đa 3 lần. Mỗi lần chuyển sang Score Six, hồi 1 lần sử dụng."
  ],
  [
    "意思",
    "Ý chí"
  ],
  [
    "100ダメージ受ける毎に所持回避数が倍になる。赤上限として超過分も保持する。",
    "Mỗi khi nhận 100 sát thương, nhân đôi số lượt né hiện có. Giữ cả phần vượt giới hạn dưới dạng giới hạn đỏ."
  ],
  [
    "ガンビット連携",
    "Phối hợp Gunbit"
  ],
  [
    "所持回避数を1消費して7.ガンビットを発動する。1ターンに3回まで。",
    "Tiêu hao 1 lượt né để kích hoạt ô 7 Gunbit. Tối đa 3 lần mỗi lượt."
  ],
  [
    "ガンダム・エアリアル(スコアシックス)",
    "Gundam Aerial (Score Six)"
  ],
  [
    "有機軌道",
    "Quỹ đạo hữu cơ"
  ],
  [
    "次のターンが3回行動になる。3回行動時、1EXになる。",
    "Được hành động 3 lần trong lượt tiếp theo. Khi được hành động 3 lần, ô này đổi thành 1EX."
  ],
  [
    "ビームライフル 30ダメージ×4回",
    "Súng beam: 30 sát thương ×4"
  ],
  [
    "30ダメージ×4回。射撃、ビーム",
    "30 sát thương ×4. Tầm xa, beam."
  ],
  [
    "ビームサーベル",
    "Kiếm beam"
  ],
  [
    "20ダメージ×所持回避数。所持0なら60ダメージ×1回。格闘、ビーム",
    "20 sát thương × số lượt né hiện có. Nếu không còn lượt né, tung một đòn 60 sát thương. Cận chiến, beam."
  ],
  [
    "回避 +5",
    "Né +5"
  ],
  [
    "回避ストック+5",
    "Tăng 5 lượt né."
  ],
  [
    "回復 120",
    "Hồi 120 HP"
  ],
  [
    "HP120回復",
    "Hồi 120 HP."
  ],
  [
    "エスカッシャン",
    "Escutcheon"
  ],
  [
    "30ダメージ×所持回避数の単発ダメージ。所持0なら120ダメージ。射撃、ビーム、軽減不可",
    "Một đòn gây 30 sát thương × số lượt né hiện có. Nếu không còn lượt né, gây 120 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "データストーム補助",
    "Hỗ trợ Data Storm"
  ],
  [
    "所持回避数を3消費して強化ターン+1。",
    "Tiêu hao 3 lượt né để kéo dài cường hóa thêm 1 lượt."
  ],
  [
    "1EX ビットオン・エアリアル",
    "1EX Bit-on Aerial"
  ],
  [
    "スコアシックス時、ダメージ軽減を5得る。重複可。スコアシックス終了時リセット。",
    "Trong Score Six, nhận thêm 5 điểm giảm sát thương. Có thể cộng dồn. Đặt lại khi Score Six kết thúc."
  ],
  [
    "ジェガンD型",
    "Jegan Type D"
  ],
  [
    "ハンドグレネード 40ダメージ",
    "Lựu đạn: 40 sát thương"
  ],
  [
    "40ダメージ。射撃。命中時、回避+1",
    "40 sát thương. Tầm xa. Khi đánh trúng, né +1."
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
    "30ダメージ×2回。格闘、ビーム属性",
    "30 sát thương ×2. Cận chiến, beam."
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
    "換装",
    "Đổi trang bị"
  ],
  [
    "5ターン間、スタークジェガンに換装する。",
    "Đổi sang Stark Jegan trong 5 lượt."
  ],
  [
    "行動権を1消費して、任意でEWACを装備可能。EWACを破壊した場合は選択不可だが、代わりに1EXと4EXが解禁される。",
    "Tiêu hao 1 lượt hành động để tự chọn trang bị EWAC. Nếu đã phá hủy EWAC, không thể chọn nữa, nhưng mở khóa 1EX và 4EX."
  ],
  [
    "リミッター解除",
    "Gỡ giới hạn"
  ],
  [
    "任意でHPを120消費し、3ターンの間2回行動に変化する。3ターン経過後、1ターン休みになる。休みターン中でもHP120消費で強引に行動権+1可能。",
    "Có thể tiêu hao 120 HP để được hành động 2 lần mỗi lượt trong 3 lượt. Sau 3 lượt, phải nghỉ 1 lượt. Ngay cả trong lượt nghỉ, có thể tiêu hao 120 HP để cưỡng chế nhận thêm 1 lượt hành động."
  ],
  [
    "シールド",
    "Khiên"
  ],
  [
    "3回まで、1ターンに受けるダメージを半減する。",
    "Dùng tối đa 3 lần, giảm một nửa sát thương nhận trong 1 lượt."
  ],
  [
    "兵装要請",
    "Yêu cầu vũ khí"
  ],
  [
    "行動前に6と6EXを切り替える。6/6EXの使用権を放棄すると、各1回ずつ1ターン全ダメージ無効バリアを得る。両方放棄すると6SP使用可能。",
    "Chuyển giữa ô 6 và 6EX trước khi hành động. Từ bỏ quyền dùng ô 6 hoặc 6EX để nhận một lá chắn vô hiệu toàn bộ sát thương trong 1 lượt cho mỗi ô. Từ bỏ cả hai thì mở khóa 6SP."
  ],
  [
    "突貫",
    "Đột phá"
  ],
  [
    "行動権を1消費して相手の次のターンのスロット行動番号を予測し、成功した場合相手の回避数を0にする。形態変化は対応できない。",
    "Tiêu hao 1 lượt hành động để dự đoán số ô đối thủ sẽ quay ở lượt tiếp theo. Nếu đúng, đưa lượt né của đối thủ về 0. Không ứng phó được với thay đổi dạng."
  ],
  [
    "スタークジェガン",
    "Stark Jegan"
  ],
  [
    "バルカンポッド 10ダメージ×6回",
    "Vulcan Pod: 10 sát thương ×6"
  ],
  [
    "10ダメージ×6回。射撃",
    "10 sát thương ×6. Tầm xa."
  ],
  [
    "ビームサーベル 20ダメージ×3回",
    "Kiếm beam: 20 sát thương ×3"
  ],
  [
    "20ダメージ×3回。格闘、ビーム属性",
    "20 sát thương ×3. Cận chiến, beam."
  ],
  [
    "ハイパーバズーカ 90ダメージ",
    "Hyper Bazooka: 90 sát thương"
  ],
  [
    "90ダメージ。軽減不可",
    "90 sát thương. Không thể giảm sát thương."
  ],
  [
    "ビームライフル 40ダメージ×2回",
    "Súng beam: 40 sát thương ×2"
  ],
  [
    "40ダメージ×2回。射撃、ビーム属性",
    "40 sát thương ×2. Tầm xa, beam."
  ],
  [
    "急襲",
    "Tập kích"
  ],
  [
    "所持回避数×10ダメージ",
    "Số lượt né hiện có ×10 sát thương."
  ],
  [
    "任意で装備を解除し、ジェガンD型かEWACに換装する。行動権を消費しない。",
    "Tự chọn tháo trang bị để đổi sang Jegan Type D hoặc EWAC. Không tiêu hao lượt hành động."
  ],
  [
    "加速",
    "Tăng tốc"
  ],
  [
    "所持回避数が4以上の時、任意で所持回避数を4減らして行動権を1増やす。",
    "Khi có ít nhất 4 lượt né, có thể tiêu hao 4 lượt né để nhận thêm 1 lượt hành động."
  ],
  [
    "任意でHPを120消費して、使用ターンの行動権+1、回避ストック最大値を倍、現在所持数を倍にする。ただしスタークジェガン解除後1ターン休みになる。",
    "Có thể tiêu hao 120 HP để nhận thêm 1 lượt hành động trong lượt sử dụng, nhân đôi giới hạn né và số lượt né hiện có. Tuy nhiên, sau khi hủy dạng Stark Jegan phải nghỉ 1 lượt."
  ],
  [
    "撹乱",
    "Gây nhiễu"
  ],
  [
    "行動権を1消費して回避数を3獲得する。また、総行動ターンの偶数ターンに自動的に回避数を1取得する。",
    "Tiêu hao 1 lượt hành động để nhận 3 lượt né. Ngoài ra tự động nhận 1 lượt né vào các lượt chẵn tính theo tổng lượt hành động."
  ],
  [
    "ジェガンD型（EWAC装備）",
    "Jegan Type D (trang bị EWAC)"
  ],
  [
    "支給急造ハンドグレネード 10ダメージ",
    "Lựu đạn cấp phát chế tạo gấp: 10 sát thương"
  ],
  [
    "10ダメージ。射撃。使用する度に威力が5ずつ上昇する。",
    "10 sát thương. Tầm xa. Mỗi lần dùng, sức mạnh tăng 5."
  ],
  [
    "ビームサーベル 30ダメージ",
    "Kiếm beam: 30 sát thương"
  ],
  [
    "30ダメージ。格闘、ビーム属性",
    "30 sát thương. Cận chiến, beam."
  ],
  [
    "回復 30",
    "Hồi 30 HP"
  ],
  [
    "HP30回復",
    "Hồi 30 HP."
  ],
  [
    "EWAC索敵",
    "Trinh sát EWAC"
  ],
  [
    "相手所持回避数を0にする。",
    "Đưa số lượt né của đối thủ về 0."
  ],
  [
    "解除",
    "Hủy trang bị"
  ],
  [
    "任意で装備を解除し、ジェガンD型になる。行動権は消費しない。",
    "Tự chọn tháo trang bị để trở về Jegan Type D. Không tiêu hao lượt hành động."
  ],
  [
    "索敵予測",
    "Dự đoán trinh sát"
  ],
  [
    "行動権が1以上の時、行動権を全て消費して相手の次のスロット番号を予測し、的中した時HPを100回復する。",
    "Khi có ít nhất 1 lượt hành động, tiêu hao toàn bộ lượt hành động để dự đoán ô tiếp theo của đối thủ. Nếu đúng, hồi 100 HP."
  ],
  [
    "EWAC分析",
    "Phân tích EWAC"
  ],
  [
    "行動前にスロット6、6EXを切り替える。",
    "Chuyển giữa ô 6 và 6EX trước khi hành động."
  ],
  [
    "離脱解除",
    "Thoát ly khẩn cấp"
  ],
  [
    "1度だけ任意のターン全てのダメージを無効化し、EWAC装備の選択権を破棄する。",
    "Một lần duy nhất, vô hiệu hóa mọi sát thương trong lượt tự chọn và từ bỏ quyền chọn trang bị EWAC."
  ],
  [
    "捕捉・援護射撃",
    "Bắt mục tiêu và bắn yểm trợ"
  ],
  [
    "3回だけ、1ターンに1度まで使用可能。宣言したターンの3ターン経過後に80ダメージの射撃攻撃を放つ。宣言後は発動まで特殊行動1、4使用不可。",
    "Dùng tối đa 3 lần, mỗi lượt tối đa 1 lần. Sau 3 lượt kể từ lượt tuyên bố, tung đòn tầm xa 80 sát thương. Từ lúc tuyên bố đến khi kích hoạt, không thể dùng hành động đặc biệt 1 và 4."
  ],
  [
    "ジェガンD型(エスコートタイプ装備型)",
    "Jegan Type D (Escort Type)"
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
    "ショートマシンガン 5ダメージ×16回",
    "Súng máy ngắn: 5 sát thương ×16"
  ],
  [
    "5ダメージ×16回。射撃。フルヒット時、相手回避を0にする。",
    "5 sát thương ×16. Tầm xa. Nếu tất cả đòn đánh trúng, đưa lượt né đối thủ về 0."
  ],
  [
    "ビームサーベル 70ダメージ",
    "Kiếm beam: 70 sát thương"
  ],
  [
    "70ダメージ。格闘、ビーム属性",
    "70 sát thương. Cận chiến, beam."
  ],
  [
    "強襲 120ダメージ",
    "Đột kích: 120 sát thương"
  ],
  [
    "120ダメージ。軽減不可",
    "120 sát thương. Không thể giảm sát thương."
  ],
  [
    "特性:アーマー",
    "Đặc tính: giáp"
  ],
  [
    "常に1回あたりのダメージを5ずつ軽減する。軽減不可属性の場合は軽減不可。",
    "Luôn giảm 5 sát thương mỗi đòn nhận. Không giảm được đòn mang thuộc tính không thể giảm sát thương."
  ],
  [
    "特性・警戒",
    "Đặc tính: cảnh giới"
  ],
  [
    "総ゲームターンの奇数ターンに回避数を1回取得する。",
    "Nhận 1 lượt né vào các lượt lẻ tính theo tổng lượt của trận."
  ],
  [
    "強襲",
    "Đột kích"
  ],
  [
    "所持回避数を2消費し、行動権を1追加する。",
    "Tiêu hao 2 lượt né để nhận thêm 1 lượt hành động."
  ],
  [
    "1EX ビームライフル 70ダメージ",
    "1EX Súng beam: 70 sát thương"
  ],
  [
    "70ダメージ。射撃、ビーム属性",
    "70 sát thương. Tầm xa, beam."
  ],
  [
    "4EX 回避 +2",
    "4EX Né +2"
  ],
  [
    "EX換装",
    "Đổi trang bị EX"
  ],
  [
    "5ターン間、エスコートタイプに換装する。",
    "Đổi sang Escort Type trong 5 lượt."
  ],
  [
    "兵装要請（放棄済み）",
    "Yêu cầu vũ khí (đã từ bỏ)"
  ],
  [
    "6/6EXの使用権を放棄済み。6SP使用可能。",
    "Đã từ bỏ quyền dùng ô 6 và 6EX. Có thể dùng 6SP."
  ],
  [
    "6SP ミサイルポッド 20ダメージ×4回",
    "6SP Missile Pod: 20 sát thương ×4"
  ],
  [
    "20ダメージ×4回。射撃",
    "20 sát thương ×4. Tầm xa."
  ],
  [
    "6EX EWAC捕捉・艦艇援護射撃",
    "6EX EWAC bắt mục tiêu: hỏa lực yểm trợ từ tàu"
  ],
  [
    "相手の回避数が0の時のみ、150ダメージ。射撃",
    "Chỉ khi đối thủ có 0 lượt né, gây 150 sát thương. Tầm xa."
  ],
  [
    "EWAC捕捉・援護射撃 80ダメージ",
    "EWAC bắt mục tiêu: bắn yểm trợ 80 sát thương"
  ],
  [
    "ヅダ",
    "Zudah"
  ],
  [
    "ザクマシンガン 10ダメージ×4回",
    "Súng máy Zaku: 10 sát thương ×4"
  ],
  [
    "ヒートホーク 30ダメージ",
    "Heat Hawk: 30 sát thương"
  ],
  [
    "30ダメージ。格闘",
    "30 sát thương. Cận chiến."
  ],
  [
    "対艦砲 50ダメージ",
    "Pháo chống hạm: 50 sát thương"
  ],
  [
    "次の行動ターンから行動数+1、回避ストック最大値と現在の回避所持数を倍加し、HP60回復。4回重ね掛けで自爆する。",
    "Từ lượt hành động tiếp theo, số lần hành động +1, nhân đôi giới hạn né và số lượt né hiện có, hồi 60 HP. Cộng dồn 4 lần sẽ tự nổ."
  ],
  [
    "シュツルムファウスト 20ダメージ×2回",
    "Sturm Faust: 20 sát thương ×2"
  ],
  [
    "20ダメージ×2回。射撃、軽減不可",
    "20 sát thương ×2. Tầm xa, không thể giảm sát thương."
  ],
  [
    "エンジンカット",
    "Ngắt động cơ"
  ],
  [
    "行動回数を1回に戻し、加速の重ね掛け状態を解除する。重ね掛け数×10のHPを回復する。加速1回以下では使用不可。",
    "Đưa số lần hành động về 1 và xóa cộng dồn Tăng tốc. Hồi HP bằng số lần cộng dồn ×10. Không thể dùng khi chỉ có 1 lần Tăng tốc trở xuống."
  ],
  [
    "相手の攻撃時、3回だけ1ターンに受けるダメージを半減する。",
    "Khi đối thủ tấn công, giảm một nửa sát thương nhận trong 1 lượt, tối đa 3 lần."
  ],
  [
    "突撃",
    "Lao tới"
  ],
  [
    "回避所持数を5消費して、現在ターンの行動回数を1追加する。",
    "Tiêu hao 5 lượt né để nhận thêm 1 lượt hành động trong lượt hiện tại."
  ],
  [
    "翻弄",
    "Đánh lạc hướng"
  ],
  [
    "行動回数を1消費して、回避所持数を1増やす。",
    "Tiêu hao 1 lượt hành động để nhận 1 lượt né."
  ],
  [
    "特性：超回避",
    "Đặc tính: siêu né"
  ],
  [
    "必中攻撃を回避2消費で回避可能。",
    "Có thể né đòn mang thuộc tính không thể né bằng cách tiêu hao 2 lượt né."
  ],
  [
    "命の代償",
    "Cái giá của sinh mạng"
  ],
  [
    "パーメットスコアは特殊行動2で管理。 パイロットHPの初期値は1000。 機体ダメージを受けると、ダメージ数値に関わらず1回につき10減少する。 5ターン毎、パーメットスコアを自発的に1ずつ上昇可能。 HPが残っていても、パイロットHPが0になれば自身が撃墜される。",
    "Permet Score được quản lý bằng hành động đặc biệt 2.\nHP phi công ban đầu là 1000.\nMỗi lần máy nhận sát thương, HP phi công giảm 10 bất kể lượng sát thương.\nCứ mỗi 5 lượt, có thể tự tăng Permet Score thêm 1.\nDù máy còn HP, nếu HP phi công về 0, bản thân sẽ bị hạ."
  ],
  [
    "パーメットスコア",
    "Permet Score"
  ],
  [
    "パーメットスコアの上昇で性能が強化される。自分の5、10、15…ターン目に1回だけ任意上昇できる。使用権は次のターンへ持ち越せない。覚悟とは独立。 0=変化なし 1=HP100追加.ｽﾛｯﾄ性能1.5倍.パイロットHP毎-10 2=HP200追加.ｽﾛｯﾄ性能2倍.回避最大4パイロットHP毎-20 3=HP300追加.ｽﾛｯﾄ性能2倍.回避最大6パイロットHP毎-30 4=HP400追加.ｽﾛｯﾄ性能2.5倍.回避最大8パイロットHP毎-40 5=HP500追加.ｽﾛｯﾄ性能2.5倍.回避最大10パイロットHP毎-50 6=HP600追加.ｽﾛｯﾄ性能3倍.回避最大14パイロットHP毎-60 7=HP700追加.ｽﾛｯﾄ性能3倍軽減不可.回避最大18.常に2回行動パイロットHP毎-70 8=HP800追加.ｽﾛｯﾄ性能4倍軽減不可.回避最大24.常に2回行動パイロットHP毎-80 9=パーメットスコアXへ移行。",
    "Tăng Permet Score sẽ cường hóa hiệu năng. Có thể tự tăng một lần vào lượt thứ 5, 10, 15… của mình. Không thể giữ quyền sử dụng sang lượt sau. Độc lập với Quyết tâm.\n0: Không đổi\n1: HP +100, hiệu năng ô ×1,5, HP phi công -10 mỗi lượt\n2: HP +200, hiệu năng ô ×2, giới hạn né 4, HP phi công -20 mỗi lượt\n3: HP +300, hiệu năng ô ×2, giới hạn né 6, HP phi công -30 mỗi lượt\n4: HP +400, hiệu năng ô ×2,5, giới hạn né 8, HP phi công -40 mỗi lượt\n5: HP +500, hiệu năng ô ×2,5, giới hạn né 10, HP phi công -50 mỗi lượt\n6: HP +600, hiệu năng ô ×3, giới hạn né 14, HP phi công -60 mỗi lượt\n7: HP +700, hiệu năng ô ×3 và không thể giảm sát thương, giới hạn né 18, luôn hành động 2 lần, HP phi công -70 mỗi lượt\n8: HP +800, hiệu năng ô ×4 và không thể giảm sát thương, giới hạn né 24, luôn hành động 2 lần, HP phi công -80 mỗi lượt\n9: Chuyển sang Permet Score X."
  ],
  [
    "1人じゃない",
    "Không đơn độc"
  ],
  [
    "スロット行動・回避等をせず放棄したターンは、初回から維持消費なし。行動不能時にも適用。2ターン目に初回分も加算して回復し、以降は10×放棄継続ターンずつ回復する。 1ターン目=0 2ターン目=10+20 3ターン目=30 4ターン目=40…",
    "Nếu bỏ lượt mà không quay ô, né tránh hay thực hiện hành động tương tự, không tốn HP duy trì ngay từ lượt đầu. Áp dụng cả khi không thể hành động. Lượt thứ 2 hồi cả phần của lượt đầu, sau đó hồi 10 × số lượt bỏ liên tiếp.\nLượt 1 = 0\nLượt 2 = 10 + 20\nLượt 3 = 30\nLượt 4 = 40…"
  ],
  [
    "精神混濁",
    "Rối loạn tinh thần"
  ],
  [
    "パーメットスコアが3以上の時、命中した攻撃のダメージの半分の数値分、パイロットHPが回復する。 また、パイロットHPの数値を1消費毎に1ダメージの追加ダメージ、一度に最大100ダメージの単発攻撃を追加する。属性は現在使用している武装から引き継ぐ。",
    "Khi Permet Score từ 3 trở lên, hồi HP phi công bằng một nửa sát thương của đòn tấn công đánh trúng.\nNgoài ra, mỗi 1 HP phi công tiêu hao cộng 1 sát thương, thêm một đòn đơn tối đa 100 sát thương. Kế thừa thuộc tính của vũ khí đang dùng."
  ],
  [
    "叶えたい願い",
    "Điều ước muốn thực hiện"
  ],
  [
    "パーメットスコアが5以上の時、パイロットHPが0になる時、1度だけ200まで回復する。",
    "Khi Permet Score từ 5 trở lên, nếu HP phi công về 0, hồi lên 200 một lần duy nhất."
  ],
  [
    "ガンダムキャリバーン",
    "Gundam Calibarn"
  ],
  [
    "ガンダムキャリバーン(パーメットスコア0)",
    "Gundam Calibarn (Permet Score 0)"
  ],
  [
    "ビームサーベル 20ダメージ×2回",
    "Kiếm beam: 20 sát thương ×2"
  ],
  [
    "20ダメージ×2回。格闘、ビーム",
    "20 sát thương ×2. Cận chiến, beam."
  ],
  [
    "バルカン砲 10ダメージ×3回",
    "Pháo Vulcan: 10 sát thương ×3"
  ],
  [
    "10ダメージ×3回。射撃",
    "10 sát thương ×3. Tầm xa."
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
    "覚悟",
    "Quyết tâm"
  ],
  [
    "パーメットスコア+1、パイロットHP30回復。",
    "Permet Score +1, hồi 30 HP phi công."
  ],
  [
    "バリアブルロッドライフル 40ダメージ",
    "Variable Rod Rifle: 40 sát thương"
  ],
  [
    "40ダメージ。射撃、ビーム、軽減不可",
    "40 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "ガンダムキャリバーン(パーメットスコア1)",
    "Gundam Calibarn (Permet Score 1)"
  ],
  [
    "20ダメージ×3回。格闘、ビーム",
    "20 sát thương ×3. Cận chiến, beam."
  ],
  [
    "バルカン砲 15ダメージ×3回",
    "Pháo Vulcan: 15 sát thương ×3"
  ],
  [
    "15ダメージ×3回。射撃",
    "15 sát thương ×3. Tầm xa."
  ],
  [
    "パーメットスコア+1、パイロットHP45回復。",
    "Permet Score +1, hồi 45 HP phi công."
  ],
  [
    "バリアブルロッドライフル 60ダメージ",
    "Variable Rod Rifle: 60 sát thương"
  ],
  [
    "60ダメージ。射撃、ビーム、軽減不可",
    "60 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "ガンダムキャリバーン(パーメットスコア2)",
    "Gundam Calibarn (Permet Score 2)"
  ],
  [
    "ビームサーベル 20ダメージ×4回",
    "Kiếm beam: 20 sát thương ×4"
  ],
  [
    "20ダメージ×4回。格闘、ビーム",
    "20 sát thương ×4. Cận chiến, beam."
  ],
  [
    "バルカン砲 20ダメージ×3回",
    "Pháo Vulcan: 20 sát thương ×3"
  ],
  [
    "20ダメージ×3回。射撃",
    "20 sát thương ×3. Tầm xa."
  ],
  [
    "回復 40",
    "Hồi 40 HP"
  ],
  [
    "HP40回復",
    "Hồi 40 HP."
  ],
  [
    "パーメットスコア+1、パイロットHP60回復。",
    "Permet Score +1, hồi 60 HP phi công."
  ],
  [
    "バリアブルロッドライフル 80ダメージ",
    "Variable Rod Rifle: 80 sát thương"
  ],
  [
    "80ダメージ。射撃、ビーム、軽減不可",
    "80 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "ガンダムキャリバーン(パーメットスコア3)",
    "Gundam Calibarn (Permet Score 3)"
  ],
  [
    "ガンダムキャリバーン(パーメットスコア4)",
    "Gundam Calibarn (Permet Score 4)"
  ],
  [
    "ビームサーベル 20ダメージ×5回",
    "Kiếm beam: 20 sát thương ×5"
  ],
  [
    "20ダメージ×5回。格闘、ビーム",
    "20 sát thương ×5. Cận chiến, beam."
  ],
  [
    "バルカン砲 25ダメージ×3回",
    "Pháo Vulcan: 25 sát thương ×3"
  ],
  [
    "25ダメージ×3回。射撃",
    "25 sát thương ×3. Tầm xa."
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
    "パーメットスコア+1、パイロットHP75回復。",
    "Permet Score +1, hồi 75 HP phi công."
  ],
  [
    "バリアブルロッドライフル 100ダメージ",
    "Variable Rod Rifle: 100 sát thương"
  ],
  [
    "100ダメージ。射撃、ビーム、軽減不可",
    "100 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "ガンダムキャリバーン(パーメットスコア5)",
    "Gundam Calibarn (Permet Score 5)"
  ],
  [
    "ガンダムキャリバーン(パーメットスコア6)",
    "Gundam Calibarn (Permet Score 6)"
  ],
  [
    "ビームサーベル 20ダメージ×6回",
    "Kiếm beam: 20 sát thương ×6"
  ],
  [
    "20ダメージ×6回。格闘、ビーム",
    "20 sát thương ×6. Cận chiến, beam."
  ],
  [
    "バルカン砲 30ダメージ×3回",
    "Pháo Vulcan: 30 sát thương ×3"
  ],
  [
    "30ダメージ×3回。射撃",
    "30 sát thương ×3. Tầm xa."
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
    "パーメットスコア+1、パイロットHP90回復。",
    "Permet Score +1, hồi 90 HP phi công."
  ],
  [
    "バリアブルロッドライフル 120ダメージ",
    "Variable Rod Rifle: 120 sát thương"
  ],
  [
    "ガンダムキャリバーン(パーメットスコア7)",
    "Gundam Calibarn (Permet Score 7)"
  ],
  [
    "20ダメージ×6回。格闘、ビーム、軽減不可",
    "20 sát thương ×6. Cận chiến, beam, không thể giảm sát thương."
  ],
  [
    "30ダメージ×3回。射撃、軽減不可",
    "30 sát thương ×3. Tầm xa, không thể giảm sát thương."
  ],
  [
    "ガンダムキャリバーン(パーメットスコア8)",
    "Gundam Calibarn (Permet Score 8)"
  ],
  [
    "ビームサーベル 20ダメージ×8回",
    "Kiếm beam: 20 sát thương ×8"
  ],
  [
    "20ダメージ×8回。格闘、ビーム、軽減不可",
    "20 sát thương ×8. Cận chiến, beam, không thể giảm sát thương."
  ],
  [
    "バルカン砲 40ダメージ×3回",
    "Pháo Vulcan: 40 sát thương ×3"
  ],
  [
    "40ダメージ×3回。射撃、軽減不可",
    "40 sát thương ×3. Tầm xa, không thể giảm sát thương."
  ],
  [
    "パーメットスコア+1、パイロットHP120回復。",
    "Permet Score +1, hồi 120 HP phi công."
  ],
  [
    "バリアブルロッドライフル 160ダメージ",
    "Variable Rod Rifle: 160 sát thương"
  ],
  [
    "160ダメージ。射撃、ビーム、軽減不可",
    "160 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "ガンダムキャリバーン(パーメットスコアX)",
    "Gundam Calibarn (Permet Score X)"
  ],
  [
    "回復 100＋回避5",
    "Hồi 100 HP + né 5"
  ],
  [
    "HP100回復＋回避ストック+5。",
    "Hồi 100 HP và tăng 5 lượt né."
  ],
  [
    "ビームサーベル 100ダメージ×2回",
    "Kiếm beam: 100 sát thương ×2"
  ],
  [
    "100ダメージ×2回。格闘、ビーム、必中",
    "100 sát thương ×2. Cận chiến, beam, không thể né."
  ],
  [
    "バルカン砲 10ダメージ×10回",
    "Pháo Vulcan: 10 sát thương ×10"
  ],
  [
    "10ダメージ×10回。射撃",
    "10 sát thương ×10. Tầm xa."
  ],
  [
    "バリアブルロッドライフル 200ダメージ",
    "Variable Rod Rifle: 200 sát thương"
  ],
  [
    "200ダメージ。射撃、ビーム、軽減不可",
    "200 sát thương. Tầm xa, beam, không thể giảm sát thương."
  ],
  [
    "バリアブルロッドライフル乱射 50ダメージ×6回",
    "Variable Rod Rifle bắn liên tục: 50 sát thương ×6"
  ],
  [
    "50ダメージ×6回。射撃、ビーム",
    "50 sát thương ×6. Tầm xa, beam."
  ],
  [
    "GUND-ビットフルバースト",
    "GUND-Bit Full Burst"
  ],
  [
    "20ダメージ×所持回避数。射撃、ビーム。",
    "20 sát thương × số lượt né hiện có. Tầm xa, beam."
  ],
  [
    "ファラクトデータストーム展開",
    "Triển khai Data Storm Pharact"
  ],
  [
    "敵味方全機体が2ターン行動不能。",
    "Mọi máy của cả hai bên không thể hành động trong 2 lượt."
  ],
  [
    "シュバルゼッテデータストーム展開",
    "Triển khai Data Storm Schwarzette"
  ],
  [
    "敵味方全機体が3ターン行動不能。",
    "Mọi máy của cả hai bên không thể hành động trong 3 lượt."
  ],
  [
    "エリクト",
    "Ericht"
  ],
  [
    "パイロットHPの減少が毎ターン半減に変わり、スロット行動の代わりに残った数値を1=1回の10ダメージ攻撃に転用可能。一度に20回まで使用可能。ただし、0になると自身が撃墜される。",
    "Mỗi lượt HP phi công giảm còn một nửa. Thay vì quay ô hành động, có thể dùng số HP còn lại: mỗi 1 HP đổi thành một đòn 10 sát thương. Tối đa 20 đòn mỗi lần dùng. Tuy nhiên, nếu HP về 0, bản thân bị hạ."
  ],
  [
    "GUND-ビット連携",
    "Phối hợp GUND-Bit"
  ],
  [
    "所持回避数を消費して、1につき20ダメージの攻撃が可能。",
    "Tiêu hao lượt né hiện có; mỗi lượt né tiêu hao cho một đòn 20 sát thương."
  ],
  [
    "虹色の光",
    "Ánh sáng cầu vồng"
  ],
  [
    "回避数を5消費して、3ターン間2回行動できる。",
    "Tiêu hao 5 lượt né để được hành động 2 lần mỗi lượt trong 3 lượt."
  ],
  [
    "極大データストーム",
    "Data Storm cực đại"
  ],
  [
    "戦闘中3回まで使用可能。自分と味方・敵を含む全機体を1ターン行動停止させる。複数行動権もすべて無効化し、スロット・任意特殊行動は実行されなかった扱いとなる。強化残りターン・維持消費などのターン経過処理は継続する。発動前に解決した行動は巻き戻さない。",
    "Dùng tối đa 3 lần mỗi trận. Dừng hành động của mọi máy, gồm bản thân, đồng đội và đối thủ, trong 1 lượt. Vô hiệu tất cả lượt hành động bổ sung; coi như các hành động ô và hành động đặc biệt chủ động chưa được thực hiện. Các xử lý theo lượt như thời gian cường hóa và chi phí duy trì vẫn tiếp tục. Không hoàn tác các hành động đã giải quyết trước khi kích hoạt."
  ],
  [
    "水星の魔女",
    "Phù thủy sao Thủy"
  ],
  [
    "スコアXの自分3ターン目以降、スロット行動の代わりに 7.ガンダムファラクトデータストーム展開 敵味方全機体2ターン行動停止 を1回使用可能。スコアXの自分6ターン目以降、 8.ガンダムシュバルゼッテデータストーム展開 敵味方全機体3ターン行動停止 を1回使用可能。解禁後は未使用の間いつでも選択できる。 7.8.両方使用した直後から、各機体の自分のターン終了時に現在HPが半減する。統合型は統合HPを1回だけ半減。発動元のキャリバーンが撃墜されると効果終了。",
    "Từ lượt thứ 3 của mình trong Score X, có thể dùng một lần thay cho quay ô:\n7. Triển khai Data Storm Gundam Pharact: dừng hành động mọi máy của cả hai bên trong 2 lượt.\nTừ lượt thứ 6 của mình trong Score X, có thể dùng một lần:\n8. Triển khai Data Storm Gundam Schwarzette: dừng hành động mọi máy của cả hai bên trong 3 lượt.\nSau khi mở khóa, có thể chọn bất cứ lúc nào nếu chưa dùng.\nNgay sau khi đã dùng cả ô 7 và 8, HP hiện tại của mỗi máy giảm còn một nửa vào cuối lượt của chính máy đó. Đội hình hợp nhất chỉ giảm một nửa HP chung một lần. Hiệu ứng kết thúc khi Calibarn phát động hiệu ứng bị hạ."
  ],
  [
    "7.ファラクトデータストーム展開",
    "7. Triển khai Data Storm Pharact"
  ],
  [
    "8.シュバルゼッテデータストーム展開",
    "8. Triển khai Data Storm Schwarzette"
  ],
  [
    "キャンセル",
    "Hủy"
  ],
  [
    "6EX準備完了",
    "6EX đã sẵn sàng"
  ],
  [
    "HP5以下では使用できない",
    "Không dùng được khi HP từ 5 trở xuống"
  ],
  [
    "阿頼耶識軌道・連撃は1ターン4回まで",
    "Alaya-Vijnana liên kích: tối đa 4 lần mỗi lượt"
  ],
  [
    "追撃対象の攻撃がない",
    "Không có đòn tấn công để đánh tiếp"
  ],
  [
    "HP半分以下で使用可能",
    "Có thể dùng khi HP còn từ một nửa trở xuống"
  ],
  [
    "阿頼耶識軌道・代償：スロット選択",
    "Alaya-Vijnana đánh đổi: chọn ô"
  ],
  [
    "第6形態へ換装",
    "Đã đổi sang Dạng 6"
  ],
  [
    "阿頼耶識軌道・連撃：回避1消費",
    "Alaya-Vijnana liên kích: tiêu hao 1 lượt né"
  ],
  [
    "第6形態のみ使用可能",
    "Chỉ dùng được ở Dạng 6"
  ],
  [
    "決戦形態へ移行",
    "Chuyển sang dạng quyết chiến"
  ],
  [
    "決戦形態のみ使用可能",
    "Chỉ dùng được ở dạng quyết chiến"
  ],
  [
    "阿頼耶識軌道・全開：全回避消費、相手回避0",
    "Alaya-Vijnana toàn công suất: tiêu hao toàn bộ lượt né, đối thủ né về 0"
  ],
  [
    "阿頼耶識軌道・全開：回避3消費、行動権+1",
    "Alaya-Vijnana toàn công suất: tiêu hao 3 lượt né, +1 lượt hành động"
  ],
  [
    "居合不発：相手スロット行動が攻撃ではなかった",
    "Iai không phát động: ô của đối thủ không phải tấn công"
  ],
  [
    "射撃武器損傷：射撃攻撃無効",
    "Vũ khí tầm xa hư hỏng: vô hiệu tấn công tầm xa"
  ],
  [
    "格闘武器損傷：格闘攻撃無効",
    "Vũ khí cận chiến hư hỏng: vô hiệu tấn công cận chiến"
  ],
  [
    "パーツ鹵獲失敗：直前の相手攻撃がない",
    "Chiếm đoạt linh kiện thất bại: không có đòn tấn công trước đó của đối thủ"
  ],
  [
    "パーツ鹵獲：相手の射撃武器を2ターン無効化",
    "Chiếm đoạt linh kiện: vô hiệu vũ khí tầm xa đối thủ trong 2 lượt"
  ],
  [
    "パーツ鹵獲：HP50回復、格闘反撃",
    "Chiếm đoạt linh kiện: hồi 50 HP, phản công cận chiến"
  ],
  [
    "メイス投擲命中：6EX解放",
    "Ném chùy đánh trúng: mở khóa 6EX"
  ],
  [
    "6EX使用：通常6へ戻る",
    "Đã dùng 6EX: trở về ô 6 thường"
  ],
  [
    "太刀〈いなし〉命中：相手回避0",
    "Thái đao gạt đòn đánh trúng: đối thủ né về 0"
  ],
  [
    "太刀〈腕落とし〉命中：次の相手格闘攻撃で格闘武器損傷",
    "Thái đao chặt tay đánh trúng: đòn cận chiến tiếp theo của đối thủ sẽ làm hư vũ khí cận chiến"
  ],
  [
    "居合：攻撃無効",
    "Iai: vô hiệu tấn công"
  ],
  [
    "装甲解除：被ダメージ2倍",
    "Tháo giáp: sát thương nhận gấp 2"
  ],
  [
    "ナノラミネート装甲：ビーム半減",
    "Giáp Nanolaminate: giảm một nửa sát thương beam"
  ],
  [
    "スロットが見つからない",
    "Không tìm thấy ô hành động"
  ],
  [
    "阿頼耶識軌道・代償：HP50消費、次ターン行動不能",
    "Alaya-Vijnana đánh đổi: tiêu hao 50 HP, không thể hành động lượt tiếp theo"
  ],
  [
    "パーメットスコア・シックス",
    "Permet Score Six"
  ],
  [
    "1ターン3回まで",
    "Tối đa 3 lần mỗi lượt"
  ],
  [
    "スコアシックス中のみ使用可能",
    "Chỉ dùng được trong Score Six"
  ],
  [
    "コンポジットガンビットシールド展開",
    "Bật khiên Gunbit tổng hợp"
  ],
  [
    "ガンビット連携：回避1消費",
    "Phối hợp Gunbit: tiêu hao 1 lượt né"
  ],
  [
    "データストーム補助：強化ターン+1",
    "Hỗ trợ Data Storm: cường hóa +1 lượt"
  ],
  [
    "スコアシックス終了",
    "Score Six kết thúc"
  ],
  [
    "パーメットスコア・シックス発動",
    "Đã kích hoạt Permet Score Six"
  ],
  [
    "有機軌道：次の自分ターン3回行動",
    "Quỹ đạo hữu cơ: hành động 3 lần ở lượt tiếp theo của mình"
  ],
  [
    "コンポジットガンビットシールド：攻撃無効",
    "Khiên Gunbit tổng hợp: vô hiệu tấn công"
  ],
  [
    "ガンビットシールド行動：攻撃無効",
    "Phòng thủ Gunbit: vô hiệu tấn công"
  ],
  [
    "スコアシックス解除",
    "Đã kết thúc Score Six"
  ],
  [
    "EWAC破棄：1EX/4EX解禁",
    "Đã bỏ EWAC: mở khóa 1EX/4EX"
  ],
  [
    "6SP解禁",
    "Đã mở khóa 6SP"
  ],
  [
    "支給急造ハンドグレネード：次回威力+5",
    "Lựu đạn cấp phát: sức mạnh lần sau +5"
  ],
  [
    "リミッター反動：休み",
    "Phản lực gỡ giới hạn: nghỉ"
  ],
  [
    "全ダメージ無効バリア",
    "Lá chắn vô hiệu mọi sát thương"
  ],
  [
    "シールド半減",
    "Khiên giảm một nửa sát thương"
  ],
  [
    "突貫予測中",
    "Đang dự đoán đột phá"
  ],
  [
    "索敵予測中",
    "Đang dự đoán trinh sát"
  ],
  [
    "援護射撃発動まで解除/離脱解除は使用不可",
    "Không thể hủy trang bị hoặc thoát ly cho tới khi bắn yểm trợ"
  ],
  [
    "EWAC装備は破棄済み",
    "Đã từ bỏ trang bị EWAC"
  ],
  [
    "EWACを装備した",
    "Đã trang bị EWAC"
  ],
  [
    "リミッター解除：反動中に強引に行動権+1",
    "Gỡ giới hạn: cưỡng chế +1 lượt hành động trong thời gian phản lực"
  ],
  [
    "リミッター解除：3ターンの間2回行動",
    "Gỡ giới hạn: hành động 2 lần mỗi lượt trong 3 lượt"
  ],
  [
    "シールド残数がない",
    "Đã hết số lần dùng khiên"
  ],
  [
    "シールド：このターンの被ダメージ半減",
    "Khiên: giảm một nửa sát thương nhận trong lượt này"
  ],
  [
    "両使用権放棄済み：6SP使用可能",
    "Đã từ bỏ cả hai quyền dùng: có thể dùng 6SP"
  ],
  [
    "兵装要請：6使用権を放棄。1ターン全ダメージ無効。6EXへ強制切替",
    "Yêu cầu vũ khí: từ bỏ quyền dùng ô 6. Vô hiệu mọi sát thương trong 1 lượt. Buộc chuyển sang 6EX."
  ],
  [
    "兵装要請：6EX使用権を放棄。1ターン全ダメージ無効。6へ強制切替",
    "Yêu cầu vũ khí: từ bỏ quyền dùng 6EX. Vô hiệu mọi sát thương trong 1 lượt. Buộc chuyển sang ô 6."
  ],
  [
    "回避数が足りない",
    "Không đủ lượt né"
  ],
  [
    "加速：回避-4、行動権+1",
    "Tăng tốc: né -4, +1 lượt hành động"
  ],
  [
    "撹乱：回避+3",
    "Gây nhiễu: né +3"
  ],
  [
    "EWACを解除した",
    "Đã tháo EWAC"
  ],
  [
    "EWAC分析：6EXに切替",
    "Phân tích EWAC: chuyển sang 6EX"
  ],
  [
    "EWAC分析：6に切替",
    "Phân tích EWAC: chuyển sang ô 6"
  ],
  [
    "離脱解除：このターン全ダメージ無効。EWACを永久解除",
    "Thoát ly khẩn cấp: vô hiệu mọi sát thương trong lượt này. Hủy EWAC vĩnh viễn."
  ],
  [
    "捕捉・援護射撃は3回使用済み",
    "Đã dùng hết 3 lần bắt mục tiêu và bắn yểm trợ"
  ],
  [
    "捕捉・援護射撃は1ターン1度まで",
    "Bắt mục tiêu và bắn yểm trợ: tối đa 1 lần mỗi lượt"
  ],
  [
    "捕捉・援護射撃を予約した。3ターン後に発動",
    "Đã lên lịch bắn yểm trợ. Kích hoạt sau 3 lượt."
  ],
  [
    "強襲：回避-2、行動権+1",
    "Đột kích: né -2, +1 lượt hành động"
  ],
  [
    "リミッター反動終了",
    "Phản lực gỡ giới hạn kết thúc"
  ],
  [
    "リミッター解除終了：次の自機ターンは休み",
    "Gỡ giới hạn kết thúc: nghỉ lượt tiếp theo của mình"
  ],
  [
    "スターク換装終了：ジェガンD型に戻った",
    "Kết thúc trang bị Stark: trở về Jegan Type D"
  ],
  [
    "スタークリミッター反動：次の自機ターンは休み",
    "Phản lực gỡ giới hạn Stark: nghỉ lượt tiếp theo"
  ],
  [
    "エスコート換装終了：ジェガンD型に戻った",
    "Kết thúc trang bị Escort: trở về Jegan Type D"
  ],
  [
    "リミッター反動：このターン休み",
    "Phản lực gỡ giới hạn: nghỉ lượt này"
  ],
  [
    "撹乱：偶数ターン回避+1",
    "Gây nhiễu: lượt chẵn né +1"
  ],
  [
    "警戒：奇数ターン回避+1",
    "Cảnh giới: lượt lẻ né +1"
  ],
  [
    "スタークジェガン換装",
    "Trang bị Stark Jegan"
  ],
  [
    "スタークジェガンに換装した",
    "Đã đổi sang Stark Jegan"
  ],
  [
    "エスコートタイプ換装",
    "Trang bị Escort Type"
  ],
  [
    "エスコートタイプに換装した",
    "Đã đổi sang Escort Type"
  ],
  [
    "EWAC索敵：相手回避0",
    "Trinh sát EWAC: đối thủ né về 0"
  ],
  [
    "EWAC捕捉：対象取得失敗",
    "EWAC bắt mục tiêu: không tìm được mục tiêu"
  ],
  [
    "EWAC捕捉・艦艇援護射撃：相手回避が0ではないため不発",
    "EWAC bắn yểm trợ từ tàu: không phát động vì đối thủ vẫn còn lượt né"
  ],
  [
    "EWAC捕捉・艦艇援護射撃：攻撃開始",
    "EWAC bắn yểm trợ từ tàu: bắt đầu tấn công"
  ],
  [
    "反動中の強制行動を終了",
    "Đã kết thúc hành động cưỡng chế trong thời gian phản lực"
  ],
  [
    "ショートマシンガン フルヒット：相手回避0",
    "Súng máy ngắn: mọi đòn đánh trúng, đối thủ né về 0"
  ],
  [
    "アーマー：ダメージ-5",
    "Giáp: sát thương -5"
  ],
  [
    "突貫：予測を設定した",
    "Đột phá: đã đặt dự đoán"
  ],
  [
    "索敵予測を設定した",
    "Đã đặt dự đoán trinh sát"
  ],
  [
    "スターク装備解除：EWACへ換装",
    "Tháo trang bị Stark: đổi sang EWAC"
  ],
  [
    "スターク装備解除：ジェガンD型へ換装",
    "Tháo trang bị Stark: đổi sang Jegan Type D"
  ],
  [
    "エスコート装備解除：EWACへ換装",
    "Tháo trang bị Escort: đổi sang EWAC"
  ],
  [
    "エスコート装備解除：ジェガンD型へ換装",
    "Tháo trang bị Escort: đổi sang Jegan Type D"
  ],
  [
    "時限換装解除",
    "Đã kết thúc trang bị có thời hạn"
  ],
  [
    "加速2回以上で使用可能",
    "Có thể dùng khi đã cộng dồn Tăng tốc ít nhất 2 lần"
  ],
  [
    "ターン開始時のみ使用可能",
    "Chỉ dùng được đầu lượt"
  ],
  [
    "行動回数が足りない",
    "Không đủ lượt hành động"
  ],
  [
    "自動特性",
    "Đặc tính tự động"
  ],
  [
    "突撃：現在ターンの行動回数+1",
    "Lao tới: +1 lượt hành động trong lượt này"
  ],
  [
    "翻弄：行動回数-1、回避+1",
    "Đánh lạc hướng: hành động -1, né +1"
  ],
  [
    "シールドはもう使えない",
    "Đã hết số lần dùng khiên"
  ],
  [
    "シールドは既に展開中",
    "Khiên đang hoạt động"
  ],
  [
    "ヅダは加速を4回重ね掛けし、自爆した",
    "Zudah đã cộng dồn Tăng tốc 4 lần và tự nổ"
  ],
  [
    "叶えたい願い：パイロットHP200まで回復",
    "Điều ước: hồi HP phi công lên 200"
  ],
  [
    "パイロットHP0：キャリバーン撃墜",
    "HP phi công bằng 0: Calibarn bị hạ"
  ],
  [
    "エリクト：毎ターン パイロットHP半減",
    "Ericht: HP phi công giảm một nửa mỗi lượt"
  ],
  [
    "パーメットスコア：任意上昇可能",
    "Permet Score: có thể tự tăng"
  ],
  [
    "任意上昇：今ターン使用済み",
    "Tự tăng Score: đã dùng trong lượt này"
  ],
  [
    "水星の魔女：毎ターン全機体HP半減",
    "Phù thủy sao Thủy: HP mọi máy giảm một nửa mỗi lượt"
  ],
  [
    "撃墜済み",
    "Đã bị hạ"
  ],
  [
    "5ターン毎の使用権がない",
    "Chưa có quyền dùng theo chu kỳ 5 lượt"
  ],
  [
    "スコア3以上の自機攻撃時のみ",
    "Chỉ dùng khi máy mình đang tấn công và Score từ 3 trở lên"
  ],
  [
    "行動権またはパイロットHP不足",
    "Không đủ lượt hành động hoặc HP phi công"
  ],
  [
    "回避不足",
    "Không đủ lượt né"
  ],
  [
    "回避5が必要",
    "Cần 5 lượt né"
  ],
  [
    "極大データストーム：使用済み",
    "Data Storm cực đại: đã dùng hết"
  ],
  [
    "未解禁・使用済み・行動権不足",
    "Chưa mở khóa, đã dùng hoặc không đủ lượt hành động"
  ],
  [
    "自動効果または使用条件を満たさない",
    "Hiệu ứng tự động hoặc chưa đủ điều kiện"
  ],
  [
    "スコア上昇失敗",
    "Tăng Score thất bại"
  ],
  [
    "虹色の光：使用条件を満たしていない",
    "Ánh sáng cầu vồng: chưa đủ điều kiện"
  ],
  [
    "虹色の光：3ターン間2回行動",
    "Ánh sáng cầu vồng: hành động 2 lần mỗi lượt trong 3 lượt"
  ],
  [
    "極大データストーム：使用不可",
    "Data Storm cực đại: không thể dùng"
  ],
  [
    "水星の魔女：使用不可",
    "Phù thủy sao Thủy: không thể dùng"
  ],
  [
    "データストーム：展開不可",
    "Data Storm: không thể triển khai"
  ],
  [
    "精神混濁：消費するパイロットHP",
    "Rối loạn tinh thần: nhập HP phi công muốn tiêu hao"
  ],
  [
    "エリクト：消費パイロットHP",
    "Ericht: nhập HP phi công muốn tiêu hao"
  ],
  [
    "GUND-ビット連携：消費回避数",
    "Phối hợp GUND-Bit: nhập số lượt né muốn tiêu hao"
  ],
  [
    "水星の魔女：展開するデータストーム",
    "Phù thủy sao Thủy: chọn Data Storm"
  ],
  [
    "消費数または使用条件が不正",
    "Lượng tiêu hao hoặc điều kiện sử dụng không hợp lệ"
  ],
  [
    "行動権不足",
    "Không đủ lượt hành động"
  ],
  [
    "精神混濁：選択値または使用条件が不正",
    "Rối loạn tinh thần: giá trị chọn hoặc điều kiện không hợp lệ"
  ],
  [
    "覚悟：回復量データ未取得",
    "Quyết tâm: chưa lấy được dữ liệu hồi HP"
  ],
  [
    "HP100回復、回避+5",
    "Hồi 100 HP, né +5"
  ],
  [
    "命の代償：パイロットHP-10",
    "Cái giá của sinh mạng: HP phi công -10"
  ]
]);
const finalNames=[["ガンダムキャリバーン(パーメットスコア0)","Gundam Calibarn (Permet Score 0)"],["ガンダムキャリバーン(パーメットスコア1)","Gundam Calibarn (Permet Score 1)"],["ガンダムキャリバーン(パーメットスコア2)","Gundam Calibarn (Permet Score 2)"],["ガンダムキャリバーン(パーメットスコア3)","Gundam Calibarn (Permet Score 3)"],["ガンダムキャリバーン(パーメットスコア4)","Gundam Calibarn (Permet Score 4)"],["ガンダムキャリバーン(パーメットスコア5)","Gundam Calibarn (Permet Score 5)"],["ガンダムキャリバーン(パーメットスコア6)","Gundam Calibarn (Permet Score 6)"],["ガンダムキャリバーン(パーメットスコア7)","Gundam Calibarn (Permet Score 7)"],["ガンダムキャリバーン(パーメットスコア8)","Gundam Calibarn (Permet Score 8)"],["ガンダムキャリバーン(パーメットスコアX)","Gundam Calibarn (Permet Score X)"],["ガンダム・エアリアル(スコアシックス)","Gundam Aerial (Score Six)"],["ジェガンD型(エスコートタイプ装備型)","Jegan Type D (Escort Type)"],["ガンダム・バルバトス(第4形態)","Gundam Barbatos (Dạng 4)"],["ガンダム・バルバトス(第6形態)","Gundam Barbatos (Dạng 6)"],["ガンダム・バルバトス(決戦)","Gundam Barbatos (Quyết chiến)"],["ジェガンD型（EWAC装備）","Jegan Type D (trang bị EWAC)"],["ガンダム・バルバトス","Gundam Barbatos"],["ガンダム・エアリアル","Gundam Aerial"],["ガンダムキャリバーン","Gundam Calibarn"],["スタークジェガン","Stark Jegan"],["ジェガンD型","Jegan Type D"],["ヅダ","Zudah"]];
export function finalNameVi(s){for(const [ja,vi] of finalNames)s=s.split(ja).join(vi);return s;}
export function finalUnitVi(s,translate){
 const k=finalNorm(s);if(finalEntries.has(k))return finalEntries.get(k);
 let m;
 if((m=k.match(/^居合待ち:(\d+)$/)))return "Iai đang chờ: "+m[1];
 if((m=k.match(/^追加装甲:(\d+\/3)$/)))return "Giáp bổ sung: "+m[1];
 if((m=k.match(/^阿頼耶識軌道：HP(\d+)消費、回避\+2$/)))return "Alaya-Vijnana: tiêu hao "+m[1]+" HP, né +2";
 if((m=k.match(/^居合待機：相手攻撃を捕捉（(\d+)）$/)))return "Iai: đã bắt đòn đối thủ ("+m[1]+")";
 if((m=k.match(/^居合待ち状態：(\d+)$/)))return "Iai đang chờ: "+m[1];
 if((m=k.match(/^居合反撃 (\d+)回$/)))return "Iai phản công "+m[1]+" lần";
 if((m=k.match(/^ナノラミネート追加装甲：攻撃ターン無効（残り(\d+)）$/)))return "Giáp Nanolaminate bổ sung: vô hiệu tấn công trong lượt (còn "+m[1]+")";
 if((m=k.match(/^(コンポジット残り|意思蓄積|ガンビット連携):(\d+\/\d+)$/)))return ({"コンポジット残り":"Khiên tổng hợp còn","意思蓄積":"Tích lũy ý chí","ガンビット連携":"Phối hợp Gunbit"}[m[1]])+": "+m[2];
 if((m=k.match(/^スコアシックス:(\d+)ターン$/)))return "Score Six: "+m[1]+" lượt";
 if((m=k.match(/^ビットオン軽減:(\d+)$/)))return "Bit-on giảm sát thương: "+m[1];
 if((m=k.match(/^ビットオン・エアリアル：軽減\+5（合計(\d+)）$/)))return "Bit-on Aerial: giảm sát thương +5 (tổng "+m[1]+")";
 if((m=k.match(/^意思：回避倍加×(\d+)$/)))return "Ý chí: nhân đôi lượt né "+m[1]+" lần";
 if((m=k.match(/^ビットオン軽減：-(\d+)$/)))return "Bit-on giảm sát thương: -"+m[1];
 if((m=k.match(/^支給急造ハンドグレネード (\d+)ダメージ$/)))return "Lựu đạn cấp phát chế tạo gấp: "+m[1]+" sát thương";
 if((m=k.match(/^(\d+)ダメージ。射撃。使用する度に威力が5ずつ上昇する。$/)))return m[1]+" sát thương. Tầm xa. Mỗi lần dùng, sức mạnh tăng 5.";
 if((m=k.match(/^(リミッター解除|スターク換装|エスコート換装) 残り(\d+)ターン$/)))return ({"リミッター解除":"Gỡ giới hạn","スターク換装":"Trang bị Stark","エスコート換装":"Trang bị Escort"}[m[1]])+" còn "+m[2]+" lượt";
 if((m=k.match(/^(PLAYER [AB]) (突貫|スターク装備解除|索敵予測|エスコート装備解除)$/)))return m[1]+" – "+({"突貫":"Đột phá","スターク装備解除":"Tháo trang bị Stark","索敵予測":"Dự đoán trinh sát","エスコート装備解除":"Tháo trang bị Escort"}[m[2]]);
 if((m=k.match(/^スタークリミッター解除：行動権\+1、赤上限(\d+)、所持回避(\d+)$/)))return "Gỡ giới hạn Stark: +1 lượt hành động, giới hạn đỏ "+m[1]+", lượt né "+m[2];
 if((m=k.match(/^(.+) 突貫予測成功！相手回避0$/)))return finalNameVi(m[1])+" dự đoán đột phá thành công! Đối thủ né về 0";
 if((m=k.match(/^(.+) 索敵予測成功！HP100回復$/)))return finalNameVi(m[1])+" dự đoán trinh sát thành công! Hồi 100 HP";
 if((m=k.match(/^急襲：所持回避数(\d+)×10 = (\d+)ダメージ$/)))return "Tập kích: lượt né "+m[1]+" ×10 = "+m[2]+" sát thương";
 if((m=k.match(/^加速重ね掛け:(\d+\/4)$/)))return "Cộng dồn Tăng tốc: "+m[1];
 if((m=k.match(/^エンジンカット：行動回数を1に戻し、HP(\d+)回復$/)))return "Ngắt động cơ: đưa số lần hành động về 1, hồi "+m[1]+" HP";
 if((m=k.match(/^加速：行動数\+1、回避上限・現在回避倍加、HP60回復（(\d+\/4)）$/)))return "Tăng tốc: hành động +1, nhân đôi giới hạn và lượt né hiện có, hồi 60 HP ("+m[1]+")";
 if((m=k.match(/^パーメットスコア：([0-8X])$/)))return "Permet Score: "+m[1];
 if((m=k.match(/^パイロットHP：(\d+\/1000)$/)))return "HP phi công: "+m[1];
 if((m=k.match(/^命の代償：行動したターン終了時 HP-(\d+)$/)))return "Cái giá của sinh mạng: cuối lượt có hành động, HP phi công -"+m[1];
 if((m=k.match(/^1人じゃない：連続放棄 (\d+)ターン$/)))return "Không đơn độc: bỏ liên tiếp "+m[1]+" lượt";
 if((m=k.match(/^任意上昇：(\d+)ターン後（5の倍数の自分ターン）$/)))return "Tự tăng Score: sau "+m[1]+" lượt (lượt của mình là bội số của 5)";
 if((m=k.match(/^叶えたい願い：(使用済み|未使用)$/)))return "Điều ước: "+(m[1]==="使用済み"?"đã dùng":"chưa dùng");
 if((m=k.match(/^スコアX：(\d+)ターン目$/)))return "Score X: lượt "+m[1];
 if((m=k.match(/^虹色の光：残(\d+)ターン$/)))return "Ánh sáng cầu vồng: còn "+m[1]+" lượt";
 if((m=k.match(/^極大データストーム：残(\d+)回$/)))return "Data Storm cực đại: còn "+m[1]+" lần";
 if((m=k.match(/^(ファラクト|シュバルゼッテ)：(使用済み|使用可能|スコアX [36]ターン目解禁)$/)))return (m[1]==="ファラクト"?"Pharact":"Schwarzette")+": "+(m[2]==="使用済み"?"đã dùng":m[2]==="使用可能"?"có thể dùng":"mở khóa ở lượt "+m[2].match(/[36]/)[0]+" của Score X");
 if((m=k.match(/^(.+)：パーメットスコア上昇$/)))return finalNameVi(m[1])+": Permet Score tăng";
 if((m=k.match(/^極大データストーム：全機体1ターン行動停止（残り(\d+)回）$/)))return "Data Storm cực đại: dừng mọi máy 1 lượt (còn "+m[1]+" lần)";
 if((m=k.match(/^(ファラクト|シュバルゼッテ)データストーム展開：全機体([23])ターン行動停止( \/ 水星の魔女：HP半減開始)?$/)))return "Data Storm "+(m[1]==="ファラクト"?"Pharact":"Schwarzette")+": dừng mọi máy "+m[2]+" lượt"+(m[3]?" / Phù thủy sao Thủy: bắt đầu giảm một nửa HP":"");
 if((m=k.match(/^(エリクト|精神混濁|命の代償|1人じゃない)：パイロットHP([+-]\d+)$/)))return ({"エリクト":"Ericht","精神混濁":"Rối loạn tinh thần","命の代償":"Cái giá của sinh mạng","1人じゃない":"Không đơn độc"}[m[1]])+": HP phi công "+m[2];
 if((m=k.match(/^GUND-ビット連携：回避(\d+)消費$/)))return "Phối hợp GUND-Bit: tiêu hao "+m[1]+" lượt né";
 if((m=k.match(/^覚悟：パイロットHP\+(\d+)（スコア上昇不可）$/)))return "Quyết tâm: HP phi công +"+m[1]+" (không thể tăng Score)";
 if((m=k.match(/^覚悟：スコア上昇、パイロットHP\+(\d+)$/)))return "Quyết tâm: tăng Score, HP phi công +"+m[1];
 if(typeof translate==="function"&&k.includes(" / ")){const a=k.split(" / ");const b=a.map(x=>translate(x));if(b.some((x,i)=>x!==a[i]))return b.join(" / ");}
 return null;
}
