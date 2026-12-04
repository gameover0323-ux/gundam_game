// Display-only title translations. IDs, unlock conditions and equipped order are unchanged.
// Source: js_player_titles.js @ 204bede085aaea0c6868d5fba35bc49451bc95fd
import { TITLE_NAME_MAP } from "./js_player_titles.js";
import { getDisplayLanguage, tr } from "./js_i18n_battle.js";

const vietnameseTitles = new Map([
  [
    "initial_civilian",
    "Dân thường"
  ],
  [
    "particle_no",
    "của"
  ],
  [
    "particle_ha",
    "là"
  ],
  [
    "particle_mo",
    "cũng"
  ],
  [
    "particle_ga",
    "mà"
  ],
  [
    "particle_de",
    "bằng"
  ],
  [
    "particle_ni",
    "đến"
  ],
  [
    "particle_dot",
    "·"
  ],
  [
    "particle_comma",
    ","
  ],
  [
    "particle_period",
    "."
  ],
  [
    "beta_test",
    "Thử nghiệm beta"
  ],
  [
    "beta_symbol",
    "β"
  ],
  [
    "beta_senpai",
    "Tiền bối"
  ],
  [
    "gundam_mc_001",
    "Liên bang"
  ],
  [
    "gundam_mc_005",
    "Trắng"
  ],
  [
    "gundam_mc_010",
    "Sao băng"
  ],
  [
    "gundam_mc_015",
    "Ác quỷ trắng"
  ],
  [
    "gundam_mc_020",
    "Đáng sợ"
  ],
  [
    "gundam_mc_025",
    "Đọc tình huống"
  ],
  [
    "gundam_mc_030",
    "Newtype"
  ],
  [
    "gundam_mc_035",
    "Đời đầu"
  ],
  [
    "gundam_mc_040",
    "Nguyên bản"
  ],
  [
    "gundam_mc_045",
    "Bi thương"
  ],
  [
    "gundam_mc_050",
    "Magnet Coating"
  ],
  [
    "create_gundam_liberal_001",
    "Liberal"
  ],
  [
    "create_gundam_liberal_005",
    "Create"
  ],
  [
    "create_gundam_liberal_010",
    "Sáng tạo"
  ],
  [
    "create_gundam_liberal_015",
    "Chơi chuyên sâu"
  ],
  [
    "create_gundam_liberal_020",
    "Của riêng mình"
  ],
  [
    "create_gundam_liberal_025",
    "Độc bản"
  ],
  [
    "create_gundam_liberal_030",
    "Gu thẩm mỹ"
  ],
  [
    "create_gundam_liberal_035",
    "Tự hào"
  ],
  [
    "create_gundam_liberal_040",
    "Cốt truyện"
  ],
  [
    "create_gundam_liberal_045",
    "Create Gundam Liberal"
  ],
  [
    "create_gundam_liberal_050",
    "Mochi"
  ],
  [
    "cpu_gundam_mc_001",
    "Trắng"
  ],
  [
    "cpu_gundam_mc_005",
    "Ác quỷ"
  ],
  [
    "cpu_gundam_mc_010",
    "Tàn bạo"
  ],
  [
    "cpu_gundam_mc_015",
    "Tóc xoăn"
  ],
  [
    "cpu_gundam_mc_020",
    "Amuro"
  ],
  [
    "cpu_gundam_mc_025",
    "Đời cũ"
  ],
  [
    "cpu_gundam_mc_030",
    "Chiến binh"
  ],
  [
    "cpu_gundam_mc_035",
    "Chiến sĩ cơ động"
  ],
  [
    "cpu_gundam_mc_040",
    "Gundam"
  ],
  [
    "cpu_gundam_mc_045",
    "Bùng cháy lên"
  ],
  [
    "cpu_gundam_mc_050",
    "Mãi mãi"
  ],
  [
    "z_gundam_001",
    "Xung phong"
  ],
  [
    "z_gundam_005",
    "Hành tinh nước"
  ],
  [
    "z_gundam_010",
    "Tình yêu"
  ],
  [
    "z_gundam_015",
    "Gửi trọn"
  ],
  [
    "z_gundam_020",
    "Rối loạn"
  ],
  [
    "z_gundam_025",
    "Bio"
  ],
  [
    "z_gundam_030",
    "Sensor"
  ],
  [
    "z_gundam_035",
    "Suy sụp tinh thần"
  ],
  [
    "z_gundam_040",
    "Vù một cái"
  ],
  [
    "z_gundam_045",
    "Nó phát sáng mà"
  ],
  [
    "z_gundam_050",
    "Z"
  ],
  [
    "cpu_z_gundam_001",
    "Hyper"
  ],
  [
    "cpu_z_gundam_005",
    "Hơn nữa"
  ],
  [
    "cpu_z_gundam_010",
    "Anh MP kia"
  ],
  [
    "cpu_z_gundam_015",
    "Cho ngươi biết tay"
  ],
  [
    "cpu_z_gundam_020",
    "Waverider"
  ],
  [
    "cpu_z_gundam_025",
    "Kamille"
  ],
  [
    "cpu_z_gundam_030",
    "Nếu không ra mặt"
  ],
  [
    "cpu_z_gundam_035",
    "Đã không bị bắn"
  ],
  [
    "cpu_z_gundam_040",
    "Zeta"
  ],
  [
    "cpu_z_gundam_045",
    "Kem dưa hấu"
  ],
  [
    "cpu_z_gundam_050",
    "Có gì sai chứ"
  ],
  [
    "shining_gundam_001",
    "Yêu thích"
  ],
  [
    "shining_gundam_005",
    "Lãng mạn"
  ],
  [
    "shining_gundam_010",
    "Cơn giận"
  ],
  [
    "shining_gundam_015",
    "Super Mode"
  ],
  [
    "shining_gundam_020",
    "Ta"
  ],
  [
    "shining_gundam_025",
    "Bàn tay này"
  ],
  [
    "shining_gundam_030",
    "Đỏ rực"
  ],
  [
    "shining_gundam_035",
    "Bùng cháy"
  ],
  [
    "shining_gundam_040",
    "Ngươi"
  ],
  [
    "shining_gundam_045",
    "Hãy đánh bại"
  ],
  [
    "shining_gundam_050",
    "Tỏa sáng và gào thét"
  ],
  [
    "cpu_shining_gundam_001",
    "Thần tượng"
  ],
  [
    "cpu_shining_gundam_005",
    "Finger"
  ],
  [
    "cpu_shining_gundam_010",
    "Một giọt nước"
  ],
  [
    "cpu_shining_gundam_015",
    "Tâm như nước lặng"
  ],
  [
    "cpu_shining_gundam_020",
    "Domon"
  ],
  [
    "cpu_shining_gundam_025",
    "Chiến đấu"
  ],
  [
    "cpu_shining_gundam_030",
    "Điều thứ nhất"
  ],
  [
    "cpu_shining_gundam_035",
    "Shining"
  ],
  [
    "cpu_shining_gundam_040",
    "Phần đầu"
  ],
  [
    "cpu_shining_gundam_045",
    "Kẻ bị phá hủy"
  ],
  [
    "cpu_shining_gundam_050",
    "Bị loại!"
  ],
  [
    "unicorn_gundam_001",
    "Quả nhiên lợi hại"
  ],
  [
    "unicorn_gundam_005",
    "Cỗ máy"
  ],
  [
    "unicorn_gundam_010",
    "Kỳ lân"
  ],
  [
    "unicorn_gundam_015",
    "Linh thú"
  ],
  [
    "unicorn_gundam_020",
    "UC"
  ],
  [
    "unicorn_gundam_025",
    "Unicorn"
  ],
  [
    "unicorn_gundam_030",
    "Destroy"
  ],
  [
    "unicorn_gundam_035",
    "Beam Magnum"
  ],
  [
    "unicorn_gundam_040",
    "Thức tỉnh"
  ],
  [
    "unicorn_gundam_045",
    "NT-D"
  ],
  [
    "unicorn_gundam_050",
    "Tôi đã cố hết sức rồi"
  ],
  [
    "cpu_unicorn_gundam_001",
    "Tonfa"
  ],
  [
    "cpu_unicorn_gundam_005",
    "Hết sức"
  ],
  [
    "cpu_unicorn_gundam_010",
    "Kết quả là"
  ],
  [
    "cpu_unicorn_gundam_015",
    "Thành ra thế này"
  ],
  [
    "cpu_unicorn_gundam_020",
    "Banagher"
  ],
  [
    "cpu_unicorn_gundam_025",
    "Hãy trả lời tôi"
  ],
  [
    "cpu_unicorn_gundam_030",
    "Tôi sẽ làm"
  ],
  [
    "cpu_unicorn_gundam_035",
    "Ra ngoài mau!"
  ],
  [
    "cpu_unicorn_gundam_040",
    "Chiếc hộp Laplace"
  ],
  [
    "cpu_unicorn_gundam_045",
    "Ánh sáng tâm hồn"
  ],
  [
    "cpu_unicorn_gundam_050",
    "Unicornnnn!"
  ],
  [
    "wing_gundam_zero_001",
    "Cánh"
  ],
  [
    "wing_gundam_zero_005",
    "Neo Bird"
  ],
  [
    "wing_gundam_zero_010",
    "Hệ thống"
  ],
  [
    "wing_gundam_zero_015",
    "Rolling"
  ],
  [
    "wing_gundam_zero_020",
    "Mất kiểm soát"
  ],
  [
    "wing_gundam_zero_025",
    "Buster Rifle"
  ],
  [
    "wing_gundam_zero_030",
    "Wing"
  ],
  [
    "wing_gundam_zero_035",
    "Hãy trả lời tôi"
  ],
  [
    "wing_gundam_zero_040",
    "Dẫn đường"
  ],
  [
    "wing_gundam_zero_045",
    "Zero"
  ],
  [
    "wing_gundam_zero_050",
    "Tuổi dậy thì"
  ],
  [
    "cpu_wing_gundam_zero_001",
    "Đôi cánh thiếu niên"
  ],
  [
    "cpu_wing_gundam_zero_005",
    "(Đùng)"
  ],
  [
    "cpu_wing_gundam_zero_010",
    "(Xoẹt)"
  ],
  [
    "cpu_wing_gundam_zero_015",
    "Còn tiếp"
  ],
  [
    "cpu_wing_gundam_zero_020",
    "Heero"
  ],
  [
    "cpu_wing_gundam_zero_025",
    "Mục tiêu"
  ],
  [
    "cpu_wing_gundam_zero_030",
    "W"
  ],
  [
    "cpu_wing_gundam_zero_035",
    "Twin"
  ],
  [
    "cpu_wing_gundam_zero_040",
    "Đã giết"
  ],
  [
    "cpu_wing_gundam_zero_045",
    "Sẽ giết"
  ],
  [
    "cpu_wing_gundam_zero_050",
    "Tân cơ động chiến ký"
  ],
  [
    "v2_gundam_001",
    "Hiệu năng tối cao"
  ],
  [
    "v2_gundam_005",
    "Áp chế"
  ],
  [
    "v2_gundam_010",
    "Vô lý quá!"
  ],
  [
    "v2_gundam_015",
    "Hãy lên trời"
  ],
  [
    "v2_gundam_020",
    "Đôi cánh ánh sáng"
  ],
  [
    "v2_gundam_025",
    "Uso"
  ],
  [
    "v2_gundam_030",
    "V2"
  ],
  [
    "v2_gundam_035",
    "Trang bị Cannon"
  ],
  [
    "v2_gundam_040",
    "Assault"
  ],
  [
    "v2_gundam_045",
    "Buster"
  ],
  [
    "v2_gundam_050",
    "V2 Assault Buster"
  ],
  [
    "cpu_v2_gundam_001",
    "Máy hiệu năng cao"
  ],
  [
    "cpu_v2_gundam_005",
    "Thật vô lý"
  ],
  [
    "cpu_v2_gundam_010",
    "Chị Katejina"
  ],
  [
    "cpu_v2_gundam_015",
    "League Militaire"
  ],
  [
    "cpu_v2_gundam_020",
    "Cấp chiến lược"
  ],
  [
    "cpu_v2_gundam_025",
    "Mega Beam Shield"
  ],
  [
    "cpu_v2_gundam_030",
    "Đặc biệt"
  ],
  [
    "cpu_v2_gundam_035",
    "Vô tận"
  ],
  [
    "cpu_v2_gundam_040",
    "Phòng thủ"
  ],
  [
    "cpu_v2_gundam_045",
    "Tiến lên! Tiến lên! Của chúng ta"
  ],
  [
    "cpu_v2_gundam_050",
    "Không đời nào chết!"
  ],
  [
    "strike_gundam_001",
    "Giáp PS"
  ],
  [
    "strike_gundam_005",
    "Aile"
  ],
  [
    "strike_gundam_010",
    "Sword"
  ],
  [
    "strike_gundam_015",
    "Launcher"
  ],
  [
    "strike_gundam_020",
    "S.E.E.D."
  ],
  [
    "strike_gundam_025",
    "Coordinator"
  ],
  [
    "strike_gundam_030",
    "OS"
  ],
  [
    "strike_gundam_035",
    "Phi chiến đấu"
  ],
  [
    "strike_gundam_040",
    "Hèn hạ!"
  ],
  [
    "strike_gundam_045",
    "Quá vô lý"
  ],
  [
    "strike_gundam_050",
    "Strike"
  ],
  [
    "cpu_strike_gundam_001",
    "Dao"
  ],
  [
    "cpu_strike_gundam_005",
    "Cú đá"
  ],
  [
    "cpu_strike_gundam_010",
    "Kira"
  ],
  [
    "cpu_strike_gundam_015",
    "Agni"
  ],
  [
    "cpu_strike_gundam_020",
    "Nhát chém Nicol"
  ],
  [
    "cpu_strike_gundam_025",
    "Phase Shift"
  ],
  [
    "cpu_strike_gundam_030",
    "Down"
  ],
  [
    "cpu_strike_gundam_035",
    "Kira & Cagalli"
  ],
  [
    "cpu_strike_gundam_040",
    "Tôi"
  ],
  [
    "cpu_strike_gundam_045",
    "Striker"
  ],
  [
    "cpu_strike_gundam_050",
    "Thôi đi mà"
  ],
  [
    "freedom_gundam_001",
    "Tự do"
  ],
  [
    "freedom_gundam_005",
    "Hạ xuống từ trời"
  ],
  [
    "freedom_gundam_010",
    "Lacerta"
  ],
  [
    "freedom_gundam_015",
    "Lupus"
  ],
  [
    "freedom_gundam_020",
    "Xiphias"
  ],
  [
    "freedom_gundam_025",
    "Balaena"
  ],
  [
    "freedom_gundam_030",
    "HiMAT"
  ],
  [
    "freedom_gundam_035",
    "Full Burst"
  ],
  [
    "freedom_gundam_040",
    "Freedom"
  ],
  [
    "freedom_gundam_045",
    "Có một thế giới tôi muốn bảo vệ"
  ],
  [
    "freedom_gundam_050",
    "Super Coordinator"
  ],
  [
    "cpu_freedom_gundam_001",
    "Kẻ sát nhân"
  ],
  [
    "cpu_freedom_gundam_005",
    "Hibiki"
  ],
  [
    "cpu_freedom_gundam_010",
    "Không muốn bắn"
  ],
  [
    "cpu_freedom_gundam_015",
    "Đừng bắt tôi bắn"
  ],
  [
    "cpu_freedom_gundam_020",
    "Không sát sinh"
  ],
  [
    "cpu_freedom_gundam_025",
    "N-Jammer Canceller"
  ],
  [
    "cpu_freedom_gundam_030",
    "Ambidextrous"
  ],
  [
    "cpu_freedom_gundam_035",
    "Halberd"
  ],
  [
    "cpu_freedom_gundam_040",
    "Barrel Roll"
  ],
  [
    "cpu_freedom_gundam_045",
    "Orb"
  ],
  [
    "cpu_freedom_gundam_050",
    "Trúng đi nào!"
  ],
  [
    "exia_001",
    "Kiếm"
  ],
  [
    "exia_005",
    "Thiên thần"
  ],
  [
    "exia_010",
    "Can thiệp vũ trang"
  ],
  [
    "exia_015",
    "Ngươi cũng"
  ],
  [
    "exia_020",
    "Chúng ta là"
  ],
  [
    "exia_025",
    "GN"
  ],
  [
    "exia_030",
    "Seven Sword"
  ],
  [
    "exia_035",
    "Exia"
  ],
  [
    "exia_040",
    "Avalanche"
  ],
  [
    "exia_045",
    "TRANS-AM"
  ],
  [
    "exia_050",
    "Tôi là Gundam"
  ],
  [
    "cpu_exia_001",
    "Thiếu niên"
  ],
  [
    "cpu_exia_005",
    "Meister"
  ],
  [
    "cpu_exia_010",
    "Tuyết lở"
  ],
  [
    "cpu_exia_015",
    "Repair"
  ],
  [
    "cpu_exia_020",
    "Gun!"
  ],
  [
    "cpu_exia_025",
    "Daaam!"
  ],
  [
    "cpu_exia_030",
    "Celestial Being"
  ],
  [
    "cpu_exia_035",
    "Setsuna"
  ],
  [
    "cpu_exia_040",
    "Soran"
  ],
  [
    "cpu_exia_045",
    "Nhóc Krugis"
  ],
  [
    "cpu_exia_050",
    "Quét sạch"
  ],
  [
    "g_self_001",
    "G của sức sống"
  ],
  [
    "g_self_005",
    "Khí quyển"
  ],
  [
    "g_self_010",
    "Pack"
  ],
  [
    "g_self_015",
    "Dùng trong vũ trụ"
  ],
  [
    "g_self_020",
    "SU-Cord!"
  ],
  [
    "g_self_025",
    "High Torque"
  ],
  [
    "g_self_030",
    "Rayhunton"
  ],
  [
    "g_self_035",
    "Reflector"
  ],
  [
    "g_self_040",
    "Capital Guard"
  ],
  [
    "g_self_045",
    "Tricky"
  ],
  [
    "g_self_050",
    "Cảm ơn nhé!"
  ],
  [
    "cpu_g_self_001",
    "Assault"
  ],
  [
    "cpu_g_self_005",
    "Cái gì cơ!"
  ],
  [
    "cpu_g_self_010",
    "Perfect"
  ],
  [
    "cpu_g_self_015",
    "Vòng quanh Trái Đất"
  ],
  [
    "cpu_g_self_020",
    "Làm thôi nào!"
  ],
  [
    "cpu_g_self_025",
    "Không hiểu sao!"
  ],
  [
    "cpu_g_self_030",
    "Bellri"
  ],
  [
    "cpu_g_self_035",
    "G"
  ],
  [
    "cpu_g_self_040",
    "Reconguista"
  ],
  [
    "cpu_g_self_045",
    "G-Self"
  ],
  [
    "cpu_g_self_050",
    "G là G của khởi đầu"
  ],
  [
    "barbatos_001",
    "Chùy"
  ],
  [
    "barbatos_005",
    "Cờ lê"
  ],
  [
    "barbatos_010",
    "Alaya-Vijnana"
  ],
  [
    "barbatos_015",
    "Tekkadan"
  ],
  [
    "barbatos_020",
    "Giáp Nanolaminate"
  ],
  [
    "barbatos_025",
    "Barbatos"
  ],
  [
    "barbatos_030",
    "Dạng 4"
  ],
  [
    "barbatos_035",
    "Dạng 6"
  ],
  [
    "barbatos_040",
    "Thái đao"
  ],
  [
    "barbatos_045",
    "Sắt và máu"
  ],
  [
    "barbatos_050",
    "Orphans"
  ],
  [
    "cpu_barbatos_001",
    "Lính thiếu niên"
  ],
  [
    "cpu_barbatos_005",
    "Nổi loạn"
  ],
  [
    "cpu_barbatos_010",
    "Calamity War"
  ],
  [
    "cpu_barbatos_015",
    "Mikazuki"
  ],
  [
    "cpu_barbatos_020",
    "CGS"
  ],
  [
    "cpu_barbatos_025",
    "Đội 3"
  ],
  [
    "cpu_barbatos_030",
    "Kudelia"
  ],
  [
    "cpu_barbatos_035",
    "Atra"
  ],
  [
    "cpu_barbatos_040",
    "Cho thêm nữa"
  ],
  [
    "cpu_barbatos_045",
    "Tiếp theo làm gì đây"
  ],
  [
    "cpu_barbatos_050",
    "Orga"
  ],
  [
    "aerial_001",
    "Ánh sáng hy vọng"
  ],
  [
    "aerial_005",
    "Hướng tới tương lai"
  ],
  [
    "aerial_010",
    "Lên máy"
  ],
  [
    "aerial_015",
    "Yên tâm"
  ],
  [
    "aerial_020",
    "Chuyển động"
  ],
  [
    "aerial_025",
    "An toàn"
  ],
  [
    "aerial_030",
    "Có thể bay"
  ],
  [
    "aerial_035",
    "Có thể nhảy múa"
  ],
  [
    "aerial_040",
    "Aerial"
  ],
  [
    "aerial_045",
    "Holder"
  ],
  [
    "aerial_050",
    "Ericht"
  ],
  [
    "cpu_aerial_001",
    "Phúc lành"
  ],
  [
    "cpu_aerial_005",
    "Gia đình"
  ],
  [
    "cpu_aerial_010",
    "Cô con gái đáng tự hào"
  ],
  [
    "cpu_aerial_015",
    "Lùi lại được một"
  ],
  [
    "cpu_aerial_020",
    "Tiến lên được hai"
  ],
  [
    "cpu_aerial_025",
    "Escutcheon"
  ],
  [
    "cpu_aerial_030",
    "Suletta"
  ],
  [
    "cpu_aerial_035",
    "Miorine"
  ],
  [
    "cpu_aerial_040",
    "Mercury"
  ],
  [
    "cpu_aerial_045",
    "Sao Thủy"
  ],
  [
    "cpu_aerial_050",
    "Phù thủy"
  ],
  [
    "jegan_d_type_001",
    "Máy sản xuất hàng loạt"
  ],
  [
    "jegan_d_type_005",
    "Jegan"
  ],
  [
    "jegan_d_type_010",
    "Stark"
  ],
  [
    "jegan_d_type_015",
    "EWAC"
  ],
  [
    "jegan_d_type_020",
    "Escort"
  ],
  [
    "jegan_d_type_025",
    "Át chủ bài"
  ],
  [
    "jegan_d_type_030",
    "Vai bị hạ"
  ],
  [
    "jegan_d_type_035",
    "Làm là được"
  ],
  [
    "jegan_d_type_040",
    "Người nỗ lực"
  ],
  [
    "jegan_d_type_045",
    "Type D"
  ],
  [
    "jegan_d_type_050",
    "Trang bị"
  ],
  [
    "cpu_jegan_d_type_001",
    "Phức tạp"
  ],
  [
    "cpu_jegan_d_type_005",
    "Bắn yểm trợ"
  ],
  [
    "cpu_jegan_d_type_010",
    "Trinh sát"
  ],
  [
    "cpu_jegan_d_type_015",
    "Vô danh"
  ],
  [
    "cpu_jegan_d_type_020",
    "Kính trọng"
  ],
  [
    "cpu_jegan_d_type_025",
    "Bày tỏ"
  ],
  [
    "cpu_jegan_d_type_030",
    "Máy chuyên dụng"
  ],
  [
    "cpu_jegan_d_type_035",
    "Nhân vật phụ"
  ],
  [
    "cpu_jegan_d_type_040",
    "Tài giỏi"
  ],
  [
    "cpu_jegan_d_type_045",
    "Thực lực"
  ],
  [
    "cpu_jegan_d_type_050",
    "Tiệm game"
  ],
  [
    "calibarn_001",
    "Cỗ máy trắng"
  ],
  [
    "calibarn_005",
    "Quyết tâm"
  ],
  [
    "calibarn_010",
    "Cái giá của sinh mạng"
  ],
  [
    "calibarn_015",
    "Không đơn độc"
  ],
  [
    "calibarn_020",
    "Data Storm"
  ],
  [
    "calibarn_025",
    "Chổi"
  ],
  [
    "calibarn_030",
    "Calibarn"
  ],
  [
    "calibarn_035",
    "Điều ước muốn thực hiện"
  ],
  [
    "calibarn_040",
    "Ánh sáng cầu vồng"
  ],
  [
    "calibarn_045",
    "Permet Score X"
  ],
  [
    "calibarn_050",
    "Phù thủy trắng"
  ],
  [
    "cpu_calibarn_001",
    "Phong ấn"
  ],
  [
    "cpu_calibarn_005",
    "Cấm kỵ"
  ],
  [
    "cpu_calibarn_010",
    "Lời nguyền"
  ],
  [
    "cpu_calibarn_015",
    "GUND"
  ],
  [
    "cpu_calibarn_020",
    "Vượt qua"
  ],
  [
    "cpu_calibarn_025",
    "Tôi về rồi"
  ],
  [
    "cpu_calibarn_030",
    "Mừng trở về"
  ],
  [
    "cpu_calibarn_035",
    "Quiet Zero"
  ],
  [
    "cpu_calibarn_040",
    "Schwarzette"
  ],
  [
    "cpu_calibarn_045",
    "Khả năng"
  ],
  [
    "cpu_calibarn_050",
    "Trọn vẹn phúc lành"
  ],
  [
    "zudah_001",
    "Máy thử nghiệm"
  ],
  [
    "zudah_005",
    "Tự nổ"
  ],
  [
    "zudah_010",
    "Nhanh lắm!"
  ],
  [
    "zudah_015",
    "Quá nhiệt"
  ],
  [
    "zudah_020",
    "Ngắt động cơ"
  ],
  [
    "zudah_025",
    "Công ty Zimmad"
  ],
  [
    "zudah_030",
    "Tiên phong"
  ],
  [
    "zudah_035",
    "Zudah"
  ],
  [
    "zudah_040",
    "Phát nổ ngoài ý muốn"
  ],
  [
    "zudah_045",
    "Cứu tôi với"
  ],
  [
    "zudah_050",
    "Thăng hai cấp"
  ],
  [
    "cpu_zudah_001",
    "Hàng lỗi"
  ],
  [
    "cpu_zudah_005",
    "An toàn"
  ],
  [
    "cpu_zudah_010",
    "Máy kiểm nghiệm"
  ],
  [
    "cpu_zudah_015",
    "Jean"
  ],
  [
    "cpu_zudah_020",
    "Luc"
  ],
  [
    "cpu_zudah_025",
    "Duval"
  ],
  [
    "cpu_zudah_030",
    "Tăng tốc"
  ],
  [
    "cpu_zudah_035",
    "Ghost Fighter"
  ],
  [
    "cpu_zudah_040",
    "Tan rã giữa không trung"
  ],
  [
    "cpu_zudah_045",
    "Động cơ Saturn"
  ],
  [
    "cpu_zudah_050",
    "MS IGLOO"
  ],
  [
    "cpu_zaku_ii_soldier_001",
    "Người mới"
  ],
  [
    "cpu_zaku_ii_soldier_005",
    "Nhà nghiên cứu"
  ],
  [
    "cpu_zaku_ii_soldier_010",
    "Luyện tập"
  ],
  [
    "cpu_zaku_ii_soldier_015",
    "Bầm dập"
  ],
  [
    "cpu_zaku_ii_soldier_020",
    "Tha cho tôi"
  ],
  [
    "cpu_zaku_ii_soldier_025",
    "Yếu"
  ],
  [
    "cpu_zaku_ii_soldier_030",
    "Một đòn hạ gục"
  ],
  [
    "cpu_zaku_ii_soldier_035",
    "Bao cát"
  ],
  [
    "cpu_zaku_ii_soldier_040",
    "Lính thường"
  ],
  [
    "cpu_zaku_ii_soldier_045",
    "Người tìm lỗi"
  ],
  [
    "cpu_zaku_ii_soldier_050",
    "Zaku II"
  ],
  [
    "cpu_gouf_001",
    "Trình độ trung cấp"
  ],
  [
    "cpu_gouf_005",
    "Đã quen dần"
  ],
  [
    "cpu_gouf_010",
    "Trình độ"
  ],
  [
    "cpu_gouf_015",
    "Thử thách đáng gờm"
  ],
  [
    "cpu_gouf_020",
    "Chơi chuyên sâu"
  ],
  [
    "cpu_gouf_025",
    "Đáng công sức"
  ],
  [
    "cpu_gouf_030",
    "Khác thường"
  ],
  [
    "cpu_gouf_035",
    "Gouf"
  ],
  [
    "cpu_gouf_040",
    "Binh nhì"
  ],
  [
    "cpu_gouf_045",
    "Heat Rod"
  ],
  [
    "cpu_gouf_050",
    "Roi"
  ],
  [
    "cpu_mobile_ginn_001",
    "Binh nhất"
  ],
  [
    "cpu_mobile_ginn_005",
    "Cao thủ"
  ],
  [
    "cpu_mobile_ginn_010",
    "Trình độ"
  ],
  [
    "cpu_mobile_ginn_015",
    "Liên kích"
  ],
  [
    "cpu_mobile_ginn_020",
    "GINN"
  ],
  [
    "cpu_mobile_ginn_025",
    "Trau dồi"
  ],
  [
    "cpu_mobile_ginn_030",
    "Người thách đấu"
  ],
  [
    "cpu_mobile_ginn_035",
    "Lính ZAFT"
  ],
  [
    "cpu_mobile_ginn_040",
    "Áo xanh"
  ],
  [
    "cpu_mobile_ginn_045",
    "Tù binh thì"
  ],
  [
    "cpu_mobile_ginn_050",
    "Không cần!"
  ],
  [
    "devil_gundam_001",
    "Devil"
  ],
  [
    "devil_gundam_005",
    "Ultimate"
  ],
  [
    "devil_gundam_010",
    "Tái sinh"
  ],
  [
    "devil_gundam_015",
    "Đảo Lantau"
  ],
  [
    "devil_gundam_020",
    "Cao nguyên Guiana"
  ],
  [
    "devil_gundam_025",
    "Dạng 1"
  ],
  [
    "devil_gundam_030",
    "Dạng cuối"
  ],
  [
    "devil_gundam_035",
    "Kyoji"
  ],
  [
    "devil_gundam_040",
    "Head"
  ],
  [
    "devil_gundam_045",
    "DG"
  ],
  [
    "devil_gundam_050",
    "Tế bào"
  ],
  [
    "extreme_gundam_001",
    "Extreme"
  ],
  [
    "extreme_gundam_005",
    "Carnage"
  ],
  [
    "extreme_gundam_010",
    "Tachyon"
  ],
  [
    "extreme_gundam_015",
    "Ignis"
  ],
  [
    "extreme_gundam_020",
    "Mystic"
  ],
  [
    "extreme_gundam_025",
    "Versus"
  ],
  [
    "extreme_gundam_030",
    "Bướm tuyệt vọng"
  ],
  [
    "extreme_gundam_035",
    "Hừm!"
  ],
  [
    "extreme_gundam_040",
    "EXVS"
  ],
  [
    "extreme_gundam_045",
    "VS"
  ],
  [
    "extreme_gundam_050",
    "EX"
  ],
  [
    "frost_brothers_001",
    "Frost"
  ],
  [
    "frost_brothers_005",
    "Virsago"
  ],
  [
    "frost_brothers_010",
    "Ashtaron"
  ],
  [
    "frost_brothers_015",
    "Ngựa yêu của tôi"
  ],
  [
    "frost_brothers_020",
    "Rất hung bạo"
  ],
  [
    "frost_brothers_025",
    "Anh hai"
  ],
  [
    "frost_brothers_030",
    "Olba ơi"
  ],
  [
    "frost_brothers_035",
    "Hermit Crab"
  ],
  [
    "frost_brothers_040",
    "Chest Break"
  ],
  [
    "frost_brothers_045",
    "Anh em"
  ],
  [
    "frost_brothers_050",
    "Cuộc chiến chúng ta khao khát"
  ]
]);

export function getDisplayTitleName(titleId, language = getDisplayLanguage()) {
  const original = Object.hasOwn(TITLE_NAME_MAP, titleId) ? TITLE_NAME_MAP[titleId] : titleId;
  return language === "vi" ? (vietnameseTitles.get(titleId) ?? original) : original;
}

export function formatDisplayTitles(titleIds) {
  return Array.isArray(titleIds) && titleIds.length
    ? titleIds.map(id => "[" + getDisplayTitleName(id) + "]").join("")
    : tr("称号なし");
}
