/* Cóc Nhảy i18n: vi / en. Choice in localStorage (cocNhay_lang).
   No navigator.language auto-detect. First visit (no saved lang) shows an English
   language picker; default UI is English until the player chooses. */
(function(){
  const KEY = 'cocNhay_lang';
  const I18N = {
    vi: {
  "gameTitle": "Cóc Nhảy",
  "docTitle": "Cóc Nhảy Thè Lưỡi 🐸",
  "h1Title": "🐸 Cóc Nhảy",
  "menuSub": "Nhảy qua lá sen – thè lưỡi đớp mồi!",
  "how1": "👆 <b>Giữ ngón tay</b> để lấy đà, <b>thả ra</b> để nhảy. Giữ càng lâu nhảy càng xa.",
  "how2": "👅 <b>Đang bay</b> thì <b>chạm vào con mồi</b> phía dưới để thè lưỡi đớp.",
  "how3": "🔥 Đớp liên tục để tăng <b>Combo</b> nhân điểm. Lưỡi trượt là mất combo.",
  "how4": "🐝 Tránh đớp <b>ong</b> (mất ❤️).",
  "how5": "🐊🐍🐟🐢 Dưới ao có <b>cá sấu, rắn nước, cá dữ, cá trê, rùa cắn</b> rình sẵn – rơi xuống là bị ăn thịt!",
  "yourName": "Tên của bạn",
  "playSolo": "Chơi một mình",
  "levelSelect": "🗺️ Chọn màn",
  "levelSelectLocked": "🔒 Chọn màn",
  "createRoom": "👥 Tạo phòng",
  "joinRoom": "🔑 Vào phòng",
  "mpHint": "Chơi chung tối đa 10 người, mỗi người một điện thoại.",
  "best": "Kỷ lục: {n}",
  "shop": "🛒 Cửa hàng",
  "immortalOn": "✨ Bất tử đang bật — hồi sinh không giới hạn và chọn màn tự do",
  "revivesCount": "🔄 {n} lượt hồi sinh",
  "shopRevivesHelp": "Dùng 1 lượt hồi sinh để chơi tiếp khi bị ăn thịt, hoặc xem quảng cáo (có giới hạn mỗi ngày).",
  "shopImmortalHelp": "Gói Bất tử: chết ở màn nào cũng được hồi sinh lại màn đó (không cần quảng cáo) và mở chọn màn 1–50.",
  "productRevive2": "Gói 2 lần hồi sinh",
  "productImmortal": "Mua đứt – bất tử",
  "immortalOwned": "Bất tử — đã sở hữu ✨",
  "restorePurchases": "Khôi phục mua hàng",
  "close": "Đóng",
  "shopLegal": "Mua hàng qua cửa hàng ứng dụng trên điện thoại. Gói hồi sinh dùng một lần (mua lại được). Bất tử mua một lần, gắn với tài khoản cửa hàng, khôi phục được trên máy khác bằng cùng tài khoản.",
  "shopLegalIos": "Mua hàng qua App Store. Gói hồi sinh dùng một lần (mua lại được). Bất tử mua một lần, gắn với tài khoản App Store, khôi phục được trên máy khác bằng cùng tài khoản.",
  "shopLegalAndroid": "Mua hàng qua cửa hàng Android. Gói hồi sinh dùng một lần (mua lại được). Bất tử mua một lần, gắn với tài khoản cửa hàng, khôi phục được trên máy khác bằng cùng tài khoản.",
  "levelsTitle": "🗺️ Chọn màn",
  "levelsSub": "Chọn cấp 1–50 để chơi ngay",
  "joinTitle": "🔑 Vào phòng",
  "joinSub": "Nhập mã phòng 4 ký tự mà bạn bè gửi cho bạn",
  "codePh": "VD: K7PA",
  "paste": "📋 Dán",
  "joinGo": "Vào",
  "back": "Quay lại",
  "lobbyTitle": "👥 Phòng chơi chung",
  "roomCode": "Mã phòng",
  "tapToCopy": "Chạm để sao chép",
  "tapCodeToCopy": "👆 Chạm vào mã để sao chép",
  "copyCode": "📋 Sao chép mã",
  "shareInvite": "🔗 Gửi link mời",
  "lobbyHint": "Gửi mã hoặc link cho bạn bè, họ bấm \"Vào phòng\" rồi nhập (hoặc dán) mã. Gửi xong quay lại game ngay và giữ màn hình này mở để bạn bè vào được nhé.",
  "hostReconnecting": "Đang kết nối lại phòng... (giữ màn hình này mở)",
  "connectingRetry": "Đang thử kết nối tới phòng {code} (lần {n})... chủ phòng cần đang mở game.",
  "startRace": "🏁 Bắt đầu đua!",
  "leaveRoom": "Rời phòng",
  "resultsTitle": "🏁 Kết quả cuộc đua",
  "resultsSub": "Xếp hạng theo điểm",
  "raceAgain": "🔁 Đua lại",
  "fallTitle": "Ùm! Rơi xuống ao 💦",
  "thisRun": "Lượt này: {score}  ·  Kỷ lục cao nhất: {best}",
  "newBest": "🏆 Kỷ lục mới!",
  "statPads": "Lá sen",
  "statBugs": "Mồi đớp",
  "statCombo": "Combo max",
  "revive": "Hồi sinh",
  "reviveLevel": "Hồi sinh màn {n}",
  "watchAdRevive": "Xem quảng cáo để hồi sinh",
  "watchAdReviveLeft": "Xem quảng cáo để hồi sinh (còn {n}/{max} hôm nay)",
  "adsOutToday": "Hết lượt xem quảng cáo hôm nay (còn 0/{max})",
  "useRevive": "Dùng 1 lượt hồi sinh (còn {n})",
  "shareRevive": "Chia sẻ để hồi sinh",
  "shareReviveLeft": "Chia sẻ để hồi sinh (còn {n}/{max})",
  "shareReviveUsed": "Đã dùng hết lượt chia sẻ hôm nay",
  "shareOutToday": "Hết lượt chia sẻ hôm nay (còn 0/{max})",
  "playAgain": "Chơi lại",
  "bestHigh": "Kỷ lục cao nhất: {n}",
  "hudBest": "Kỷ lục: {n}",
  "hudLevel": "⭐ Cấp {n}",
  "levelSoloOnly": "Chọn màn chỉ dùng khi chơi một mình.",
  "revivedAt": "Hồi sinh tại màn {n}! 🐸",
  "usedReviveGo": "Dùng 1 lượt hồi sinh — chơi tiếp! 🔄",
  "noRevives": "Không còn lượt hồi sinh. Mở cửa hàng để mua Gói 2 lần hồi sinh nhé!",
  "adsOutToast": "Hết lượt xem quảng cáo hôm nay rồi, mai quay lại nhé.",
  "adLoading": "Đang tải quảng cáo...",
  "keepGoing": "Chơi tiếp! 🐸",
  "adNotFinished": "Không xem hết quảng cáo, chưa chơi tiếp được.",
  "adLoadFail": "Không tải được quảng cáo, thử lại sau nhé.",
  "adFallbackRevive": "Quảng cáo chưa sẵn sàng, bạn được hồi sinh lần này.",
  "buyAppOnly": "Mua hàng chỉ có trong ứng dụng trên điện thoại.",
  "addedRevives": "Đã thêm {n} lượt hồi sinh! 🔄",
  "unlockedImmortal": "Đã mở Bất tử! Hồi sinh tại màn đang chơi và chọn màn tự do. ✨",
  "buyFail": "Không mua được. Thử lại hoặc bấm Khôi phục mua hàng.",
  "restoreAppOnly": "Khôi phục chỉ có trong ứng dụng trên điện thoại.",
  "restoredImmortal": "Đã khôi phục Bất tử! ✨",
  "noImmortalFound": "Không tìm thấy giao dịch Bất tử nào.",
  "restoreFail": "Không khôi phục được, thử lại sau nhé.",
  "shareOnce": "Hết lượt chia sẻ hôm nay rồi, mai quay lại nhé.",
  "shareOutToast": "Hết lượt chia sẻ hôm nay rồi, mai quay lại nhé.",
  "shareCopied": "Đã sao chép link — chơi tiếp! 🐸",
  "shareUnsupported": "Máy này không chia sẻ được.",
  "shareTitle": "Cóc Nhảy",
  "shareText": "Chơi Cóc Nhảy cùng mình nhé! 🐸",
  "shareDialog": "Chia sẻ Cóc Nhảy",
  "shareSheetFail": "Chưa mở được bảng chia sẻ.",
  "shareOk": "Chia sẻ thành công — chơi tiếp! 🐸",
  "shareFail": "Chưa chia sẻ được, thử lại nhé.",
  "adLabel": "Quảng cáo · Ad",
  "sponsorHouse": "Chỗ này dành cho quảng cáo của bạn – Liên hệ đặt quảng cáo",
  "dlLink": "⬇️ Tải game cho điện thoại & máy tính",
  "pauseTitle": "⏸ Tạm dừng",
  "resume": "▶️ Chơi tiếp",
  "goHome": "🏠 Về trang chủ",
  "soundOn": "🔊 Âm thanh: Bật",
  "soundOff": "🔇 Âm thanh: Tắt",
  "sponsorPopTitle": "Đặt quảng cáo tại đây",
  "sponsorSign": "Quảng cáo của bạn",
  "sponsorPhone": "Điện thoại / Zalo",
  "sponsorEmail": "Email",
  "defaultName": "Cóc",
  "nameLabel": "Tên người chơi",
  "frogTag": "Cóc {name}",
  "frogTagEmpty": "Cóc",
  "you": "Bạn",
  "youParen": " (bạn)",
  "hostRole": "👑 chủ phòng",
  "ptsSuffix": "đ",
  "jumpToast": "Nhảy! 🐸",
  "perfect": "Hoàn hảo! +{n}",
  "chain": "Liên hoàn x{n}! +{bonus}",
  "beeSting": "Á! Ong đốt 🐝",
  "comboLost": "Mất combo 😢",
  "help": "Cứu với!! 😱",
  "yum": "Ực... ngon! 😋",
  "chomp": "CHỘP!!",
  "errNet": "mạng yếu hoặc không vào được máy chủ ghép phòng",
  "errBrowser": "trình duyệt không hỗ trợ",
  "errUnknown": "không rõ",
  "mpLoadFail": "Không tải được phần chơi chung 😢",
  "creatingRoom": "Đang tạo phòng...",
  "waitingFriends": "Đang chờ bạn bè vào phòng...",
  "connError": "Lỗi kết nối: {err}",
  "joinedLobby": "{name} đã vào phòng 👋",
  "leftLobby": "{name} đã rời phòng",
  "needTwo": "Cần ít nhất 2 người mới đua được. Gửi mã phòng cho bạn bè nhé!",
  "code4": "Mã phòng gồm 4 ký tự nhé!",
  "connectingRoom": "Đang kết nối tới phòng {code}...",
  "joinFail": "Phòng {code} không trả lời. Có thể chủ phòng đang ở app khác (như Zalo) hoặc đã thoát game. Nhờ họ mở lại game rồi bấm Vào phòng thử lại nhé!",
  "roomNotFound": "Phòng {code} không còn mở (mã sai, hoặc chủ phòng đã thoát/đóng game). Kiểm tra lại mã hoặc nhờ chủ phòng tạo phòng mới nhé!",
  "joinedWait": "Đã vào phòng! Chờ chủ phòng bấm \"Bắt đầu đua\"...",
  "roomFull": "Phòng đã đủ {n} người rồi 😢",
  "roomRacing": "Phòng đang đua, đợi ván sau rồi vào lại nhé!",
  "lostHostSolo": "Mất kết nối với chủ phòng – bạn chơi tiếp một mình nhé!",
  "lostHost": "Mất kết nối với chủ phòng",
  "hostLeft": "Chủ phòng đã rời phòng.",
  "lostRoom": "Mất kết nối với phòng {code}.",
  "joinBlocked": "Không vào được phòng {code} (phòng có thể đã đủ {n} người hoặc đang đua).",
  "copyHint": "Nhấn giữ vào mã rồi chọn \"Sao chép\" nhé!",
  "copiedCode": "Đã sao chép mã {code}! 📋 Dán gửi bạn bè nhé",
  "inviteText": "Vào đua Cóc Nhảy với mình nhé! 🐸 Mã phòng: {code}",
  "inviteTitle": "Cóc Nhảy 🐸",
  "inviteSent": "Đã gửi link mời! 🔗",
  "inviteCopied": "Đã sao chép link mời! 🔗",
  "inviteCopiedPaste": "Đã sao chép link mời! 🔗 Dán gửi bạn bè nhé",
  "pastedCode": "Đã dán mã {code} ✔️ Bấm \"Vào\" nhé!",
  "pasteHint": "Nhấn giữ vào ô mã rồi chọn \"Dán\" nhé!",
  "invitedSub": "🎉 Bạn được mời vào phòng {code}! Nhập tên rồi bấm \"Vào\" nhé.",
  "codeFilled": "Mã phòng đã được điền sẵn ✔️",
  "slotsLeft": "⏳ {have}/{max} · còn {left} chỗ trống",
  "roomFullLine": "✅ Phòng đầy {max}/{max}",
  "waitingCount": "Đang chờ bạn bè vào phòng... ({have}/{max})",
  "readyStart": "{have}/{max} người đã sẵn sàng. Bấm \"Bắt đầu đua\"!",
  "spectateToast": "Bạn bị ăn rồi! Đang xem các bạn khác đua... 👀",
  "youFirst": "👑 Bạn cao điểm nhất!",
  "youRank": "Bạn xếp hạng {n}!",
  "waitRaceAgain": "Chờ chủ phòng bấm \"Đua lại\"...",
  "getReady": "Chuẩn bị đua! 🏁",
  "spectating": "👀 Đang xem các bạn khác đua...",
  "bannerLevel": "⬆️ CẤP {n}!",
  "tutRelease": "Thả tay ra để nhảy!",
  "tutHold": "Giữ để lấy đà 👆",
  "tutFly": "Đang bay: chạm vào con mồi để thè lưỡi 👅",
  "color_0": "xanh lá",
  "color_1": "cam",
  "color_2": "xanh dương",
  "color_3": "đỏ",
  "color_4": "vàng",
  "color_5": "xanh ngọc",
  "color_6": "nâu",
  "color_7": "hồng",
  "color_8": "chuối",
  "color_9": "xanh đá",
  "tip_2": "Lá sen bắt đầu nhấp nhô 〰",
  "tip_3": "Mồi bay nhanh hơn, nhiều ong hơn 🐝",
  "tip_4": "Lá sen trôi ngang ↔",
  "tip_5": "Lá nhỏ hơn, xa hơn!",
  "tip_6": "Thú dữ bơi nhanh hơn 🐊",
  "tip_7": "Ong khắp nơi! 🐝🐝",
  "tip_8": "Lá sen trôi nhanh hơn!",
  "tip_9": "Siêu khó! 🔥",
  "tip_10": "Huyền thoại ao sen! 👑",
  "tip_13": "Nhiều lá sen di chuyển hơn! 🌊",
  "tip_15": "Có đồng hồ đếm ngược ⏰ Nhảy kịp nhé!",
  "tip_18": "Lá trôi thẳng, lúc nhanh lúc chậm 🌀",
  "tip_20": "Có thú đứng trên lá! 🦀 Né ra nhé",
  "tip_24": "Cò canh trên lá, chờ nó mổ xong rồi nhảy 🦢",
  "tip_28": "Rắn cuộn nằm trên lá 🐍",
  "tip_30": "Lá chạy + đồng hồ + thú trên lá, cố lên! 🔥",
  "tip_35": "Đồng hồ ngắn dần ⏱️",
  "tip_40": "Cao thủ ao sen! Gần như không nghỉ được 💪",
  "tip_45": "Sắp tới đỉnh rồi! 👑",
  "tip_50": "CẤP TỐI ĐA! Chơi mãi tới khi rơi 🏆",
  "tip_harder": "Khó hơn nữa! 🔥",
  "tip_cycle_0": "Lá sen chạy nhanh hơn! 🌊",
  "tip_cycle_1": "Nhanh tay lên! ⏱️",
  "tip_cycle_2": "Khó hơn nữa! 🔥",
  "tip_cycle_3": "Cẩn thận từng bước nhé! 🐸",
  "crit_crab_title": "Bị cua kẹp đau điếng! 🦀",
  "crit_crab_sub": "Cua đỏ đứng trên lá sen kẹp trúng chân cóc",
  "crit_crab_snap": "KẸP!! 🦀",
  "crit_crab_lines": [
    "Cua kẹp cái chân, cóc nhảy dựng lên! 🦀😱",
    "Cua: \"Chân ếch này giòn ghê!\" 🦀😋",
    "Kẹp kẹp! Cua giữ chặt không buông! 🦀✂️"
  ],
  "crit_heron_title": "Bị cò mổ mất! 🦢",
  "crit_heron_sub": "Cò trắng đứng canh trên lá sen",
  "crit_heron_snap": "TÓP!! 🦢",
  "crit_heron_lines": [
    "Cò vươn cổ mổ một phát, gọn lỏn! 🦢🎯",
    "Cò: \"Ếch tươi giao tận nơi!\" 🦢😋",
    "Cò nuốt chửng, còn thò hai cái chân ngoe nguẩy! 🦢🦵"
  ],
  "crit_snake_title": "Bị rắn cuộn trên lá cắn! 🐍",
  "crit_snake_sub": "Rắn nằm cuộn ngay trên lá sen",
  "crit_snake_snap": "PHẬP!! 🐍",
  "crit_snake_lines": [
    "Rắn cuộn trên lá phóng ra cắn cóc! 🐍😱",
    "Sss... Rắn: \"Đứng đó chi cho tui ăn!\" 🐍😋",
    "Rắn quấn cóc một vòng rồi nuốt! 🐍🌀"
  ],
  "crit_timeout_title": "Hết giờ! Cóc đứng ngủ gật rồi ⏰",
  "crit_timeout_sub": "Phải nhảy trước khi đồng hồ chạy hết",
  "crit_timeout_snap": "HẾT GIỜ! ⏰",
  "crit_timeout_lines": [],
  "kind_croc_title": "Bị cá sấu ăn mất! 🐊",
  "kind_croc_snap": "CHỘP!! 🐊",
  "kind_croc_bug": "Cá sấu đớp mất! 🐊",
  "kind_snake_title": "Bị rắn nước nuốt mất! 🐍",
  "kind_snake_snap": "PHẬP!! 🐍",
  "kind_snake_bug": "Rắn đớp mất! 🐍",
  "kind_piranha_title": "Bị đàn cá dữ rỉa sạch! 🐟",
  "kind_piranha_snap": "RỈA RỈA!! 🐟",
  "kind_piranha_bug": "Cá dữ đớp mất! 🐟",
  "kind_catfish_title": "Bị cá trê khổng lồ nuốt chửng! 🐟",
  "kind_catfish_snap": "ỰC!! 🐟",
  "kind_catfish_bug": "Cá trê đớp mất! 🐟",
  "kind_turtle_title": "Bị rùa cắn kéo xuống ao! 🐢",
  "kind_turtle_snap": "CẮN!! 🐢",
  "kind_turtle_bug": "Rùa đớp mất! 🐢",
  "death_croc": [
    "Cá sấu chén sạch, còn đúng cái dép! 🐊🩴",
    "Cá sấu: \"Món ếch nướng hôm nay ngon ghê!\" 🐊😋",
    "Cạp! Cá sấu ăn trưa sớm rồi! 🐊🍽️",
    "Cá sấu nhai nhóp nhép, cóc đạp chân loạn xạ! 🐊🦵"
  ],
  "death_snake": [
    "Rắn nước xơi món ếch chiên bơ rồi! 🐍😋",
    "Rắn nuốt chửng, chỉ còn hai cái chân ngoe nguẩy! 🐍🦵",
    "Sss... Rắn nước: \"Cảm ơn bữa trưa nha!\" 🐍🙏",
    "Rắn nước cuộn tròn ôm cóc ngủ trưa! 🐍💤"
  ],
  "death_piranha": [
    "Đàn cá dữ rỉa rỉa như ăn bỏng ngô! 🐟🍿",
    "Cá dữ: \"Một miếng, hai miếng... hết!\" 🐟😆",
    "Cả đàn cá dữ mở tiệc buffet cóc! 🐟🎉",
    "Cá dữ cắn mông, cóc nhảy dựng lên... rồi rơi lại! 🐟💦"
  ],
  "death_catfish": [
    "Cá trê ngậm cóc phồng cả má! 🐟😮",
    "Cá trê nuốt chửng rồi ợ một cái \"Ợợợ!\" 🐟💨",
    "Cá trê khổng lồ: \"Ngon hơn giun nhiều!\" 🐟😋",
    "Ực! Cá trê no căng cả bụng! 🐟🎈"
  ],
  "death_turtle": [
    "Rùa cắn mông cóc không chịu nhả! 🐢😆",
    "Rùa chậm mà chắc, đớp trúng phóc! 🐢🎯",
    "Rùa kéo cóc xuống ao chơi trốn tìm! 🐢🙈",
    "Rùa cắn một phát, cóc kêu \"Á á á!\" 🐢😱"
  ],
  "death_bee": [
    "Bị ong đốt sưng mỏ, rơi tõm xuống ao! 🐝💦",
    "Ong chích một phát, cóc rơi cái bõm! 🐝😵",
    "Ong: \"Ai bảo đớp tui!\" 🐝😤"
  ],
  "bubble_croc": "Nhóp nhép!",
  "bubble_snake": "Sss... no quá!",
  "bubble_piranha": "Rỉa rỉa!",
  "bubble_catfish": "Ợợợ! 💨",
  "bubble_crab": "Kẹp kẹp!",
  "bubble_heron": "Tóp! Ngon!",
  "bubble_timeout": "Hết giờ!",
  "bubble_bee": "Á á á!",
  "langLabel": "Ngôn ngữ"
},
    en: {
  "gameTitle": "Frog Jump",
  "docTitle": "Frog Jump 🐸",
  "h1Title": "🐸 Frog Jump",
  "menuSub": "Hop the lily pads — catch bugs with your tongue!",
  "how1": "👆 <b>Hold</b> to charge, <b>release</b> to jump. Hold longer to jump farther.",
  "how2": "👅 <b>In the air</b>, <b>tap a bug</b> below to catch it with your tongue.",
  "how3": "🔥 Catch bugs in a row for a <b>Combo</b> bonus. Miss and the combo resets.",
  "how4": "🐝 Don’t catch <b>bees</b> (you lose a ❤️).",
  "how5": "🐊🐍🐟🐢 <b>Crocs, water snakes, piranhas, catfish, and turtles</b> wait in the pond — fall in and you’re lunch!",
  "yourName": "Your name",
  "playSolo": "Play solo",
  "levelSelect": "🗺️ Levels",
  "levelSelectLocked": "🔒 Levels",
  "createRoom": "👥 Create room",
  "joinRoom": "🔑 Join room",
  "mpHint": "Play together, up to 10 people, each on their own phone.",
  "best": "Best: {n}",
  "shop": "🛒 Shop",
  "immortalOn": "✨ Immortal is on — unlimited revives and free level select",
  "revivesCount": "🔄 {n} revives",
  "shopRevivesHelp": "Use a stored revive to keep going after you’re eaten, or watch an ad (daily limit).",
  "shopImmortalHelp": "Immortal pack: revive on the level you died (no ad) and unlock level select (1–50).",
  "productRevive2": "2-Revive Pack",
  "productImmortal": "Immortal — Buy the Game",
  "immortalOwned": "Immortal — owned ✨",
  "restorePurchases": "Restore purchases",
  "close": "Close",
  "shopLegal": "Purchases go through the app store on your phone. Revive packs are consumable (buy again anytime). Immortal is a one-time unlock, tied to your store account, and can be restored on another device with the same account.",
  "shopLegalIos": "Purchases go through the App Store. Revive packs are consumable (buy again anytime). Immortal is a one-time unlock, tied to your App Store account, and can be restored on another device with the same account.",
  "shopLegalAndroid": "Purchases go through the Android store. Revive packs are consumable (buy again anytime). Immortal is a one-time unlock, tied to your store account, and can be restored on another device with the same account.",
  "levelsTitle": "🗺️ Levels",
  "levelsSub": "Pick a level, 1–50, and jump in",
  "joinTitle": "🔑 Join room",
  "joinSub": "Enter the 4-character room code your friend sent",
  "codePh": "e.g. K7PA",
  "paste": "📋 Paste",
  "joinGo": "Join",
  "back": "Back",
  "lobbyTitle": "👥 Multiplayer room",
  "roomCode": "Room code",
  "tapToCopy": "Tap to copy",
  "tapCodeToCopy": "👆 Tap the code to copy",
  "copyCode": "📋 Copy code",
  "shareInvite": "🔗 Send invite",
  "lobbyHint": "Send the code or link to friends. They tap “Join room” and type (or paste) the code. After sending, come straight back and keep this screen open so friends can get in.",
  "hostReconnecting": "Reconnecting the room... (keep this screen open)",
  "connectingRetry": "Still trying to reach room {code} (attempt {n})... the host needs to have the game open.",
  "startRace": "🏁 Start race!",
  "leaveRoom": "Leave room",
  "resultsTitle": "🏁 Race results",
  "resultsSub": "Ranked by score",
  "raceAgain": "🔁 Race again",
  "fallTitle": "Splash! Into the pond 💦",
  "thisRun": "This run: {score}  ·  Best: {best}",
  "newBest": "🏆 New best!",
  "statPads": "Pads",
  "statBugs": "Bugs",
  "statCombo": "Max combo",
  "revive": "Revive",
  "reviveLevel": "Revive level {n}",
  "watchAdRevive": "Watch an ad to revive",
  "watchAdReviveLeft": "Watch an ad to revive ({n}/{max} left today)",
  "adsOutToday": "No more ads today (0/{max} left)",
  "useRevive": "Use 1 revive ({n} left)",
  "shareRevive": "Share to revive",
  "shareReviveLeft": "Share to revive ({n}/{max} left today)",
  "shareReviveUsed": "No shares left today",
  "shareOutToday": "No more shares today (0/{max} left)",
  "playAgain": "Play again",
  "bestHigh": "Best: {n}",
  "hudBest": "Best: {n}",
  "hudLevel": "⭐ Level {n}",
  "levelSoloOnly": "Level select is for solo play only.",
  "revivedAt": "Revived on level {n}! 🐸",
  "usedReviveGo": "Used 1 revive — keep going! 🔄",
  "noRevives": "No revives left. Open the shop to buy a 2-Revive Pack!",
  "adsOutToast": "No more ads today. Come back tomorrow!",
  "adLoading": "Loading ad...",
  "keepGoing": "Keep going! 🐸",
  "adNotFinished": "You didn’t finish the ad, so you can’t revive yet.",
  "adLoadFail": "Couldn’t load the ad. Try again later.",
  "adFallbackRevive": "The ad wasn’t available, so you can continue this time.",
  "buyAppOnly": "Purchases are only available in the phone app.",
  "addedRevives": "Added {n} revives! 🔄",
  "unlockedImmortal": "Immortal unlocked! Revive on your current level and pick any stage. ✨",
  "buyFail": "Purchase failed. Try again, or tap Restore purchases.",
  "restoreAppOnly": "Restore is only available in the phone app.",
  "restoredImmortal": "Immortal restored! ✨",
  "noImmortalFound": "No Immortal purchase found.",
  "restoreFail": "Couldn’t restore. Try again later.",
  "shareOnce": "No more shares today. Come back tomorrow!",
  "shareOutToast": "No more shares today. Come back tomorrow!",
  "shareCopied": "Link copied — keep going! 🐸",
  "shareUnsupported": "This device can’t share.",
  "shareTitle": "Frog Jump",
  "shareText": "Come play Frog Jump with me! 🐸",
  "shareDialog": "Share Frog Jump",
  "shareSheetFail": "Couldn’t open the share sheet.",
  "shareOk": "Shared — keep going! 🐸",
  "shareFail": "Couldn’t share. Try again.",
  "adLabel": "Ad · Quảng cáo",
  "sponsorHouse": "Advertise here – Contact us",
  "dlLink": "⬇️ Download the game for phone & computer",
  "pauseTitle": "⏸ Paused",
  "resume": "▶️ Resume",
  "goHome": "🏠 Home",
  "soundOn": "🔊 Sound: On",
  "soundOff": "🔇 Sound: Off",
  "sponsorPopTitle": "Advertise here",
  "sponsorSign": "Your ad here",
  "sponsorPhone": "Phone / Zalo",
  "sponsorEmail": "Email",
  "defaultName": "Frog",
  "nameLabel": "Player name",
  "frogTag": "Frog {name}",
  "frogTagEmpty": "Frog",
  "you": "You",
  "youParen": " (you)",
  "hostRole": "👑 host",
  "ptsSuffix": " pts",
  "jumpToast": "Jump! 🐸",
  "perfect": "Perfect! +{n}",
  "chain": "Chain x{n}! +{bonus}",
  "beeSting": "Ouch! Bee sting 🐝",
  "comboLost": "Combo lost 😢",
  "help": "Help!! 😱",
  "yum": "Gulp... tasty! 😋",
  "chomp": "CHOMP!!",
  "errNet": "weak network, or the room server is unreachable",
  "errBrowser": "this browser isn’t supported",
  "errUnknown": "unknown error",
  "mpLoadFail": "Couldn’t load multiplayer 😢",
  "creatingRoom": "Creating room...",
  "waitingFriends": "Waiting for friends to join...",
  "connError": "Connection error: {err}",
  "joinedLobby": "{name} joined 👋",
  "leftLobby": "{name} left",
  "needTwo": "You need at least 2 players to race. Send the room code to a friend!",
  "code4": "The room code is 4 characters.",
  "connectingRoom": "Connecting to room {code}...",
  "joinFail": "Room {code} isn’t answering. The host may be in another app (like Zalo) or have left the game. Ask them to reopen the game, then tap Join room again.",
  "roomNotFound": "Room {code} is no longer open (wrong code, or the host left/closed the game). Check the code or ask the host to create a new room.",
  "joinedWait": "You’re in! Wait for the host to tap “Start race”...",
  "roomFull": "The room is full ({n} players) 😢",
  "roomRacing": "The room is mid-race. Join again after this round!",
  "lostHostSolo": "Lost the host — you’ll keep playing solo!",
  "lostHost": "Lost connection to the host",
  "hostLeft": "The host left the room.",
  "lostRoom": "Lost connection to room {code}.",
  "joinBlocked": "Couldn’t join room {code} (it may be full, or a race is already on).",
  "copyHint": "Touch and hold the code, then choose “Copy”.",
  "copiedCode": "Copied code {code}! 📋 Paste it to your friends",
  "inviteText": "Come race in Frog Jump with me! 🐸 Room code: {code}",
  "inviteTitle": "Frog Jump 🐸",
  "inviteSent": "Invite sent! 🔗",
  "inviteCopied": "Invite link copied! 🔗",
  "inviteCopiedPaste": "Invite link copied! 🔗 Paste it to your friends",
  "pastedCode": "Pasted code {code} ✔️ Tap “Join”!",
  "pasteHint": "Touch and hold the code box, then choose “Paste”.",
  "invitedSub": "🎉 You’re invited to room {code}! Enter your name, then tap “Join”.",
  "codeFilled": "Room code is already filled in ✔️",
  "slotsLeft": "⏳ {have}/{max} · {left} seats left",
  "roomFullLine": "✅ Room full {max}/{max}",
  "waitingCount": "Waiting for friends... ({have}/{max})",
  "readyStart": "{have}/{max} players ready. Tap “Start race”!",
  "spectateToast": "You’re out! Watching the others race... 👀",
  "youFirst": "👑 You’re in first!",
  "youRank": "You’re in {n} place!",
  "waitRaceAgain": "Wait for the host to tap “Race again”...",
  "getReady": "Get ready! 🏁",
  "spectating": "👀 Watching the others race...",
  "bannerLevel": "⬆️ LEVEL {n}!",
  "tutRelease": "Release to jump!",
  "tutHold": "Hold to charge 👆",
  "tutFly": "In the air: tap a bug to use your tongue 👅",
  "color_0": "green",
  "color_1": "orange",
  "color_2": "blue",
  "color_3": "red",
  "color_4": "yellow",
  "color_5": "teal",
  "color_6": "brown",
  "color_7": "pink",
  "color_8": "lime",
  "color_9": "slate",
  "tip_2": "Lily pads start to bob 〰",
  "tip_3": "Bugs fly faster, more bees 🐝",
  "tip_4": "Pads drift sideways ↔",
  "tip_5": "Pads are smaller and farther!",
  "tip_6": "Predators swim faster 🐊",
  "tip_7": "Bees everywhere! 🐝🐝",
  "tip_8": "Pads drift faster!",
  "tip_9": "Super hard! 🔥",
  "tip_10": "Lily-pond legend! 👑",
  "tip_13": "More moving pads! 🌊",
  "tip_15": "A jump timer appears ⏰ Don’t wait!",
  "tip_18": "Pads drift forward, speeding up and slowing down 🌀",
  "tip_20": "Critters on the pads! 🦀 Dodge them",
  "tip_24": "A heron guards the pad — jump after it pecks 🦢",
  "tip_28": "A coiled snake on the pad 🐍",
  "tip_30": "Moving pads + timer + critters, you got this! 🔥",
  "tip_35": "The timer gets shorter ⏱️",
  "tip_40": "Pond master! Almost no time to rest 💪",
  "tip_45": "Almost at the top! 👑",
  "tip_50": "MAX LEVEL! Keep going until you fall 🏆",
  "tip_harder": "Even harder! 🔥",
  "tip_cycle_0": "Pads move faster! 🌊",
  "tip_cycle_1": "Stay quick! ⏱️",
  "tip_cycle_2": "Even harder! 🔥",
  "tip_cycle_3": "Watch every step! 🐸",
  "crit_crab_title": "Pinched by a crab! 🦀",
  "crit_crab_sub": "A red crab on the pad pinched the frog’s foot",
  "crit_crab_snap": "PINCH!! 🦀",
  "crit_crab_lines": [
    "The crab pinched its foot and the frog leaped up! 🦀😱",
    "Crab: “This frog leg is nice and crunchy!” 🦀😋",
    "Pinch pinch! The crab won’t let go! 🦀✂️"
  ],
  "crit_heron_title": "Pecked by a heron! 🦢",
  "crit_heron_sub": "A white heron standing guard on the pad",
  "crit_heron_snap": "PECK!! 🦢",
  "crit_heron_lines": [
    "The heron struck once — clean and done! 🦢🎯",
    "Heron: “Fresh frog, delivered!” 🦢😋",
    "The heron swallowed it, two legs still kicking! 🦢🦵"
  ],
  "crit_snake_title": "Bitten by a snake on the pad! 🐍",
  "crit_snake_sub": "A snake coiled right on the lily pad",
  "crit_snake_snap": "SNAP!! 🐍",
  "crit_snake_lines": [
    "The pad snake lunged and bit the frog! 🐍😱",
    "Sss... “Don’t just stand there, dinner!” 🐍😋",
    "The snake wrapped around and swallowed it! 🐍🌀"
  ],
  "crit_timeout_title": "Time’s up! The frog dozed off ⏰",
  "crit_timeout_sub": "Jump before the timer runs out",
  "crit_timeout_snap": "TIME'S UP! ⏰",
  "crit_timeout_lines": [],
  "kind_croc_title": "Eaten by a crocodile! 🐊",
  "kind_croc_snap": "CHOMP!! 🐊",
  "kind_croc_bug": "The croc snapped it up! 🐊",
  "kind_snake_title": "Swallowed by a water snake! 🐍",
  "kind_snake_snap": "SNAP!! 🐍",
  "kind_snake_bug": "The snake snapped it up! 🐍",
  "kind_piranha_title": "Nibbled away by piranhas! 🐟",
  "kind_piranha_snap": "NIBBLE!! 🐟",
  "kind_piranha_bug": "The piranhas snapped it up! 🐟",
  "kind_catfish_title": "Swallowed by a giant catfish! 🐟",
  "kind_catfish_snap": "GULP!! 🐟",
  "kind_catfish_bug": "The catfish snapped it up! 🐟",
  "kind_turtle_title": "Bitten and dragged under by a turtle! 🐢",
  "kind_turtle_snap": "BITE!! 🐢",
  "kind_turtle_bug": "The turtle snapped it up! 🐢",
  "death_croc": [
    "The croc ate everything but the flip-flop! 🐊🩴",
    "Croc: “Grilled frog is delicious today!” 🐊😋",
    "Chomp! The croc had an early lunch! 🐊🍽️",
    "The croc chews away as the frog kicks wildly! 🐊🦵"
  ],
  "death_snake": [
    "The water snake had butter-fried frog! 🐍😋",
    "Swallowed whole — just two legs still kicking! 🐍🦵",
    "Sss... “Thanks for lunch!” 🐍🙏",
    "The snake curled up for a nap with the frog! 🐍💤"
  ],
  "death_piranha": [
    "The school nibbled like it was popcorn! 🐟🍿",
    "Piranhas: “One bite, two bites... gone!” 🐟😆",
    "They threw a frog buffet! 🐟🎉",
    "A piranha nipped it — the frog jumped, then fell back in! 🐟💦"
  ],
  "death_catfish": [
    "The catfish stuffed the frog in its cheeks! 🐟😮",
    "The catfish swallowed, then burped “Buuurp!” 🐟💨",
    "Giant catfish: “Tastier than worms!” 🐟😋",
    "Gulp! The catfish is stuffed! 🐟🎈"
  ],
  "death_turtle": [
    "The turtle bit and won’t let go! 🐢😆",
    "Slow and steady, and it nailed the catch! 🐢🎯",
    "The turtle dragged the frog under for hide-and-seek! 🐢🙈",
    "One bite and the frog yelps “Ow ow ow!” 🐢😱"
  ],
  "death_bee": [
    "A bee sting swelled its snout — splash into the pond! 🐝💦",
    "One sting and the frog dropped like a stone! 🐝😵",
    "Bee: “That’ll teach you to eat me!” 🐝😤"
  ],
  "bubble_croc": "Chomp chomp!",
  "bubble_snake": "Sss... so full!",
  "bubble_piranha": "Nibble nibble!",
  "bubble_catfish": "Buuurp! 💨",
  "bubble_crab": "Pinch pinch!",
  "bubble_heron": "Peck! Yum!",
  "bubble_timeout": "Time's up!",
  "bubble_bee": "Ow ow ow!",
  "langLabel": "Language"
}
  };
  let lang = 'en';

  function savedLang(){
    try {
      const s = localStorage.getItem(KEY);
      if (s === 'vi' || s === 'en') return s;
    } catch(e){}
    return null;
  }
  function needsPick(){ return !savedLang(); }
  function lookup(key){
    const dict = I18N[lang] || I18N.en;
    if (dict[key] != null) return dict[key];
    if (I18N.en[key] != null) return I18N.en[key];
    if (I18N.vi[key] != null) return I18N.vi[key];
    return null;
  }
  function t(key, vars){
    let s = lookup(key);
    if (s == null) return key;
    if (Array.isArray(s)) return s;
    s = String(s);
    if (vars) s = s.replace(/\{(\w+)\}/g, function(_, k){ return vars[k] != null ? String(vars[k]) : ''; });
    return s;
  }
  function tArr(key){
    const s = lookup(key);
    if (Array.isArray(s)) return s;
    return s != null ? [s] : [];
  }
  function tPick(key){
    const a = tArr(key);
    if (!a.length) return '';
    return a[Math.floor(Math.random() * a.length)];
  }
  function apply(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      let key = el.getAttribute('data-i18n');
      if (key === 'shopLegal'){
        const plat = (function(){
          try {
            if (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()){
              return (window.Capacitor.getPlatform && window.Capacitor.getPlatform()) || '';
            }
          } catch(e){}
          return '';
        })();
        if (plat === 'ios') key = 'shopLegalIos';
        else if (plat === 'android') key = 'shopLegalAndroid';
      }
      el.textContent = t(key);
    });
    (function(){
      try {
        const native = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
        const a = document.getElementById('dlLink');
        if (a && native) a.classList.add('hidden');
      } catch(e){}
    })();
    document.querySelectorAll('[data-i18n-html]').forEach(function(el){
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function(el){
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    const title = document.querySelector('title');
    if (title) title.textContent = t('docTitle');
    document.querySelectorAll('meta[name="apple-mobile-web-app-title"], meta[name="application-name"]').forEach(function(m){
      m.setAttribute('content', t('gameTitle'));
    });
    const viBtn = document.getElementById('langVi');
    const enBtn = document.getElementById('langEn');
    if (viBtn) viBtn.classList.toggle('on', lang === 'vi');
    if (enBtn) enBtn.classList.toggle('on', lang === 'en');
    const safe = function(f){ try { f(); } catch(e){} };
    safe(function(){ if (window.paintStaticLang) window.paintStaticLang(); });
    safe(function(){ if (window.paintLevelSelect) window.paintLevelSelect(); });
    safe(function(){ if (window.cocShop && window.cocShop.paint) window.cocShop.paint(); });
    safe(function(){ if (window.cocAds && window.cocAds.paintReviveBtns) window.cocAds.paintReviveBtns(); });
  }
  function setLang(l){
    if (l !== 'vi' && l !== 'en') return;
    lang = l;
    try { localStorage.setItem(KEY, lang); } catch(e){}
    apply();
  }
  // Tap handling that survives iOS WKWebView quirks: a tiny finger drift on a scrollable card turns the touch into a
  // pan => pointercancel (no pointerup) and the old pointerdown/pointerup-only handler never fired; and the old click
  // handler swallowed the click without doing anything. Now pointerup, touchend (small movement) and click all run the
  // same idempotent action; a short lock stops the duplicate events from running it twice.
  // ---- global tap coordination (v47) ----
  // One shared state for every button so a single physical tap can never trigger two different actions
  // (e.g. "Chơi lại" followed by a ghost click on the sponsor slot that now sits under the finger).
  // ---- v50: one document-level tap engine for every button (WKWebView-proof) ----
  // Buttons are found by GEOMETRY, not by event target: on touchend/pointerup we take the finger position (changedTouches /
  // clientX,Y) and look for a registered, visible, topmost button whose bounding rect contains it. So it does not matter if
  // WebKit resolves the target to a child <span>/text node, the overlay, or the canvas, or if click never arrives.
  // Rules: the press must START on a button and END on the same button (16px slack, <30px travel); the first event of a tap
  // (pointerup or touchend) fires and the others are deduped by timestamp; click is only a fallback (keyboard, assistive tech,
  // or a WebView that sends no touch/pointer events) and any click right after a handled tap is swallowed (iOS ghost click).
  const TAP = window.__cocTap = { last: 0, start: null, downT: 0, reg: new Set() };
  const LOCK_MS = 350, GHOST_MS = 650, START_SLACK = 6, END_SLACK = 16, MAX_MOVE = 30;
  function liveRect(el){
    if (!el || !el.isConnected || el.disabled) return null;
    if (el.closest('.hidden')) return null;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || cs.pointerEvents === 'none') return null;
    let r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    let L = r.left, T = r.top, R = r.right, B = r.bottom;
    // clip by scrolling / overflow-hidden ancestors (e.g. a scrolled card)
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement){
      const s = getComputedStyle(a);
      if (s.overflow !== 'visible' || s.overflowY !== 'visible'){
        const q = a.getBoundingClientRect();
        L = Math.max(L, q.left); T = Math.max(T, q.top); R = Math.min(R, q.right); B = Math.min(B, q.bottom);
      }
    }
    if (R - L < 2 || B - T < 2) return null;
    return { left: L, top: T, right: R, bottom: B };
  }
  function zOf(el){ // z-index of the outermost positioned ancestor that sets one (decides stacking between screen layers)
    let z = 0;
    for (let a = el; a && a !== document.body; a = a.parentElement){
      const s = getComputedStyle(a); const n = parseInt(s.zIndex, 10);
      if (s.position !== 'static' && !isNaN(n)) z = n;
    }
    return z;
  }
  function inR(r, x, y, m){ return !!r && x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m; }
  function layerAt(x, y){ // the topmost visible full-screen layer (overlay card screen / popup) under the point, if any
    let best = null, bz = -1e9;
    document.querySelectorAll('.overlay, #sponsorPop').forEach(function(o){
      if (o.classList.contains('hidden')) return;
      const cs = getComputedStyle(o); if (cs.display === 'none' || cs.visibility === 'hidden') return;
      const r = o.getBoundingClientRect(); if (!inR(r, x, y, 0)) return;
      const z = zOf(o); if (z >= bz){ bz = z; best = o; }
    });
    return best ? { el: best, z: bz } : null;
  }
  function hit(x, y, slack){
    const layer = layerAt(x, y);
    let best = null, bz = -1e9, area = 1e12;
    TAP.reg.forEach(function(el){
      const r = liveRect(el); if (!inR(r, x, y, slack)) return;
      const z = zOf(el);
      if (layer && !layer.el.contains(el) && z <= layer.z) return;      // covered by a screen/popup that sits above it
      const a = (r.right - r.left) * (r.bottom - r.top);
      if (z > bz || (z === bz && a < area)){ best = el; bz = z; area = a; }
    });
    return best;
  }
  function fire(el){
    const now = Date.now();
    if (now - TAP.last < LOCK_MS) return false;   // the same physical tap already ran an action
    TAP.last = now; TAP.start = null;
    try { const a = document.activeElement; if (a && a !== el && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) a.blur(); } catch(_){}
    try { if (window.__cocGesture) window.__cocGesture(); } catch(_){}
    try { el.__cocFn && el.__cocFn(); } catch(err){ setTimeout(function(){ throw err; }); }
    return true;
  }
  function begin(x, y, id){
    const el = hit(x, y, START_SLACK);
    if (!el) return null;
    const s = TAP.start;
    if (!(s && s.el === el && Date.now() - s.t < 120)) TAP.start = { el: el, x: x, y: y, id: id, t: Date.now() };   // pointerdown + touchstart of one tap
    TAP.downT = Date.now();
    return el;
  }
  function finish(x, y){
    const s = TAP.start;
    if (!s) return false;
    if (Math.abs(x - s.x) > MAX_MOVE || Math.abs(y - s.y) > MAX_MOVE){ TAP.start = null; return true; }
    const r = liveRect(s.el);
    if (inR(r, x, y, END_SLACK) || hit(x, y, START_SLACK) === s.el) fire(s.el);
    return true;
  }
  // touch path (iOS / Android WebViews)
  document.addEventListener('touchstart', function(e){
    const t = e.changedTouches[0]; if (!t) return;
    const el = begin(t.clientX, t.clientY, t.identifier);
    if (el && !el.closest('.levelGrid')) e.preventDefault();      // no focus change, no pan, no synthesized mouse/click (level tiles keep native scrolling)
  }, { capture: true, passive: false });
  document.addEventListener('touchmove', function(e){
    const s = TAP.start; if (!s || s.el.closest('.levelGrid')) return;
    e.preventDefault();
  }, { capture: true, passive: false });
  document.addEventListener('touchend', function(e){
    const s = TAP.start;
    if (!s){   // second half of a tap already handled by pointerup: stop iOS from synthesizing a click on what is now under the finger
      const c = e.changedTouches[0];
      if (c && Date.now() - TAP.last < GHOST_MS && hit(c.clientX, c.clientY, END_SLACK)) e.preventDefault();
      return;
    }
    let t = null; for (const c of e.changedTouches){ if (s.id == null || c.identifier === s.id){ t = c; break; } }
    if (!t) return;
    finish(t.clientX, t.clientY); e.preventDefault();
  }, { capture: true, passive: false });
  document.addEventListener('touchcancel', function(e){ if (TAP.start && e.changedTouches[0] && (TAP.start.id == null || e.changedTouches[0].identifier === TAP.start.id)) TAP.start = null; }, true);
  // pointer path (mouse, pen, and touch on engines where it comes first)
  document.addEventListener('pointerdown', function(e){
    if (e.button > 0) return;
    if (begin(e.clientX, e.clientY, null)){ e.preventDefault(); e.stopPropagation(); }
  }, true);
  document.addEventListener('pointerup', function(e){
    if (!TAP.start) return;
    finish(e.clientX, e.clientY); e.preventDefault(); e.stopPropagation();
  }, true);
  document.addEventListener('pointercancel', function(){ /* WebKit may cancel the pointer but still send touchend: keep TAP.start */ }, true);
  document.addEventListener('mousedown', function(e){ if (hit(e.clientX, e.clientY, START_SLACK)) e.preventDefault(); }, true);
  // click: swallow ghosts, otherwise a fallback way to press a registered button
  document.addEventListener('click', function(e){
    const now = Date.now();
    if (now - TAP.last < GHOST_MS){ e.preventDefault(); e.stopPropagation(); return; }
    let el = null;
    for (let a = e.target; a && a !== document; a = a.parentNode){ if (TAP.reg.has(a)){ el = a; break; } }
    if (!el && (e.clientX || e.clientY)) el = hit(e.clientX, e.clientY, 0);
    if (!el) return;
    e.preventDefault(); e.stopPropagation();
    if (!liveRect(el)) return;
    fire(el);
  }, true);
  TAP.hit = hit; TAP.liveRect = liveRect;
  function onTap(el, fn){
    if (!el) return;
    el.__cocFn = fn; TAP.reg.add(el);
    try { el.style.touchAction = 'manipulation'; el.style.webkitTapHighlightColor = 'transparent'; } catch(_){}
  }
  window.cocOnTap = onTap;
  function bindLangBtn(el, l){ onTap(el, function(){ setLang(l); }); }
  lang = savedLang() || 'en';
  window.t = t;
  window.tArr = tArr;
  window.tPick = tPick;
  window.setLang = setLang;
  window.getLang = function(){ return lang; };
  window.needsLangPick = needsPick;
  window.applyLang = apply;

  function bindPick(el, l){
    onTap(el, function(){
      setLang(l);
      document.documentElement.classList.remove('need-lang');
      if (window.showOnly) window.showOnly('start');
      else {
        const pick = document.getElementById('langPick');
        const start = document.getElementById('start');
        if (pick) pick.classList.add('hidden');
        if (start) start.classList.remove('hidden');
      }
    });
  }
  function showPicker(){
    document.documentElement.classList.add('need-lang');
    const pick = document.getElementById('langPick');
    const start = document.getElementById('start');
    if (pick) pick.classList.remove('hidden');
    if (start) start.classList.add('hidden');
    if (window.showOnly) window.showOnly('langPick');
  }
  function boot(){
    bindLangBtn(document.getElementById('langVi'), 'vi');
    bindLangBtn(document.getElementById('langEn'), 'en');
    bindPick(document.getElementById('pickEn'), 'en');
    bindPick(document.getElementById('pickVi'), 'vi');
    apply();
    if (needsPick()) showPicker();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
