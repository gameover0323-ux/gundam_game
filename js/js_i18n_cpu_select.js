// Exact current CPU selection descriptions (display only).
const normalize = s => s.trim().replace(/\s+/g, " ");
const descriptions = new Map([
  [
    "難易度☆☆☆☆\nよく避け、よく撃ち、粘る、\nとても嫌らしい相手。\n必中や回避消滅などがあると\n相手にしやすい。\n最後のラストシューティングには\n注意すべし。",
    "Độ khó ☆☆☆☆\nKhó chịu vì né tốt, bắn tốt và rất dai sức. Đòn không thể né hoặc xóa lượt né sẽ giúp đối phó dễ hơn. Cẩn thận Last Shooting cuối trận."
  ],
  [
    "難易度☆☆☆\nバイオセンサーになるまでは注意すれば\nそこまで驚異ではない。\nしかし、バイオセンサーになった時は\n選択を間違えると一気にゲームオーバー\nになる可能性もある。",
    "Độ khó ☆☆☆\nTrước khi bật Bio Sensor, chỉ cần cẩn thận là không quá nguy hiểm. Khi Bio Sensor hoạt động, một lựa chọn sai có thể khiến bạn thua ngay."
  ],
  [
    "難易度☆☆☆\n非常に火力が高く、連撃性能が高い。\nスーパーモードになった時は強力な\n攻撃が来ても対処できるように\n備えておこう。\n明鏡止水になったら早めに潰さないと\n強力なトドメが来るぞ。",
    "Độ khó ☆☆☆\nHỏa lực và liên kích rất mạnh. Hãy chuẩn bị đối phó các đòn mạnh trong Super Mode. Khi đạt Meikyo Shisui, cần hạ gục sớm trước đòn kết liễu."
  ],
  [
    "難易度☆☆☆☆\nよく避け、よく当てる。\nしかし、ゼロシステム中はダメージが\n増加するので、回避ができない状態\nの時に畳かけよう。\nしかし油断すると極大のダメージを\n放ってくる。",
    "Độ khó ☆☆☆☆\nNé tốt, đánh trúng tốt. Trong ZERO System, sát thương nhận vào tăng; hãy dồn đòn khi đối thủ không thể né. Đừng chủ quan trước hỏa lực cực lớn."
  ],
  [
    "難易度☆☆☆☆☆\n容赦ない換装攻撃、隙のない技、\n最強性能のアサルトバスター。\nアサルト、バスター、キャノンは\n上手くやれば対処できるが、\n全装備は基本誰にも手に負えない。\n何とかやり過ごし、チャンスを探ろう",
    "Độ khó ☆☆☆☆☆\nĐổi trang bị tấn công liên tục, ít sơ hở, Assault Buster cực mạnh. Assault, Buster và Cannon có thể đối phó nếu chơi tốt, nhưng trang bị đầy đủ rất khó chế ngự. Hãy cố vượt qua và tìm cơ hội."
  ],
  [
    "難易度☆☆☆\n色々な形態にランダムで切り替えながら\n戦闘してくる。その時々の形態に\n合わせてよく対処すればそれほど\n難しい相手ではないはず。\nしかし、耐久も高く、よく粘る。",
    "Độ khó ☆☆☆\nĐổi ngẫu nhiên giữa các dạng. Nếu đối phó phù hợp với từng dạng thì không quá khó, nhưng rất bền bỉ."
  ],
  [
    "難易度☆☆☆☆\n覚醒中を凌げばそこまで苦労は\nしないかもしれないが、単発の\n攻撃が重く、かつ行動回数を\n増やしてくると厄介な相手。\n常に相手の回避を狩り取れるように\n攻撃を続けよう。",
    "Độ khó ☆☆☆☆\nNếu vượt qua giai đoạn thức tỉnh thì không quá khó, nhưng đòn đơn rất nặng và số lượt hành động tăng gây khó chịu. Hãy tiếp tục tấn công để bào lượt né."
  ],
  [
    "難易度☆☆☆\n大胆に攻めてくる機体。\nしかし、上手く崩せば打たれ弱く、\n競り勝つことさえ意識出来れば\n早期決着が狙えるかもしれない。\n守るとボコボコにされるだろう。",
    "Độ khó ☆☆☆\nTấn công táo bạo, nhưng dễ bị hạ nếu phá được thế trận. Có thể kết thúc sớm nếu chủ động thắng trong trao đổi đòn; chỉ phòng thủ sẽ rất bất lợi."
  ],
  [
    "難易度☆☆\n人が使わなければこんなもの\nみたいな強さをしている。\nしかし、換装時のステータスをよく\n知らないと、手痛い一撃が\nくるかもしれない。",
    "Độ khó ☆☆\nKhông mạnh như khi người chơi điều khiển. Tuy nhiên, nếu không biết chỉ số khi đổi trang bị, bạn có thể nhận một đòn rất đau."
  ],
  [
    "難易度☆☆☆☆\n回避が困難かつ、非常に火力が高い。\nデストロイモードの時に大量に攻撃をしかけないと、\n回避を保有している数だけ\n強力な攻撃を放ってくる。\n覚醒形態になった時は選択を\n間違わないように。",
    "Độ khó ☆☆☆☆\nKhó né và hỏa lực rất cao. Khi ở Destroy Mode, hãy tấn công nhiều để giảm lượt né; đối thủ có thể dùng số lượt né tích trữ để tung đòn mạnh. Cẩn thận khi thức tỉnh."
  ],
  [
    "難易度☆☆☆☆☆\n非常に強力な換装先のバリエーション、性能が\nじわじわと追い詰め、運が悪いと最強最悪の\n悪魔の機体、パーフェクトパックになってしまう。\nできる限り最速で倒しに行かなければ、\n絶望の最強形態に蹂躙されてしまう。\n何とかして会心などを活用して体力を削ろう。\n",
    "Độ khó ☆☆☆☆☆\nNhiều trang bị rất mạnh dần ép bạn vào thế khó. Nếu không may, Perfect Pack sẽ xuất hiện với sức mạnh khủng khiếp. Hãy hạ đối thủ sớm nhất có thể và tận dụng chí mạng để giảm HP."
  ],
  [
    "難易度☆☆☆\n勝手にHPが減っていくので、\n上手く立ち回ればダメージは\n優位にたてるはず。\nしかし、油断すると手痛い\n反撃を受けることになる。",
    "Độ khó ☆☆☆\nHP tự giảm nên nếu chơi tốt, bạn có thể chiếm ưu thế sát thương. Tuy nhiên, đừng chủ quan trước các đòn phản công mạnh."
  ],
  [
    "難易度☆☆☆☆\n非常に回避性能と無効化性能が高く、\n攻撃を通すのは一筋縄ではいかない。\nしかし、攻撃を通すことができれば\n瞬殺できる数値のため、回避がない時\n多くの手数を出せば勝ち目はある。\n火力も高いため注意。",
    "Độ khó ☆☆☆☆\nNé và vô hiệu hóa rất mạnh, khó xuyên thủng. Nếu tấn công được thì HP khá thấp; hãy tung nhiều đòn khi đối thủ hết lượt né. Cẩn thận hỏa lực cao."
  ],
  [
    "難易度☆☆☆☆\n序盤のうちに押し切りたい相手。\nスコアが高まると精神混濁による\n追撃と回復が厄介になる。\nスコアXでは強化ターンごと潰される。\n長期戦になる前に畳みかけよう。",
    "Độ khó ☆☆☆☆\nHãy dồn ép từ đầu trận. Khi Score tăng, các đòn tiếp và hồi HP nhờ trạng thái rối loạn tinh thần rất khó chịu. Score X có thể xóa cả lượt cường hóa. Đừng kéo dài trận đấu."
  ],
  [
    "難易度☆☆\n回避を扱って厄介な戦闘をしてくる\n機体。回避を上手く消費させれば\nそこまで性能の高い相手では無いが\n行動回数が増えている時は注意。\n運が良ければ勝手に自爆するかも？",
    "Độ khó ☆☆\nDùng lượt né để gây khó chịu. Nếu khiến đối thủ tiêu hao lượt né, hiệu năng không quá cao; cẩn thận khi số lượt hành động tăng. May mắn thì đối thủ có thể tự nổ."
  ],
  [
    "難易度☆\n論外級に弱いザコ。\nまずはこいつを相手にして、機体の\n性能を知ろう。\n真価を発揮する前に撃墜してしまう\n可能性も高い…。",
    "Độ khó ☆\nĐối thủ cực yếu. Hãy dùng để làm quen với hiệu năng máy của bạn. Có thể hạ nó trước khi kịp phát huy hết sức mạnh."
  ],
  [
    "難易度☆☆\n若干火力が高く、食らうと若干ムカつく\n技を放ってくるザコ。\nしかし真面目に戦えばそこまで強くは\n無いので、油断せずに立ち向かおう。",
    "Độ khó ☆☆\nHỏa lực nhỉnh hơn và có các đòn gây khó chịu khi trúng. Nếu chơi nghiêm túc thì không quá mạnh, nhưng đừng chủ quan."
  ],
  [
    "難易度☆☆☆\nいつ避けるか、いつ食らうかを判断\n出来なければやられる、そんな敵。\n相手はコーディネイターなので、\n油断せずに戦おう。\n慣れた人なら相手にならないだろう。",
    "Độ khó ☆☆☆\nNếu không biết khi nào nên né và khi nào nên nhận đòn, bạn sẽ thua. Đối thủ là Coordinator, hãy cẩn thận. Người chơi có kinh nghiệm sẽ không gặp nhiều khó khăn."
  ]
].map(([ja, vi]) => [normalize(ja), vi]));
export function cpuSelectVi(text) { return descriptions.get(normalize(text)) ?? null; }
