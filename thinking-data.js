// =========================================================================
// BÁCH KHOA TOÀN THƯ TƯ DUY & NGHỆ THUẬT ĐẶT CÂU HỎI QUỐC TẾ (THINKING DATA)
// 40 CHUYÊN ĐỀ THUẬT TOÁN HÀN LÂM CHUẨN XÁC 100% TỪ TÀI LIỆU GỐC THẾ GIỚI
// PHẦN I: TƯ DUY LOGIC & PHÂN TÍCH CHÂN LÝ GỒM 6 BÀI HỌC GỐC RỄ BẤT BIẾN
// =========================================================================

window.THINKING_TRACKS_7 = [
  {
    "id": "all",
    "name": "Tất Cả 40 Chuyên Đề Thuật Toán",
    "icon": "grid",
    "count": 40
  },
  {
    "id": "logic",
    "name": "PHẦN I: TƯ DUY LOGIC (6 BÀI CHUẨN GỐC)",
    "icon": "atom",
    "count": 6
  },
  {
    "id": "strategy",
    "name": "II. Chiến Lược & Quyết Định Sinh Tử",
    "icon": "shield-alert",
    "count": 8
  },
  {
    "id": "probability",
    "name": "III. Xác Suất, Bayes & Bất Định",
    "icon": "dice-5",
    "count": 5
  },
  {
    "id": "systems",
    "name": "IV. Hệ Thống & Động Lực Học",
    "icon": "network",
    "count": 5
  },
  {
    "id": "critical",
    "name": "V. Phản Biện & Lọc Rác Nhận Thức",
    "icon": "eye",
    "count": 5
  },
  {
    "id": "creative",
    "name": "VI. Sáng Tạo & Đột Phá Phi Tuyến",
    "icon": "sparkles",
    "count": 6
  },
  {
    "id": "meta",
    "name": "VII. Học Nhanh & Siêu Nhận Thức",
    "icon": "brain-circuit",
    "count": 5
  }
];

window.THINKING_MASTER_LESSONS_34 = [
  {
    "id": "lesson_deductive_reasoning",
    "lessonNumber": 1,
    "sectionNumber": 1,
    "code": "LOGIC-01",
    "trackId": "logic",
    "trackName": "PHẦN I: TƯ DUY LOGIC & PHÂN TÍCH CHÂN LÝ",
    "name": "Logic Diễn Dịch & Tam Đoạn Luận",
    "origName": "Deductive Logic & Syllogism",
    "master": "Aristotle (Prior Analytics - Bộ Organon) · Gottfried Wilhelm Leibniz",
    "academicSource": "Aristotle, Organon (Prior Analytics, Cuốn I & II); Russell & Whitehead, Principia Mathematica (1910); Formal Propositional Logic.",
    "icon": "arrow-down-right",
    "color": "from-blue-600 via-indigo-600 to-purple-600",
    "badge": "PHẦN I · BÀI 1 / 6: TÍNH TẤT YẾU 100%",
    "coreFormula": "∀x (P(x) → Q(x)) ∧ P(a) ⟹ Q(a) · [TIỀN ĐỀ LỚN + TIỀN ĐỀ NHỎ = KẾT LUẬN TẤT YẾU 100%]",
    "axiom": "Nếu các tiền đề là chân thực và cấu trúc suy luận hợp lệ, thì kết luận bắt buộc phải đúng 100%, không có bất kỳ ngoại lệ nào trong toàn bộ vũ trụ.",
    "summary": "Phương pháp tư duy đi từ chân lý phổ quát chung đã được kiểm chứng để rút ra kết luận tất yếu cho trường hợp cá biệt. Đây là vũ khí tối thượng giúp bộ não lập luận không tì vết, miễn nhiễm với sự lừa dối và ngụy biện.",
    "philosophicalRoots": [
      {
        "figure": "Aristotle (384 – 322 TCN)",
        "concept": "Tam Đoạn Luận Cổ Điển (Categorical Syllogism)",
        "detail": "Sáng lập hệ thống logic hình thức đầu tiên trong lịch sử nhân loại, chứng minh rằng sự thật có thể đạt được bằng cấu trúc lập luận thuần túy."
      },
      {
        "figure": "Gottfried Wilhelm Leibniz (1646 – 1716)",
        "concept": "Đại Số Suy Luận (Calculus Ratiocinator)",
        "detail": "Mơ ước biến mọi tranh chấp của con người thành phép tính toán logic: 'Khi có bất đồng, hãy ngồi xuống và nói: Chúng ta hãy cùng tính toán!'."
      },
      {
        "figure": "Bertrand Russell (1872 – 1970)",
        "concept": "Nguyên Lý Toán Học (Principia Mathematica)",
        "detail": "Chứng minh rằng toàn bộ toán học có thể được suy diễn hoàn toàn từ các định đề logic hình thức căn bản."
      }
    ],
    "algorithm": [
      {
        "step": 1,
        "title": "Bước 1: Xác lập Tiền Đề Lớn (Major Premise)",
        "desc": "Tìm một quy luật phổ quát đã được chứng minh là đúng đắn không thể bàn cãi (Ví dụ: 'Mọi mô hình tài chính trả lãi 30%/tháng mà không có sản phẩm thực đều là lừa đảo Ponzi')."
      },
      {
        "step": 2,
        "title": "Bước 2: Xác lập Tiền Đề Nhỏ (Minor Premise)",
        "desc": "Đặt đối tượng hoặc trường hợp cụ thể đang xem xét vào phạm vi của Tiền đề lớn (Ví dụ: 'Dự án X đang mời bạn tham gia cam kết trả lãi 30%/tháng và không có sản phẩm thực')."
      },
      {
        "step": 3,
        "title": "Bước 3: Rút ra Kết Luận Tất Yếu (Necessary Conclusion)",
        "desc": "Áp quy luật của Tiền đề lớn sang đối tượng cụ thể (Ví dụ: 'Dự án X chắc chắn là lừa đảo Ponzi, lập tức từ chối')."
      },
      {
        "step": 4,
        "title": "Bước 4: Kiểm tra tính Hợp Lệ (Validity) & Tính Chắc Chắn (Soundness)",
        "desc": "Soát lỗi kép: Cấu trúc logic có bị vi phạm không? Các tiền đề ban đầu có thực sự đúng trong thế giới thực không?"
      }
    ],
    "powerQuestions": [
      "Quy luật phổ quát bất biến nào đang bao trùm lên toàn bộ tình huống này?",
      "Nếu Tiền đề lớn bị sai lệch, toàn bộ kết luận của tôi có sụp đổ không?",
      "Tôi có đang nhầm lẫn giữa một lời nói nghe êm tai với một lập luận đúng đắn về mặt logic không?",
      "Có trường hợp cá biệt nào có thể thoát ra khỏi phạm vi bao quát của tiền đề này không?"
    ],
    "canonicalCase": {
      "title": "Tam đoạn luận của Tòa án Tối cao và vụ án Socrates",
      "context": "Trước thời Aristotle, các phiên tòa Hy Lạp xử án bằng sự thương hại hoặc tài hùng biện hoa mỹ của luật sư, ai khóc to hơn thì thắng.",
      "execution": "Aristotle chuẩn hóa Tam đoạn luận: Tiền đề 1: 'Kẻ cố ý đầu độc giếng nước công cộng phạm tội tử hình'. Tiền đề 2: 'Bị cáo A đã bị bắt quả tang đang đổ độc dược vào giếng'. Kết luận: 'Bị cáo A phạm tội tử hình'. Không có bất kỳ cảm xúc hay lời van xin nào có thể bẻ cong được kết luận logic này.",
      "result": "Thiết lập nền tảng pháp lý của toàn bộ nền văn minh phương Tây: Xét xử dựa trên bằng chứng và quy tắc diễn dịch khách quan thay vì cảm tính đám đông."
    },
    "fatalPitfall": "Lỗi Tiền đề Ngầm Sai (False Premise Fallacy): Lập luận có cấu trúc hoàn hảo nhưng xuất phát từ một tiền đề dối trá (Ví dụ: 'Tất cả người giàu đều tham lam; Anh Ba giàu; Vậy anh Ba tham lam' -> Sai vì tiền đề 1 vơ đũa cả nắm).",
    "mindsetPractice": "Khi nghe bất kỳ ai khuyên bạn đưa ra quyết định (đầu tư, đổi việc, mua hàng), hãy viết ra 2 tiền đề ngầm của họ lên giấy. Nếu 1 trong 2 tiền đề có dấu hiệu lung lay, lập tức bác bỏ kết luận."
  },
  {
    "id": "lesson_inductive_reasoning",
    "lessonNumber": 2,
    "sectionNumber": 1,
    "code": "LOGIC-02",
    "trackId": "logic",
    "trackName": "PHẦN I: TƯ DUY LOGIC & PHÂN TÍCH CHÂN LÝ",
    "name": "Logic Quy Nạp Khoa Học",
    "origName": "Inductive Logic & The Problem of Induction",
    "master": "Francis Bacon (Novum Organum, 1620) · David Hume · Nassim Taleb",
    "academicSource": "Francis Bacon, Novum Organum (1620); David Hume, An Enquiry Concerning Human Understanding (1748); Nassim Nicholas Taleb, The Black Swan (2007).",
    "icon": "arrow-up-right",
    "color": "from-emerald-600 to-teal-600",
    "badge": "PHẦN I · BÀI 2 / 6: TỪ DỮ LIỆU ĐẾN QUY LUẬT",
    "coreFormula": "Obs(E₁, E₂, ..., Eₙ) ⟹ P(QUY LUẬT CHUNG) → 1 - ε · [XÁC SUẤT CAO, KHÔNG BAO GIỜ LÀ 100% TUYỆT ĐỐI]",
    "axiom": "Mọi quan sát trong quá khứ chỉ cho ta xác suất tin cậy cao, không bao giờ đảm bảo tính tất yếu vĩnh cửu của tương lai.",
    "summary": "Phương pháp tư duy quan sát các hiện tượng lặp đi lặp lại trong thực tế để đúc rút ra quy luật mới. Đây là cỗ máy khai sinh toàn bộ nền khoa học thực nghiệm, y học và các chiến lược kinh doanh hiện đại.",
    "philosophicalRoots": [
      {
        "figure": "Francis Bacon (1561 – 1626)",
        "concept": "Phương Pháp Luận Khoa Học Thực Nghiệm",
        "detail": "Đập tan tư duy kinh viện chỉ ngồi phòng kín suy đoán; yêu cầu con người phải đi vào tự nhiên, quan sát, đo đạc và quy nạp dữ liệu thực tế."
      },
      {
        "figure": "David Hume (1711 – 1776)",
        "concept": "Vấn Đề Của Phép Quy Nạp (The Problem of Induction)",
        "detail": "Chỉ ra lỗ hổng trí mạng: Việc mặt trời mọc 1 triệu ngày trong quá khứ không chứng minh được ngày mai mặt trời bắt buộc phải mọc."
      },
      {
        "figure": "Nassim Taleb (Hiện đại)",
        "concept": "Thiên Nga Đen & Bẫy Con Gà Tây",
        "detail": "Cảnh báo bài học con gà tây: Được cho ăn 1000 ngày liên tiếp (quy nạp thấy con người rất tốt), nhưng đến ngày thứ 1001 (Lễ Tạ Ơn) thì bị cắt tiết."
      }
    ],
    "algorithm": [
      {
        "step": 1,
        "title": "Bước 1: Thu thập tập mẫu số lớn & đa dạng",
        "desc": "Không vội kết luận sau 1-2 lần quan sát. Ghi nhận ít nhất N trường hợp xảy ra trong nhiều điều kiện môi trường khác nhau."
      },
      {
        "step": 2,
        "title": "Bước 2: Tìm kiếm mối liên kết nhân quả bất biến",
        "desc": "Sàng lọc xem thuộc tính nào luôn đi kèm với kết quả, loại bỏ các yếu tố ngẫu nhiên trùng hợp."
      },
      {
        "step": 3,
        "title": "Bước 3: Khái quát hóa thành quy luật xác suất",
        "desc": "Phát biểu quy luật dưới dạng: 'Trong điều kiện X, xác suất cao 90% hiện tượng Y sẽ xảy ra'."
      },
      {
        "step": 4,
        "title": "Bước 4: Liên tục săn tìm 'Con Thiên Nga Đen'",
        "desc": "Chủ động đi tìm trường hợp ngoại lệ có thể phá vỡ quy luật của mình để cập nhật và tinh chỉnh mô hình."
      }
    ],
    "powerQuestions": [
      "Quy luật này được đúc rút từ bao nhiêu trường hợp thực tế? Mẫu số có đủ lớn không?",
      "Tôi có đang nhầm lẫn giữa sự trùng hợp ngẫu nhiên với một mối quan hệ nhân quả thực sự không?",
      "Trường hợp ngoại lệ nào có thể xuất hiện và phá nát toàn bộ giả thuyết này?",
      "Tôi có đang rơi vào bẫy của 'con gà tây ngày Lễ Tạ Ơn' không?"
    ],
    "canonicalCase": {
      "title": "Cách Edward Jenner quy nạp ra vắc-xin đầu tiên của nhân loại",
      "context": "Thế kỷ 18, bệnh đậu mùa tàn sát hàng triệu người khắp châu Âu mà y học hoàn toàn bất lực.",
      "execution": "Bác sĩ Edward Jenner quan sát thấy các cô gái vắt sữa bò thường mắc bệnh đậu bò nhẹ nhưng sau đó KHÔNG BAO GIỜ bị mắc bệnh đậu mùa chết người. Ông quy nạp trên hàng chục trường hợp và đưa ra giả thuyết: Nhiễm mầm bệnh nhẹ có thể tạo miễn dịch cho bệnh nặng.",
      "result": "Jenner thử nghiệm cấy dịch đậu bò vào người và thành công rực rỡ, khai sinh ra ngành Vắc-xin học, cứu sống hàng trăm triệu sinh mạng con người."
    },
    "fatalPitfall": "Ngụy biện Khái Quát Hóa Vội Vã (Hasty Generalization): Gặp 2 người xấu ở một địa phương vội kết luận 'cả tỉnh đó toàn người lừa đảo' — đây là lỗi tư duy quy nạp ngu xuẩn phổ biến nhất.",
    "mindsetPractice": "Quan sát 5 người thành công nhất trong lĩnh vực của bạn. Tìm ra đúng 1 thói quen chung duy nhất mà cả 5 người đều lặp lại mỗi ngày và thử nghiệm áp dụng cho chính bạn."
  },
  {
    "id": "lesson_abductive_reasoning",
    "lessonNumber": 3,
    "sectionNumber": 1,
    "code": "LOGIC-03",
    "trackId": "logic",
    "trackName": "PHẦN I: TƯ DUY LOGIC & PHÂN TÍCH CHÂN LÝ",
    "name": "Logic Giả Định Ngược (Suy Luận Thám Tử)",
    "origName": "Abductive Logic & Inference to the Best Explanation",
    "master": "Charles Sanders Peirce (1878) · Gilbert Harman · Sherlock Holmes",
    "academicSource": "C.S. Peirce, Deduction, Induction, and Hypothesis (1878); Peter Lipton, Inference to the Best Explanation (1991); Gilbert Harman (The Philosophical Review, 1965).",
    "icon": "search",
    "color": "from-amber-600 via-orange-600 to-red-600",
    "badge": "PHẦN I · BÀI 3 / 6: TRUY VẾT TỪ DẤU HIỆU",
    "coreFormula": "Fact(D) ĐÃ XẢY RA ∧ Hypothesis(H) GIẢI THÍCH D TỐT NHẤT ⟹ H ĐƯỢC CHẤP NHẬN HỢP LÝ",
    "axiom": "Khi đối mặt với dấu vết của thực tại, giả thuyết nào đơn giản nhất và giải thích được nhiều dữ liệu mâu thuẫn nhất chính là giả thuyết chân thực nhất.",
    "summary": "Phương pháp suy luận đi ngược từ kết quả hiện tại để tìm ra lời giải thích hợp lý nhất. Đây là công cụ tư duy của các thám tử hình sự, bác sĩ chẩn đoán bệnh nan y và các kỹ sư xử lý sự cố hệ thống phức tạp.",
    "philosophicalRoots": [
      {
        "figure": "Charles Sanders Peirce (1839 – 1914)",
        "concept": "Nhánh Logic Thứ Ba của Nhân Loại",
        "detail": "Chứng minh rằng Diễn dịch không sinh ra tri thức mới, Quy nạp chỉ kiểm chứng, chỉ có Giả Định Ngược (Abduction) mới thực sự tạo ra ý tưởng khám phá mới."
      },
      {
        "figure": "William of Ockham (1287 – 1347)",
        "concept": "Lưỡi Dao Occam (Occam's Razor)",
        "detail": "Nguyên lý tiết kiệm nhận thức: Khi có nhiều giả thuyết cùng giải thích một sự việc, giả thuyết nào đòi hỏi ít giả định viển vông nhất thường là đúng nhất."
      }
    ],
    "algorithm": [
      {
        "step": 1,
        "title": "Bước 1: Ghi nhận sự kiện bất thường (Surprising Fact)",
        "desc": "Quan sát hiện tượng D xảy ra trái với kỳ vọng thông thường (Ví dụ: Doanh thu cửa hàng đột ngột tụt 50% trong 24 giờ)."
      },
      {
        "step": 2,
        "title": "Bước 2: Phát sinh đa giả thuyết giải thích (Hypothesis Generation)",
        "desc": "Liệt kê ít nhất 3-5 nguyên nhân khả dĩ có thể dẫn đến hiện tượng D (Do đối thủ? Do cúp điện? Do cổng thanh toán lỗi?)."
      },
      {
        "step": 3,
        "title": "Bước 3: Dùng Lưỡi dao Occam sàng lọc giả thuyết",
        "desc": "Loại bỏ những giả thuyết viển vông đòi hỏi thuyết âm mưu phức tạp. Ưu tiên giả thuyết giải thích được toàn bộ dữ liệu với ít biến số nhất."
      },
      {
        "step": 4,
        "title": "Bước 4: Kiểm tra dấu vết phân biệt (Crucial Experiment)",
        "desc": "Tìm một bằng chứng quyết định: Nếu giả thuyết H đúng thì dấu vết X bắt buộc phải có mặt. Kiểm tra ngay dấu vết X để chốt kết luận."
      }
    ],
    "powerQuestions": [
      "Giả thuyết nào giải thích được toàn bộ các triệu chứng hiện tại mà không cần thêm giả định vô căn cứ?",
      "Nếu giả thuyết này là đúng, điều gì bắt buộc phải xuất hiện tiếp theo?",
      "Có nguyên nhân tầm thường, đơn giản nào mà tôi đang bỏ qua vì mải mê nghĩ đến thuyết âm mưu không?",
      "Làm sao tôi có thể kiểm chứng giả thuyết này trong vòng 15 phút với chi phí 0 đồng?"
    ],
    "canonicalCase": {
      "title": "Cách Ignaz Semmelweis giải mã dịch sốt sản khoa bằng suy luận giả định ngược",
      "context": "Năm 1847 tại Bệnh viện Đa khoa Vienna, tỷ lệ sản phụ tử vong ở Khu 1 (do bác sĩ đỡ đẻ) cao gấp 5 lần Khu 2 (do nữ hộ sinh đỡ đẻ).",
      "execution": "Semmelweis bác bỏ các giả thuyết về thời tiết, tâm lý vì cả 2 khu cùng trong một tòa nhà. Bước ngoặt đến khi một đồng nghiệp bị dao mổ tử thi đâm vào tay và chết với triệu chứng hệt như sốt sản khoa. Semmelweis suy luận ngược: Các bác sĩ đi thẳng từ phòng mổ tử thi sang đỡ đẻ mà không rửa tay, mang 'hạt tử thi' truyền vào sản phụ.",
      "result": "Ông bắt buộc bác sĩ rửa tay bằng dung dịch Clo trước khi đỡ đẻ. Tỷ lệ tử vong lập tức rơi từ 18% xuống dưới 1%, đặt nền móng cho kỹ thuật vô trùng y khoa hiện đại."
    },
    "fatalPitfall": "Nhầm lẫn giữa Tương Quan và Nhân Quả: Thấy 2 hiện tượng xảy ra cùng lúc vội kết luận cái này sinh ra cái kia (Ví dụ: Thấy trời mưa to và doanh số giảm vội kết luận khách không mua vì trời mưa, trong khi nguyên nhân thực là website bị sập server).",
    "mindsetPractice": "Khi gặp một sự cố bất ngờ trong ngày (máy tính không bật được, bạn bè nổi giận), viết ra 3 giả thuyết nguyên nhân theo thứ tự từ đơn giản nhất đến phức tạp nhất và kiểm tra giả thuyết số 1 trước."
  },
  {
    "id": "lesson_three_laws_of_logic",
    "lessonNumber": 4,
    "sectionNumber": 1,
    "code": "LOGIC-04",
    "trackId": "logic",
    "trackName": "PHẦN I: TƯ DUY LOGIC & PHÂN TÍCH CHÂN LÝ",
    "name": "Ba Quy Luật Logic Bất Biến Của Vũ Trụ",
    "origName": "The Three Classical Laws of Thought",
    "master": "Aristotle (Metaphysics, Cuốn IV) · Parmenides",
    "academicSource": "Aristotle, Metaphysics (Book IV / Gamma); Leibniz, Nouveaux Essais; Russell, The Problems of Philosophy (Chương 7).",
    "icon": "shield",
    "color": "from-purple-600 via-pink-600 to-rose-600",
    "badge": "PHẦN I · BÀI 4 / 6: BỘ KHUNG THÉP CỦA TƯ DUY",
    "coreFormula": "1. ĐỒNG NHẤT: A ≡ A · 2. PHI MÂU THUẪN: ¬(A ∧ ¬A) · 3. BÀI TRUNG: A ∨ ¬A",
    "axiom": "Ba quy luật này là điều kiện tiên quyết tuyệt đối của mọi tư duy duy lý; chối bỏ chúng thì ngôn ngữ sụp đổ và không một khẳng định nào còn có ý nghĩa.",
    "summary": "Hòn đá tảng nền móng của toàn bộ lý trí con người do Aristotle đúc kết. Dù bạn là nhà khoa học, thẩm phán, lập trình viên hay triết gia, tư duy của bạn bắt buộc phải tuân thủ 3 quy luật sắt đá này nếu không muốn rơi vào trạng thái tâm thần phân liệt nhận thức.",
    "philosophicalRoots": [
      {
        "figure": "Aristotle (Metaphysics)",
        "concept": "Quy Luật Phi Mâu Thuẫn Là Nguyên Lý Chắc Chắn Nhất",
        "detail": "Khẳng định rằng một người không thể vừa tin một điều là đúng lại vừa tin chính điều đó là sai trong cùng một thời điểm và một mối quan hệ."
      },
      {
        "figure": "Parmenides (Thế kỷ 5 TCN)",
        "concept": "Tiên Đề Bản Thể Đồng Nhất",
        "detail": "Cái gì tồn tại thì tồn tại, cái gì không tồn tại thì không tồn tại; không thể có trạng thái lấp lửng vô nghĩa."
      }
    ],
    "algorithm": [
      {
        "step": 1,
        "title": "Bước 1: Áp dụng Luật Đồng Nhất (Law of Identity - A là A)",
        "desc": "Định nghĩa rõ ràng từng khái niệm quan trọng. Giữ nguyên ý nghĩa của từ ngữ từ đầu đến cuối cuộc tranh luận, tuyệt đối không đánh tráo khái niệm giữa chừng."
      },
      {
        "step": 2,
        "title": "Bước 2: Áp dụng Luật Phi Mâu Thuẫn (Law of Non-Contradiction)",
        "desc": "Kiểm tra hệ thống lập luận: Tuyệt đối không để tồn tại hai mệnh đề triệt tiêu lẫn nhau (Không thể vừa nói 'Tôi yêu tự do' nhưng lại đòi 'nhốt tất cả người bất đồng chính kiến')."
      },
      {
        "step": 3,
        "title": "Bước 3: Áp dụng Luật Bài Trung (Law of Excluded Middle - A hoặc Không-A)",
        "desc": "Một mệnh đề chân lý chỉ có thể Đúng hoặc Sai, không có trạng thái thứ ba nằm lơ lửng khi xét về mặt sự thật khách quan."
      },
      {
        "step": 4,
        "title": "Bước 4: Quét & Phá hủy các phát ngôn tự mâu thuẫn",
        "desc": "Nhận diện ngay các câu nói tự hủy diệt chính nó (Ví dụ: 'Mọi chân lý đều là tương đối' -> Nếu câu đó đúng thì chính câu đó cũng chỉ là tương đối, tức là vô giá trị!)."
      }
    ],
    "powerQuestions": [
      "Khái niệm tôi đang dùng có bị thay đổi ý nghĩa giữa đoạn đầu và đoạn cuối không?",
      "Lập luận này có đang chứa hai điều tự tát vào mặt nhau không?",
      "Tôi có đang dùng từ ngữ mơ hồ để trốn tránh việc xác định tính Đúng/Sai rõ ràng không?",
      "Nếu đối phương nói câu này, họ có đang tự phủ định chính tiền đề của họ không?"
    ],
    "canonicalCase": {
      "title": "Cách Aristotle bẻ gãy kẻ ngụy biện bằng Quy luật Phi mâu thuẫn",
      "context": "Một kẻ ngụy biện tuyên bố trước đám đông ở Athens: 'Không có gì là đúng hay sai cả, mọi điều đều vừa đúng vừa sai cùng một lúc!'.",
      "execution": "Aristotle bình thản hỏi: 'Vậy khi anh muốn đi sang thành phố Megara, tại sao anh lại bước đi trên con đường dẫn tới Megara mà không nhảy xuống một cái giếng bên đường? Rõ ràng trong hành động thực tế, anh biết rất rõ việc bước trên đường là ĐÚNG để tới đích, và nhảy xuống giếng là SAI!'.",
      "result": "Kẻ ngụy biện câm nín bỏ đi. Aristotle chứng minh rằng chính hành động sinh tồn của con người đã ngầm thừa nhận Quy luật phi mâu thuẫn là chân lý tuyệt đối."
    },
    "fatalPitfall": "Bẫy Đánh Tráo Khái Niệm Giữa Chừng (Equivocation Fallacy): Dùng cùng một từ ngữ nhưng ở vế trước hiểu theo nghĩa đen, vế sau hiểu theo nghĩa bóng để lừa người nghe.",
    "mindsetPractice": "Tự rà soát lại niềm tin của bản thân: Có điều gì bạn đang vừa mong muốn (ví dụ: muốn giàu có) nhưng trong tiềm thức lại vừa thù ghét (cho rằng người giàu là xấu xa)? Đó chính là mâu thuẫn nội tại đang kìm hãm bạn."
  },
  {
    "id": "lesson_formal_logic",
    "lessonNumber": 5,
    "sectionNumber": 1,
    "code": "LOGIC-05",
    "trackId": "logic",
    "trackName": "PHẦN I: TƯ DUY LOGIC & PHÂN TÍCH CHÂN LÝ",
    "name": "Logic Hình Thức & Bảng Chân Trị",
    "origName": "Formal Symbolic Logic & Truth Tables",
    "master": "George Boole (1854) · Gottlob Frege · Claude Shannon",
    "academicSource": "Boole, An Investigation of the Laws of Thought (1854); Frege, Begriffsschrift (1879); Shannon, A Symbolic Analysis of Relay and Switching Circuits (1938).",
    "icon": "binary",
    "color": "from-blue-600 via-cyan-600 to-indigo-600",
    "badge": "PHẦN I · BÀI 5 / 6: TOÁN HỌC CHÂN LÝ SỐ",
    "coreFormula": "P ∧ Q (AND) · P ∨ Q (OR) · ¬P (NOT) · P → Q (IF-THEN) ➔ MA TRẬN CHÂN TRỊ {0, 1}",
    "axiom": "Tách hoàn toàn cảm xúc và văn phong hoa mỹ ra khỏi mệnh đề; chỉ đánh giá cấu trúc hình thức bằng đại số logic nhị phân.",
    "summary": "Nền tảng của toàn bộ ngành khoa học máy tính và tư duy chính xác cao. Dạy não bộ phân tích mọi câu nói phức tạp thành các toán tử AND, OR, NOT, IF-THEN để phát hiện ngay lập tức lỗi ngụy biện hình thức.",
    "philosophicalRoots": [
      {
        "figure": "George Boole (1815 – 1864)",
        "concept": "Đại Số Logic Boole",
        "detail": "Biến các mệnh đề triết học thành các phép toán đại số với 2 giá trị chân trị 1 (True) và 0 (False)."
      },
      {
        "figure": "Claude Shannon (1916 – 2001)",
        "concept": "Mạch Logic Số & Kỷ Nguyên Số",
        "detail": "Ứng dụng đại số Boole vào rơ-le điện tử để tạo ra máy tính điện tử hiện đại."
      }
    ],
    "algorithm": [
      {
        "step": 1,
        "title": "Bước 1: Hình thức hóa câu nói thành biến số",
        "desc": "Gán các mệnh đề cơ bản thành các biến P, Q, R (Ví dụ: P = 'Học tập chăm chỉ', Q = 'Đạt kết quả xuất sắc')."
      },
      {
        "step": 2,
        "title": "Bước 2: Xác định toán tử liên kết logic",
        "desc": "Xác định câu nối là VÀ (AND - ∧), HOẶC (OR - ∨), PHỦ ĐỊNH (NOT - ¬) hay NẾU... THÌ... (IMPLICATION - →)."
      },
      {
        "step": 3,
        "title": "Bước 3: Lập bảng chân trị kiểm chứng mọi trường hợp",
        "desc": "Thử mọi trường hợp Đúng/Sai để xem kết luận có phải là chân lý hằng đúng (Tautology) hay mâu thuẫn."
      },
      {
        "step": 4,
        "title": "Bước 4: Phát hiện lỗi ngụy biện hình thức",
        "desc": "Kiểm tra xem lập luận có mắc lỗi 'Khẳng định hệ quả' (P→Q, Q do đó P) hay 'Phủ định tiền đề' (P→Q, ¬P do đó ¬Q) không."
      }
    ],
    "powerQuestions": [
      "Mệnh đề này có thể viết lại thành công thức IF... THEN chuẩn xác không?",
      "Điều kiện này là điều kiện Cần (Necessary) hay điều kiện Đủ (Sufficient)?",
      "Nếu biến P sai thì toàn bộ mệnh đề có sụp đổ không?",
      "Tôi có đang bị ngôn từ cảm xúc đánh lừa một cấu trúc logic rỗng tuếch không?"
    ],
    "canonicalCase": {
      "title": "Cách Claude Shannon sáng chế ra máy tính số từ đại số Boole",
      "context": "Trước năm 1937, kỹ thuật chuyển mạch điện thoại cực kỳ lộn xộn, dựa vào kinh nghiệm thợ điện mà không có lý thuyết toán học.",
      "execution": "Claude Shannon nhận ra công tắc mở = 0, đóng = 1 khớp hoàn hảo với đại số Boole. Ông dùng các cổng logic AND/OR/NOT để thiết kế mạch tính toán số tự động.",
      "result": "Khai sinh toàn bộ ngành khoa học máy tính thế giới, tạo tiền đề cho mọi vi xử lý máy tính và điện thoại thông minh ngày nay."
    },
    "fatalPitfall": "Lỗi Khẳng định Hệ quả (Affirming the Consequent): Thấy Q xảy ra vội kết luận P đã xảy ra (Ví dụ: 'Nếu trời mưa thì đường ướt. Đường đang ướt, vậy trời vừa mưa!' -> Sai vì xe rửa đường vừa đi qua).",
    "mindsetPractice": "Lấy một điều khoản trong hợp đồng bảo hiểm hoặc hợp đồng lao động và viết lại dưới dạng bảng chân trị IF...THEN để tìm kẽ hở."
  },
  {
    "id": "lesson_informal_logic",
    "lessonNumber": 6,
    "sectionNumber": 1,
    "code": "LOGIC-06",
    "trackId": "logic",
    "trackName": "PHẦN I: TƯ DUY LOGIC & PHÂN TÍCH CHÂN LÝ",
    "name": "Logic Phi Hình Thức & Bộ Lọc 15 Ngụy Biện Đời Thực",
    "origName": "Informal Logic & Fallacy Detection Radar",
    "master": "Aristotle (Sophistical Refutations) · Douglas Walton · Carl Sagan",
    "academicSource": "Aristotle, On Sophistical Refutations; Douglas Walton, Informal Logic (Cambridge, 2008); Carl Sagan, The Demon-Haunted World (1995).",
    "icon": "alert-octagon",
    "color": "from-red-600 via-rose-600 to-pink-600",
    "badge": "PHẦN I · BÀI 6 / 6: KHO VŨ KHÍ BẺ GÃY THAO TÚNG",
    "coreFormula": "LẬP LUẬN RÁC = CẢM XÚC KÍCH ĐỘNG + DỮ LIỆU SAI LỆCH + CẤU TRÚC NGỤY BIỆN BẪY NÃO",
    "axiom": "Một kết luận dù nghe rất ngọt ngào, cảm động hoặc được hàng triệu người tin theo vẫn hoàn toàn là rác rưởi nếu cấu trúc lập luận chứa ngụy biện.",
    "summary": "Vũ khí tự vệ nhận thức thực chiến số 1 trong thế giới truyền thông, mạng xã hội và tranh luận đời thường. Giúp bộ não miễn nhiễm hoàn toàn với các chiêu trò thao túng tâm lý, ngụy biện công kích và lừa dối tinh vi.",
    "philosophicalRoots": [
      {
        "figure": "Aristotle (384 – 322 TCN)",
        "concept": "Vạch Trần Phái Ngụy Biện (Sophistical Refutations)",
        "detail": "Hệ thống hóa toàn bộ các chiêu trò xảo biện mà các ngụy biện gia (Sophists) dùng để thao túng công lý tại tòa án Hy Lạp."
      },
      {
        "figure": "Carl Sagan (1934 – 1996)",
        "concept": "Bộ Dụng Cụ Phát Hiện Nhảm Nhí (The Baloney Detection Kit)",
        "detail": "Bộ quy tắc khoa học giúp công dân thế kỷ 21 không bị lừa bởi mê tín, quảng cáo bẩn và chính trị mị dân."
      }
    ],
    "algorithm": [
      {
        "step": 1,
        "title": "Bước 1: Tách rời cảm xúc ra khỏi nội dung tranh luận",
        "desc": "Không quan tâm đối phương nói to hay nhỏ, khóc hay cười, địa vị cao hay thấp. Chỉ nhìn vào: Tiền đề là gì? Bằng chứng ở đâu?"
      },
      {
        "step": 2,
        "title": "Bước 2: Quét 5 ngụy biện phổ biến nhất",
        "desc": "Kiểm tra xem họ có: 1. Tấn công cá nhân (Ad Hominem)? 2. Bóp méo ý bạn (Straw Man)? 3. Lôi đám đông ra ép bạn (Ad Populum)? 4. Ép chọn 2 cực đoan (False Dilemma)? 5. Đánh tráo chủ đề không?"
      },
      {
        "step": 3,
        "title": "Bước 3: Yêu cầu gánh nặng chứng minh (Burden of Proof)",
        "desc": "Người đưa ra khẳng định bất thường phải là người đưa ra bằng chứng, không được bắt người khác phải đi chứng minh điều đó là sai."
      },
      {
        "step": 4,
        "title": "Bước 4: Bẻ gãy bằng câu hỏi Socratic sắc bén",
        "desc": "Đặt lại câu hỏi lột trần lỗ hổng logic mà không cần phải tranh cãi gay gắt hay xúc phạm đối phương."
      }
    ],
    "powerQuestions": [
      "Đối phương đang tranh luận vào vấn đề hay đang công kích cá nhân tôi?",
      "Ý kiến này có bằng chứng khoa học độc lập kiểm chứng không hay chỉ là lời khẳng định suông?",
      "Họ có đang cố tình giấu nhẹm phương án lựa chọn thứ 3 để ép tôi vào chân tường không?",
      "Ai là người được hưởng lợi tài chính nếu tôi tin vào lời ngụy biện này?"
    ],
    "canonicalCase": {
      "title": "Cách Abraham Lincoln giải oan cho thân chủ bằng việc vạch trần ngụy biện nhân chứng",
      "context": "Năm 1858, thân chủ của Lincoln bị buộc tội giết người dựa trên lời khai của một nhân chứng duy nhất tuyên bố: 'Tôi nhìn thấy rõ mặt hắn bắn súng vào lúc 10 giờ đêm nhờ ánh trăng tròn vằng vặc trên đỉnh đầu'.",
      "execution": "Lincoln không tranh cãi to tiếng. Ông bình tĩnh lôi ra một cuốn Niên giám thiên văn năm đó và cho bồi thẩm đoàn xem: Vào đúng đêm xảy ra vụ án, mặt trăng đang ở chu kỳ trăng khuyết và đã lặn mất từ trước 10 giờ đêm! Nhân chứng hoàn toàn bịa đặt dưới ánh trăng không hề tồn tại.",
      "result": "Thân chủ của Lincoln được tuyên trắng án ngay lập tức. Đây là bài học kinh điển về sức mạnh hủy diệt của sự thật khách quan trước lời khai ngụy biện."
    },
    "fatalPitfall": "Ngụy biện Phản công (Tu Quoque / 'Mày cũng thế!'): Khi bị chỉ trích sai sót, thay vì sửa chữa lại quay sang nói 'Anh cũng từng làm sai như thế thì có tư cách gì nói tôi!' — đây là cách trốn tránh trách nhiệm ấu trĩ nhất.",
    "mindsetPractice": "Mở một bài báo mạng hoặc bình luận tranh cãi trên mạng xã hội, gạch chân và gọi tên chính xác ít nhất 2 loại ngụy biện mà người viết đang sử dụng."
  },
  {
    "id": "lesson_inversion",
    "code": "STRAT-05",
    "trackId": "strategy",
    "trackName": "II. Chiến Lược & Quyết Định Sinh Tử",
    "name": "Tư Duy Nghịch Đảo",
    "origName": "Inversion Thinking (Invert, Always Invert)",
    "master": "Carl Gustav Jacob Jacobi (Toán học Đức) & Charlie Munger (Berkshire Hathaway)",
    "academicSource": "C.G. Jacobi, Gesammelte Werke; Charlie Munger, Poor Charlie's Almanack (The Psychology of Human Misjudgment); Warren Buffett Annual Letters.",
    "icon": "rotate-ccw",
    "color": "from-amber-600 via-orange-600 to-red-600",
    "badge": "Phòng Thủ Sinh Tử Tuyệt Đối",
    "axiom": "Nhiều bài toán phức tạp trong vũ trụ và đời sống không thể giải quyết bằng cách đi thẳng về phía trước; bạn chỉ giải được khi lật ngược lại toàn bộ quá trình.",
    "summary": "Người tầm thường hỏi: 'Làm sao để thành công? Làm sao để giàu có?'. Đại sư tư duy lật ngược lại: 'Làm sao để chắc chắn thất bại, mất sạch tiền và bất hạnh?'. Sau đó, lập quy tắc sắt triệt tiêu toàn bộ những điều đó.",
    "algorithm": [
      {
        "step": 1,
        "title": "Xác định mục tiêu và ĐẢO NGƯỢC đề bài 180 độ",
        "desc": "Nếu mục tiêu là 'Dự án thành công rực rỡ', lật ngược thành: 'Làm sao để dự án này nát bét và thất bại thảm hại nhất có thể?'."
      },
      {
        "step": 2,
        "title": "Lập Danh Sách Tử Thần (Death List)",
        "desc": "Liệt kê chi tiết 10 hành động ngu ngốc nhất, 10 sai lầm chí mạng dẫn thẳng tới sự sụp đổ đó."
      },
      {
        "step": 3,
        "title": "Thực hiện Kỹ thuật Pre-Mortem (Khám nghiệm tử thi dự án)",
        "desc": "Tưởng tượng 1 năm sau dự án đã chết. Tìm ra nguyên nhân số 1 giết chết nó là gì."
      },
      {
        "step": 4,
        "title": "Dựng rào chắn sinh tử (Anti-Failure Safeguards)",
        "desc": "Thiết lập hệ thống kiểm soát và nguyên tắc không bao giờ phạm phải các sai lầm trong danh sách tử thần."
      }
    ],
    "powerQuestions": [
      "Điều ngu ngốc nhất mình có thể làm lúc này là gì? (Sau đó tránh xa nó)",
      "Nếu muốn phá hỏng hoàn toàn sức khỏe, trí tuệ hoặc sự nghiệp của mình, mình sẽ làm gì mỗi ngày?",
      "Tôi muốn biết nơi nào tôi sẽ chết, để tôi không bao giờ bén mảng tới đó! (Charlie Munger)"
    ],
    "canonicalCase": {
      "title": "Triết lý đầu tư huyền thoại của Charlie Munger và Warren Buffett",
      "context": "Phố Wall đầy rẫy các thiên tài toán học và quỹ đầu cơ cố gắng tìm kiếm các cổ phiếu tăng trưởng đột biến 1.000%, nhưng đa số đều phá sản trong các đợt khủng hoảng.",
      "execution": "Munger & Buffett dùng Tư duy Nghịch đảo: Họ không tìm cách thông minh xuất chúng mỗi ngày. Họ chỉ tập trung vào việc: KHÔNG BAO GIỜ làm những việc ngu ngốc (không dùng đòn bẩy tài chính quá mức, không đầu tư vào thứ mình không hiểu, không hợp tác với người thiếu liêm chính).",
      "result": "Berkshire Hathaway đạt mức tăng trưởng hơn 4.000.000% trong 60 năm, vượt trội toàn bộ lịch sử tài chính nhân loại."
    },
    "fatalPitfall": "Lạc quan tếu (Blind Optimism): Chỉ mơ mộng về viễn cảnh màu hồng của chiến thắng mà phớt lờ hoàn toàn các rủi ro chết người hiển hiện trước mắt.",
    "mindsetPractice": "Mỗi khi lên kế hoạch cho một tuần mới, hãy dành 5 phút viết ra: 'Điều gì sẽ phá nát tuần làm việc này của mình?' (Ví dụ: thức khuya, lướt điện thoại 3 tiếng, sa đà tranh cãi). Đặt báo thức chặn đứng những hành vi đó.",
    "lessonNumber": 7
  },
  {
    "id": "lesson_second_order_thinking",
    "code": "STRAT-06",
    "trackId": "strategy",
    "trackName": "II. Chiến Lược & Quyết Định Sinh Tử",
    "name": "Tư Duy Bậc Hai & Bậc Cao",
    "origName": "Second-Order & Higher-Order Thinking",
    "master": "Howard Marks (Oaktree Capital) & Garrett Hardin (Nhà sinh thái học)",
    "academicSource": "Howard Marks, The Most Important Thing: Uncommon Sense for the Thoughtful Investor; Garrett Hardin, Filters Against Folly; Frédéric Bastiat, That Which Is Seen, and That Which Is Not Seen (1850).",
    "icon": "git-branch",
    "color": "from-purple-600 to-pink-600",
    "badge": "Tầm Nhìn Xuyên Thời Gian",
    "axiom": "Hệ quả Bậc 1 thường hấp dẫn và ngay tức thì, nhưng hệ quả Bậc 2 và Bậc 3 mới là thứ thực sự quyết định vận mệnh dài hạn.",
    "summary": "Người bình thường chỉ nhìn thấy kết quả trước mắt (Hệ quả bậc 1). Người có tư duy bậc thầy luôn hỏi: 'Và rồi sau đó thì sao nữa?'. Họ sẵn sàng chịu đựng cái đau ngắn hạn để thu hoạch lợi ích khổng lồ dài hạn.",
    "algorithm": [
      {
        "step": 1,
        "title": "Nhận diện Hệ Quả Bậc 1 (First-order consequence)",
        "desc": "Xác định kết quả tức thì xuất hiện ngay sau khi ra quyết định (thường đem lại cảm giác dễ chịu hoặc giải quyết tạm thời)."
      },
      {
        "step": 2,
        "title": "Truy vấn Hệ Quả Bậc 2 (3 tháng - 1 năm)",
        "desc": "Hỏi: 'Khi kết quả Bậc 1 xảy ra, người khác sẽ phản ứng thế nào? Hệ thống sẽ tự điều chỉnh ra sao?'."
      },
      {
        "step": 3,
        "title": "Truy vấn Hệ Quả Bậc 3 (3 năm - 10 năm)",
        "desc": "Đánh giá tác động cộng dồn theo thời gian: Liệu quyết định này có tạo ra một quả bom nổ chậm trong tương lai không?"
      },
      {
        "step": 4,
        "title": "Lựa chọn phương án có Bậc 1 khó khăn nhưng Bậc 2 & 3 rực rỡ",
        "desc": "Quy luật thép: Mọi thứ gây nghiện và phá hủy con người đều có Bậc 1 ngọt ngào nhưng Bậc 2 đắng ngắt; ngược lại, việc rèn luyện kỷ luật có Bậc 1 vất vả nhưng Bậc 2 & 3 vinh quang."
      }
    ],
    "powerQuestions": [
      "Và rồi sau đó chuyện gì sẽ xảy ra? (And then what?)",
      "Quyết định giải quyết vấn đề hôm nay có vô tình tạo ra một vấn đề còn tồi tệ hơn vào năm sau không?",
      "Đối thủ, thị trường và con người sẽ thay đổi hành vi như thế nào để phản ứng lại nước đi này của tôi?"
    ],
    "canonicalCase": {
      "title": "Hiệu ứng Rắn Hổ Mang (The Cobra Effect) tại thuộc địa Ấn Độ",
      "context": "Chính quyền thực dân Anh ở Delhi muốn diệt rắn hổ mang vì chúng quá nhiều. Họ đưa ra chính sách: Cứ nộp 1 đuôi rắn hổ mang sẽ được nhận tiền thưởng (Hệ quả bậc 1: người dân tích cực săn rắn nộp).",
      "execution": "Nhưng Hệ quả bậc 2 bắt đầu phát tác: Người dân nhận ra đi săn trong rừng quá mệt, nên họ lập trang trại bí mật nuôi rắn hổ mang để cắt đuôi đổi tiền thưởng! Khi chính quyền phát hiện ra và hủy bỏ tiền thưởng, người nuôi rắn thả hàng triệu con rắn vô giá trị ra đường, khiến số lượng rắn hổ mang tăng gấp 10 lần trước đó.",
      "result": "Một quyết định tư duy bậc 1 nông cạn đã tạo ra thảm họa bậc 2 khổng lồ."
    },
    "fatalPitfall": "Cận thị nhận thức (Temporal Myopia): Đánh đổi tương lai dài hạn để đổi lấy sự thỏa mãn cảm xúc tầm thường trong 10 phút trước mắt.",
    "mindsetPractice": "Trước khi đưa ra bất kỳ quyết định lớn nào (mua sắm, ký hợp đồng, nói một câu quan trọng), dừng lại 30 giây và tự hỏi 3 mốc thời gian: 10 phút sau thế nào? 10 tháng sau thế nào? 10 năm sau thế nào? (Quy tắc 10/10/10).",
    "lessonNumber": 8
  },
  {
    "id": "lesson_game_theory",
    "code": "STRAT-07",
    "trackId": "strategy",
    "trackName": "II. Chiến Lược & Quyết Định Sinh Tử",
    "name": "Tư Duy Lý Thuyết Trò Chơi & Cân Bằng Nash",
    "origName": "Game Theory & Strategic Equilibrium",
    "master": "John von Neumann (1944) & John Nash (Nobel 1994) & Thomas Schelling (Nobel 2005)",
    "academicSource": "Von Neumann & Morgenstern, Theory of Games and Economic Behavior; John Nash, Equilibrium points in n-person games (PNAS 1950); Schelling, The Strategy of Conflict.",
    "icon": "swords",
    "color": "from-rose-600 via-pink-600 to-indigo-600",
    "badge": "Cờ Vua Nhận Thức Tối Thượng",
    "axiom": "Trong một tương tác chiến lược, kết quả của bạn không chỉ phụ thuộc vào nước đi của chính bạn, mà phụ thuộc vào việc bạn dự đoán chính xác nước đi của người khác và cách họ dự đoán nước đi của bạn.",
    "summary": "Nghệ thuật dự đoán hành vi con người và tìm ra chiến lược tối ưu trong các tình huống cạnh tranh, đàm phán, hợp tác hoặc đối đầu sinh tử.",
    "algorithm": [
      {
        "step": 1,
        "title": "Xác định Người Chơi & Động Cơ Cốt Lõi",
        "desc": "Ai là các bên tham gia? Họ thực sự muốn gì? Lợi ích cốt lõi của họ là tiền bạc, quyền lực, danh tiếng hay sự an toàn?"
      },
      {
        "step": 2,
        "title": "Lập Ma Trận Lợi Ích (Payoff Matrix)",
        "desc": "Với mỗi nước đi khả dĩ của bạn (Hợp tác / Cạnh tranh), đối phương có những lựa chọn nào và kết quả nhận về của đôi bên là gì?"
      },
      {
        "step": 3,
        "title": "Tìm Chiến Lược Thống Trị (Dominant Strategy)",
        "desc": "Có nước cờ nào mà dù đối phương làm bất cứ điều gì, nó vẫn đem lại kết quả tốt nhất cho bạn không?"
      },
      {
        "step": 4,
        "title": "Thiết lập Trạng Thái Cân Bằng Nash (Nash Equilibrium)",
        "desc": "Điểm mà tại đó không ai có động cơ đơn phương thay đổi nước cờ nếu người kia giữ nguyên chiến lược."
      }
    ],
    "powerQuestions": [
      "Họ nghĩ rằng tôi sẽ làm gì? Và họ sẽ phản ứng ra sao dựa trên suy nghĩ đó?",
      "Trò chơi này là Trò Chơi Tổng Bằng Không (Zero-Sum - ta thắng người thua) hay Trò Chơi Hợp Tác Cùng Thắng (Positive-Sum)?",
      "Làm sao để thay đổi luật chơi hoặc cơ chế thưởng phạt để đối phương tự nguyện chọn hợp tác?"
    ],
    "canonicalCase": {
      "title": "Chiến lược 'Ăn Miếng Trả Miếng' (Tit for Tat) của Robert Axelrod",
      "context": "Giáo sư Robert Axelrod tại Đại học Michigan tổ chức giải đấu máy tính mô phỏng 'Thế lưỡng nan của tù nhân' (Prisoner's Dilemma) lặp lại nhiều vòng giữa các nhà toán học, kinh tế học và lý thuyết trò chơi hàng đầu thế giới.",
      "execution": "Chương trình đơn giản nhất của nhà tâm lý học Anatol Rapoport chiến thắng tuyệt đối: 1. Vòng 1 luôn chọn Hợp Tác; 2. Từ vòng 2 trở đi, làm y hệt nước cờ đối phương vừa làm ở vòng trước (đối phương hợp tác thì hợp tác, đối phương phản bội thì trừng phạt ngay lập tức, đối phương hối lỗi hợp tác lại thì tha thứ ngay).",
      "result": "Chứng minh quy luật toán học vĩnh cửu: Trong các mối quan hệ lâu dài, lòng tốt có nguyên tắc, rõ ràng và biết trừng phạt kẻ phản bội luôn đánh bại sự xảo quyệt."
    },
    "fatalPitfall": "Nhầm lẫn giữa Trò Chơi Một Lần (One-shot game) và Trò Chơi Lặp Lại Vô Hạn (Repeated game). Trò chơi lặp lại đòi hỏi uy tín và danh dự tuyệt đối.",
    "mindsetPractice": "Trong bất kỳ cuộc đàm phán nào, hãy đặt mình vào ghế của đối phương và tự hỏi: 'Nếu mình là họ, điều kiện nào bắt buộc phải có để mình chịu ký hợp đồng mà không cảm thấy bị ép uổng?'.",
    "lessonNumber": 9
  },
  {
    "id": "lesson_circle_of_competence",
    "code": "STRAT-08",
    "trackId": "strategy",
    "trackName": "II. Chiến Lược & Quyết Định Sinh Tử",
    "name": "Tư Duy Vòng Tròn Năng Lực",
    "origName": "Circle of Competence",
    "master": "Warren Buffett & Charlie Munger (Berkshire Hathaway)",
    "academicSource": "Warren Buffett, 1996 Berkshire Hathaway Shareholder Letter; Tom Watson Sr. (Founder of IBM); Epictetus (Discourses).",
    "icon": "target",
    "color": "from-emerald-600 via-teal-600 to-cyan-700",
    "badge": "Tự Biết Mình - Vô Địch Tự Nhiên",
    "axiom": "Kích thước của vòng tròn năng lực không quan trọng; điều sinh tử quyết định thành bại là việc bạn biết chính xác ranh giới của nó nằm ở đâu và tuyệt đối ở yên bên trong.",
    "summary": "Người thông minh bình thường nghĩ mình biết tất cả và chết vì sự tự phụ. Bậc thầy tư duy phân biệt rõ như ban ngày giữa: 1. Những gì mình thực sự hiểu sâu đến tận tủy tủy; và 2. Những gì mình chỉ có chút kiến thức bề nổi vay mượn.",
    "algorithm": [
      {
        "step": 1,
        "title": "Vẽ ranh giới trung thực tuyệt đối",
        "desc": "Liệt kê những lĩnh vực bạn có kinh nghiệm thực chiến dày dạn, có thể giải thích chi tiết mọi cơ chế vận hành từ số 0 mà không cần tra cứu."
      },
      {
        "step": 2,
        "title": "Xác định Vùng Chết (Out-of-Circle)",
        "desc": "Thẳng thắn thừa nhận những lĩnh vực bạn chỉ mới đọc vài bài báo hoặc nghe người khác nói (tiền số, công nghệ mới, thị trường lạ)."
      },
      {
        "step": 3,
        "title": "Nói 3 từ quyền lực: 'TÔI KHÔNG BIẾT'",
        "desc": "Khi đối mặt với cơ hội nằm ngoài vòng tròn, không xấu hổ, từ chối ngay lập tức mà không sợ bỏ lỡ (No FOMO)."
      },
      {
        "step": 4,
        "title": "Mở rộng vòng tròn bằng kỷ luật sắt",
        "desc": "Chỉ mở rộng biên giới của vòng tròn thông qua hàng trăm giờ nghiên cứu sâu và thử nghiệm vi mô, không mở rộng bằng ảo tưởng."
      }
    ],
    "powerQuestions": [
      "Tôi có lợi thế cạnh tranh độc nhất nào trong lĩnh vực này so với 99% những người khác?",
      "Tôi thực sự hiểu sâu sắc điều này, hay tôi chỉ đang phát biểu lại ý kiến của một chuyên gia nào đó trên mạng?",
      "Nếu tôi sai ở đây, cái giá phải trả có làm tôi gục ngã không?"
    ],
    "canonicalCase": {
      "title": "Warren Buffett từ chối bong bóng Dot-com năm 1999",
      "context": "Năm 1999, cả Phố Wall phát cuồng vì các công ty internet mới thành lập, cổ phiếu tăng 500% chỉ sau một đêm. Các nhà báo chế giễu Buffett là 'ông già lỗi thời hết thời' vì không mua cổ phiếu công nghệ nào.",
      "execution": "Buffett bình thản tuyên bố: 'Tôi không hiểu công nghệ này sẽ kiếm ra dòng tiền thật như thế nào trong 10 năm tới. Nó nằm ngoài vòng tròn năng lực của tôi, nên tôi sẽ không bỏ 1 xu nào vào đó'.",
      "result": "Năm 2000-2001, bong bóng công nghệ nổ tung, hàng ngàn tỷ USD bốc hơi, vô số quỹ đầu tư phá sản. Trong khi đó, tài sản của Buffett vẫn an toàn tuyệt đối và tiếp tục tăng trưởng."
    },
    "fatalPitfall": "Bẫy tài xế của Max Planck (Chauffeur Knowledge): Kiến thức của tài xế thuộc lòng bài phát biểu nhưng không hiểu bản chất bên trong, dễ nhầm lẫn mình là chuyên gia.",
    "mindsetPractice": "Lập một danh sách 'Những điều tôi quyết định KHÔNG tham gia' (Not-To-Do List). Bất cứ cơ hội nào mời gọi nằm trong danh sách này, lập tức từ chối trong 3 giây.",
    "lessonNumber": 10
  },
  {
    "id": "lesson_regret_minimization",
    "code": "STRAT-09",
    "trackId": "strategy",
    "trackName": "II. Chiến Lược & Quyết Định Sinh Tử",
    "name": "Khung Tối Thiểu Hóa Hối Tiếc",
    "origName": "Regret Minimization Framework",
    "master": "Jeff Bezos (Sáng lập Amazon) & Bronnie Ware (The Top Five Regrets of the Dying)",
    "academicSource": "Jeff Bezos, 1994 Princeton University Interview & Speech; Bronnie Ware, The Top Five Regrets of the Dying (Hay House); Daniel Kahneman on Regret Theory.",
    "icon": "compass",
    "color": "from-blue-700 via-indigo-700 to-amber-600",
    "badge": "La Bàn Cuộc Đời 80 Tuổi",
    "axiom": "Khi nhìn lại cuộc đời ở tuổi 80, con người hiếm khi hối hận vì những điều mình đã thử làm mà thất bại; họ hầu như luôn đau đớn tột cùng vì những điều mình đã KHÔNG DÁM THỬ LÀM.",
    "summary": "Công cụ ra quyết định mang tầm nhìn thế kỷ giúp gạt bỏ hoàn toàn nỗi sợ hãi vụn vặt ngắn hạn (sợ mất mặt, sợ mất việc, sợ người khác dị nghị) để dấn thân vào những sứ mệnh vĩ đại nhất.",
    "algorithm": [
      {
        "step": 1,
        "title": "Dự phóng tâm thức về tuổi 80",
        "desc": "Nhắm mắt lại, tưởng tượng bạn đã 80 tuổi, đang ngồi trên ghế bập bênh và nhìn lại toàn bộ quãng đời đã qua."
      },
      {
        "step": 2,
        "title": "Đặt lên bàn cân nỗi hối tiếc",
        "desc": "Hỏi: 'Nếu mình thử làm việc này và thất bại thê thảm, ở tuổi 80 mình có hối tiếc vì đã thử không?' (Đáp án hầu như luôn là KHÔNG)."
      },
      {
        "step": 3,
        "title": "Hỏi câu hỏi tử thần ngược lại",
        "desc": "Hỏi: 'Nếu mình KHÔNG BAO GIỜ dám làm việc này và để cả đời trôi qua trong an toàn tầm thường, ở tuổi 80 mình có hối hận đến cắn rứt lương tâm không?'."
      },
      {
        "step": 4,
        "title": "Hành động dứt khoát xóa tan tiếng ồn",
        "desc": "Nếu đáp án ở Bước 3 là CÓ, toàn bộ các nỗi sợ hãi hiện tại (tiền lương, sĩ diện) trở nên vô nghĩa. Ra quyết định hành động ngay."
      }
    ],
    "powerQuestions": [
      "Ở tuổi 80, tôi sẽ tự hào vì đã dũng cảm dấn thân hay sẽ cay đắng vì đã chọn sống an phận nhát gan?",
      "Nỗi sợ hiện tại của tôi là sợ mất tiền thật hay chỉ là sợ tổn thương cái tôi sĩ diện trước mắt người khác?",
      "Kịch bản tệ nhất nếu thất bại là gì? Tôi có thể chịu đựng được nó không?"
    ],
    "canonicalCase": {
      "title": "Khoảnh khắc Jeff Bezos quyết định bỏ Phố Wall để sáng lập Amazon (1994)",
      "context": "Bezos đang là Phó chủ tịch trẻ nhất của quỹ đầu tư D.E. Shaw danh giá ở New York với mức lương thưởng hàng triệu USD. Ông phát hiện internet tăng trưởng 2.300% mỗi năm và muốn mở hiệu sách online.",
      "execution": "Sếp của ông khuyên: 'Đó là ý tưởng hay cho một người chưa có việc làm tốt, nhưng cậu đang có sự nghiệp quá tuyệt vời'. Bezos dùng Khung Tối Thiểu Hóa Hối Tiếc: Ông biết ở tuổi 80, ông sẽ không bao giờ hối hận vì đã bỏ khoản thưởng cuối năm 1994, nhưng ông sẽ day dứt cả đời nếu không tham gia vào cuộc cách mạng Internet.",
      "result": "Ông nộp đơn xin nghỉ việc ngay trong tuần, bay sang Seattle mở Amazon và thay đổi toàn bộ nền thương mại điện tử thế giới."
    },
    "fatalPitfall": "Bẫy lồng vàng (Golden Handcuffs): Bị trói buộc bởi mức lương ổn định và sự tiện nghi giả tạo khiến bạn trì hoãn ước mơ lớn cho đến khi quá muộn.",
    "mindsetPractice": "Viết ra 1 điều bạn hằng khao khát thực hiện suốt 1 năm qua nhưng vẫn trì hoãn vì sợ rủi ro. Soi nó qua lăng kính tuổi 80 và lên lịch thực hiện bước đầu tiên ngay hôm nay.",
    "lessonNumber": 11
  },
  {
    "id": "lesson_opportunity_sunk_cost",
    "code": "STRAT-10",
    "trackId": "strategy",
    "trackName": "II. Chiến Lược & Quyết Định Sinh Tử",
    "name": "Tư Duy Chi Phí Cơ Hội & Triệt Tiêu Chi Phí Chìm",
    "origName": "Opportunity Cost & Sunk Cost Fallacy Eraser",
    "master": "Kinh tế học cổ điển (Friedrich von Wieser) & Daniel Kahneman & Richard Thaler (Nobel 2017)",
    "academicSource": "Friedrich von Wieser, Theory of Social Economy (1914); Thaler, Toward a positive theory of consumer choice; Kahneman & Tversky, Prospect Theory.",
    "icon": "dollar-sign",
    "color": "from-amber-600 to-emerald-600",
    "badge": "Bộ Lọc Nguồn Lực Tối Thượng",
    "axiom": "1. Cái giá thực sự của bất cứ thứ gì là giá trị của sự lựa chọn tốt nhất tiếp theo mà bạn phải từ bỏ để có được nó. 2. Tiền bạc, thời gian và công sức đã đổ ra trong quá khứ là biến số không thể cứu vãn, không được phép đưa vào phương trình tính toán cho tương lai.",
    "summary": "Người dại dột tiếp tục ăn một bát phở thối chỉ vì 'đã lỡ trả tiền'. Bậc thầy kinh tế học cắt đứt ngay lập tức mọi chi phí chìm và chỉ nhìn về phía trước: 'Từng giây từng phút tiếp theo, đâu là nơi sinh lời cao nhất cho cuộc đời tôi?'",
    "algorithm": [
      {
        "step": 1,
        "title": "Nhận diện Chi Phí Chìm (Sunk Cost Identification)",
        "desc": "Khoanh vùng số tiền, công sức, thời gian đã đổ vào dự án/mối quan hệ/khoản đầu tư thất bại. Tự nhủ: 'Dù làm gì thì số này cũng vĩnh viễn không quay lại'."
      },
      {
        "step": 2,
        "title": "Xóa sạch quá khứ khỏi bảng tính",
        "desc": "Định giá dự án ở thời điểm hiện tại: Nếu hôm nay bạn chưa từng bỏ 1 xu nào vào đây, bạn có sẵn sàng bỏ tiền mua lại nó không?"
      },
      {
        "step": 3,
        "title": "Tính toán Chi Phí Cơ Hội (Opportunity Cost Calculation)",
        "desc": "Nếu rút toàn bộ thời gian/tiền bạc còn lại ra và đầu tư vào cơ hội tốt nhất tiếp theo, lợi nhuận kỳ vọng là bao nhiêu?"
      },
      {
        "step": 4,
        "title": "Cắt lỗ không cảm xúc (Cold Execution)",
        "desc": "Nếu cơ hội mới vượt trội, lập tức cắt bỏ dự án cũ trong 1 nốt nhạc mà không một chút tiếc nuối."
      }
    ],
    "powerQuestions": [
      "Tôi đang tiếp tục làm điều này vì nó thực sự có tương lai, hay chỉ vì tôi tiếc công sức đã bỏ ra trong quá khứ?",
      "Nếu dùng 2 giờ đồng hồ này / số tiền này vào cơ hội tốt nhất khác trên đời, tôi sẽ nhận được gì?",
      "Nếu người khác tiếp quản vị trí của tôi hôm nay mà không có gánh nặng tâm lý quá khứ, họ sẽ quyết định thế nào?"
    ],
    "canonicalCase": {
      "title": "Andy Grove và khoảnh khắc tái sinh tập đoàn Intel (1985)",
      "context": "Intel từng là vua của ngành chip nhớ (Memory Chips), nhưng bị các công ty Nhật Bản cạnh tranh khốc liệt và thua lỗ nặng nề suốt nhiều năm. Các nhà quản lý Intel không nỡ từ bỏ vì chip nhớ là nơi khai sinh ra công ty.",
      "execution": "CEO Andy Grove nhìn vào Chủ tịch Gordon Moore và hỏi: 'Nếu chúng ta bị sa thải và hội đồng quản trị thuê một CEO mới toanh về đây, ông ta sẽ làm gì?'. Moore đáp ngay: 'Ông ta sẽ đóng cửa mảng chip nhớ và chuyển 100% sang làm chip vi xử lý (Microprocessor)'. Grove nói: 'Vậy tại sao chúng ta không tự bước ra ngoài cửa, quay trở lại và làm chính xác điều đó?'.",
      "result": "Intel dũng cảm cắt bỏ toàn bộ chi phí chìm của mảng chip nhớ, dồn lực sang vi xử lý Pentium và trở thành tập đoàn bán dẫn vĩ đại nhất hành tinh."
    },
    "fatalPitfall": "Bẫy cam kết leo thang (Escalation of Commitment): Tiếp tục ném tiền tốt vào việc xấu để cố chứng minh rằng mình đã không sai lúc ban đầu.",
    "mindsetPractice": "Xem lại danh mục công việc hoặc mối quan hệ đang tiêu tốn năng lượng của bạn. Tự hỏi: 'Nếu hôm nay được bắt đầu lại từ số 0, mình có chọn dính vào việc này không?'. Nếu câu trả lời là không, lên kế hoạch thoái lui.",
    "lessonNumber": 12
  },
  {
    "id": "lesson_bayesian_thinking",
    "code": "PROB-11",
    "trackId": "probability",
    "trackName": "III. Xác Suất, Bayes & Bất Định",
    "name": "Tư Duy Cập Nhật Xác Suất Bayes",
    "origName": "Bayesian Thinking (Belief Updating with Evidence)",
    "master": "Thomas Bayes (1763) & Pierre-Simon Laplace",
    "academicSource": "Thomas Bayes, An Essay towards solving a Problem in the Doctrine of Chances (Philosophical Transactions of the Royal Society, 1763); Laplace, Théorie analytique des probabilités.",
    "icon": "dice-5",
    "color": "from-blue-600 via-indigo-600 to-purple-600",
    "badge": "Toán Học Nhận Thức Đỉnh Cao",
    "axiom": "P(A|B) = [P(B|A) * P(A)] / P(B). Niềm tin của một bộ óc thông tuệ không phải là một giáo điều nhị nguyên đúng/sai tuyệt đối, mà là một xác suất tỷ lệ cược luôn được cập nhật linh hoạt mỗi khi có bằng chứng mới.",
    "summary": "Người bảo thủ bám chặt lấy niềm tin ban đầu dù sự thật đã đổi khác. Người tư duy theo Bayes luôn giữ tâm thế mở: 'Xác suất ban đầu của tôi là bao nhiêu? Bằng chứng mới này có độ tin cậy đến đâu? Tôi phải điều chỉnh lại niềm tin của mình ở mức độ nào?'",
    "algorithm": [
      {
        "step": 1,
        "title": "Xác lập Xác Suất Tiền Nghiệm (Prior Probability)",
        "desc": "Trước khi có sự kiện mới, tỷ lệ nền (Base Rate) xảy ra của hiện tượng này trong tự nhiên là bao nhiêu %? (Đừng bỏ qua tỷ lệ nền!)."
      },
      {
        "step": 2,
        "title": "Thu thập & Đánh giá Trọng số Bằng Chứng Mới (Likelihood)",
        "desc": "Bằng chứng mới xuất hiện có sức nặng thế nào? Tỷ lệ dương tính giả (False Positive) là bao nhiêu?"
      },
      {
        "step": 3,
        "title": "Tính toán Xác Suất Hậu Nghiệm (Posterior Probability)",
        "desc": "Hợp nhất tỷ lệ nền với bằng chứng mới theo công thức Bayes để ra con số xác suất mới chính xác."
      },
      {
        "step": 4,
        "title": "Lặp lại chu trình (Continuous Recalibration)",
        "desc": "Xác suất hậu nghiệm hôm nay sẽ trở thành tiền nghiệm của ngày mai khi có bằng chứng tiếp theo xuất hiện."
      }
    ],
    "powerQuestions": [
      "Tỷ lệ nền trong thực tế cho trường hợp này là bao nhiêu?",
      "Nếu giả thuyết của tôi hoàn toàn sai, khả năng tôi vẫn nhìn thấy bằng chứng này là bao nhiêu %? (Khả năng trùng hợp ngẫu nhiên)",
      "Bằng chứng cụ thể nào nếu xuất hiện sẽ khiến tôi lập tức thay đổi quan điểm của mình?"
    ],
    "canonicalCase": {
      "title": "Nghịch lý xét nghiệm y tế và bẫy bỏ quên tỷ lệ nền (Base Rate Fallacy)",
      "context": "Một căn bệnh hiếm gặp ảnh hưởng đến 1/1.000 người (0,1%). Có một xét nghiệm độ chính xác 99% (người bệnh chắc chắn dương tính, người không bệnh có 1% bị dương tính giả). Một bệnh nhân nhận kết quả dương tính.",
      "execution": "99% bác sĩ và người thường sẽ kết luận: 'Bệnh nhân có 99% khả năng mắc bệnh'. Tư duy Bayes chỉ ra sự thật: Trong 100.000 người, chỉ có 100 người thực sự có bệnh (và cả 100 người này đều dương tính). Nhưng trong 99.900 người khỏe mạnh, có tới 1% bị dương tính giả = 999 người! Vậy trong tổng số 1099 người có kết quả dương tính, chỉ có 100 người thực sự có bệnh ➔ Xác suất thực tế chỉ là 100 / 1099 ≈ 9,1%!",
      "result": "Cứu hàng triệu người khỏi sự hoảng loạn và giúp các bác sĩ không phẫu thuật nhầm."
    },
    "fatalPitfall": "Bỏ quên tỷ lệ nền (Base Rate Neglect): Quá tập trung vào một câu chuyện giật gân trước mắt mà quên mất xác suất thống kê cơ bản của toàn xã hội.",
    "mindsetPractice": "Khi nghe một tin đồn giật gân hoặc một lời hứa hẹn làm giàu siêu nhanh, hãy tra cứu tỷ lệ nền: 'Trong 100.000 người thử việc này, có bao nhiêu người thực sự làm được?'.",
    "lessonNumber": 13
  },
  {
    "id": "lesson_antifragility",
    "code": "PROB-12",
    "trackId": "probability",
    "trackName": "III. Xác Suất, Bayes & Bất Định",
    "name": "Tư Duy Chống Mong Manh",
    "origName": "Antifragility (Things That Gain from Disorder)",
    "master": "Nassim Nicholas Taleb (Nguyên giáo sư Đại học New York - Tác giả Incerto)",
    "academicSource": "Nassim Nicholas Taleb, Antifragile: Things That Gain from Disorder (Random House, 2012); Taleb, Skin in the Game.",
    "icon": "shield",
    "color": "from-emerald-600 via-teal-600 to-amber-600",
    "badge": "Hấp Thu Hỗn Loạn Để Vươn Lên",
    "axiom": "Bộ ba trạng thái của vạn vật: 1. Mong manh (Dễ vỡ khi bị va đập); 2. Kiên cường (Chống chịu được va đập nhưng không thay đổi); 3. Chống mong manh (Càng bị va đập, biến động, áp lực thì càng trở nên mạnh mẽ hơn).",
    "summary": "Đừng cố gắng dự đoán tương lai hay mong cầu một cuộc đời phẳng lặng không sóng gió. Hãy thiết kế chính bộ não, tài chính và sự nghiệp của bạn ở trạng thái Chống Mong Manh: biến mọi khủng hoảng, thất bại thành phân bón cho bước nhảy vọt tiếp theo.",
    "algorithm": [
      {
        "step": 1,
        "title": "Loại bỏ triệt để Điểm Yếu Gây Tử Vong (Eliminate Ruin Risk)",
        "desc": "Không bao giờ để bản thân rơi vào trạng thái nếu một biến cố xảy ra là mất sạch vốn hoặc mất mạng (Không vay nợ quá mức, không dính líu pháp lý)."
      },
      {
        "step": 2,
        "title": "Áp dụng Chiến Lược Quả Tạ (Barbell Strategy)",
        "desc": "90% nguồn lực đặt vào những thứ cực kỳ an toàn, bảo thủ; 10% còn lại đặt vào các thử nghiệm có tính bùng nổ vô hạn với rủi ro mất tối đa chỉ là 10% đó."
      },
      {
        "step": 3,
        "title": "Chấp nhận các áp lực vi mô để rèn luyện (Stressors as Information)",
        "desc": "Như cơ bắp cần bị xé rách nhẹ trong phòng gym để to ra, não bộ và tổ chức cần các thử thách liên tục để tôi luyện khả năng miễn dịch."
      },
      {
        "step": 4,
        "title": "Thu hoạch từ sự bất đối xứng lồi (Optionality)",
        "desc": "Xây dựng các quyền chọn mở: Khi thị trường biến động hỗn loạn, trong khi kẻ khác hoảng loạn thì bạn là người nắm tiền mặt đi thâu tóm tài sản giá rẻ."
      }
    ],
    "powerQuestions": [
      "Hệ thống của tôi có yếu tố nào nếu vỡ sẽ kéo sập toàn bộ cuộc chơi không? (Single Point of Failure)",
      "Nếu cuộc khủng hoảng tồi tệ nhất xảy ra vào ngày mai, tôi sẽ gục ngã hay tôi sẽ trở nên giàu có và mạnh mẽ hơn?",
      "Làm sao để cấu trúc công việc này sao cho: nếu tôi sai, tôi chỉ mất một chút; nhưng nếu tôi đúng, tôi ăn trọn vẹn cả một bầu trời?"
    ],
    "canonicalCase": {
      "title": "Hệ thống miễn dịch sinh học và triết lý đầu tư của Taleb năm 2008",
      "context": "Trước khủng hoảng tài chính 2008, toàn bộ hệ thống ngân hàng Phố Wall xây dựng các mô hình định lượng phức tạp nhưng cực kỳ mong manh vì dùng đòn bẩy quá cao.",
      "execution": "Taleb dùng Chiến lược Quả tạ (Barbell): Ông giữ phần lớn tài sản ở tín phiếu kho bạc Mỹ siêu an toàn, và dùng một lượng tiền nhỏ mua các hợp đồng quyền chọn bán (Puts) phòng ngừa sụp đổ thị trường.",
      "result": "Khi cuộc khủng hoảng nổ ra, các ngân hàng khổng lồ sụp đổ, còn quỹ của Taleb kiếm được hàng trăm triệu USD lợi nhuận khổng lồ. Ông chứng minh cho thế giới thấy sức mạnh của việc chống mong manh."
    },
    "fatalPitfall": "Sự ổn định giả tạo (Turkey Illusion): Tưởng rằng 10 năm qua bình yên thì ngày mai cũng sẽ bình yên; kìm nén biến động nhỏ sẽ tích tụ thành đại hồng thủy lớn.",
    "mindsetPractice": "Rà soát lại tài chính và kỹ năng của bạn. Nếu bạn chỉ có đúng 1 nguồn thu nhập từ 1 công ty, bạn đang ở trạng thái 'Cực kỳ mong manh'. Hãy bắt đầu xây dựng kỹ năng thứ 2 độc lập ngay.",
    "lessonNumber": 14
  },
  {
    "id": "lesson_margin_of_safety",
    "code": "PROB-13",
    "trackId": "probability",
    "trackName": "III. Xác Suất, Bayes & Bất Định",
    "name": "Tư Duy Biên Độ An Toàn",
    "origName": "Margin of Safety (The Three Central Words of Investing)",
    "master": "Benjamin Graham (Cha đẻ của Đầu tư Giá trị) & David Dodd (Đại học Columbia)",
    "academicSource": "Benjamin Graham & David Dodd, Security Analysis (1934); Graham, The Intelligent Investor (Chương 20: 'Margin of Safety as the Central Concept of Investment').",
    "icon": "shield-check",
    "color": "from-amber-600 to-yellow-600",
    "badge": "Lá Chắn Chống Sai Số Thực Tế",
    "axiom": "Chức năng của biên độ an toàn là làm cho việc dự đoán tương lai một cách chính xác trở nên KHÔNG CẦN THIẾT.",
    "summary": "Kỹ sư xây cầu thiết kế một cây cầu chịu tải 30 tấn dù biết chỉ có xe 10 tấn chạy qua. Nhà tư duy vĩ đại luôn dự phòng một khoảng cách an toàn 30-50% cho sự dốt nát của chính mình, các sai số tính toán và sự bất định của cuộc đời.",
    "algorithm": [
      {
        "step": 1,
        "title": "Định giá giá trị thực tế theo kịch bản bảo thủ nhất",
        "desc": "Không bao giờ dùng kịch bản lạc quan để tính toán. Dùng kịch bản xấu nhất: Doanh thu giảm 30%, chi phí tăng 20%, tiến độ trễ 2 tháng."
      },
      {
        "step": 2,
        "title": "Yêu cầu khoảng chiết khấu an toàn tối thiểu 30-40%",
        "desc": "Chỉ hành động khi mức giá / nguồn lực đòi hỏi thấp hơn đáng kể so với giá trị thực bạn nhận về."
      },
      {
        "step": 3,
        "title": "Dự phòng vùng đệm chịu tải dự phòng (Buffer Zone)",
        "desc": "Về thời gian: dự án dự tính 1 tháng thì lên lịch 1,5 tháng. Về tài chính: dự trù ngân sách gấp 1,3 lần số tính toán."
      },
      {
        "step": 4,
        "title": "Sống sót để chiến thắng",
        "desc": "Nhờ có biên độ an toàn, ngay cả khi bạn tính toán sai 20%, bạn vẫn bình an vô sự và tiếp tục cuộc chơi."
      }
    ],
    "powerQuestions": [
      "Cây cầu này chịu được tải trọng gấp mấy lần xe cộ bình thường?",
      "Nếu mọi giả định của tôi đều sai lệch 30%, kết quả sẽ ra sao?",
      "Tôi có đang định giá mọi thứ quá sát ván đến mức không có chỗ cho một sai lầm nào không?"
    ],
    "canonicalCase": {
      "title": "Kỹ thuật hàng không vũ trụ của NASA trong tàu đổ bộ Mặt Trăng Apollo",
      "context": "Khi đưa các phi hành gia lên Mặt Trăng, một lỗi nhỏ bằng hạt bụi cũng có thể cướp đi sinh mạng của cả phi hành đoàn cách Trái Đất 384.000 km.",
      "execution": "NASA áp dụng Biên độ an toàn tuyệt đối thông qua Nguyên tắc Dự phòng Tam cấp (Triple Redundancy): Mọi hệ thống máy tính, cảm biến và động cơ quan trọng đều có 3 hệ thống độc lập chạy song song. Nếu hệ thống 1 hỏng, hệ thống 2 tự động kích hoạt; nếu hệ thống 2 hỏng, hệ thống 3 tiếp quản.",
      "result": "Chuyến bay Apollo 13 gặp tai nạn nổ bình oxy ngoài vũ trụ nhưng toàn bộ phi hành đoàn vẫn quay trở về Trái Đất an toàn nhờ các hệ thống dự phòng."
    },
    "fatalPitfall": "Lạc quan sát nút (Precision Trap): Tưởng rằng tính toán ra 2 chữ số thập phân là chính xác, để rồi một cơn gió nhẹ cũng làm sập toàn bộ công trình.",
    "mindsetPractice": "Khi lên kế hoạch đi máy bay hoặc gặp khách hàng quan trọng, luôn cộng thêm 45 phút 'Biên độ an toàn' cho tắc đường. Bạn sẽ không bao giờ biết đến cảm giác hoảng loạn trễ giờ.",
    "lessonNumber": 15
  },
  {
    "id": "lesson_expected_value_kelly",
    "code": "PROB-14",
    "trackId": "probability",
    "trackName": "III. Xác Suất, Bayes & Bất Định",
    "name": "Giá Trị Kỳ Vọng & Tiêu Chuẩn Kelly",
    "origName": "Expected Value (EV) & Kelly Criterion (Optimal Sizing)",
    "master": "Blaise Pascal (1654) & John Larry Kelly Jr. (Bell Labs, 1956) & Edward O. Thorp",
    "academicSource": "J.L. Kelly, A New Interpretation of Information Rate (Bell System Technical Journal, 1956); Ed Thorp, Beat the Dealer & A Man for All Markets; Pascal's Wager.",
    "icon": "calculator",
    "color": "from-cyan-600 via-blue-700 to-indigo-800",
    "badge": "Công Thức Toán Học Của Vận May",
    "axiom": "1. EV = (Xác suất Thắng * Lợi Nhuận Thắng) - (Xác suất Thua * Mức Mất Khi Thua). 2. Công thức Kelly: f* = (bp - q) / b xác định chính xác tỷ lệ % nguồn lực bạn nên đặt cược để tối đa hóa tốc độ tăng trưởng tài sản mà không bao giờ bị phá sản.",
    "summary": "Người cờ bạc nghiệp dư đặt cược dựa trên cảm tính hên xui. Bậc thầy định lượng chỉ hành động khi Giá Trị Kỳ Vọng Dương (+EV), và dùng Tiêu Chuẩn Kelly để tính toán chính xác nên bỏ bao nhiêu tiền/thời gian vào cơ hội đó.",
    "algorithm": [
      {
        "step": 1,
        "title": "Định lượng Xác Suất (p & q)",
        "desc": "Xác định xác suất thành công (p) và xác suất thất bại (q = 1 - p) dựa trên dữ liệu thực tế."
      },
      {
        "step": 2,
        "title": "Xác định Tỷ Lệ Lợi Nhuận (b - Odds)",
        "desc": "Nếu thắng, bạn kiếm được gấp mấy lần số tiền/nguồn lực bạn bỏ ra? (Ví dụ: cược 1 ăn 3 thì b = 3)."
      },
      {
        "step": 3,
        "title": "Tính toán Giá Trị Kỳ Vọng (+EV)",
        "desc": "Nếu EV âm ➔ Tuyệt đối KHÔNG THAM GIA dù cơ hội có vẻ hấp dẫn thế nào. Chỉ tham gia khi EV dương rõ rệt."
      },
      {
        "step": 4,
        "title": "Áp dụng Công thức Kelly điều chỉnh (Fractional Kelly)",
        "desc": "Tính f* = (bp - q) / b. Khuyên dùng Half-Kelly (1/2 f*) để tránh rủi ro do sai số ước lượng xác suất."
      }
    ],
    "powerQuestions": [
      "Về mặt toán học dài hạn, nếu tôi lặp lại quyết định này 1.000 lần, tôi sẽ giàu lên hay tôi sẽ khánh kiệt?",
      "Tôi có đang cược quá lớn vào một cơ hội có xác suất thắng cao nhưng nếu thua là mất sạch toàn bộ không?",
      "Quy mô đặt cược tối ưu cho nước đi này là bao nhiêu % tổng vốn của tôi?"
    ],
    "canonicalCase": {
      "title": "Ed Thorp - Giáo sư toán học đánh bại sòng bạc Las Vegas và Phố Wall",
      "context": "Các sòng bạc luôn nắm giữ lợi thế toán học để người chơi chắc chắn thua về dài hạn. Trò Blackjack (Xì dách) từng được coi là bất khả chiến bại.",
      "execution": "Giáo sư Ed Thorp phát minh ra phương pháp đếm bài (Card Counting) để xác định thời điểm lợi thế nghiêng về phía người chơi (+EV). Khi EV dương, ông áp dụng Tiêu chuẩn Kelly để tăng mức cược, khi EV âm ông cược mức tối thiểu.",
      "result": "Ông bị các sòng bạc cấm cửa vì thắng quá nhiều tiền. Sau đó, ông áp dụng công thức này sang thị trường chứng khoán mở quỹ đầu cơ Princeton Newport Partners, đạt tỷ suất sinh lời liên tục 30 năm không có một năm nào lỗ."
    },
    "fatalPitfall": "Đặt cược quá tay (Overbetting): Ngay cả khi trò chơi có +EV khổng lồ, nếu bạn đặt cược quá mức quy định của công thức Kelly, sự biến động ngẫu nhiên chắc chắn sẽ đưa bạn về con số 0.",
    "mindsetPractice": "Mỗi khi đưa ra quyết định kinh doanh hoặc đầu tư, hãy viết ra 2 cột: 'Nếu đúng được bao nhiêu?' x 'Khả năng đúng' trừ đi 'Nếu sai mất bao nhiêu?' x 'Khả năng sai'. Không bao giờ làm việc có -EV.",
    "lessonNumber": 16
  },
  {
    "id": "lesson_black_swan_extremistan",
    "code": "PROB-15",
    "trackId": "probability",
    "trackName": "III. Xác Suất, Bayes & Bất Định",
    "name": "Tư Duy Thiên Nga Đen & Đuôi Béo",
    "origName": "The Black Swan & Extremistan (Fat-Tailed Reality)",
    "master": "Nassim Nicholas Taleb (Tác giả The Black Swan)",
    "academicSource": "Nassim Nicholas Taleb, The Black Swan: The Impact of the Highly Improbable (Random House, 2007); Benoit Mandelbrot, The Fractal Geometry of Nature.",
    "icon": "alert-triangle",
    "color": "from-slate-800 via-zinc-700 to-red-950",
    "badge": "Giải Mã Thế Giới Phi Tuyến",
    "axiom": "Thế giới hiện đại không vận hành theo Phân Phối Chuẩn hình chuông (Mediocristan) nơi mọi thứ bị giới hạn bởi giá trị trung bình; thế giới vận hành theo Thế Giới Cực Đoan (Extremistan) nơi một sự kiện đơn lẻ bất thường có thể chi phối toàn bộ kết quả.",
    "summary": "Người tầm thường nhìn quá khứ 10 năm bình yên rồi ngây thơ tin rằng ngày mai cũng thế. Bậc thầy tư duy luôn đề phòng các biến cố 'Thiên nga đen': Không thể dự đoán chính xác thời điểm xảy ra, nhưng có tác động hủy diệt khổng lồ, và sau khi xảy ra người ta lại bịa ra lý do giải thích như thể nó rất dễ thấy.",
    "algorithm": [
      {
        "step": 1,
        "title": "Phân biệt Mediocristan vs Extremistan",
        "desc": "Hỏi: Lĩnh vực này có bị giới hạn vật lý không? (Cân nặng, chiều cao là Mediocristan; Doanh số sách, cổ phiếu, đại dịch, chiến tranh là Extremistan)."
      },
      {
        "step": 2,
        "title": "Không dự đoán thời điểm, hãy chuẩn bị cho tác động",
        "desc": "Đừng cố đoán xem bao giờ khủng hoảng nổ ra. Hãy đo lường xem: Nếu khủng hoảng nổ ra ngay bây giờ, mình có bị diệt vong không?"
      },
      {
        "step": 3,
        "title": "Lồi lõm hóa rủi ro (Convexity)",
        "desc": "Tránh các vị thế: Rủi ro vô hạn nhưng lợi nhuận hữu hạn (nhặt tiền xu trước đầu xe lu). Chỉ chọn vị thế: Rủi ro mất hữu hạn nhưng tiềm năng tăng trưởng vô hạn."
      },
      {
        "step": 4,
        "title": "Tôn trọng sự bất đối xứng của tri thức",
        "desc": "Những gì bạn KHÔNG BIẾT có sức mạnh lớn hơn gấp ngàn lần những gì bạn đã biết."
      }
    ],
    "powerQuestions": [
      "Có biến cố bất thường nào mà trong 100 năm qua chưa từng xảy ra, nhưng nếu xảy ra sẽ xóa sổ toàn bộ những gì tôi đang làm?",
      "Tôi có đang nhầm lẫn giữa 'chưa thấy bằng chứng về rủi ro' với 'bằng chứng là không có rủi ro' không?",
      "Làm sao để hưởng lợi lớn nhất nếu một sự kiện Thiên nga đen ập đến?"
    ],
    "canonicalCase": {
      "title": "Sự sụp đổ của Quỹ Long-Term Capital Management (LTCM) năm 1998",
      "context": "Quỹ LTCM quy tụ 2 nhà khoa học đoạt giải Nobel Kinh tế học (Myron Scholes và Robert Merton) cùng các bộ óc toán học thiên tài nhất thế giới, sử dụng các mô hình máy tính siêu tinh vi dựa trên phân phối chuẩn.",
      "execution": "Mô hình tính toán rằng xác suất thị trường Nga vỡ nợ là 1 phần tỷ tỷ (hầu như không thể xảy ra trong lịch sử vũ trụ). Nhưng cuộc khủng hoảng tài chính Nga năm 1998 nổ ra — một sự kiện Thiên nga đen đuôi béo.",
      "result": "Quỹ LTCM cháy sạch 4,6 tỷ USD chỉ trong vài tuần và suýt làm sụp đổ toàn bộ hệ thống tài chính toàn cầu, chứng minh rằng các mô hình toán học coi thường Thiên nga đen chỉ là ảo tưởng nguy hiểm."
    },
    "fatalPitfall": "Nhận thức muộn màng (Hindsight Bias): Sau khi một sự kiện kinh hoàng xảy ra, mọi người đều nói 'tôi đã biết trước điều đó', tạo ra ảo tưởng rằng tương lai rất dễ đoán.",
    "mindsetPractice": "Tự hỏi bản thân: 'Nếu internet bị cắt toàn cầu trong 1 tháng, hoặc ngành nghề của mình biến mất sau 1 đêm vì AI, mình sẽ sống sót thế nào?'. Luôn có một phương án dự phòng cho kịch bản cực đoan nhất.",
    "lessonNumber": 17
  },
  {
    "id": "lesson_stocks_flows_delays",
    "code": "SYS-16",
    "trackId": "systems",
    "trackName": "IV. Hệ Thống & Động Lực Học",
    "name": "Bể Chứa, Dòng Chảy & Độ Trễ Thời Gian",
    "origName": "Stocks, Flows & System Delays",
    "master": "Jay Wright Forrester (MIT Sloan School of Management) & Donella Meadows",
    "academicSource": "Jay W. Forrester, Industrial Dynamics (1961); Donella Meadows, Thinking in Systems: A Primer (Chelsea Green Publishing, 2008).",
    "icon": "layers",
    "color": "from-blue-600 via-teal-600 to-emerald-600",
    "badge": "Giải Phẫu Động Cơ Hệ Thống",
    "axiom": "Bất kỳ hệ thống phức tạp nào trong vũ trụ đều được cấu thành từ 3 phần tử: 1. Bể Chứa (Stocks - tài nguyên tích lũy); 2. Dòng Chảy (Inflows/Outflows - tốc độ nạp/xả); và 3. Độ Trễ (Delays - thời gian cần thiết để thông tin và vật chất di chuyển).",
    "summary": "Người có tư duy phi hệ thống chỉ nhìn thấy hiện trạng tĩnh. Người có tư duy hệ thống nhìn thấy tốc độ dòng chảy và độ trễ. Họ biết rằng việc thay đổi một dòng chảy hôm nay có thể mất 6 tháng sau mới biểu hiện ra bể chứa, do đó họ không bao giờ phản ứng hoảng loạn quá đà.",
    "algorithm": [
      {
        "step": 1,
        "title": "Xác định các Bể Chứa Cốt Lõi (Identify Stocks)",
        "desc": "Trong bài toán này, tài nguyên tích lũy là gì? (Kiến thức trong não, tiền trong tài khoản, lòng tin của khách hàng, năng lượng cơ thể)."
      },
      {
        "step": 2,
        "title": "Đo lường Dòng Nạp (Inflow) và Dòng Xả (Outflow)",
        "desc": "Bể chứa chỉ tăng lên khi Dòng nạp > Dòng xả. Nếu muốn tăng bể chứa, bạn có thể tăng dòng nạp HOẶC bịt các lỗ rò rỉ dòng xả (bịt rò rỉ thường dễ hơn nạp mới!)."
      },
      {
        "step": 3,
        "title": "Lập bản đồ Độ Trễ Thời Gian (Map Delays)",
        "desc": "Từ lúc bạn xoay van điều tiết đến khi mức nước trong bể thực sự thay đổi mất bao lâu? (Độ trễ học tập, độ trễ thị trường, độ trễ thể chất)."
      },
      {
        "step": 4,
        "title": "Duy trì tay lái ổn định, tránh điều chỉnh quá mức (Oversteering)",
        "desc": "Không vội vàng tăng ga hay phanh gấp khi thấy kết quả chưa thay đổi ngay tức thì. Tôn trọng thời gian trễ tự nhiên của hệ thống."
      }
    ],
    "powerQuestions": [
      "Bể chứa quan trọng nhất của tôi lúc này đang được nạp đầy hay đang bị rò rỉ ngầm?",
      "Độ trễ giữa hành động của tôi và kết quả thực tế là bao lâu?",
      "Tôi có đang rơi vào bẫy 'điều chỉnh vòi nước tắm' (chỉnh nóng quá rồi lại chỉnh lạnh quá vì nước trễ) không?"
    ],
    "canonicalCase": {
      "title": "Trò chơi Bia nổi tiếng của MIT (MIT Beer Distribution Game)",
      "context": "Giáo sư Jay Forrester tại MIT tổ chức một mô phỏng chuỗi cung ứng bia gồm 4 mắt xích: Nhà bán lẻ ➔ Nhà bán buôn ➔ Nhà phân phối ➔ Nhà máy sản xuất.",
      "execution": "Khi nhu cầu người tiêu dùng ngoài quán bar chỉ tăng nhẹ từ 4 thùng lên 8 thùng bia mỗi tuần, do độ trễ liên lạc và giao hàng mất vài tuần giữa các khâu, mỗi khâu đều hoảng sợ đặt dư hàng dự phòng (Hiệu ứng Bullwhip). Kết quả là nhà máy sản xuất vọt lên 40 thùng bia/tuần!",
      "result": "Chỉ sau vài tuần, kho hàng ở tất cả các khâu đều ứ đọng bia khổng lồ và toàn bộ chuỗi cung ứng rơi vào khủng hoảng thua lỗ nặng nề, chỉ vì không ai hiểu về độ trễ hệ thống."
    },
    "fatalPitfall": "Phản ứng giật cục với độ trễ (Overcompensating for Delays): Khi không thấy kết quả ngay tức khắc, người ta hoảng sợ tăng gấp đôi liều lượng khiến hệ thống bị sốc và vỡ trận.",
    "mindsetPractice": "Khi bắt đầu một thói quen mới (học ngoại ngữ, tập gym), hãy ghi nhớ: Bể chứa kiến thức/cơ bắp có độ trễ ít nhất 60-90 ngày. Đừng bao giờ phán xét hiệu quả chỉ sau 1 tuần.",
    "lessonNumber": 18
  },
  {
    "id": "lesson_feedback_loops",
    "code": "SYS-17",
    "trackId": "systems",
    "trackName": "IV. Hệ Thống & Động Lực Học",
    "name": "Vòng Lặp Phản Hồi: Tăng Cường vs Cân Bằng",
    "origName": "Feedback Loops (Reinforcing vs Balancing Loops)",
    "master": "Norbert Wiener (Cha đẻ Điều khiển học - Cybernetics) & Peter Senge (MIT)",
    "academicSource": "Norbert Wiener, Cybernetics: Or Control and Communication in the Animal and the Machine (1948); Peter Senge, The Fifth Discipline: The Art & Practice of The Learning Organization.",
    "icon": "refresh-cw",
    "color": "from-purple-600 via-indigo-600 to-cyan-600",
    "badge": "Động Cơ Tự Nhân Bản Vô Hạn",
    "axiom": "Mọi sự sinh sôi hoặc suy vong trong vũ trụ đều được dẫn dắt bởi 2 loại vòng lặp: 1. Vòng lặp Tăng cường (Reinforcing - Khuếch đại theo hàm mũ); và 2. Vòng lặp Cân bằng (Balancing - Triệt tiêu sai lệch để giữ trạng thái ổn định).",
    "summary": "Người nghèo bị cuốn vào vòng lặp suy đồi (thiếu tiền ➔ căng thẳng ➔ quyết định sai ➔ càng nghèo). Bậc thầy tư duy biết cách thiết kế cho mình một Vòng lặp Tăng cường tích cực (Lãi kép tri thức: học giỏi ➔ làm tốt ➔ có uy tín ➔ có nhiều cơ hội học sâu hơn) và thiết lập các Vòng lặp Cân bằng để bảo vệ mình không bị trượt dốc.",
    "algorithm": [
      {
        "step": 1,
        "title": "Vẽ sơ đồ Nhân - Quả khép kín (Causal Loop Diagram)",
        "desc": "Thay vì tư duy theo đường thẳng A ➔ B, hãy tự hỏi: Kết quả B sau đó tác động ngược lại nguyên nhân A như thế nào?"
      },
      {
        "step": 2,
        "title": "Nhận diện Vòng Lặp Tăng Cường (Reinforcing Loop - Lãi kép)",
        "desc": "Tìm biến số mà khi nó tăng lên, nó làm cho các biến số khác tăng theo và quay lại kích nổ chính nó (Bánh đà - Flywheel)."
      },
      {
        "step": 3,
        "title": "Nhận diện Vòng Lặp Cân Bằng (Balancing Loop - Ổn nhiệt)",
        "desc": "Tìm lực cản tự nhiên hoặc cơ chế tự động giới hạn ngăn cản hệ thống phát triển (Ví dụ: sự mệt mỏi, phản ứng của đối thủ)."
      },
      {
        "step": 4,
        "title": "Tháo gỡ điểm nghẽn của Vòng Lặp Cân Bằng",
        "desc": "Cách tăng tốc bánh đà hiệu quả nhất không phải là đẩy mạnh hơn, mà là tháo bỏ các phanh hãm đang cản trở nó."
      }
    ],
    "powerQuestions": [
      "Hành động của tôi hôm nay đang kích hoạt một vòng lặp tự sinh sôi hay một vòng xoáy đi xuống?",
      "Cái phanh hãm lớn nhất đang ghìm chặt bánh đà phát triển của tôi là gì?",
      "Làm sao để biến một nỗ lực đơn lẻ thành một động cơ tự chạy mà không cần tôi phải đẩy mỗi ngày?"
    ],
    "canonicalCase": {
      "title": "Bánh đà tăng trưởng huyền thoại của Jeff Bezos tại Amazon (Flywheel Effect)",
      "context": "Jim Collins (tác giả Từ Tốt Đến Vĩ Đại) đến thăm Amazon và giúp Bezos vẽ sơ đồ vòng lặp phản hồi cốt lõi của công ty trên một chiếc khăn ăn.",
      "execution": "Bezos vẽ một vòng tròn khép kín: Giá thấp hơn ➔ Thu hút nhiều khách hàng hơn ➔ Thu hút nhiều người bán bên thứ ba ➔ Tăng doanh thu quy mô ➔ Giảm chi phí cố định trên mỗi đơn vị hàng ➔ Lại có tiền để hạ giá thấp hơn nữa!",
      "result": "Mỗi bộ phận trong Amazon không hoạt động riêng rẽ, mà toàn bộ công ty là một động cơ phản hồi khuếch đại tự đẩy lẫn nhau quay nhanh hơn sau mỗi năm."
    },
    "fatalPitfall": "Bẫy vòng xoáy tử thần (Vicious Cycle): Để mặc một thói quen xấu tích tụ, vòng lặp tiêu cực sẽ tự khuếch đại theo hàm mũ cho đến khi hủy hoại toàn bộ sự nghiệp.",
    "mindsetPractice": "Tìm ra 1 'Bánh đà cá nhân': Đọc sách 30 phút mỗi sáng ➔ Viết lại 1 bài học ➔ Ứng dụng vào công việc ➔ Đạt kết quả tốt ➔ Hưng phấn lại muốn đọc tiếp. Đưa nó vào lịch trình cố định.",
    "lessonNumber": 19
  },
  {
    "id": "lesson_theory_of_constraints",
    "code": "SYS-18",
    "trackId": "systems",
    "trackName": "IV. Hệ Thống & Động Lực Học",
    "name": "Lý Thuyết Điểm Nghẽn / Nút Cổ Chai",
    "origName": "Theory of Constraints (TOC - Bottleneck Thinking)",
    "master": "Eliyahu M. Goldratt (Nhà vật lý học & Chuyên gia quản trị)",
    "academicSource": "Eliyahu M. Goldratt, The Goal: A Process of Ongoing Improvement (North River Press, 1984); Goldratt, It's Not Luck.",
    "icon": "filter",
    "color": "from-amber-600 via-orange-600 to-red-600",
    "badge": "Giải Phóng Toàn Bộ Sức Mạnh Hệ Thống",
    "axiom": "Một sợi dây xích chỉ khỏe bằng mắt xích yếu nhất của nó. Trong bất kỳ hệ thống phức tạp nào tại một thời điểm, chỉ có MỘT và CHỈ MỘT điểm nghẽn giới hạn toàn bộ sản lượng đầu ra.",
    "summary": "Người kém cỏi cố gắng tối ưu hóa tất cả mọi thứ cùng một lúc và kiệt sức. Bậc thầy tư duy biết rằng mọi nỗ lực cải tiến nằm ngoài Điểm Nghẽn đều là ẢO TƯỞNG và LÃNG PHÍ. Chỉ cần tìm đúng điểm nghẽn duy nhất và giải phóng nó, toàn bộ hệ thống sẽ tăng vọt công suất.",
    "algorithm": [
      {
        "step": 1,
        "title": "BƯỚC 1: Xác định Điểm Nghẽn (Identify the Constraint)",
        "desc": "Quan sát xem khâu nào trong quy trình đang có hàng ứ đọng nhiều nhất, khâu nào chạy chậm nhất kìm hãm toàn bộ các khâu khác?"
      },
      {
        "step": 2,
        "title": "BƯỚC 2: Khai thác tối đa Điểm Nghẽn (Exploit the Constraint)",
        "desc": "Điểm nghẽn không được phép lãng phí 1 giây nào! Loại bỏ mọi công việc vô bổ, giữ cho điểm nghẽn luôn hoạt động ở 100% công suất tối ưu."
      },
      {
        "step": 3,
        "title": "BƯỚC 3: Đồng bộ tất cả các khâu khác theo Điểm Nghẽn (Subordinate Everything Else)",
        "desc": "Các khâu chạy nhanh hơn không được chạy thừa mứa tạo thêm rác; toàn bộ hệ thống phải chạy theo nhịp điệu của điểm nghẽn (Cơ chế Trống - Đệm - Dây)."
      },
      {
        "step": 4,
        "title": "BƯỚC 4: Nâng cấp Điểm Nghẽn (Elevate the Constraint)",
        "desc": "Nếu đã khai thác hết công suất mà vẫn thiếu, đầu tư thêm tiền bạc, nhân sự hoặc công nghệ để mở rộng điểm nghẽn đó."
      },
      {
        "step": 5,
        "title": "BƯỚC 5: Lặp lại từ đầu, cảnh giác với quán tính (Repeat & Watch Inertia)",
        "desc": "Khi điểm nghẽn cũ bị phá vỡ, điểm nghẽn mới sẽ lập tức xuất hiện ở một khâu khác. Tuyệt đối không để quán tính ru ngủ."
      }
    ],
    "powerQuestions": [
      "Điểm nghẽn số 1 đang kìm hãm sự nghiệp, trí tuệ hoặc thu nhập của tôi lúc này là gì?",
      "Tôi có đang lãng phí thời gian tối ưu hóa những mắt xích phụ trong khi mắt xích yếu nhất vẫn đang nghẹt thở không?",
      "Nếu giải quyết được đúng mắt xích này, sản lượng toàn bộ cuộc đời tôi sẽ tăng lên gấp mấy lần?"
    ],
    "canonicalCase": {
      "title": "Nhà máy cơ khí của Alex Rogo trong cuốn tiểu thuyết kinh điển 'The Goal'",
      "context": "Một nhà máy sản xuất linh kiện sắp bị đóng cửa trong 3 tháng vì đơn hàng luôn bị trễ hạn, chi phí tồn kho khổng lồ dù họ vừa mua robot tự động hóa triệu đô.",
      "execution": "Nhà vật lý Jonah chỉ ra: Con robot chạy quá nhanh tạo ra hàng ngàn linh kiện tồn kho, trong khi máy nhiệt luyện NCX-10 ở khâu sau chạy cực chậm, tạo thành nút cổ chai nghẹt thở. Cả nhà máy chỉ giao hàng được bằng tốc độ của chiếc máy NCX-10!",
      "result": "Họ dừng việc sản xuất thừa mứa của robot, dồn toàn bộ thợ giỏi nhất và quy trình kiểm tra chất lượng lên phía trước máy NCX-10 để nó không bao giờ phải xử lý phôi lỗi. Nhà máy giao hàng đúng hạn 100% và trở nên siêu lợi nhuận."
    },
    "fatalPitfall": "Tối ưu hóa cục bộ (Local Optimization): Làm cho một bộ phận chạy cực nhanh nhưng không làm tăng sản lượng chung của toàn hệ thống, chỉ tạo thêm rác và tắc nghẽn.",
    "mindsetPractice": "Tự hỏi bản thân: 'Trong chuỗi học tập của mình: Thu thập tài liệu ➔ Đọc hiểu ➔ Ghi nhớ ➔ Thực hành ➔ Xuất ra kết quả, khâu nào đang là nút cổ chai nghẽn nhất?'. Dành 80% thời gian hôm nay khai thông khâu đó.",
    "lessonNumber": 20
  },
  {
    "id": "lesson_12_leverage_points",
    "code": "SYS-19",
    "trackId": "systems",
    "trackName": "IV. Hệ Thống & Động Lực Học",
    "name": "12 Điểm Tựa Đòn Bẩy Can Thiệp Hệ Thống",
    "origName": "12 Leverage Points: Places to Intervene in a System",
    "master": "Donella Meadows (Nhà khoa học môi trường & Tiên phong tư duy hệ thống MIT)",
    "academicSource": "Donella Meadows, Leverage Points: Places to Intervene in a System (The Sustainability Institute, 1999); Whole Earth Review.",
    "icon": "anchor",
    "color": "from-teal-600 via-emerald-600 to-indigo-700",
    "badge": "Bản Đồ Can Thiệp Tối Thượng",
    "axiom": "Điểm tựa đòn bẩy là nơi mà một sự thay đổi nhỏ có thể tạo ra một sự chuyển biến khổng lồ trên toàn bộ hệ thống. Nhưng nghịch lý là 99% mọi người thường dồn sức vào những điểm tựa đòn bẩy yếu nhất.",
    "summary": "Donella Meadows xếp hạng 12 nấc thang can thiệp vào một hệ thống từ yếu nhất đến quyền năng nhất: Thay đổi các thông số con số (nấc 12 - yếu nhất) ➔ Thay đổi dòng thông tin ➔ Thay đổi luật chơi ➔ Thay đổi mục tiêu hệ thống ➔ Thay đổi Hệ Hình / Mô Thức Nhận Thức (Paradigm - nấc 1 - quyền năng tối thượng).",
    "algorithm": [
      {
        "step": 1,
        "title": "Thẩm định nấc can thiệp hiện tại",
        "desc": "Bạn có đang cố gắng giải quyết vấn đề bằng cách thay đổi các thông số vặt vãnh (tăng giờ làm, tăng tiền phạt - Đòn bẩy thấp)?"
      },
      {
        "step": 2,
        "title": "Tiến lên nấc Đòn Bẩy Thông Tin (Information Flows)",
        "desc": "Làm cho luồng thông tin phản hồi trở nên minh bạch và tức thì (Ví dụ: lắp đồng hồ đo điện ngay phòng khách khiến người ta tự động giảm 30% tiền điện)."
      },
      {
        "step": 3,
        "title": "Tiến lên nấc Đòn Bẩy Luật Chơi (Rules of the System)",
        "desc": "Ai nắm quyền thưởng phạt? Thay đổi các điều luật và ưu đãi cốt lõi chi phối hành vi con người."
      },
      {
        "step": 4,
        "title": "Kích hoạt Đòn Bẩy Tối Thượng: Thay Đổi Hệ Hình (Paradigm Shift)",
        "desc": "Đập tan thế giới quan cũ và cài đặt một hệ tư tưởng mới toanh. Khi hệ hình thay đổi, toàn bộ mục tiêu, luật chơi và cơ cấu hệ thống tự động đổi khác hoàn toàn."
      }
    ],
    "powerQuestions": [
      "Tôi có đang bận rộn vặn các con ốc nhỏ trong khi toàn bộ cỗ máy đang chạy theo một hướng sai lầm?",
      "Làm sao để đưa thông tin phản hồi về hậu quả đến tai người ra quyết định một cách tức thì?",
      "Giả định sâu xa nhất (Mô thức nhận thức) đang chi phối cách hệ thống này vận hành là gì?"
    ],
    "canonicalCase": {
      "title": "Chương trình kiểm soát vũ khí hạt nhân và đề xuất của Roger Fisher",
      "context": "Trong Chiến tranh Lạnh, các Tổng thống Mỹ có thể ra lệnh phóng tên lửa hạt nhân hủy diệt hàng trăm triệu người chỉ bằng một mật mã bấm nút từ xa.",
      "execution": "Giáo sư Roger Fisher (Đại học Harvard) đề xuất một Đòn bẩy Thông tin & Cảm xúc cực đoan: Cấy mật mã hạt nhân vào một chiếc viên nang nhỏ nằm cạnh tim của một sĩ quan cận vệ luôn đi cùng Tổng thống. Nếu Tổng thống muốn nhấn nút giết 100 triệu người vô tội, trước tiên ông phải tự tay cầm dao giết chết người cận vệ trẻ tuổi trung thành đứng cạnh mình để lấy mật mã.",
      "result": "Các nhà lãnh đạo Lầu Năm Góc từ chối đề xuất này vì họ thừa nhận: khi thông tin về cái chết trở nên trực diện và tức thì, không một Tổng thống nào dám bấm nút. Đó là minh chứng cho sức mạnh của việc thay đổi cấu trúc thông tin."
    },
    "fatalPitfall": "Đẩy đòn bẩy ngược chiều (Pushing in the wrong direction): Nhận diện đúng điểm đòn bẩy nhưng lại can thiệp theo trực giác nông cạn, khiến hệ thống phản ứng ngược lại còn tồi tệ hơn.",
    "mindsetPractice": "Khi muốn thay đổi một thói quen xấu của bản thân, đừng chỉ dùng ý chí tự ép buộc (Đòn bẩy thấp). Hãy thay đổi môi trường xung quanh và luật chơi (Đòn bẩy cao: giấu điện thoại ở phòng khác khi làm việc).",
    "lessonNumber": 21
  },
  {
    "id": "lesson_network_effects",
    "code": "SYS-20",
    "trackId": "systems",
    "trackName": "IV. Hệ Thống & Động Lực Học",
    "name": "Hiệu Ứng Mạng & Quy Luật Metcalfe",
    "origName": "Network Effects & Metcalfe's Law (Exponential Scalability)",
    "master": "Robert Metcalfe (Đồng sáng chế Ethernet) & W. Brian Arthur (Viện Santa Fe)",
    "academicSource": "Bob Metcalfe, Metcalfe's Law after 40 Years of Ethernet (IEEE Computer, 2013); W. Brian Arthur, Increasing Returns and Path Dependence in the Economy.",
    "icon": "share-2",
    "color": "from-blue-600 via-purple-600 to-pink-600",
    "badge": "Định Luật Tăng Trưởng Hàm Mũ",
    "axiom": "Giá trị của một mạng lưới tỷ lệ thuận với bình phương số lượng người dùng kết nối trong mạng lưới đó (V ∝ N²). Khi số nút mạng tăng tuyến tính, giá trị và sức mạnh phòng thủ của mạng lưới tăng phi tuyến theo cấp số nhân.",
    "summary": "Trong nền kinh tế cũ, thêm một khách hàng thì chi phí tăng theo. Trong kỷ nguyên số và tri thức, mỗi người dùng mới / mỗi mắt xích mới gia nhập sẽ tự động làm tăng giá trị cho TẤT CẢ những người dùng cũ mà không tốn thêm chi phí. Đây là hào bảo vệ kinh tế mạnh nhất hành tinh.",
    "algorithm": [
      {
        "step": 1,
        "title": "Xác định bản chất Mạng Lưới (Direct vs Indirect)",
        "desc": "Mạng lưới trực tiếp (người dùng kết nối với người dùng như Facebook, điện thoại) hay Mạng lưới hai chiều (người mua kết nối người bán như Uber, Airbnb)?"
      },
      {
        "step": 2,
        "title": "Vượt qua Khối Lượng Tới Hạn (Critical Mass)",
        "desc": "Giai đoạn đầu mạng lưới có giá trị bằng 0. Phải tập trung toàn lực vào một ngách siêu nhỏ để xây dựng mật độ kết nối cao nhất trước khi lan tỏa."
      },
      {
        "step": 3,
        "title": "Gia tăng Chi Phí Chuyển Đổi (High Switching Costs)",
        "desc": "Mỗi khi người dùng tạo ra dữ liệu, mối quan hệ và lịch sử trên mạng lưới, chi phí từ bỏ để chuyển sang đối thủ trở nên quá đắt đỏ."
      },
      {
        "step": 4,
        "title": "Thiết lập vị thế 'Kẻ chiến thắng chiếm phần lớn' (Winner-Take-Most)",
        "desc": "Khi hiệu ứng mạng đã bùng nổ, đối thủ dù có nhiều tiền hơn gấp 10 lần cũng hầu như không thể lật đổ được."
      }
    ],
    "powerQuestions": [
      "Mỗi người dùng mới hoặc mỗi tri thức mới nạp vào có tự động làm tăng giá trị cho các phần còn lại không?",
      "Làm sao để vượt qua bài toán 'Con gà hay quả trứng' ở giai đoạn khởi đầu?",
      "Cơ chế nào giữ chân người dùng khiến họ không thể rời bỏ hệ sinh thái này?"
    ],
    "canonicalCase": {
      "title": "Sự thống trị của hệ điều hành Microsoft Windows và Bàn phím QWERTY",
      "context": "Apple Macintosh từng có giao diện đồ họa đẹp hơn và dễ dùng hơn Windows rất nhiều lần vào những năm 1980.",
      "execution": "Nhưng Bill Gates nắm rõ Hiệu ứng Mạng: Càng nhiều người dùng Windows ➔ Càng nhiều lập trình viên viết phần mềm cho Windows ➔ Càng nhiều phần mềm thì người dùng càng bắt buộc phải mua máy tính chạy Windows! Một vòng lặp củng cố tự tăng cường không thể ngăn cản.",
      "result": "Windows chiếm lĩnh hơn 90% thị phần máy tính cá nhân toàn cầu suốt nhiều thập kỷ, biến Bill Gates thành người giàu nhất thế giới."
    },
    "fatalPitfall": "Hiệu ứng mạng âm (Negative Network Effects): Khi mạng lưới quá đông đúc dẫn đến nghẽn mạng, nội dung rác và trải nghiệm người dùng bị suy giảm nếu không có thuật toán lọc chất lượng.",
    "mindsetPractice": "Xây dựng 'Hiệu ứng mạng tri thức cá nhân': Mỗi ghi chú hoặc bài học mới bạn học được phải được liên kết chéo với ít nhất 2 bài học cũ trong đầu. Càng nhiều liên kết, não bạn nhớ càng sâu và tư duy càng bén.",
    "lessonNumber": 22
  },
  {
    "id": "lesson_socratic_method",
    "code": "CRIT-21",
    "trackId": "critical",
    "trackName": "V. Phản Biện & Lọc Rác Nhận Thức",
    "name": "Phương Pháp Vấn Đáp Socratic",
    "origName": "The Socratic Questioning Protocol (Elenchus)",
    "master": "Socrates & Plato (Đối thoại Hy Lạp cổ đại)",
    "academicSource": "Plato, Early Dialogues (Euthyphro, Apology, Crito, Meno); Richard Paul & Linda Elder, The Thinker's Guide to Socratic Questioning (Foundation for Critical Thinking).",
    "icon": "help-circle",
    "color": "from-purple-600 via-pink-600 to-rose-600",
    "badge": "Phẫu Thuật Nhận Thức Tận Gốc",
    "axiom": "Một cuộc đời không được tra vấn là một cuộc đời không đáng sống. Trí tuệ đích thực bắt đầu từ việc nhận thức sâu sắc rằng: 'Điều duy nhất tôi biết là tôi không biết gì cả'.",
    "summary": "Thay vì áp đặt ý kiến hay tranh cãi hơn thua, Socrates dùng chuỗi câu hỏi có kỷ luật để dẫn dắt người đối thoại (hoặc tự dẫn dắt chính mình) tự bóc trần những mâu thuẫn nội tại, làm sụp đổ các định kiến sai lầm và làm lộ ra chân lý bất biến.",
    "algorithm": [
      {
        "step": 1,
        "title": "Làm rõ khái niệm và tư tưởng (Clarification)",
        "desc": "Hỏi: 'Ý bạn thực sự là gì khi dùng từ X? Bạn có thể cho một ví dụ cụ thể không?'."
      },
      {
        "step": 2,
        "title": "Thẩm vấn các Giả Định Ngầm (Probing Assumptions)",
        "desc": "Hỏi: 'Bạn đang ngầm giả định điều gì ở đây? Điều gì khiến bạn tin rằng giả định đó luôn luôn đúng?'."
      },
      {
        "step": 3,
        "title": "Đòi hỏi Bằng Chứng & Lý Lẽ (Probing Evidence)",
        "desc": "Hỏi: 'Dữ liệu hoặc sự kiện thực tế nào chứng minh cho kết luận này? Có lý do nào để nghi ngờ nguồn tin này không?'."
      },
      {
        "step": 4,
        "title": "Khám phá các Góc Nhìn Đối Lập (Alternative Perspectives)",
        "desc": "Hỏi: 'Một người thông minh với quan điểm hoàn toàn ngược lại sẽ phản biện điều này thế nào?'."
      },
      {
        "step": 5,
        "title": "Khám phá Hệ Quả & Tác Động (Consequences & Implications)",
        "desc": "Hỏi: 'Nếu khẳng định của bạn là đúng, thì điều gì tiếp theo sẽ xảy ra? Nó có dẫn đến nghịch lý nào không?'."
      },
      {
        "step": 6,
        "title": "Chất vấn chính Câu Hỏi Ban Đầu (Questioning the Question)",
        "desc": "Hỏi: 'Tại sao câu hỏi này lại quan trọng? Bản chất cốt lõi mà chúng ta đang thực sự tìm kiếm là gì?'."
      }
    ],
    "powerQuestions": [
      "Tại sao tôi lại tin vào điều này? Niềm tin này đến từ tư duy độc lập hay từ việc bị người khác nhồi sọ?",
      "Điều gì sẽ xảy ra nếu giả định cốt lõi của tôi hoàn toàn sai bét?",
      "Làm sao tôi có thể tự kiểm chứng điều này mà không cần dựa vào lời nói của bất kỳ ai?"
    ],
    "canonicalCase": {
      "title": "Cuộc đối thoại giữa Socrates và Tướng quân Euthyphro về Lòng Thành Kính",
      "context": "Euthyphro đang trên đường đi kiện chính cha đẻ của mình ra tòa và tự hào rằng mình là người hiểu rõ nhất thế nào là 'Lòng thành kính trước các vị thần'.",
      "execution": "Socrates không hề phản đối. Ông chỉ hỏi một câu Socratic kinh điển (Thế lưỡng nan Euthyphro): 'Điều gì được các thần yêu thích vì tự thân nó là điều tốt đẹp, hay nó trở thành điều tốt đẹp CHỈ VÌ được các thần yêu thích?'.",
      "result": "Euthyphro choáng váng vì nhận ra định nghĩa của mình hoàn toàn mâu thuẫn và rỗng tuếch, buộc phải suy nghĩ lại từ đầu về đạo đức và chân lý."
    },
    "fatalPitfall": "Tự mãn tri thức (Intellectual Arrogance): Nghĩ rằng mình đã hiểu hết một vấn đề, từ đó đóng chặt cửa não bộ và từ chối mọi câu hỏi chất vấn.",
    "mindsetPractice": "Mỗi khi bạn có một niềm tin mạnh mẽ về một chủ đề (chính trị, làm ăn, lối sống), hãy tự đóng vai Socrates và đặt 3 câu hỏi chất vấn tàn nhẫn nhất vào chính niềm tin đó.",
    "lessonNumber": 23
  },
  {
    "id": "lesson_falsificationism",
    "code": "CRIT-22",
    "trackId": "critical",
    "trackName": "V. Phản Biện & Lọc Rác Nhận Thức",
    "name": "Thuyết Khả Bác & Tiêu Chuẩn Bác Bỏ",
    "origName": "Falsificationism (The Criterion of Demarcation)",
    "master": "Sir Karl Popper (Nhà triết học khoa học vĩ đại thế kỷ 20)",
    "academicSource": "Karl Popper, Logik der Forschung (The Logic of Scientific Discovery, 1934); Conjectures and Refutations (1963).",
    "icon": "x-circle",
    "color": "from-red-600 via-rose-600 to-indigo-700",
    "badge": "Tiêu Chuẩn Vàng Của Khoa Học Chân Chính",
    "axiom": "Một lý thuyết chỉ được coi là khoa học khi và chỉ khi nó có thể đưa ra các dự đoán cụ thể có khả năng bị chứng minh là SAI trong thực nghiệm. Một lý thuyết giải thích được mọi thứ thì thực chất KHÔNG GIẢI THÍCH ĐƯỢC BẤT CỨ ĐIỀU GÌ.",
    "summary": "Người ngụy khoa học luôn tìm kiếm các bằng chứng để khẳng định mình đúng (Thiên kiến xác nhận). Nhà khoa học chân chính làm điều ngược lại: Họ liên tục cố gắng BÁC BỎ giả thuyết của chính mình. Nếu một ý tưởng vượt qua được mọi nỗ lực bác bỏ tàn nhẫn nhất, nó mới tạm thời được coi là chân lý.",
    "algorithm": [
      {
        "step": 1,
        "title": "Xác định rõ ràng Giả Thuyết Khẳng Định",
        "desc": "Phát biểu ý tưởng của bạn thành một mệnh đề cụ thể, rõ ràng, không mập mờ nước đôi."
      },
      {
        "step": 2,
        "title": "Xác lập Tiêu Chuẩn Bác Bỏ (Falsification Criteria)",
        "desc": "Đặt câu hỏi tử thần: 'Sự kiện, số liệu hoặc bằng chứng cụ thể nào nếu xuất hiện sẽ CHỨNG MINH TÔI HOÀN TOÀN SAI?'."
      },
      {
        "step": 3,
        "title": "Chủ động tấn công vào điểm yếu nhất của mình",
        "desc": "Không đi tìm kiếm lời khen ngợi hay các dữ liệu đồng thuận. Thiết kế các thử nghiệm tàn nhẫn nhất để bắn phá giả thuyết của chính bạn."
      },
      {
        "step": 4,
        "title": "Chấp nhận sự thật khi bị bác bỏ",
        "desc": "Nếu dữ liệu thực tế chứng minh bạn sai, lập tức vứt bỏ giả thuyết cũ mà không tiếc nuối và tiến hóa lên một giả thuyết mới hoàn thiện hơn."
      }
    ],
    "powerQuestions": [
      "Điều gì có thể chứng minh là tôi đang sai lầm hoàn toàn ở đây?",
      "Ý tưởng của tôi có đưa ra được một dự đoán cụ thể nào có thể kiểm chứng được không, hay nó nói nước đôi kiểu gì cũng đúng?",
      "Tôi có đang vô thức né tránh các dữ kiện trái tai mâu thuẫn với niềm tin của mình không?"
    ],
    "canonicalCase": {
      "title": "Thuyết Tương Đối của Albert Einstein và Nhật thực năm 1919 của Arthur Eddington",
      "context": "Einstein công bố Thuyết Tương Đối Rộng (1915), cho rằng lực hấp dẫn là sự uốn cong của không-thời gian và ánh sáng sẽ bị bẻ cong khi đi qua một vật thể khổng lồ như Mặt Trời.",
      "execution": "Einstein đưa ra một tiêu chuẩn khả bác cực kỳ chính xác: Trong đợt nhật thực toàn phần năm 1919, vị trí của các ngôi sao phía sau Mặt Trời sẽ bị dịch chuyển đúng 1,75 giây cung. Nếu quan sát thực tế không dịch chuyển đúng con số này, Thuyết Tương Đối coi như vứt sọt rác!",
      "result": "Arthur Eddington dẫn đoàn thám hiểm tới đảo Príncipe đo đạc và xác nhận con số khớp hoàn hảo với phương trình của Einstein. Thuyết của Einstein trở thành chân lý khoa học đỉnh cao chính vì nó dám đối mặt với tiêu chuẩn bác bỏ tàn nhẫn."
    },
    "fatalPitfall": "Giả thuyết miễn nhiễm (Unfalsifiable Claims): Những lý thuyết bói toán, ngụy khoa học luôn tự bảo vệ bằng cách nói: 'Nếu bạn không tin thì nó không linh nghiệm' — những thứ không thể bị bác bỏ là những thứ vô giá trị nhất.",
    "mindsetPractice": "Khi đưa ra một chiến lược làm ăn, hãy viết ra sẵn: 'Nếu sau 3 tháng mà chỉ số X không đạt mức Y, mình sẽ thừa nhận chiến lược này đã sai và dừng lại ngay, không cố đấm ăn xôi'.",
    "lessonNumber": 24
  },
  {
    "id": "lesson_mental_razors",
    "code": "CRIT-23",
    "trackId": "critical",
    "trackName": "V. Phản Biện & Lọc Rác Nhận Thức",
    "name": "Bộ Ba Dao Cạo Nhận Thức",
    "origName": "Mental Razors (Occam's Razor & Hanlon's Razor)",
    "master": "William of Ockham (1287–1347) & Robert J. Hanlon (1980)",
    "academicSource": "William of Ockham, Summa Logicae; Robert J. Hanlon in Arthur Bloch's Murphy's Law Book Two; Alder's Razor (Newton's Flaming Laser Sword).",
    "icon": "scissors",
    "color": "from-blue-600 via-indigo-600 to-amber-600",
    "badge": "Lưỡi Dao Cắt Bỏ Mọi Ảo Tưởng",
    "axiom": "1. Dao cạo Occam: Trong các giả thuyết cạnh tranh cùng giải thích một hiện tượng, giả thuyết nào đòi hỏi ít giả định phụ nhất thường là giả thuyết đúng nhất. 2. Dao cạo Hanlon: Đừng bao giờ quy cho ác ý điều có thể giải thích thỏa đáng bằng sự vụng về, vô tâm hoặc ngu ngốc của con người.",
    "summary": "Bộ não con người rất thích vẽ ra các thuyết âm mưu phức tạp và tưởng tượng rằng cả thế giới đang rắp tâm hãm hại mình. Bộ Ba Dao Cạo là những lưỡi kiếm sắc bén cắt phăng những suy diễn thừa thãi, giúp bạn lấy lại sự thanh thản và phán đoán chuẩn xác chỉ trong vài giây.",
    "algorithm": [
      {
        "step": 1,
        "title": "Nhận diện sự suy diễn rườm rà (Over-complication)",
        "desc": "Khi thấy mình hoặc người khác đang vẽ ra một kịch bản phức tạp với hàng tá động cơ bí mật và giả định ly kỳ."
      },
      {
        "step": 2,
        "title": "Vung Dao Cạo Occam (Occam's Razor)",
        "desc": "Gọt sạch các thực thể không cần thiết. Cách giải thích trực diện, đơn giản và ít bước trung gian nhất là gì?"
      },
      {
        "step": 3,
        "title": "Vung Dao Cạo Hanlon (Hanlon's Razor)",
        "desc": "Khi ai đó làm bạn tổn thương hoặc làm hỏng việc, dừng ngay ý nghĩ 'họ cố tình hại mình'. Hỏi: 'Có phải họ chỉ vì đãng trí, vụng về, mệt mỏi hoặc thiếu hiểu biết mà làm vậy không?'."
      },
      {
        "step": 4,
        "title": "Vung Thanh Kiếm Laser của Alder (Newton's Flaming Laser Sword)",
        "desc": "Nếu một cuộc tranh cãi không thể được giải quyết bằng bất kỳ thử nghiệm thực tế nào, hãy coi nó là vô nghĩa và ngừng tranh cãi ngay lập tức."
      }
    ],
    "powerQuestions": [
      "Có cách giải thích nào đơn giản hơn nhiều mà tôi đang phớt lờ để theo đuổi một thuyết âm mưu không?",
      "Hành động này của đối phương là do ác ý thâm sâu hay chỉ là do sự bất cẩn và năng lực kém cỏi?",
      "Cuộc tranh cãi này có đem lại kết quả thực tế nào đo lường được không, hay chỉ là đấu võ mồm vô bổ?"
    ],
    "canonicalCase": {
      "title": "Lời giải thích cho hiện tượng 'Vòng tròn trên cánh đồng' (Crop Circles)",
      "context": "Thập niên 1980, hàng trăm vòng tròn hình học kỳ lạ xuất hiện qua đêm trên các cánh đồng lúa mì ở Anh. Dư luận và báo chí đồn ầm lên rằng đây là dấu vết tàu vũ trụ của người ngoài hành tinh hoặc từ trường bí ẩn của Trái Đất.",
      "execution": "Áp dụng Dao cạo Occam: Giả thuyết 1: Người ngoài hành tinh vượt hàng triệu năm ánh sáng đến Trái Đất chỉ để giẫm đổ vài bông lúa mì rồi bay về mà không để lại dấu vết gì. Giả thuyết 2: Hai người đàn ông tinh nghịch cầm ván gỗ và dây thừng đi giẫm lúa vào ban đêm.",
      "result": "Năm 1991, hai nghệ sĩ người Anh Doug Bower và Dave Chorley bước ra thú nhận họ chính là tác giả của các vòng tròn đó bằng ván gỗ và dây thừng. Giả thuyết đơn giản nhất luôn là sự thật!"
    },
    "fatalPitfall": "Bẫy tự biến mình thành nạn nhân (Victim Mentality): Luôn nghĩ đồng nghiệp hoặc sếp ghét bỏ, trù dập mình trong khi thực chất họ chỉ đang quá bận rộn và vụng về với công việc của chính họ.",
    "mindsetPractice": "Mỗi khi có ai đó gửi tin nhắn chậm hoặc tỏ thái độ cộc lốc với bạn, hãy tự nhủ bằng Dao cạo Hanlon: 'Họ không ghét mình đâu, chắc họ đang bận việc hoặc vừa bị đau đầu đấy thôi'. Tâm bạn sẽ thanh thản ngay lập tức.",
    "lessonNumber": 25
  },
  {
    "id": "lesson_map_is_not_territory",
    "code": "CRIT-24",
    "trackId": "critical",
    "trackName": "V. Phản Biện & Lọc Rác Nhận Thức",
    "name": "Bản Đồ Không Phải Là Vùng Đất",
    "origName": "The Map Is Not the Territory",
    "master": "Alfred Korzybski (Nhà ngữ nghĩa học đại cương, 1931)",
    "academicSource": "Alfred Korzybski, Science and Sanity: An Introduction to Non-Aristotelian Systems and General Semantics (1933); Gregory Bateson, Steps to an Ecology of Mind.",
    "icon": "map",
    "color": "from-emerald-700 via-teal-700 to-cyan-800",
    "badge": "Phân Tách Mô Hình Khỏi Thực Tại",
    "axiom": "1. Bản đồ không phải là vùng đất (The map is not the territory). 2. Bản đồ không đại diện cho toàn bộ vùng đất. 3. Bản đồ luôn mang theo góc nhìn và định kiến của người vẽ ra nó.",
    "summary": "Mọi cuốn sách giáo khoa, mô hình kinh tế, bằng cấp, bản kế hoạch hay lý thuyết quản trị chỉ là một 'Bản đồ thu nhỏ' được trừu tượng hóa để tiện sử dụng, nó KHÔNG PHẢI là đời thực bên ngoài. Người ngu dốt tin vào bản đồ đến mức khi bản đồ chỉ vào vách đá, họ vẫn tiếp tục lao xuống. Bậc thầy tư duy luôn ngẩng đầu lên nhìn vùng đất thực tế.",
    "algorithm": [
      {
        "step": 1,
        "title": "Nhận thức rõ mô hình bạn đang sử dụng",
        "desc": "Xác định rõ bản kế hoạch, bảng số liệu hoặc lý thuyết bạn đang cầm trên tay là một sự rút gọn có chủ ý của thực tại."
      },
      {
        "step": 2,
        "title": "Tìm kiếm các chi tiết bị lược bỏ (Omissions)",
        "desc": "Người vẽ bản đồ này đã cố tình bỏ qua những yếu tố nào của đời thực? (Thời tiết, cảm xúc con người, văn hóa địa phương)?"
      },
      {
        "step": 3,
        "title": "Đối chiếu trực tiếp với địa hình thực tế",
        "desc": "Bước ra khỏi phòng máy lạnh, nói chuyện trực tiếp với khách hàng, nhân viên tuyến đầu và trải nghiệm thực địa."
      },
      {
        "step": 4,
        "title": "Cập nhật bản đồ liên tục",
        "desc": "Khi địa hình thực tế và bản đồ mâu thuẫn nhau, địa hình thực tế LUÔN LUÔN ĐÚNG. Bản đồ phải bị vẽ lại ngay lập tức."
      }
    ],
    "powerQuestions": [
      "Tôi có đang nhầm lẫn bản kế hoạch trên giấy với diễn biến hỗn loạn của chiến trường thực tế không?",
      "Mô hình này đã lỗi thời bao nhiêu năm rồi so với sự biến đổi của thế giới bên ngoài?",
      "Điều gì đang xảy ra ngoài đời thực mà không có một con số nào trong báo cáo phản ánh được?"
    ],
    "canonicalCase": {
      "title": "Tập đoàn máy ảnh Kodak phá sản vì bám chặt vào 'Bản đồ phim nhựa'",
      "context": "Kodak từng là đế chế số 1 thế giới về nhiếp ảnh. Các kỹ sư Kodak thực ra đã phát minh ra chiếc máy ảnh kỹ thuật số đầu tiên trên thế giới vào năm 1975.",
      "execution": "Nhưng ban lãnh đạo Kodak nhìn vào 'Bản đồ tài chính' cũ: 90% lợi nhuận khổng lồ của họ đến từ việc bán cuộn phim nhựa và dịch vụ tráng rọi ảnh. Họ sợ máy ảnh kỹ thuật số sẽ phá hủy doanh số phim nhựa, nên họ giấu nhẹm phát minh đó đi và tiếp tục tin vào bản đồ phim nhựa.",
      "result": "Vùng đất thực tế đã thay đổi hoàn toàn: người tiêu dùng thế giới chuyển sạch sang ảnh số. Kodak nộp đơn phá sản năm 2012, trở thành bài học kinh điển về việc chết vì bám vào tấm bản đồ đã rách."
    },
    "fatalPitfall": "Nhầm lẫn nhãn dán với thực thể (Confusing the label with the thing): Đánh giá một con người chỉ qua cái mác trường đại học hoặc chức danh trên danh thiếp thay vì năng lực thực chiến.",
    "mindsetPractice": "Khi đọc một bản báo cáo số liệu kinh doanh đẹp đẽ, hãy dành nửa ngày đi nói chuyện trực tiếp với 5 khách hàng thật ngoài đời. Bạn sẽ thấy vùng đất thực tế khác xa bản báo cáo.",
    "lessonNumber": 26
  },
  {
    "id": "lesson_cognitive_biases_audit",
    "code": "CRIT-25",
    "trackId": "critical",
    "trackName": "V. Phản Biện & Lọc Rác Nhận Thức",
    "name": "Kiểm Toán 25 Bẫy Nhận Thức Của Não Bộ",
    "origName": "The 25 Cognitive Biases Audit (Psychology of Human Misjudgment)",
    "master": "Daniel Kahneman (Nobel 2002) & Amos Tversky & Charlie Munger",
    "academicSource": "Daniel Kahneman, Thinking, Fast and Slow (Farrar, Straus and Giroux, 2011); Charlie Munger, The Psychology of Human Misjudgment (Speech at Harvard University, 1995).",
    "icon": "alert-octagon",
    "color": "from-rose-700 via-purple-700 to-indigo-900",
    "badge": "Quét Sạch Điểm Mù Sinh Học Của Bộ Não",
    "axiom": "Bộ não con người tiến hóa trong hàng triệu năm ở thảo nguyên châu Phi để tồn tại trước thú dữ chứ không phải để ra quyết định tài chính hay khoa học hiện đại. Kết quả là nó bị cài đặt sẵn hàng chục thuật toán lối tắt (Heuristics) dẫn đến những sai lầm nhận thức có hệ thống.",
    "summary": "Charlie Munger gọi đây là 'Bộ máy gây ra những phán đoán sai lầm của con người'. Bạn không thể loại bỏ hoàn toàn các bẫy này vì chúng nằm trong gen di truyền, nhưng bạn có thể lập một Bảng Kiểm Toán (Checklist) để quét sạch chúng trước mỗi quyết định quan trọng.",
    "algorithm": [
      {
        "step": 1,
        "title": "Dừng lại trước khi kích hoạt Hệ Thống 1 (Tư duy nhanh)",
        "desc": "Khi đối mặt với quyết định lớn, kìm hãm ngay phản xạ trực giác cảm tính ban đầu."
      },
      {
        "step": 2,
        "title": "Chạy Bảng Kiểm Toán 5 Bẫy Nguy Hiểm Nhất",
        "desc": "1. Bẫy Thiên vị xác nhận (Chỉ đọc tin mình thích); 2. Bẫy Hiệu ứng mỏ neo (Bị giá đầu tiên mê hoặc); 3. Bẫy Bầy đàn (Làm theo đám đông); 4. Bẫy Sợ mất mát (Ghét mất hơn thích được gấp đôi); 5. Bẫy Thích/Ghét (Yêu ai thì thấy cái gì của họ cũng tốt)."
      },
      {
        "step": 3,
        "title": "Nhận diện Hiệu ứng Lollapalooza",
        "desc": "Cực kỳ cảnh giác khi có 3-4 bẫy nhận thức cùng kích hoạt một lúc theo cùng một hướng — nó sẽ biến một người thông minh thành một kẻ mất trí hoàn toàn (như trong các vụ lừa đảo Ponzi)."
      },
      {
        "step": 4,
        "title": "Sử dụng Cơ chế Phản Biện Độc Lập (Red Team)",
        "desc": "Thuê hoặc nhờ một người thông minh có nhiệm vụ duy nhất là chỉ ra tất cả các điểm ngu ngốc trong kế hoạch của bạn."
      }
    ],
    "powerQuestions": [
      "Tôi đang muốn tin vào điều này vì nó là sự thật, hay chỉ vì nó làm cho cái tôi của tôi cảm thấy dễ chịu?",
      "Tôi có đang bị ảnh hưởng bởi những người xung quanh chỉ vì sợ bị cô lập khỏi bầy đàn không?",
      "Có bao nhiêu bẫy tâm lý đang cùng lúc tác động vào tôi trong thương vụ này?"
    ],
    "canonicalCase": {
      "title": "Hiệu ứng Lollapalooza trong các buổi đấu giá công khai",
      "context": "Charlie Munger chỉ ra tại sao những người giàu có, thông minh lại thường trả những mức giá điên rồ cao gấp 5 lần giá trị thực của một món hàng tại các buổi đấu giá.",
      "execution": "Một loạt bẫy tâm lý cùng nổ tung: 1. Hiệu ứng bầy đàn (Thấy người khác giơ biển nên nghĩ món đồ rất quý); 2. Bẫy cam kết và nhất quán (Đã lỡ giơ biển thì không muốn dừng lại); 3. Bẫy ghét mất mát (Không chịu nổi cảm giác bị người khác cướp mất món hàng trước mũi); 4. Bẫy khan hiếm (Thời gian đếm ngược tích tắc ép não bộ không kịp tư duy logic).",
      "result": "Người thắng cuộc sau đó phải chịu 'Lời nguyền của kẻ chiến thắng' (Winner's Curse) — mua được món đồ nhưng ôm một khoản lỗ thảm khốc."
    },
    "fatalPitfall": "Bẫy điểm mù thiên kiến (Bias Blind Spot): Nghĩ rằng mọi người xung quanh đều bị dính bẫy tâm lý, còn riêng bản thân mình thì hoàn toàn khách quan và lý trí.",
    "mindsetPractice": "In danh sách 5 bẫy nhận thức lớn dán ngay trước bàn làm việc. Trước khi chuyển tiền hoặc ký hợp đồng, tự tích dấu V vào từng mục để bảo đảm mình không bị dính bẫy.",
    "lessonNumber": 27
  },
  {
    "id": "lesson_lateral_thinking",
    "code": "CREAT-26",
    "trackId": "creative",
    "trackName": "VI. Sáng Tạo & Đột Phá Phi Tuyến",
    "name": "Tư Duy Đa Chiều / Tư Duy Ngang",
    "origName": "Lateral Thinking (Breaking Vertical Logic Patterns)",
    "master": "Edward de Bono (Bác sĩ, Nhà tâm lý học Oxford & Cambridge)",
    "academicSource": "Edward de Bono, Lateral Thinking: Creativity Step by Step (Harper & Row, 1970); de Bono, The Mechanism of Mind.",
    "icon": "sparkles",
    "color": "from-pink-600 via-rose-600 to-amber-600",
    "badge": "Bước Nhảy Nhận Thức Cách Mạng",
    "axiom": "Tư duy logic dọc (Vertical thinking) đào sâu thêm vào cùng một cái hố cũ; Tư duy ngang (Lateral thinking) đi đào một cái hố hoàn toàn mới ở một mảnh đất chưa ai từng nghĩ tới.",
    "summary": "Logic thông thường chỉ cho phép bạn đi từng bước hợp lý nối tiếp nhau, điều này khiến bạn bị nhốt vĩnh viễn trong cái hộp cũ. Tư duy ngang cố tình đưa vào các kích thích ngẫu nhiên phi lý (Provocation - PO) để phá vỡ cấu trúc tự tổ chức của não bộ, tạo ra bước nhảy vọt sáng tạo thiên tài.",
    "algorithm": [
      {
        "step": 1,
        "title": "Xác định Lối Mòn Nhận Thức (The Dominant Idea)",
        "desc": "Mọi người từ trước tới nay luôn nhìn vấn đề này theo khuôn mẫu cứng nhắc nào? Viết rõ khuôn mẫu đó ra."
      },
      {
        "step": 2,
        "title": "Kích hoạt Khiêu Khích Phi Lý (Provocation Operation - PO)",
        "desc": "Đưa ra một phát biểu cố tình sai lệch, phi lý hoặc đảo lộn (Ví dụ: 'Ô tô không có bánh xe' hoặc 'Khách hàng phải trả tiền để được dọn bàn')."
      },
      {
        "step": 3,
        "title": "Sử dụng Cơ chế Chuyển Động (Movement)",
        "desc": "Không phán xét đúng/sai về câu nói phi lý đó. Hỏi: 'Từ ý tưởng điên rồ này, nó dẫn tâm trí tôi nhảy sang giải pháp hữu ích nào?'."
      },
      {
        "step": 4,
        "title": "Thu hoạch & Tái hợp nhất logic",
        "desc": "Khi đã nhảy sang được một vùng đất mới, quay lại dùng logic truyền thống để hiện thực hóa ý tưởng đột phá đó."
      }
    ],
    "powerQuestions": [
      "Nếu phương án hiển nhiên thông thường bị cấm tuyệt đối, tôi bắt buộc phải làm cách nào khác?",
      "Làm sao để kết hợp hai thứ dường như hoàn toàn đối nghịch và không liên quan gì lại với nhau?",
      "Điều gì sẽ xảy ra nếu tôi đảo ngược hoàn toàn quy tắc quan trọng nhất của ngành này?"
    ],
    "canonicalCase": {
      "title": "Cách cuộc đua nhảy cao Thế vận hội bị thay đổi vĩnh viễn bởi Dick Fosbury (1968)",
      "context": "Suốt 70 năm lịch sử nhảy cao, tất cả các vận động viên thế giới đều dùng kỹ thuật nhảy úp bụng hoặc bước qua xà (Tư duy dọc: cố gắng tối ưu hóa việc nhìn về phía trước khi nhảy).",
      "execution": "Dick Fosbury dùng Tư duy ngang: Tại sao cứ phải nhìn vào xà khi nhảy? Điều gì xảy ra nếu tôi quay lưng lại với xà và nhảy ngửa đầu ra sau? Mọi người đều chế giễu ông là kẻ điên khùng và kỳ dị.",
      "result": "Tại Olympic Mexico 1968, Fosbury phá kỷ lục thế giới và giành huy chương vàng với cú nhảy ngửa lưng (Fosbury Flop). Ngày nay, 100% vận động viên nhảy cao trên hành tinh đều bắt buộc phải dùng kỹ thuật này."
    },
    "fatalPitfall": "Phán xét vội vàng (Premature Judgment): Tiêu diệt một ý tưởng non nớt ngay từ khi nó mới xuất hiện chỉ vì nghe có vẻ lạ tai hoặc khác thường.",
    "mindsetPractice": "Mở từ điển chọn ngẫu nhiên một từ bất kỳ (ví dụ: 'Quả dưa hấu'). Cố gắng tìm ra 3 mối liên hệ giữa 'Quả dưa hấu' và công việc bạn đang làm. Não bạn sẽ học được phản xạ kết nối phi tuyến.",
    "lessonNumber": 28
  },
  {
    "id": "lesson_six_thinking_hats",
    "code": "CREAT-27",
    "trackId": "creative",
    "trackName": "VI. Sáng Tạo & Đột Phá Phi Tuyến",
    "name": "Phân Tách 6 Chiếc Nón Tư Duy",
    "origName": "Six Thinking Hats Protocol (Parallel Thinking)",
    "master": "Edward de Bono (1985)",
    "academicSource": "Edward de Bono, Six Thinking Hats (Little, Brown and Company, 1985); Parallel Thinking vs Adversarial Thinking.",
    "icon": "hard-hat",
    "color": "from-blue-600 via-emerald-600 to-amber-600",
    "badge": "Tối Ưu Hóa Trạng Thái Não Bộ",
    "axiom": "Trở ngại lớn nhất của tư duy là sự hỗn loạn: não bộ cố gắng xử lý cảm xúc, dữ liệu, logic, sự lạc quan, nỗi sợ hãi và tính sáng tạo CÙNG MỘT LÚC. Phương pháp 6 Nón tách bạch từng chế độ tư duy để cả nhóm (hoặc cá nhân) cùng soi một hướng.",
    "summary": "Chấm dứt việc tranh cãi hơn thua. Mỗi chiếc nón là một màu sắc đại diện cho một trạng thái nhận thức tinh khiết: Nón Trắng (Dữ liệu), Nón Đỏ (Trực giác/Cảm xúc), Nón Đen (Rủi ro/Phản biện), Nón Vàng (Lợi ích/Cơ hội), Nón Xanh Lá (Sáng tạo đột phá), Nón Xanh Dương (Điều phối tổng thể).",
    "algorithm": [
      {
        "step": 1,
        "title": "Đội Nón Xanh Dương: Thiết lập mục tiêu & Lộ trình",
        "desc": "Xác định rõ ràng: Bài toán hôm nay cần giải quyết là gì? Thứ tự các nón cần đội là như thế nào?"
      },
      {
        "step": 2,
        "title": "Đội Nón Trắng: Thu thập dữ liệu thuần khiết",
        "desc": "Liệt kê tất cả các con số, sự kiện đã được kiểm chứng. Không đưa cảm xúc hay ý kiến cá nhân vào."
      },
      {
        "step": 3,
        "title": "Đội Nón Vàng (Lạc quan) rồi sang Nón Đen (Cảnh giác)",
        "desc": "Tìm kiếm mọi tiềm năng rực rỡ nhất (Vàng), sau đó chuyển sang lùng sục mọi rủi ro và cạm bẫy chết người (Đen)."
      },
      {
        "step": 4,
        "title": "Đội Nón Xanh Lá (Đột phá) & Nón Đỏ (Cảm xúc chốt hạ)",
        "desc": "Nảy sinh các ý tưởng mới để vượt qua rủi ro của nón đen. Cuối cùng, trực giác và trái tim bạn mách bảo điều gì?"
      }
    ],
    "powerQuestions": [
      "Nếu chỉ nhìn vào số liệu thuần túy mà không có cảm xúc, sự thật là gì? (Nón Trắng)",
      "Điểm yếu chí mạng của kế hoạch này là gì mà chúng ta đang lờ đi? (Nón Đen)",
      "Có giải pháp điên rồ nào chưa ai từng thử nghiệm không? (Nón Xanh Lá)"
    ],
    "canonicalCase": {
      "title": "Tập đoàn viễn thông Statoil và cuộc họp giảm 75% thời gian tranh cãi",
      "context": "Các cuộc họp hội đồng quản trị của các tập đoàn dầu khí đa quốc gia thường kéo dài hàng chục tiếng đồng hồ vì các phe phái công kích cá nhân lẫn nhau.",
      "execution": "Họ áp dụng phương pháp 6 Chiếc Nón của de Bono: Khi người chủ trì nói 'Tất cả cùng đội Nón Đen', ngay cả người lạc quan nhất cũng phải tìm ra 2 rủi ro; khi chuyển sang 'Nón Vàng', ngay cả người hay chỉ trích nhất cũng phải tìm ra 2 điểm tốt.",
      "result": "Thời gian các cuộc họp ra quyết định giảm từ 3 ngày xuống còn 45 phút, loại bỏ hoàn toàn các vụ xung đột cái tôi cá nhân và đưa ra các quyết định có độ chuẩn xác vượt bậc."
    },
    "fatalPitfall": "Lạm dụng nón đen (Chronic Black Hat): Luôn chỉ trích, bới lông tìm vết và dập tắt mọi ngọn lửa sáng tạo mới nhen nhóm bằng sự hoài nghi yếm thế.",
    "mindsetPractice": "Khi đứng trước một bài toán nan giải một mình, hãy lấy 6 mảnh giấy tương ứng 6 màu nón. Dành đúng 3 phút cho mỗi nón để viết suy nghĩ ra giấy. Bạn sẽ thấy giải pháp hiện ra sáng tỏ.",
    "lessonNumber": 29
  },
  {
    "id": "lesson_dialectical_synthesis",
    "code": "CREAT-28",
    "trackId": "creative",
    "trackName": "VI. Sáng Tạo & Đột Phá Phi Tuyến",
    "name": "Tư Duy Biện Chứng: Luận Đề - Phản Đề - Hợp Đề",
    "origName": "Dialectical Synthesis (Thesis - Antithesis - Synthesis)",
    "master": "Georg Wilhelm Friedrich Hegel & Karl Marx",
    "academicSource": "G.W.F. Hegel, Phenomenology of Spirit (1807); Science of Logic (1812); F. Scott Fitzgerald ('The test of a first-rate intelligence').",
    "icon": "infinity",
    "color": "from-indigo-700 via-purple-700 to-amber-600",
    "badge": "Đỉnh Cao Dung Hòa Mâu Thuẫn",
    "axiom": "Thước đo của một trí tuệ siêu việt là khả năng nắm giữ hai ý tưởng hoàn toàn trái ngược nhau trong tâm trí cùng một lúc, mà vẫn duy trì được năng lực hành động hiệu quả. Chân lý không nằm ở cực A, cũng không nằm ở cực B, mà nằm ở Hợp Đề C ở tầm vóc cao hơn.",
    "summary": "Người có trí tuệ tầm thường luôn bị kẹt trong tư duy nhị nguyên: hoặc đúng hoặc sai, hoặc đen hoặc trắng. Bậc thầy tư duy biện chứng nhìn thấy trong Luận Đề (Ý kiến A) luôn ẩn chứa hạt mầm của Phản Đề (Ý kiến chống đối B), và họ dùng mâu thuẫn đó làm động cơ để sinh ra Hợp Đề C — một giải pháp dung hòa và thâu tóm tinh hoa của cả hai bên.",
    "algorithm": [
      {
        "step": 1,
        "title": "Xác định Luận Đề (Thesis)",
        "desc": "Mô tả một quan điểm, một chiến lược hoặc một chân lý ban đầu đang được tin tưởng."
      },
      {
        "step": 2,
        "title": "Kích hoạt Phản Đề (Antithesis)",
        "desc": "Tìm kiếm quan điểm hoàn toàn đối lập với luận đề trên: Tại sao luận đề kia lại sai lầm? Mặt tối của nó là gì?"
      },
      {
        "step": 3,
        "title": "Từ chối thỏa hiệp nửa vời (Reject False Compromise)",
        "desc": "Không chọn cách 'cưa đôi' 50/50 bình dân tầm thường. Giữ nguyên năng lượng căng thẳng của cả hai thái cực."
      },
      {
        "step": 4,
        "title": "Thăng hoa lên Hợp Đề (Synthesis - Aufheben)",
        "desc": "Tìm một phát kiến ở tầng nhận thức cao hơn có thể giữ lại toàn bộ ưu điểm của A và B mà đồng thời triệt tiêu toàn bộ khuyết điểm của cả hai."
      }
    ],
    "powerQuestions": [
      "Tại sao một người thông minh, tử tế và có đạo đức lại có thể kịch liệt phản đối quan điểm này của tôi?",
      "Làm sao tôi có thể vừa giữ được tốc độ siêu nhanh (A) mà lại vừa bảo đảm được chất lượng tuyệt đối không tì vết (B)?",
      "Khung nhận thức cấp cao nào có thể hóa giải mâu thuẫn dường như không thể hàn gắn này?"
    ],
    "canonicalCase": {
      "title": "Steve Jobs và phát minh ra iPhone: Hợp nhất giữa Nghệ Thuật và Công Nghệ",
      "context": "Trước năm 2007, thế giới công nghệ bị chia rẽ giữa 2 thái cực: 1. Luận đề: Các kỹ sư thuần túy đòi hỏi bàn phím cứng đầy đủ, máy tính thô kệch nhiều nút bấm (BlackBerry, Nokia); 2. Phản đề: Các nhà thiết kế nghệ thuật muốn vẻ đẹp tối giản nhưng lại thiếu công năng thực tế.",
      "execution": "Steve Jobs dùng Tư duy Biện chứng để tạo ra Hợp Đề: Một màn hình kính cảm ứng đa điểm hoàn toàn phẳng — vừa là phần cứng công nghệ tối tân, vừa là tác phẩm nghệ thuật tối giản không một nút bấm thừa.",
      "result": "Tạo ra sản phẩm tiêu dùng thành công nhất trong lịch sử nhân loại, đưa Apple trở thành tập đoàn 3.000 tỷ USD đầu tiên của thế giới."
    },
    "fatalPitfall": "Nhị nguyên cực đoan (False Dichotomy): Bị giam cầm trong suy nghĩ 'Chỉ có thể chọn 1 trong 2' (Hoặc chất lượng hoặc giá rẻ, hoặc gia đình hoặc sự nghiệp). Bậc đại sư luôn tìm cách có cả hai ở tầm vóc cao hơn.",
    "mindsetPractice": "Khi gặp một thế tiến thoái lưỡng nan: 'Nên chọn A hay B?', hãy cấm bản thân đưa ra lựa chọn ngay. Tự ép não bộ nghĩ ra phương án C dung hòa được tinh hoa của cả A lẫn B.",
    "lessonNumber": 30
  },
  {
    "id": "lesson_reverse_engineering",
    "code": "CREAT-29",
    "trackId": "creative",
    "trackName": "VI. Sáng Tạo & Đột Phá Phi Tuyến",
    "name": "Tư Duy Kỹ Thuật Đảo Ngược",
    "origName": "Reverse Engineering (Deconstruction & Reconstruction)",
    "master": "Kỹ thuật quân sự, Tình báo công nghệ & Charlie Munger",
    "academicSource": "Eldon Y. Li, Software Reverse Engineering; Chikofsky & Cross, Reverse Engineering and Design Recovery (IEEE Software, 1990).",
    "icon": "cpu",
    "color": "from-blue-600 via-cyan-600 to-indigo-800",
    "badge": "Giải Mã Tuyệt Tác & Tái Cấu Trúc",
    "axiom": "Mọi sản phẩm, hệ thống hay con người thành công vượt bậc trên thế giới đều để lại dấu vết cấu trúc bên trong. Bằng cách tháo rời thành phẩm từ ngoài vào trong, bạn có thể giải mã được bản thiết kế gốc và tạo ra một phiên bản tốt hơn.",
    "summary": "Người bình thường chỉ nhìn thấy thành quả hào nhoáng bên ngoài của người khác và ghen tị hoặc trầm trồ. Bậc thầy tư duy đảo ngược nhìn vào thành phẩm như một cỗ máy: Họ tháo tung từng con ốc, giải mã từng mạch điện, hiểu rõ nguyên lý vận hành bên trong, rồi tự tay lắp ráp lại theo cách riêng của mình.",
    "algorithm": [
      {
        "step": 1,
        "title": "Chọn một Mục Tiêu Xuất Chúng (Target Selection)",
        "desc": "Chọn một bài viết xuất sắc, một sản phẩm phần mềm triệu đô, hoặc một mô hình kinh doanh thành công rực rỡ mà bạn muốn học hỏi."
      },
      {
        "step": 2,
        "title": "Bóc tách từng lớp bề mặt (Layer Deconstruction)",
        "desc": "Tháo dỡ thành phẩm thành các khối thành phần nhỏ: Cấu trúc dàn ý là gì? Các móc câu tâm lý nằm ở đâu? Cơ chế kiếm tiền vận hành ra sao?"
      },
      {
        "step": 3,
        "title": "Vẽ lại Bản Thiết Kế Gốc (Blueprinting)",
        "desc": "Tái hiện lại sơ đồ tư duy mà người tác giả ban đầu đã sử dụng để tạo ra sản phẩm đó."
      },
      {
        "step": 4,
        "title": "Cải tiến và Tái cấu trúc (Reconstruction with Leverage)",
        "desc": "Không sao chép y nguyên. Tìm ra điểm yếu của bản gốc và đưa vào các nâng cấp độc đáo của riêng bạn."
      }
    ],
    "powerQuestions": [
      "Tác giả của kiệt tác này đã giải quyết những bài toán kỹ thuật ngầm nào mà người ngoài không nhìn thấy?",
      "Cơ chế cốt lõi tạo nên sự hấp dẫn chết người của sản phẩm này là gì?",
      "Làm sao tôi có thể học được cấu trúc của họ nhưng thể hiện nó bằng một nội dung hoàn toàn mới của riêng tôi?"
    ],
    "canonicalCase": {
      "title": "Cách Compaq giải mã BIOS của IBM để khai sinh kỷ nguyên máy tính cá nhân tương thích",
      "context": "Đầu thập niên 1980, IBM độc quyền thị trường máy tính cá nhân nhờ chip BIOS độc quyền. Không ai có thể sản xuất máy tính tương thích với IBM mà không bị kiện vi phạm bản quyền.",
      "execution": "Ba kỹ sư sáng lập Compaq áp dụng Kỹ thuật Đảo ngược 'Phòng Sạch' (Clean Room Reverse Engineering): Nhóm 1 dịch ngược toàn bộ mã BIOS của IBM thành tài liệu mô tả thông số kỹ thuật thuần túy. Nhóm 2 (chưa từng nhìn thấy mã IBM) dựa trên tài liệu mô tả đó tự tay viết lại một hệ thống BIOS mới toanh từ đầu.",
      "result": "Compaq tạo ra chiếc máy tính di động tương thích IBM 100% đầu tiên, thắng kiện trước tòa và mở toang cánh cửa cho toàn bộ ngành công nghiệp máy tính cá nhân toàn cầu."
    },
    "fatalPitfall": "Đạo nhái nông cạn (Plagiarism): Sao chép cái vỏ bề ngoài mà không hiểu cơ chế kỹ thuật bên trong, dẫn đến sản phẩm rác và vi phạm đạo đức.",
    "mindsetPractice": "Mỗi khi thấy một bài viết hoặc video triệu view trên mạng, đừng lướt qua. Hãy dành 10 phút tháo dỡ: Tiêu đề dùng kỹ thuật gì? 3 giây đầu giữ chân người xem bằng cách nào? Cấu trúc kể chuyện gồm mấy phần?",
    "lessonNumber": 31
  },
  {
    "id": "lesson_pareto_power_law",
    "code": "CREAT-30",
    "trackId": "creative",
    "trackName": "VI. Sáng Tạo & Đột Phá Phi Tuyến",
    "name": "Đòn Bẩy Bất Đối Xứng Pareto 80/20 & Luật Lũy Thừa",
    "origName": "The Pareto Principle & Power Law Distributions",
    "master": "Vilfredo Pareto (1896) & Richard Koch & Peter Thiel",
    "academicSource": "Vilfredo Pareto, Cours d'économie politique; Richard Koch, The 80/20 Principle; Peter Thiel, Zero to One (Chapter 7: Follow the Money).",
    "icon": "zap",
    "color": "from-amber-500 via-orange-600 to-red-600",
    "badge": "Đòn Bẩy Bất Đối Xứng Tối Thượng",
    "axiom": "Trong vũ trụ, sự phân phối kết quả hầu như không bao giờ bình đẳng: 20% nỗ lực tạo ra 80% kết quả; và trong 20% đó, lại có 20% cốt lõi (4% tạo ra 64% kết quả). Trong đầu tư mạo hiểm và tri thức, quy luật lũy thừa (Power Law) ngự trị: Một thành công lớn duy nhất sẽ vượt trội hơn TỔNG CỘNG của TẤT CẢ các thành công khác gộp lại.",
    "summary": "Người tầm thường chia đều thời gian và sức lực cho tất cả các đầu việc một cách ngây thơ. Bậc thầy tư duy săn lùng sự bất đối xứng: Họ kiên quyết cắt bỏ 80% râu ria vô bổ, dồn 100% tinh lực vào 20% nhiệm vụ cốt tử mang lại bước nhảy vọt cuộc đời.",
    "algorithm": [
      {
        "step": 1,
        "title": "Kiểm toán Danh mục Đầu vào & Đầu ra",
        "desc": "Liệt kê tất cả các hoạt động bạn làm trong tuần và đo lường kết quả thực tế tạo ra từ từng hoạt động."
      },
      {
        "step": 2,
        "title": "Cô lập 'Nhóm 20% Hoàng Kim' (Identify the Vital Few)",
        "desc": "Tìm ra 1-2 hành động, 1-2 mối quan hệ hoặc 1-2 kỹ năng đóng góp vào phần lớn hạnh phúc và thu nhập của bạn."
      },
      {
        "step": 3,
        "title": "Cắt bỏ hoặc Ủy quyền 'Nhóm 80% Tầm Thường' (The Trivial Many)",
        "desc": "Can đảm nói KHÔNG với các cuộc họp vô bổ, các công việc hành chính lặt vặt tiêu tốn năng lượng mà không sinh ra giá trị đòn bẩy."
      },
      {
        "step": 4,
        "title": "Tái áp dụng 80/20 vào chính nhóm 20% (Fractal 80/20)",
        "desc": "Tiếp tục đào sâu: Trong số 20% việc quan trọng nhất, đâu là 4% tinh túy nhất mang lại 64% thành quả tối thượng?"
      }
    ],
    "powerQuestions": [
      "Hôm nay, hành động duy nhất nào nếu tôi hoàn thành sẽ khiến cho tất cả các việc khác trở nên dễ dàng hơn hoặc không còn cần thiết nữa?",
      "Tôi có đang bận rộn giả tạo với 80% việc lặt vặt để trốn tránh 20% việc khó khăn nhưng quyết định thành bại không?",
      "20% khách hàng nào đang đem lại 80% lợi nhuận cho tôi? Và 20% khách hàng nào đang gây ra 80% đau đầu cho tôi?"
    ],
    "canonicalCase": {
      "title": "Steve Jobs giải cứu Apple khỏi bờ vực phá sản năm 1997 bằng quy tắc 80/20",
      "context": "Khi Steve Jobs quay trở lại Apple năm 1997, công ty đang trên bờ vực phá sản trong 90 ngày với một danh mục sản phẩm hỗn loạn gồm hàng chục mẫu máy tính, máy in và thiết bị cầm tay khác nhau.",
      "execution": "Jobs triệu tập cuộc họp ban lãnh đạo, bước lên bảng trắng và vẽ một ma trận 2x2 đơn giản: Cột gồm 'Người dùng cá nhân' và 'Chuyên gia'; Dòng gồm 'Máy để bàn' và 'Máy xách tay'. Ông tuyên bố: 'Chúng ta sẽ khai tử 70% các dự án thừa thãi, chỉ tập trung làm đúng 4 chiếc máy tính vĩ đại nhất thế giới!'.",
      "result": "Quyết định cắt bỏ tàn nhẫn này đã cứu sống Apple, tập trung toàn bộ kỹ sư giỏi nhất vào iMac và iBook, tạo tiền đề cho sự phục hưng vĩ đại nhất lịch sử kinh doanh."
    },
    "fatalPitfall": "Ảo tưởng bận rộn (Action Bias): Nhầm lẫn giữa sự bận rộn tay chân với hiệu quả thực tế; làm rất nhiều việc nhưng toàn là những việc không quan trọng.",
    "mindsetPractice": "Mỗi buổi sáng thức dậy, chỉ viết ra đúng 1 ĐẦU VIỆC QUAN TRỌNG NHẤT (The One Thing). Dốc toàn lực giải quyết xong việc đó trước 11h trưa trước khi mở email hay lướt mạng xã hội.",
    "lessonNumber": 32
  },
  {
    "id": "lesson_feynman_technique",
    "code": "META-31",
    "trackId": "meta",
    "trackName": "VII. Học Nhanh & Siêu Nhận Thức",
    "name": "Kỹ Thuật Feynman Về Bản Chất Tri Thức",
    "origName": "The Feynman Mental Protocol (Ultimate Test of Understanding)",
    "master": "Richard Feynman (Nobel Vật lý 1965 - 'Nhà giải thích vĩ đại')",
    "academicSource": "Richard Feynman, Surely You're Joking, Mr. Feynman!; The Feynman Lectures on Physics (Caltech); James Gleick, Genius: The Life and Science of Richard Feynman.",
    "icon": "book-open",
    "color": "from-cyan-600 via-blue-600 to-indigo-700",
    "badge": "Thước Đo Hiểu Sâu Tuyệt Đối",
    "axiom": "Nếu bạn không thể giải thích một khái niệm phức tạp cho một đứa trẻ 10 tuổi hiểu được bằng ngôn ngữ đời thường giản dị, điều đó chứng minh rằng CHÍNH BẠN CŨNG CHƯA THỰC SỰ HIỂU NÓ.",
    "summary": "Người học vẹt thường trốn đằng sau các thuật ngữ chuyên môn đao to búa lớn để che giấu sự rỗng tuếch bên trong. Kỹ thuật Feynman là cỗ máy giải phẫu nhận thức 4 bước: buộc bạn phải bóc trần sự thật, tìm ra chính xác chỗ đứt gãy trong hiểu biết của mình và vá nó lại bằng ngôn ngữ bản chất.",
    "algorithm": [
      {
        "step": 1,
        "title": "Viết tên khái niệm lên một trang giấy trắng",
        "desc": "Chọn bất kỳ chủ đề hoặc nguyên lý khó nào bạn vừa học được."
      },
      {
        "step": 2,
        "title": "Giảng dạy lại cho một đứa trẻ 10 tuổi (Teach it to a Child)",
        "desc": "Viết lời giải thích bằng những từ ngữ đơn giản nhất, sử dụng các hình ảnh ẩn dụ đời thường. CẤM TUYỆT ĐỐI không dùng thuật ngữ chuyên môn phức tạp!"
      },
      {
        "step": 3,
        "title": "Xác định điểm tắc nghẽn & Đứt gãy tri thức",
        "desc": "Chỗ nào bạn bị ngắc ngứ, chỗ nào bạn buộc phải dùng từ hoa mỹ để lấp liếm? Đó chính là LỖ HỔNG TO ĐÙNG trong não bạn!"
      },
      {
        "step": 4,
        "title": "Quay lại tài liệu gốc để nghiên cứu sâu & Tinh lọc lại",
        "desc": "Mở sách gốc ra đọc lại đúng chỗ bị hổng cho đến khi bạn có thể giải thích nó trôi chảy, trong sáng và giản dị."
      }
    ],
    "powerQuestions": [
      "Làm sao tôi có thể giải thích nguyên lý này cho bà nội hoặc một đứa trẻ lớp 4 hiểu được?",
      "Nếu bị cấm dùng 3 thuật ngữ chuyên môn này, tôi sẽ mô tả bản chất của nó bằng hình ảnh đời thường nào?",
      "Tôi thực sự hiểu cơ chế vận hành bên trong của nó, hay tôi chỉ đang thuộc lòng cái tên của nó?"
    ],
    "canonicalCase": {
      "title": "Feynman giải mã thảm họa tàu con thoi Challenger bằng một cốc nước đá (1986)",
      "context": "Tàu con thoi Challenger của NASA bị nổ tung sau 73 giây phóng năm 1986. Các quan chức NASA và nhà thầu đưa ra hàng ngàn trang báo cáo kỹ thuật phức tạp với các thuật ngữ khó hiểu để đùn đẩy trách nhiệm.",
      "execution": "Trong buổi điều trần truyền hình trực tiếp, Feynman lấy một mẩu vòng cao su O-ring nhỏ dùng trong tên lửa, kẹp nó vào một chiếc kìm rồi thả vào cốc nước đá trước mặt. Vài phút sau, ông rút miếng cao su ra và chứng minh trước mắt cả nước Mỹ: cao su mất hoàn toàn độ đàn hồi khi gặp lạnh!",
      "result": "Một thí nghiệm đơn giản không tốn một xu đã bóc trần nguyên nhân thảm họa: thời tiết băng giá buổi sáng phóng tàu đã làm hỏng vòng đệm O-ring. Cả thế giới nghiêng mình thán phục trước phương pháp Feynman."
    },
    "fatalPitfall": "Thuộc tên thay vì hiểu bản chất (The Illusion of Explanatory Depth): Biết tên một loài chim trong 5 thứ tiếng khác nhau nhưng hoàn toàn không biết gì về tập tính sinh học của nó.",
    "mindsetPractice": "Mỗi khi đọc xong một cuốn sách hay một bài học, hãy gấp sách lại và tưởng tượng bạn đang giải thích cho một người bạn không chuyên ngành trong vòng 2 phút. Chỗ nào ngắc ngứ, mở sách xem lại ngay.",
    "lessonNumber": 33
  },
  {
    "id": "lesson_chunking_schemas",
    "code": "META-32",
    "trackId": "meta",
    "trackName": "VII. Học Nhanh & Siêu Nhận Thức",
    "name": "Đóng Khung Cấu Trúc Khái Niệm",
    "origName": "Chunking & Cognitive Schemas (Mastering Working Memory)",
    "master": "George A. Miller (Đại học Harvard, 1956) & Herbert Simon (Nobel 1978)",
    "academicSource": "George A. Miller, The Magical Number Seven, Plus or Minus Two: Some Limits on Our Capacity for Processing Information (Psychological Review, 1956); Herbert Simon on Chess Expertise.",
    "icon": "boxes",
    "color": "from-indigo-600 via-purple-600 to-teal-700",
    "badge": "Mở Rộng Dung Lượng Bộ Nhớ Não Bộ",
    "axiom": "Bộ nhớ làm việc (Working Memory) của não người có dung lượng cực kỳ hạn chế (chỉ xử lý được khoảng 4-7 đơn vị thông tin rời rạc một lúc). Bằng cách nén nhiều chi tiết nhỏ thành các Khối Khái Niệm lớn (Chunks), bạn có thể xử lý lượng thông tin khổng lồ với tốc độ ánh sáng như một đại kiện tướng.",
    "summary": "Người mới chơi cờ nhìn bàn cờ thấy 64 ô vuông và 32 quân cờ rời rạc (não bị quá tải ngay lập tức). Đại kiện tướng quốc tế nhìn bàn cờ chỉ thấy 2 'Thế trận' lớn (đã được đóng khung sẵn trong đầu). Nắm vững kỹ thuật đóng khung khái niệm giúp bạn học nhanh bất kỳ môn học nào gấp 10 lần người bình thường.",
    "algorithm": [
      {
        "step": 1,
        "title": "Phân rã tài liệu thành các đơn vị thông tin vi mô",
        "desc": "Khi tiếp cận một lượng kiến thức khổng lồ, tách rời nó ra thành các mảnh dữ liệu nhỏ."
      },
      {
        "step": 2,
        "title": "Tìm kiếm mẫu hình tương đồng và nguyên lý liên kết",
        "desc": "Những mảnh dữ liệu nào có cùng bản chất, cùng phục vụ một mục đích hoặc thuộc cùng một nhóm quy luật?"
      },
      {
        "step": 3,
        "title": "Nén thành một Khối Khái Niệm duy nhất (Create a Chunk)",
        "desc": "Đặt một cái tên đại diện hoặc một mô hình biểu tượng cho toàn bộ nhóm thông tin đó (như cách nén file zip)."
      },
      {
        "step": 4,
        "title": "Xây dựng Cây Nhận Thức (Cognitive Schema Hierarchy)",
        "desc": "Gắn kết các khối lớn lại với nhau thành một mạng lưới tri thức hoàn chỉnh trong bộ não dài hạn."
      }
    ],
    "powerQuestions": [
      "Làm sao tôi có thể gom 20 chi tiết rời rạc này thành 3 khối khái niệm cốt lõi?",
      "Cấu trúc cây tri thức (Thân cây ➔ Cành lớn ➔ Nhánh nhỏ) của môn học này trông như thế nào?",
      "Mẫu hình quen thuộc nào đã có trong đầu tôi mà tôi có thể dùng để liên kết với kiến thức mới này?"
    ],
    "canonicalCase": {
      "title": "Nghiên cứu kinh điển của Adriaan de Groot và Herbert Simon về trí nhớ các Đại kiện tướng cờ vua",
      "context": "Người ta cho các Đại kiện tướng và người chơi cờ nghiệp dư nhìn một thế cờ thực tế trong đúng 5 giây, sau đó che lại và yêu cầu xếp lại toàn bộ quân cờ.",
      "execution": "Đại kiện tướng xếp lại chính xác gần như 100% vị trí của 25 quân cờ, trong khi người nghiệp dư chỉ nhớ được 5-6 quân cờ rời rạc. Tuy nhiên, khi các nhà khoa học xếp các quân cờ một cách HOÀN TOÀN NGẪU NHIÊN vô nghĩa, Đại kiện tướng cũng chỉ nhớ được 5-6 quân y hệt người nghiệp dư!",
      "result": "Chứng minh rằng các chuyên gia không hề có bộ não siêu phàm bẩm sinh; họ siêu phàm là vì họ đã tích lũy hàng ngàn 'Khối Khái Niệm' (Chunks) trong đầu giúp họ nhận diện thế trận ngay lập tức."
    },
    "fatalPitfall": "Nhồi nhét dữ liệu thô (Raw Memorization): Cố gắng học thuộc lòng hàng ngàn con số hoặc câu chữ rời rạc mà không đóng khung chúng vào bất kỳ cấu trúc logic nào.",
    "mindsetPractice": "Khi học bất kỳ cuốn sách nào, hãy dành 15 phút đầu tiên đọc Mục Lục và vẽ sơ đồ cây tri thức của cuốn sách. Khi cái khung đã vững, việc nạp các chi tiết sau đó sẽ nhanh như gió.",
    "lessonNumber": 34
  },
  {
    "id": "lesson_metacognition",
    "code": "META-33",
    "trackId": "meta",
    "trackName": "VII. Học Nhanh & Siêu Nhận Thức",
    "name": "Siêu Nhận Thức: Tư Duy Về Chính Tư Duy",
    "origName": "Metacognition (Thinking About Thinking / The Third-Person Observer)",
    "master": "John H. Flavell (Đại học Stanford, 1979) & Daniel Kahneman",
    "academicSource": "John H. Flavell, Metacognition and cognitive monitoring: A new area of cognitive-developmental inquiry (American Psychologist, 1979); Metacognitive awareness inventory (Schraw & Dennison).",
    "icon": "eye",
    "color": "from-purple-600 via-indigo-600 to-pink-700",
    "badge": "Ngọn Hải Đăng Giám Sát Não Bộ",
    "axiom": "Bạn không phải là dòng suy nghĩ của bạn; bạn là NGƯỜI QUAN SÁT dòng suy nghĩ đó. Siêu nhận thức là năng lực tách tâm thức ra ở ngôi thứ ba để theo dõi, đánh giá và điều khiển chính các thuật toán tư duy của não bộ mình trong thời gian thực.",
    "summary": "Người bình thường bị dòng xoáy cảm xúc và suy nghĩ cuốn đi như một chiếc lá giữa dòng nước xiết. Người làm chủ Siêu Nhận Thức giống như một người ngồi trên bờ sông nhìn dòng nước trôi: Khi thấy não mình sắp giận dữ, sắp kiêu ngạo, hoặc sắp đưa ra quyết định sai lầm, họ lập tức bấm nút dừng lại và điều chỉnh thuật toán.",
    "algorithm": [
      {
        "step": 1,
        "title": "Kích hoạt Người Quan Sát Ngôi Thứ Ba (The Silent Observer)",
        "desc": "Trong các tình huống căng thẳng, lùi lại một bước trong tâm trí và tự hỏi: 'Cái tâm trí của mình lúc này đang nghĩ gì thế nhỉ? Cảm xúc nào đang chi phối nó?'."
      },
      {
        "step": 2,
        "title": "Đo lường Độ Hiệu Chuẩn Nhận Thức (Calibration)",
        "desc": "Tự chất vấn: 'Mức độ tự tin của mình vào quyết định này là 90%, nhưng xác suất thực tế khách quan là bao nhiêu? Mình có đang tự huyễn hoặc bản thân không?'."
      },
      {
        "step": 3,
        "title": "Nhận diện Lỗ Hổng Chiến Lược Nhận Thức",
        "desc": "Quan sát xem phương pháp giải quyết vấn đề mình đang dùng có hiệu quả không? Tại sao làm việc này mãi không xong? Có nên đổi công cụ tư duy khác không?"
      },
      {
        "step": 4,
        "title": "Can thiệp & Tái định tuyến suy nghĩ (Cognitive Steering)",
        "desc": "Như người thuyền trưởng bẻ lái con tàu, chủ động tắt các dòng suy nghĩ tiêu cực vô bổ và kích hoạt các mô hình tư duy chuẩn xác."
      }
    ],
    "powerQuestions": [
      "Tại sao não tôi lại vừa nảy sinh suy nghĩ đó? Động cơ ngầm sâu xa bên dưới là gì?",
      "Tôi có đang thực sự tư duy độc lập hay tôi chỉ đang phản xạ vô điều kiện theo thói quen cũ?",
      "Nếu một người thông tuệ gấp 10 lần tôi đang nhìn vào cách tôi suy nghĩ lúc này, họ sẽ cho tôi lời khuyên gì?"
    ],
    "canonicalCase": {
      "title": "Ray Dalio và phương pháp 'Tự quan sát bản thân từ trên cao' (Looking Down from Above)",
      "context": "Ray Dalio từng đưa quỹ Bridgewater tới bờ vực phá sản năm 1982 vì sự tự phụ mù quáng khi dự đoán sai cuộc khủng hoảng nợ của Mexico.",
      "execution": "Sau cú ngã suýt mất mạng, Dalio rèn luyện Siêu Nhận Thức: Ông tập thói quen tách mình ra khỏi cơ thể, đứng ở góc nhìn của một nhà thiết kế hệ thống nhìn xuống chính mình (con người Ray Dalio chỉ là một cỗ máy trong bức tranh lớn). Khi thấy 'Ray Dalio' có dấu hiệu cái tôi nổi lên, ông lập tức tham vấn người khác và ghi chép lại các Nguyên tắc (Principles).",
      "result": "Bridgewater Associates vươn lên trở thành quỹ đầu cơ lớn nhất hành tinh quản lý hơn 150 tỷ USD."
    },
    "fatalPitfall": "Tự động lái trong vô thức (Mindless Autopilot): Sống và làm việc cả ngày như một cỗ máy lập trình sẵn, để cảm xúc bốc đồng điều khiển toàn bộ hành vi mà không hề có sự tỉnh thức.",
    "mindsetPractice": "Cài đặt chuông nhắc nhở ngẫu nhiên 3 lần mỗi ngày. Khi chuông kêu, dừng lại 10 giây và tự hỏi: 'Đúng lúc này, tâm trí mình đang suy nghĩ điều gì? Suy nghĩ đó có đang phục vụ cho mục tiêu lớn của cuộc đời mình không?'.",
    "lessonNumber": 35
  },
  {
    "id": "lesson_dichotomy_of_control",
    "code": "META-34",
    "trackId": "meta",
    "trackName": "VII. Học Nhanh & Siêu Nhận Thức",
    "name": "Phân Đôi Quyền Kiểm Soát Khắc Kỷ",
    "origName": "Stoic Dichotomy of Control (The Ultimate Inner Fortress)",
    "master": "Epictetus (Enchiridion) & Marcus Aurelius (Hoàng đế La Mã - Meditations)",
    "academicSource": "Epictetus, Discourses and Selected Writings; Marcus Aurelius, Meditations (Book IV & VIII); Pierre Hadot, The Inner Citadel: The Meditations of Marcus Aurelius.",
    "icon": "shield",
    "color": "from-amber-600 via-orange-600 to-slate-900",
    "badge": "Pháo Đài Bất Khả Xâm Phạm Của Tâm Trí",
    "axiom": "Trong vũ trụ, mọi sự việc chỉ thuộc về đúng 2 loại: 1. Những thứ NẰM TRONG quyền kiểm soát tuyệt đối của bạn (suy nghĩ, niềm tin, đạo đức, hành động và nỗ lực của chính bạn); và 2. Những thứ NẰM NGOÀI quyền kiểm soát của bạn (thời tiết, thị trường, danh tiếng, suy nghĩ của người khác, kết quả cuối cùng). Đem bình yên của mình giao cho những thứ ngoài tầm kiểm soát là nguồn gốc của mọi sự đau khổ và thất bại trên đời.",
    "summary": "Người yếu đuối lãng phí 90% sinh lực để lo lắng, bực bội và oán trách những thứ họ không thể thay đổi (thời tiết, nền kinh tế, lời bàn tán của thiên hạ). Bậc đại sư Khắc kỷ buông bỏ 100% sự gắn kết cảm xúc với những thứ bên ngoài, dồn toàn bộ 100% năng lượng tinh hoa vào những gì mình làm chủ.",
    "algorithm": [
      {
        "step": 1,
        "title": "Kẻ 2 Cột Trên Giấy: Cột A (Kiểm Soát) vs Cột B (Không Kiểm Soát)",
        "desc": "Mỗi khi đối mặt với một vấn đề gây lo âu, viết chi tiết mọi khía cạnh vào 2 cột."
      },
      {
        "step": 2,
        "title": "Xóa sổ hoàn toàn Cột B khỏi tâm trí",
        "desc": "Tự nói với chính mình: 'Điều này nằm ngoài quyền hạn của tôi, việc tôi lo lắng hay tức giận cũng không thay đổi được 1 milimet nào của nó. Tôi buông tay'."
      },
      {
        "step": 3,
        "title": "Chuyển hóa mục tiêu từ Ngoại cảnh sang Nội tâm (Internalize the Goal)",
        "desc": "Thay vì đặt mục tiêu 'Phải thắng trận đấu' (nằm ngoài kiểm soát vì phụ thuộc vào trọng tài và đối thủ), hãy đặt mục tiêu 'Tôi sẽ thi đấu với 100% phong độ và kỷ luật tốt nhất của mình' (hoàn toàn trong tầm kiểm soát)."
      },
      {
        "step": 4,
        "title": "Hành động kiên cường không gì lay chuyển",
        "desc": "Tập trung tuyệt đối vào hành vi của bản thân trong từng giây phút hiện tại. Khi bạn không còn bận tâm đến phán xét của ngoại cảnh, bạn trở nên bất khả chiến bại."
      }
    ],
    "powerQuestions": [
      "Điều này có nằm trong quyền kiểm soát trực tiếp 100% của tôi lúc này không?",
      "Nếu câu trả lời là KHÔNG, tại sao tôi lại để nó cướp đi sự bình an và năng lượng quý báu của mình?",
      "Hành động tốt nhất mà TÔI CÓ THỂ TỰ TAY LÀM NGAY BÂY GIỜ để cải thiện tình hình là gì?"
    ],
    "canonicalCase": {
      "title": "Cuộc đời của Epictetus từ người nô lệ tàn tật thành bậc thầy của Hoàng đế La Mã",
      "context": "Epictetus sinh ra là một nô lệ bị xiềng xích ở Hy Lạp cổ đại, bị chủ nhân đánh đập đến gãy chân và mang thương tật suốt đời.",
      "execution": "Ông nhận ra một chân lý vĩ đại: 'Chủ nhân có thể xích chân ta, bỏ tù thân xác ta, nhưng không một ai trên trần gian có thể xiềng xích được tâm trí, ý chí và sự tự do lựa chọn thái độ của ta'. Ông áp dụng triệt để Phân đôi quyền kiểm soát: chấp nhận hoàn toàn hoàn cảnh nô lệ và thể xác tàn tật, nhưng giữ cho phẩm cách và trí tuệ của mình thanh khiết tuyệt đối.",
      "result": "Sau khi được trả tự do, ông mở trường triết học tại Hy Lạp, thu hút các quý tộc và chính Hoàng đế La Mã Hadrian đến thụ giáo. Tư tưởng của ông trở thành nền tảng soi sáng cho Hoàng đế Marcus Aurelius lãnh đạo đế chế La Mã qua các cuộc chiến tranh và đại dịch."
    },
    "fatalPitfall": "Cố kiểm soát điều bất khả (The Illusion of Control): Cố gắng uốn nắn suy nghĩ, cảm xúc và tình cảm của người khác; khi thất bại thì rơi vào cay đắng, trầm cảm và oán hận cuộc đời.",
    "mindsetPractice": "Mỗi khi cảm thấy bực tức hoặc lo âu, hãy thở sâu một nhịp và tự hỏi: 'Việc này thuộc Cột A hay Cột B?'. Nếu thuộc Cột B, nhún vai mỉm cười và quay lại làm việc của mình.",
    "lessonNumber": 36
  },
  {
    "id": "lesson_ooda_loop",
    "code": "STRAT-13",
    "trackId": "strategy",
    "trackName": "II. Chiến Lược & Quyết Định Sinh Tử",
    "name": "Tư Duy Vòng Lặp OODA Thần Tốc",
    "origName": "The OODA Loop (Observe - Orient - Decide - Act)",
    "master": "Đại tá Không quân John Boyd (USAF Fighter Weapons School)",
    "academicSource": "John Boyd, Destruction and Creation (1976); Patterns of Conflict (1986); The Essence of Winning and Losing.",
    "icon": "zap",
    "color": "from-amber-600 to-red-600",
    "badge": "Tốc Độ Thích Ứng Thống Trị Chiến Trường",
    "coreFormula": "QUAN SÁT (OBSERVE) ➔ ĐỊNH VỊ (ORIENT) ➔ QUYẾT ĐỊNH (DECIDE) ➔ HÀNH ĐỘNG (ACT) NHANH HƠN ĐỐI THỦ",
    "axiom": "Trong mọi cuộc đối đầu, kẻ nào xoay chuyển vòng lặp nhận thức và thích nghi nhanh hơn sẽ bóp nghẹt và làm tê liệt đối phương từ bên trong não bộ.",
    "summary": "Thuật toán chiến tranh của phi công tiêm kích Mỹ. Không phải kẻ mạnh nhất hay nhiều tiền nhất sẽ thắng, mà là kẻ quan sát thực tại mới, cập nhật mô hình tinh thần và hành động nhanh hơn khiến đối thủ rơi vào trạng thái bàng hoàng (Confusion).",
    "philosophicalRoots": [
      {
        "figure": "John Boyd (1927 – 1997)",
        "concept": "Huyền thoại 'Boyd 40 Giây'",
        "detail": "Viên phi công chưa từng thua trận, thách thức mọi đối thủ từ vị trí bất lợi và luôn giành chiến thắng trong vòng 40 giây nhờ tốc độ xoay chuyển OODA."
      },
      {
        "figure": "Tôn Tử (Binh Pháp)",
        "concept": "Binh quý thần tốc · Bất ý xuất kỳ",
        "detail": "Đánh vào chỗ đối phương không ngờ tới, hành động với tốc độ sấm sét."
      }
    ],
    "algorithm": [
      {
        "step": 1,
        "title": "Bước 1: Quan sát thực tại mới (Observe)",
        "desc": "Thu thập dữ liệu thô liên tục mà không qua bộ lọc định kiến: Đối thủ vừa làm gì? Thị trường vừa đổi chiều ra sao?"
      },
      {
        "step": 2,
        "title": "Bước 2: Định vị lại thế giới quan (Orient - Bước quan trọng nhất)",
        "desc": "Đập tan mô hình cũ, ghép dữ liệu mới vào kinh nghiệm và văn hóa để định vị lại ta đang đứng ở đâu."
      },
      {
        "step": 3,
        "title": "Bước 3: Ra quyết định nhanh (Decide)",
        "desc": "Chọn giả thuyết hành động tốt nhất hiện có, không chờ đợi thông tin hoàn hảo 100%."
      },
      {
        "step": 4,
        "title": "Bước 4: Hành động quyết liệt & Tạo phản hồi (Act)",
        "desc": "Thực thi chớp nhoáng để tạo ra thay đổi trên thực địa, quan sát phản ứng của đối phương và bắt đầu vòng lặp mới."
      }
    ],
    "powerQuestions": [
      "Thực tại ngoài kia vừa thay đổi điều gì mà tôi vẫn đang dùng giả định cũ để phán xét?",
      "Làm sao để rút ngắn thời gian từ lúc nhận ra vấn đề đến lúc bấm nút hành động xuống 1/2?",
      "Nước đi nào sẽ khiến đối thủ phải bối rối và rơi vào thế bị động chống đỡ?",
      "Tôi có đang bị kẹt ở khâu suy nghĩ quá nhiều (Analysis Paralysis) mà không chịu hành động không?"
    ],
    "canonicalCase": {
      "title": "Cách máy bay tiêm kích F-86 Sabre đánh bại MiG-15 trong Chiến tranh Triều Tiên",
      "context": "Máy bay MiG-15 của Liên Xô bay nhanh hơn, leo cao hơn và trang bị pháo mạnh hơn F-86 của Mỹ.",
      "execution": "Tuy nhiên, F-86 có buồng lái hình bong bóng tầm nhìn 360 độ (Observe tốt hơn) và hệ thống lái thủy lực đổi hướng cực nhanh (Orient/Act nhanh hơn). Phi công F-86 hoàn thành vòng lặp OODA nhanh hơn phi công MiG gấp nhiều lần.",
      "result": "F-86 đạt tỷ lệ bắn hạ áp đảo 10:1 trước MiG-15 mặc dù thua kém về thông số kỹ thuật động cơ thô."
    },
    "fatalPitfall": "Bị kẹt cứng ở khâu Định vị (Orientation): Cố chấp bám víu vào kế hoạch cũ khi hoàn cảnh chiến trường đã thay đổi 180 độ.",
    "mindsetPractice": "Khi gặp một sự cố bất ngờ trong ngày, hãy bấm giờ: Trong vòng 2 phút, hoàn thành cả 4 bước: Quan sát sự thật ➔ Chấp nhận nó ➔ Chọn giải pháp ➔ Làm ngay lập tức.",
    "lessonNumber": 37
  },
  {
    "id": "lesson_prophylaxis",
    "code": "STRAT-14",
    "trackId": "strategy",
    "trackName": "II. Chiến Lược & Quyết Định Sinh Tử",
    "name": "Tư Duy Phòng Ngừa Tuyệt Đối (Prophylaxis)",
    "origName": "Prophylactic Thinking (Neutralizing Threats at the Root)",
    "master": "Aron Nimzowitsch (My System, 1925) & Tigran Petrosian & Magnus Carlsen",
    "academicSource": "Nimzowitsch, My System (1925); Dvoretsky, Secrets of Creative Thinking; Carlsen World Championship Matches (2013-2021).",
    "icon": "shield-check",
    "color": "from-emerald-600 to-teal-600",
    "badge": "Bóp Nghẹt Hiểm Họa Từ Trong Trứng Nước",
    "coreFormula": "DỰ ĐOÁN Ý ĐỒ TỐI THƯỢNG CỦA ĐỐI PHƯƠNG ➔ KHÓA CHẶT Ô CỜ CHIẾN LƯỢC TRƯỚC KHI HỌ KỊP RA ĐÒN",
    "axiom": "Chiến thắng cao nhất không phải là đánh bại một đòn tấn công của đối thủ, mà là khiến đối thủ không bao giờ có thể tung ra đòn tấn công đó.",
    "summary": "Nghệ thuật đỉnh cao của các Đại Kiện Tướng cờ vua và nhà chiến lược quân sự: Trước khi nghĩ đến việc ta muốn làm gì, hãy tự hỏi đối phương đang toan tính điều gì và đi một nước cờ triệt tiêu kế hoạch đó từ 5 nước trước.",
    "philosophicalRoots": [
      {
        "figure": "Aron Nimzowitsch (1886 – 1935)",
        "concept": "Hệ thống Cờ Vua Mới (My System)",
        "detail": "Sáng lập khái niệm Prophylaxis: Sự phòng ngừa chủ động nhằm bóp nghẹt mọi nguồn năng lượng tự do của đối thủ."
      },
      {
        "figure": "Tigran Petrosian (Vô Địch Thế Giới 1963–1969)",
        "concept": "Vua Phòng Ngự Thép",
        "detail": "Nổi tiếng với khả năng phát hiện mối nguy hiểm từ 10 nước trước và dập tắt nó nhẹ nhàng đến mức đối thủ không hiểu vì sao mình bị thua."
      },
      {
        "figure": "Magnus Carlsen (Hiện đại)",
        "concept": "Bóp nghẹt không gian & Ép Zugzwang",
        "detail": "Dùng các nước đi phòng ngừa vi mô để tước đoạt toàn bộ nước đi có ích của đối phương, khiến họ tự sụp đổ."
      }
    ],
    "algorithm": [
      {
        "step": 1,
        "title": "Bước 1: Đặt mình vào tâm trí đối phương",
        "desc": "Hoàn toàn gạt bỏ ý muốn của mình. Nhìn vào bàn cờ/thương trường từ góc nhìn của họ: 'Nếu bây giờ họ được đi 2 nước liên tiếp, họ sẽ làm gì?'"
      },
      {
        "step": 2,
        "title": "Bước 2: Xác định điểm tựa chiến lược (Strategic Outpost)",
        "desc": "Tìm xem ô cờ, thị trường, hoặc nhân sự nào là chìa khóa để kế hoạch của họ thành công."
      },
      {
        "step": 3,
        "title": "Bước 3: Thi triển nước đi phòng ngừa (Prophylactic Move)",
        "desc": "Đi một nước cờ khóa chặt điểm tựa đó, hoặc gia cố điểm yếu của mình trước khi họ kịp nhận ra."
      },
      {
        "step": 4,
        "title": "Bước 4: Tích lũy ưu thế bóp nghẹt",
        "desc": "Khi đối thủ nhận ra kế hoạch bị phá sản và lúng túng, từ từ gia tăng áp lực không gian đưa họ vào thế Zugzwang."
      }
    ],
    "powerQuestions": [
      "Kế hoạch sâu xa và nguy hiểm nhất của đối thủ/đối tác hiện tại là gì?",
      "Điểm yếu lớn nhất trong phòng tuyến của mình mà đối thủ có thể khai thác trong 6 tháng tới là gì?",
      "Nước đi nào sẽ khiến mọi nỗ lực chuẩn bị của đối phương trở nên vô nghĩa?",
      "Làm sao để hóa giải cuộc chiến mà không cần phải nổ súng đối đầu trực diện?"
    ],
    "canonicalCase": {
      "title": "Cách Magnus Carlsen đánh bại Fabiano Caruana trong trận Chung kết Thế giới",
      "context": "Caruana là chuyên gia tính toán chiến thuật cực kỳ sắc bén, chuẩn bị khai cuộc với sự trợ giúp của siêu máy tính rất kỹ lưỡng.",
      "execution": "Carlsen không tham gia vào các cuộc đấu chiến thuật sắc bén. Ông liên tục chơi các nước đi phòng ngừa chậm rãi, khóa chặt các cột mở, đổi Tốt có lợi và dập tắt mọi khả năng phản công của Caruana từ rất sớm.",
      "result": "Caruana hoàn toàn bất lực vì không tìm thấy bất kỳ điểm tựa nào để tấn công, buộc phải chấp nhận thất bại trong loạt tie-break."
    },
    "fatalPitfall": "Quá mải mê tấn công phía trước mà bỏ quên một lỗ hổng phòng thủ phía sau lưng cho đối thủ phản đòn sát thủ.",
    "mindsetPractice": "Trước khi bắt đầu một dự án lớn, hãy làm bài tập Pre-Mortem (Mổ xẻ trước khi chết): Tự hỏi 'Nếu 1 năm sau dự án này phá sản hoàn toàn, nguyên nhân sâu xa nhất là gì?' và giải quyết nó ngay hôm nay.",
    "lessonNumber": 38
  },
  {
    "id": "lesson_design_thinking",
    "code": "CREAT-35",
    "trackId": "creative",
    "trackName": "VI. Sáng Tạo & Đột Phá Phi Tuyến",
    "name": "Tư Duy Thiết Kế Đột Phá (Design Thinking)",
    "origName": "Human-Centered Design Thinking",
    "master": "David Kelley & Tim Brown (Stanford d.school & IDEO)",
    "academicSource": "Herbert Simon, The Sciences of the Artificial (1969); Tim Brown, Change by Design (2009); Stanford d.school Design Thinking Bootleg.",
    "icon": "palette",
    "color": "from-pink-600 to-rose-600",
    "badge": "Đổi Mới Sáng Tạo Lấy Con Người Làm Trung Tâm",
    "coreFormula": "THẤU CẢM (EMPATHIZE) ➔ ĐỊNH NGHĨA (DEFINE) ➔ LÊN Ý TƯỞNG (IDEATE) ➔ BẢN MẪU (PROTOTYPE) ➔ THỬ NGHIỆM (TEST)",
    "axiom": "Mọi sản phẩm vĩ đại đều không bắt đầu từ công nghệ cao siêu, mà bắt đầu từ sự thấu hiểu nỗi đau sâu thẳm của con người.",
    "summary": "Quy trình sáng tạo chuẩn mực của Thung lũng Silicon và Đại học Stanford. Thay vì ngồi trong phòng lạnh suy đoán, người tư duy thiết kế đi vào đời sống thực tế, đồng cảm với nỗi đau của người dùng, làm bản mẫu thô trong 24 giờ và thử nghiệm liên tục.",
    "philosophicalRoots": [
      {
        "figure": "David Kelley (Stanford d.school / IDEO)",
        "concept": "Sáng Tạo Tự Tin (Creative Confidence)",
        "detail": "Chứng minh bất kỳ ai cũng có thể sáng tạo nếu tuân thủ quy trình thấu cảm và thử nghiệm nhanh."
      },
      {
        "figure": "Steve Jobs (Apple)",
        "concept": "Giao lộ giữa Công nghệ & Nghệ thuật Nhân văn",
        "detail": "Thiết kế không phải là vẻ bề ngoài trông như thế nào, thiết kế là cách nó vận hành và cảm xúc nó mang lại cho con người."
      }
    ],
    "algorithm": [
      {
        "step": 1,
        "title": "Bước 1: Thấu cảm sâu sắc (Empathize)",
        "desc": "Quan sát và phỏng vấn người dùng thực tế. Cảm nhận sự thất vọng, đau đớn và mong muốn ngầm của họ mà họ không nói thành lời."
      },
      {
        "step": 2,
        "title": "Bước 2: Định nghĩa vấn đề cốt lõi (Define)",
        "desc": "Cô đọng phát biểu vấn đề dưới dạng: '[Người dùng X] cần [Giải pháp Y] bởi vì [Hiểu biết sâu sắc Z]'."
      },
      {
        "step": 3,
        "title": "Bước 3: Lên ý tưởng bùng nổ (Ideate)",
        "desc": "Brainstorming không phán xét: Tạo ra 50-100 ý tưởng điên rồ nhất có thể để giải quyết vấn đề."
      },
      {
        "step": 4,
        "title": "Bước 4: Làm bản mẫu thô (Prototype) & Thử nghiệm (Test)",
        "desc": "Dùng bìa carton, giấy hoặc bản vẽ thô làm ra bản mẫu thử trong 24h. Đưa cho người dùng xài thử và lắng nghe phản hồi."
      }
    ],
    "powerQuestions": [
      "Nỗi đau lớn nhất khiến người dùng cảm thấy bực bội khi làm việc này là gì?",
      "Làm sao chúng ta có thể tái định nghĩa vấn đề này theo một góc nhìn hoàn toàn mới?",
      "Bản mẫu thử rẻ nhất, nhanh nhất mà tôi có thể làm trong hôm nay là gì?",
      "Điều gì người dùng làm nhưng miệng họ lại nói điều hoàn toàn ngược lại?"
    ],
    "canonicalCase": {
      "title": "Cách Doug Dietz tái thiết kế máy chụp MRI cho trẻ em tại GE Healthcare",
      "context": "Doug Dietz kinh hoàng khi thấy 80% trẻ em phải gây mê và khóc thét vì sợ hãi khi bước vào cỗ máy MRI lạnh lẽo như chiếc quan tài kêu ầm ĩ.",
      "execution": "Ông dùng Tư duy thiết kế: Đến trường mầm non chơi với trẻ em, thấu hiểu nỗi sợ của chúng. Ông biến cỗ máy MRI thành 'Chuyến Phiêu Lưu Cướp Biển' và 'Tàu Vũ Trụ' với hình vẽ sinh động, nhân viên đóng vai thuyền trưởng kể chuyện.",
      "result": "Tỷ lệ trẻ em phải gây mê giảm từ 80% xuống dưới 1%, trẻ em thậm chí còn hỏi bố mẹ 'Ngày mai con có thể quay lại chơi tiếp được không?'."
    },
    "fatalPitfall": "Yêu đắm đuối giải pháp của chính mình (Falling in love with your solution) thay vì yêu nỗi đau của khách hàng.",
    "mindsetPractice": "Quan sát một người thân trong gia đình khi họ gặp khó khăn với một món đồ công nghệ hoặc việc nhà, và vẽ ra 3 giải pháp cải tiến trên một mẩu giấy.",
    "lessonNumber": 39
  },
  {
    "id": "lesson_scenario_planning",
    "code": "FUTR-36",
    "trackId": "strategy",
    "trackName": "II. Chiến Lược & Quyết Định Sinh Tử",
    "name": "Tư Duy Lập Kịch Bản Tương Lai (Scenario Planning)",
    "origName": "Scenario Planning & Multiple Futures Thinking",
    "master": "Herman Kahn (RAND Corporation) & Pierre Wack (Royal Dutch Shell)",
    "academicSource": "Kahn, Thinking About the Unthinkable (1962); Pierre Wack, Scenarios: Uncharted Waters Ahead (HBR, 1985); Peter Schwartz, The Art of the Long View.",
    "icon": "navigation",
    "color": "from-purple-600 to-indigo-600",
    "badge": "Làm Chủ Mọi Tương Lai Bất Định",
    "coreFormula": "XÁC ĐỊNH 2 BIẾN SỐ BẤT ĐỊNH LỚN NHẤT ➔ LẬP MA TRẬN 4 KỊCH BẢN ➔ THIẾT KẾ CHIẾN LƯỢC SỐNG CÒN",
    "axiom": "Đừng cố đoán trước chính xác tương lai nào sẽ xảy ra; hãy chuẩn bị sẵn sàng để chiến thắng trong BẤT KỲ tương lai nào diễn ra.",
    "summary": "Phương pháp tư duy chiến lược giúp tập đoàn Shell vượt qua khủng hoảng dầu mỏ 1973. Thay vì dự báo một con số duy nhất, người tư duy kịch bản vẽ ra 4 thế giới khả dĩ khác nhau và thiết kế những quyết định có thể sống sót và thịnh vượng trong mọi kịch bản.",
    "philosophicalRoots": [
      {
        "figure": "Herman Kahn (1922 – 1983)",
        "concept": "Nghĩ về những điều không tưởng (Thinking the Unthinkable)",
        "detail": "Nhà chiến lược tại RAND Corporation tiên phong mô phỏng các kịch bản chiến tranh hạt nhân và tương lai nhân loại."
      },
      {
        "figure": "Pierre Wack (1922 – 1997)",
        "concept": "Kịch bản Shell (Shell Scenarios)",
        "detail": "Biến việc lập kịch bản từ bài tập học thuật thành vũ khí kinh doanh số 1 của tập đoàn dầu khí Shell."
      }
    ],
    "algorithm": [
      {
        "step": 1,
        "title": "Bước 1: Xác định câu hỏi chiến lược cốt tử",
        "desc": "Ví dụ: 'Sự nghiệp / Công ty của mình sẽ ra sao trong 10 năm tới trước làn sóng AI?'"
      },
      {
        "step": 2,
        "title": "Bước 2: Tìm 2 động lực bất định quan trọng nhất",
        "desc": "Chọn 2 yếu tố có tác động lớn nhất nhưng ít chắc chắn nhất (Ví dụ: Trục X = Tốc độ phát triển AI, Trục Y = Quy định pháp lý siết chặt hay thả lỏng)."
      },
      {
        "step": 3,
        "title": "Bước 3: Dựng ma trận 4 góc phần tư (4 Scenarios)",
        "desc": "Đặt tên sinh động cho 4 thế giới: Kịch bản 1 (Mùa hè rực rỡ), Kịch bản 2 (Mùa đông băng giá), Kịch bản 3 (Chiến tranh phân mảnh), Kịch bản 4 (Đột phá tự do)."
      },
      {
        "step": 4,
        "title": "Bước 4: Kiểm tra khả năng chịu lực (Wind Tunnel Test)",
        "desc": "Đặt kế hoạch hiện tại vào cả 4 kịch bản. Tìm kiếm những nước đi 'không hối tiếc' (No-regret moves) có lợi trong MỌI kịch bản."
      }
    ],
    "powerQuestions": [
      "Nếu kịch bản tồi tệ nhất xảy ra, điều gì sẽ giữ cho tôi không bị tiêu diệt?",
      "Những dấu hiệu cảnh báo sớm (Early Warning Indicators) nào cho thấy tương lai đang trượt về kịch bản nào?",
      "Nước đi nào có giá trị trong CẢ 4 kịch bản khác nhau?",
      "Tôi có đang quá tự tin vào một dự báo duy nhất mà mù quáng trước các nguy cơ thiên nga đen không?"
    ],
    "canonicalCase": {
      "title": "Cách Royal Dutch Shell vượt lên dẫn đầu nhờ Kịch bản Khủng hoảng Dầu mỏ 1973",
      "context": "Trước năm 1973, toàn bộ các công ty dầu mỏ đều dự báo giá dầu sẽ luôn ổn định và tăng trưởng nhẹ nhàng.",
      "execution": "Pierre Wack tại Shell lập một kịch bản kỳ lạ: 'Chuyện gì xảy ra nếu các nước Ả Rập OPEC đoàn kết lại và cắt nguồn cung dầu?'. Họ chuẩn bị sẵn phương án ứng phó nếu giá dầu tăng vọt gấp 4 lần.",
      "result": "Khi chiến tranh Yom Kippur nổ ra và giá dầu tăng phi mã, các hãng dầu khác rơi vào khủng hoảng tê liệt, riêng Shell bình tĩnh kích hoạt kịch bản chuẩn bị sẵn và nhảy từ vị trí số 7 lên vị trí số 2 toàn cầu."
    },
    "fatalPitfall": "Đồng nhất 'Kịch bản' với 'Dự báo': Lập kịch bản không phải để đoán tương lai, mà để huấn luyện não bộ không bao giờ bị sốc khi thực tế diễn ra.",
    "mindsetPractice": "Lập ma trận 4 kịch bản cho công việc hiện tại của bạn trong 3 năm tới: Trục X (Thu nhập tăng/giảm), Trục Y (Ngành nghề phát triển/suy thoái) và viết ra 1 hành động bảo vệ cho mỗi góc.",
    "lessonNumber": 40
  }
];
window.THINKING_MASTER_LESSONS_40 = window.THINKING_MASTER_LESSONS_34;
