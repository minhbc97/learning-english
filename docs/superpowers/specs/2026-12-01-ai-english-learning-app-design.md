# Đặc tả Thiết kế: Ứng dụng Học Tiếng Anh Cá nhân có AI Hỗ trợ (v1)

**Ngày tạo:** 2026-12-01  
**Trạng thái:** Chờ duyệt (Draft for Review)  
**Đối tượng sử dụng ban đầu:** Cá nhân tự học (lấy lại căn bản từ đầu, hay quên từ, yếu ngữ pháp, ngại bắt đầu), thiết kế sẵn nền tảng dữ liệu để có thể mở rộng public cho nhiều người dùng ở các phiên bản sau.

---

## 1. Mục tiêu & Tầm nhìn Sản phẩm

Xây dựng một ứng dụng Web responsive / PWA (dùng mượt trên cả máy tính và điện thoại, đồng bộ tiến độ) giúp người mới bắt đầu hoặc mất gốc **học đều cả 4 kỹ năng (Nghe – Nói – Đọc – Viết)** theo lộ trình ngắn **6–8 phút/bài**, bám sát khung học thuật thực tế hướng tới **CEFR A1 → B1** và **TOEIC 4 kỹ năng**, với:

1. **Ma sát bắt đầu bằng 0:** Mở app lên thấy ngay đúng 1 nút *"Học bài hôm nay"*, không bị ngợp, không phạt hay trừ mạng khi làm sai.
2. **Gia sư AI ngay trong ngữ cảnh bài học:** Bí từ, khó hiểu ngữ pháp hay muốn thêm ví dụ đều có thể hỏi bằng tiếng Việt ngay lúc đó; AI tự biết người học đang ở bài nào, bước nào.
3. **Luyện Nói & Viết có AI chấm thân thiện ngay từ bản đầu:** Gửi audio ghi âm thật lên Gemini để nhận góp ý phát âm (khen trước, sửa tối đa 1–2 lỗi quan trọng nhất) và viết 1 câu có AI sửa ngữ pháp.
4. **Thẻ ghi nhớ (Flashcards) + Lặp lại ngắt quãng (SRS):** Trị bệnh hay quên từ bằng lật thẻ siêu gọn 3 mức đánh giá và tính năng AI tạo mẹo nhớ / điền hộ thẻ mới.

---

## 2. Phương pháp Sư phạm & Kiến trúc Nội dung

### 2.1. Khung tham chiếu học thuật & An toàn bản quyền
Nội dung học được thiết kế bám sát trực tiếp lộ trình của **3 bộ sách bạn đã tải về** (lưu tham khảo cục bộ tại `materials/`, không commit lên git) kết hợp mở rộng đủ **4 kỹ năng (Nghe – Nói – Đọc – Viết)**:
* **Chặng 1 (A0 → A1 | 0 → 350+ TOEIC):** Bám sát **Very Easy TOEIC (12 Units)** + 15 chủ đề đời sống/văn phòng cơ bản trong **600 Essential Words for the TOEIC**.
* **Chặng 2 (A2 | 350 → 550+ TOEIC):** Bám sát **Big Step TOEIC 1 (11 Units Ngữ pháp & L/R cơ bản)** + nhóm chủ đề Nhân sự & Mua sắm trong **600 Essential Words**.
* **Chặng 3 (B1 | 550 → 700+ TOEIC):** Bám sát **Big Step TOEIC 2 (15 Units Nghe–Đọc chuyên sâu & Ngữ pháp nâng cao)** + nhóm chủ đề Kinh doanh & Quản trị trong **600 Essential Words**.
* **Chặng 4 (B1+ / B2 | 700 → 850+ TOEIC):** Bám sát **Big Step TOEIC 3 (Chiến thuật nâng cao & Actual Tests)** + nhóm chủ đề Tài chính & Ngân sách trong **600 Essential Words**.
* **Song hành cả 4 chặng (Thẻ ghi nhớ):** Toàn bộ **50 chủ đề × 12 từ = 600 Essential Words for the TOEIC**, phân bổ dần theo từng chặng và gắn nhãn `cefrLevel` (`A1`/`A2`/`B1`) + `topic` để người mới không bị ngợp.
* **Mở rộng đủ 4 kỹ năng trên nền sách 2 kỹ năng:** Vì 3 bộ sách trên tập trung vào Nghe – Đọc (TOEIC L&R), mỗi bài học trong app sẽ giữ khung từ vựng + ngữ pháp + Nghe/Đọc từ sách và **gắn thêm Mini Viết (TOEIC Writing Q1–5) + Mini Nói (TOEIC Speaking Q1–2 & Q5–7)** dùng chính từ vựng và cấu trúc của bài đó.
* **Nguyên tắc bản quyền:** Toàn bộ câu ví dụ, hội thoại, đoạn đọc và câu hỏi đưa vào mã nguồn app đều được **biên soạn gốc (original)** bám theo đúng chủ điểm ngữ pháp, từ vựng mục tiêu và định dạng đề của 3 bộ sách — không sao chép nguyên văn sách thương mại (và `materials/` + `*.zip` được loại trừ trong `.gitignore`) để an toàn 100% nếu bạn public ứng dụng sau này.

### 2.2. 5 nguyên tắc biên soạn bắt buộc cho từng bài học
1. **Học theo cụm ghép câu (Chunks):** Mỗi bài học ngắn 6–8 phút chỉ tập trung 5–6 từ/cụm gắn trực tiếp vào 2 mẫu câu khung dùng được ngay (với các chủ đề 12 từ của *600 Essential Words*, chia gọn hoặc đưa phần mở rộng vào bộ Thẻ ghi nhớ SRS của bài).
2. **Ngữ pháp so sánh Việt – Anh:** Tránh thuật ngữ hàn lâm; mỗi bài làm rõ **1 bẫy người Việt hay mắc nhất** + các cặp từ dễ nhầm (đặc sản rất hay của *Very Easy TOEIC* như `affect/effect`, `borrow/lend`, `although/despite`).
3. **Ôn kiểu xoắn ốc (Spiral):** Bài $N$ chủ động tái sử dụng ít nhất 1–2 từ hoặc mẫu câu của Bài $N-1$ trong phần ví dụ/luyện tập.
4. **Phát âm thiết kế cho người Việt:** Đánh dấu rõ trọng âm (ví dụ `ap-POINT-ment`, `in-VOYSS`) và ghi chú 1 mẹo phát âm ngắn (âm cuối `/s/`, `/t/`, `/d/`, `/k/` hoặc âm dễ nhầm).
5. **Ngữ cảnh thực tế của người trưởng thành:** Ưu tiên tình huống đời sống, công sở, làm việc, giao tiếp thường ngày gắn chặt với bối cảnh TOEIC.

### 2.3. Lộ trình Đầy đủ 4 Chặng (0 → 850+ TOEIC · Đủ 4 kỹ năng)

#### Chặng 1 — Nền tảng A0 → A1 (0 → 350+ TOEIC) · *Bám sát `Very Easy TOEIC` (Triển khai đầy đủ nội dung ở v1)*

| ID | Bài | Ngữ pháp cốt lõi (Very Easy TOEIC) | Bẫy Việt–Anh & Cặp từ dễ nhầm | Chủ đề Từ vựng ghép (600 TOEIC) | Mini 4 kỹ năng |
|---|---|---|---|---|---|
| `s1-01` | Unit 1 | **Present Tense** (Thì hiện tại đơn & tiếp diễn) | Cầu nối `am/is/are`; `affect/effect`, `other/another` | *Eating Out / Ordering Lunch* | Nghe hành động (P1/P2) · Đọc P5 · Viết 1 câu · Đọc to |
| `s1-02` | Unit 2 | **Past Tense** (Thì quá khứ đơn) | Đổi dạng động từ thay vì thêm "đã"; `already/yet`, `quite/quiet` | *General Travel / Hotels* | Nghe P2 · Đọc P5 · Viết kể việc hôm qua · Nói 1 câu |
| `s1-03` | Unit 3 | **Gerunds & Infinitives** (`V-ing` & `to-V`) | Sau động từ nào dùng `to-V`/`V-ing`; `borrow/lend`, `appointment/promise` | *Shopping / Ordering Supplies* | Nghe P1/P2 · Đọc P5 · Viết câu đề nghị · Nói ngắn |
| `s1-04` | Unit 4 | **Subject–Verb Agreement** (Hòa hợp Chủ ngữ – Động từ) | Quên `-s` ngôi thứ 3 & chủ ngữ dài; `although/despite`, `beside/besides` | *Office Procedures / Correspondence* | Nghe P2 · Đọc P5 & tin nhắn P7 · Viết · Nói bật `/s/` |
| `s1-05` | Unit 5 | **Auxiliaries** (Trợ động từ & `can/will/should/must`) | Không chia động từ sau `can/should`; `advice/advise`, `talk/speak` | *Computers / Office Technology* | Nghe P2 · Đọc P5 · Viết câu khuyên/yêu cầu · Nói |
| `s1-06` | Unit 6 | **Relative Pronouns** (Đại từ quan hệ `who/which/that`) | Nối 2 ý thành 1 câu gọn; `desert/dessert` | *Electronics / Media* | Nghe P2 · Đọc P5/P7 · Viết câu mô tả · Nói |
| `s1-07` | Unit 7 | **Nouns & Pronouns** (Danh từ & Đại từ) | Danh từ đếm được/không đếm được; `almost/most` | *Selecting a Restaurant / Events* | Nghe P1/P2 · Đọc P5 · Viết · Nói |
| `s1-08` | Unit 8 | **Adjectives & Adverbs** (Tính từ vs Trạng từ) | Nhầm tính từ & trạng từ `-ly` sau động từ thường | *Airlines / Trains / Car Rentals* | Nghe P2 · Đọc P5 · Viết mô tả lịch trình · Nói |
| `s1-09` | Unit 9 | **Comparisons** (So sánh hơn & so sánh nhất) | Quên `more`/`-er` và `than` | *Movies / Theater / Music / Museums* | Nghe P2 · Đọc P5/P7 · Viết câu so sánh · Nói |
| `s1-10` | Unit 10 | **Conjunctions** (Liên từ cơ bản `and/but/because/when`) | Không dùng song song *"Although ... but ..."* | *Doctor's Office / Hospitals / Pharmacy* | Nghe P2 · Đọc P5 · Viết câu ghép · Nói |
| `s1-11` | Unit 11 | **Modifiers** (Bổ ngữ & phân từ `-ing`/`-ed`) | Phân biệt *boring* vs *bored* | *Dentist's Office / Health Insurance* | Nghe P2 · Đọc P5/P7 · Viết · Nói |
| `s1-12` | Unit 12 | **Negation** (Phủ định & phủ định ẩn `hardly/never/neither`) | Không dùng phủ định kép; `hear/listen`, `look/seem`, `either/too` | *Cooking as a Career / Ôn tổng Chặng 1* | Nghe P2 · Đọc P5 · Viết câu phủ định · Nói |
| `s1-check` | Mini-Check 1 | **Đánh giá 4 kỹ năng Chặng 1** (~6–8 phút) | Tổng hợp 12 Units (Very Easy TOEIC Practice) | Ôn 150+ từ Chặng 1 | 2 Nghe + 2 Đọc + 1 Viết + 1 Nói |

---

#### Chặng 2 — Xây chắc nền A2 (350 → 550+ TOEIC) · *Bám sát `Big Step TOEIC 1` (Khung sẵn trên Roadmap, nạp dữ liệu ở đợt mở rộng tiếp theo)*

* **Ngữ pháp & Đọc hiểu (11 bài theo Big Step 1 RC):**
  1. `s2-01` Gerunds & Infinitives ứng dụng công sở (*600 Words: Job Advertising & Recruiting*)
  2. `s2-02` Auxiliary Verbs & Yêu cầu lịch sự nơi làm việc (*Applying & Interviewing*)
  3. `s2-03` Subject–Verb Agreement với cụm danh từ dài (*Hiring & Training*)
  4. `s2-04` Verb Forms & Hệ thống Thì cơ bản–hoàn thành (*Salaries & Benefits*)
  5. `s2-05` Participial Forms (`V-ing`/`V-ed`) rút gọn mệnh đề (*Promotions, Pensions & Awards*)
  6. `s2-06` Pronouns (nhân xưng, sở hữu, phản thân) (*Shipping*)
  7. `s2-07` Prepositions thời gian, địa điểm & cụm cố định (*Invoices*)
  8. `s2-08` Conjunctions & Transitions (*Inventory*)
  9. `s2-09` Relative Clauses nâng cao (*Office Procedures nâng cao*)
  10. `s2-10` Comparisons & Nhấn mạnh so sánh (*Warranties*)
  11. `s2-11` Conditionals & Subjunctive cơ bản (*Contracts cơ bản*)
* **Luyện Nghe–Nói–Viết tích hợp trong từng bài:** Làm quen đủ **Part 1 (Tranh)**, **Part 2 (Wh-/Yes-No/Lựa chọn)**, **Part 3 (Hội thoại ngắn 2 người)**, **Part 4 (Thông báo ngắn)** + Viết câu công sở + Đọc to thông báo.
* **Mốc kiểm tra:** `s2-check` — Mini-Check 4 kỹ năng A2.

---

#### Chặng 3 — Bứt tốc Trung cấp B1 (550 → 700+ TOEIC) · *Bám sát `Big Step TOEIC 2`*

* **15 bài theo 4 chặng kỹ năng Big Step 2 (lồng ghép ngữ pháp nâng cao + từ vựng Kinh doanh & Quản trị):**
  * **Nhóm Part 1 & Cụm động từ / Bị động (`s3-01` → `s3-03`):** Công ty, Cuối tuần, Đường phố (*Property & Departments*, *Quality Control*).
  * **Nhóm Part 2 & Câu hỏi gián tiếp / Phủ định / Câu hỏi đuôi (`s3-04` → `s3-08`):** Where/When/Who, Why/How/What, Which/Trợ động từ, Câu hỏi gián tiếp, Câu hỏi đuôi & lựa chọn (*Marketing*, *Business Planning*, *Conferences*).
  * **Nhóm Part 3 & Hội thoại công sở dài (`s3-09` → `s3-12`):** Hội họp/Văn phòng, Du lịch/Giải trí, Mua sắm/Nhà hàng, Ngân hàng/Giao thông (*Board Meetings*, *Product Development*, *Renting & Leasing*).
  * **Nhóm Part 4 & Đọc hiểu email/báo cáo (`s3-13` → `s3-15`):** Thông báo/Quảng cáo, Tin tức/Thời tiết, Tin nhắn ghi âm & Giới thiệu (*Contracts nâng cao*, *Events*).
* **Mở rộng Viết & Nói:** Trả lời email ngắn 2–3 câu (format TOEIC Writing Q6–7) & trả lời chuỗi 2 câu hỏi liên tiếp (format TOEIC Speaking Q5–7).
* **Mốc kiểm tra:** `s3-check` — Mini-Check 4 kỹ năng B1.

---

#### Chặng 4 — Thực chiến & Hoàn thiện B1+/B2 (700 → 850+ TOEIC) · *Bám sát `Big Step TOEIC 3`*

* **10 bài chiến thuật chuyên sâu (`s4-01` → `s4-10`) + 4 bài Thực chiến (`s4-test-1` → `s4-test-4`):**
  * Nghe tránh bẫy đồng âm/paraphrase, câu trả lời gián tiếp Part 2, suy luận ý đồ & biểu đồ Part 3–4.
  * Ngữ pháp học thuật Part 5–6 (Đảo ngữ, Thức giả định, Từ nối phức hợp) & Đọc đoạn đơn/kép/ba Part 7.
  * Nhóm từ vựng **Tài chính & Ngân sách** (*Banking, Accounting, Investments, Taxes, Financial Statements*).
  * Luyện Viết nêu quan điểm ngắn & Nói đề xuất giải pháp (format TOEIC S&W nâng cao).

---

#### Bảng phân bổ 50 chủ đề `600 Essential Words for the TOEIC` vào Thẻ ghi nhớ SRS

| Nhóm chủ đề (Barron's 600) | Số chủ đề | Số từ | Gắn với Chặng |
|---|---|---|---|
| Dining Out & Events (31–35) + Travel (36–40) + Entertainment (41–45) + Health (46–50) + Office Issues (6–10) | 25 chủ đề | 300 từ | **Chặng 1** (ưu tiên 150 từ cốt lõi ngay v1) |
| Personnel (11–15) + Purchasing (16–20) | 10 chủ đề | 120 từ | **Chặng 2** |
| General Business (1–5) + Management Issues (26–30) | 10 chủ đề | 120 từ | **Chặng 3** |
| Financing & Budgeting (21–25) | 5 chủ đề | 60 từ | **Chặng 4** |

---

## 3. Luồng Người dùng & 4 Màn hình Cốt lõi

### 3.1. Trang chủ (`/`) — "1 việc duy nhất"
* Thẻ trung tâm nổi bật: **"Bài học hôm nay (~6–8 phút)"** (tự trỏ tới bài đang dở hoặc bài kế tiếp trong lộ trình).
* Nút phụ gọn gàng nếu có thẻ đến hạn: **"Ôn nhanh X thẻ ghi nhớ (~1 phút)"**.
* Thanh tiến độ Chặng hiện tại (`X/12 bài` ở Chặng 1) và số ngày học tích lũy (**không phạt, không reset mất tinh thần** khi nghỉ vài ngày).

### 3.2. Màn hình Bài học (`/lessons/[id]`) — 5 bước ngắn + Gia sư AI
Mỗi bài gồm 5 bước tuần tự (có thanh tiến trình ở đầu trang, tự lưu bước đang học):
1. **Bước 1 — Từ vựng chuẩn & Phát âm (~1.5 phút):** 4–5 từ/cụm hiển thị từ tiếng Anh, trọng âm, phiên âm IPA, nghĩa tiếng Việt, ghi chú phát âm cho người Việt, 1 câu ví dụ và 2 nút nghe (`1.0x` và `0.75x`).
2. **Bước 2 — Mẹo ngữ pháp đời thường & Mẫu câu (~1.5 phút):** 1 thẻ giải thích ngắn gọn theo kiểu so sánh Việt–Anh + 2 mẫu câu khung có tô màu phần có thể thay thế + nút nghe mẫu.
3. **Bước 3 — Mini Nghe & Đọc (~1.5 phút):**
   * 1–2 câu **Nghe** (bấm nghe câu hỏi/câu ngắn → chọn 1 trong 3 đáp án, hiện transcript + giải thích ngay sau khi chọn).
   * 1–2 câu **Đọc** (điền từ vào chỗ trống hoặc đọc 1 tin nhắn/email ngắn 2–4 dòng → chọn đáp án, giải thích ngắn bằng tiếng Việt).
   * Sai không trừ điểm/không chặn; hiển thị giải thích nhẹ nhàng để hiểu ngay.
4. **Bước 4 — Mini Viết với AI (~1.5 phút):** Cho 2 từ khóa + gợi ý ngữ cảnh → người học gõ 1 câu hoàn chỉnh → bấm *"Gửi AI chấm"* → hiển thị: lời khen, câu sửa mượt hơn (nếu cần), và giải thích tối đa 2 điểm bằng tiếng Việt. Có nút *"Thử viết lại"* hoặc *"Tiếp tục"*.
5. **Bước 5 — Mini Nói với AI (~1.5 phút):** Nghe câu mẫu (hoặc đọc câu hỏi ngắn) → bấm giữ/nhấn mic để ghi âm (tối đa 15 giây) → gửi audio lên Gemini → hiển thị: phần AI nghe được, lời khen điểm đúng, và tối đa 1–2 góp ý phát âm/trọng âm kèm mẹo đọc tiếng Việt. Luôn có lựa chọn *"Gõ câu thay thế"* hoặc *"Bỏ qua bước nói hôm nay"* khi ở nơi ồn.
* **Hoàn thành bài:** Tự động đánh dấu hoàn thành, cộng nhật ký học trong ngày (dùng `dateKey` theo giờ địa phương của trình duyệt để không bị lệch ngày UTC khi học buổi tối), và **tự động đưa 4–5 từ mới của bài vào bộ Thẻ ghi nhớ SRS** (kiểm tra trùng không phân biệt hoa thường theo `front_en` để tránh tạo thẻ trùng nếu ôn lại bài hoặc đã tự thêm trước đó).
* **Bài Mini-Check cuối chặng (`/lessons/s1-check`):** Dùng chung route `/lessons/[id]` nhưng nhận diện `kind: 'mini_check'` để chạy luồng đánh giá 4 bước gọn (Nghe → Đọc → Viết → Nói) và lưu kết quả tổng quan vào `lesson_progress.mini_check_score`.
* **Ngăn kéo "Hỏi gia sư AI" (có mặt ở cả 5 bước):** Nút nổi gọn ở góc màn hình. Mở ra gồm 3 nút hỏi nhanh 1 chạm (*"Giải thích lại dễ hiểu hơn"*, *"Cho thêm 2 ví dụ công sở/đời thường"*, *"Mẹo nhớ từ/cấu trúc này"*) và ô gõ câu hỏi tiếng Việt. Context bài + bước hiện tại được tự động đính kèm vào request.

### 3.3. Thẻ ghi nhớ & Sổ từ (`/flashcards`)
Hai tab gọn gàng trên cùng 1 trang:
* **Tab 1 — Ôn tập lật thẻ (SRS Mode):**
  * Hiển thị các thẻ đến hạn (`next_review_at <= now`), hoặc cho phép bấm *"Ôn thêm thẻ đã học"* nếu hôm nay đã ôn xong hết.
  * Nút đảo chiều học: `Anh → Việt` (mặc định) hoặc `Việt → Anh`.
  * **Mặt trước:** Từ/cụm + nhãn (`A1` / `TOEIC`) + nút nghe phát âm (`1.0x` / `0.75x`).
  * **Mặt sau (bấm để lật):** Nghĩa tiếng Việt, phiên âm/trọng âm, câu ví dụ + nút nghe cả câu, nút gắn sao (⭐), và nút **"AI bày mẹo nhớ"** (sinh và lưu `mnemonic_vi` vào DB để lần sau xem lại không cần gọi AI lại).
  * **3 nút đánh giá:**
    * **Quên (`forgot`):** Đưa thẻ quay lại cuối hàng đợi của phiên ôn hiện tại và hẹn ôn lại sau **1 ngày**.
    * **Nhớ mang máng (`hard`):** Hẹn ôn lại sau **2 ngày** (hoặc giữ khoảng cách ngắn tăng chậm).
    * **Nhớ chắc (`easy`):** Tăng dần khoảng cách ôn (`1 → 3 → 7 → 14 → 30 ngày`).
* **Tab 2 — Sổ từ & Thêm thẻ mới:**
  * Danh sách toàn bộ thẻ đã học/tự thêm, tìm kiếm nhanh, lọc theo: *Đến hạn*, *Đánh dấu sao*, *Từ bài học*, *Tự thêm*.
  * Form **Thêm thẻ mới:** Nhập 1 từ hoặc cụm tiếng Anh → bấm **"AI điền hộ"** → tự điền nghĩa tiếng Việt, phiên âm/trọng âm, ví dụ, nhãn `cefr_level` để kiểm tra lại rồi lưu.

### 3.4. Lộ trình (`/roadmap`)
* Hiển thị trọn vẹn **4 Chặng (0 → 850+ TOEIC)** bám sát *Very Easy TOEIC* và *Big Step TOEIC 1, 2, 3*:
  * **Chặng 1 (12 bài + Mini-Check 1):** Sẵn sàng học ngay, hiển thị trạng thái từng bài (`Chưa học` / `Đang học ở bước X` / `Đã hoàn thành`), chủ điểm ngữ pháp và chủ đề từ vựng. Bấm vào bất kỳ bài nào để học hoặc ôn lại.
  * **Chặng 2, 3, 4:** Hiển thị đầy đủ khung mục lục các bài học và mục tiêu điểm số với nhãn *"Đang chuẩn bị nội dung"* để người học thấy rõ toàn cảnh hành trình; khi nạp thêm dữ liệu vào `src/content/stage-2..4/` là tự động mở khóa học ngay mà không phải sửa code UI.

### 3.5. Cổng mở khóa cá nhân (`/unlock`)
* Chỉ kích hoạt khi biến môi trường `APP_PASSCODE` được cấu hình (trên production). Khi chạy local dev không đặt `APP_PASSCODE`, app mở thẳng vào Trang chủ không cần đăng nhập.

---

## 4. Kiến trúc Kỹ thuật & Ranh giới Module

### 4.1. Tech Stack
* **Ứng dụng Full-stack:** Next.js (App Router, TypeScript, React), Tailwind CSS, PWA (`manifest.webmanifest` + icons).
* **Cơ sở dữ liệu & ORM:** Drizzle ORM + `@libsql/client`.
  * **Local dev:** SQLite cục bộ (`file:./local.db`) — chạy ngay không cần Docker hay dịch vụ ngoài.
  * **Production (Vercel Free):** Đổi `DATABASE_URL` + `DATABASE_AUTH_TOKEN` sang **Turso Free Tier** để tự động đồng bộ tiến độ giữa máy tính và điện thoại.
* **AI Engine:** `@google/genai` sử dụng model `gemini-2.5-flash` (chỉ gọi từ Server Route Handlers, không bao giờ lộ `GEMINI_API_KEY` ra trình duyệt).
* **Validation & Testing:** Zod (kiểm chuẩn toàn bộ API input, content schema, và AI JSON output), Vitest (unit & integration tests).

### 4.2. Phân tách Module (Isolation & Platform Scalability Seams)

Kiến trúc được thiết kế theo nguyên tắc **"Gọn nhẹ ở v1, không có ngõ cụt khi mở rộng thành hệ thống nhiều người dùng"**. Mọi ranh giới cốt lõi đều đi qua interface mỏng để v1 code nhanh nhất, nhưng sau này nâng cấp thành nền tảng public không phải đập đi viết lại:

```text
src/
├── app/                     # Next.js App Router (UI pages + mỏng Route Handlers gọi Services)
│   ├── page.tsx             # Trang chủ
│   ├── lessons/[id]/        # Trình chạy bài học 5 bước + Gia sư AI
│   ├── flashcards/          # Ôn thẻ SRS + Sổ từ + Thêm thẻ
│   ├── roadmap/             # Lộ trình đầy đủ 4 Chặng (0 → 850+ TOEIC)
│   ├── unlock/              # Màn hình nhập mã PIN cá nhân
│   └── api/                 # Server Route Handlers (validate Zod + gọi src/services/)
├── components/              # UI components tách nhỏ (lesson steps, flashcard, audio controls, tutor drawer)
├── services/                # Nghiệp vụ lõi tách khỏi HTTP/Next.js (lessonService, flashcardService, dashboardService)
├── content/                 # Hệ thống nội dung đa khóa học (Track → Stage → Lesson)
│   ├── schema.ts            # Zod schema (hỗ trợ trackId, optional audioUrl cho TTS/MP3 tương lai)
│   ├── repository.ts        # ContentRepository interface (v1: static files; tương lai: DB/CMS)
│   ├── roadmap.ts           # Cấu trúc Track TOEIC 4 kỹ năng (4 Chặng) & 50 chủ đề 600 từ
│   ├── stage-1/             # 12 bài A0→A1 (Very Easy TOEIC) + 1 Mini-Check (nội dung đầy đủ cho v1)
│   └── index.ts             # Export repository mặc định
├── db/
│   ├── schema.ts            # Drizzle schema (6 bảng gọn: users, lesson_progress, flashcards, study_logs, tutor_messages, ai_usage_logs)
│   └── index.ts             # Khởi tạo libSQL client (hỗ trợ local SQLite & Turso)
└── lib/
    ├── auth/                # AuthProvider interface (v1: Passcode + owner user; tương lai: OAuth/BetterAuth/Clerk)
    ├── srs/                 # Thuật toán SRS thuần (pure functions, không phụ thuộc DB/UI)
    ├── ai/                  # AiTutorProvider interface (v1: Gemini Flash) + Zod parser + fallback + usage logger
    └── audio/               # Client helpers: ưu tiên phát audioUrl (MP3/CDN tương lai) → fallback Web Speech TTS + MediaRecorder
```

### 4.3. 5 "Khớp nối mở rộng" (Zero-Rewrite Platform Readiness)
1. **Đa khóa học / Đa lộ trình (`Track → Stage → Lesson`):** Không hardcode duy nhất TOEIC. `lesson_progress` có `track_id` (v1: `'toeic-4skills'`) và truy xuất nội dung qua `ContentRepository` — sau này thêm khóa *IELTS*, *Giao tiếp công sở*, *Tiếng Anh cho IT*, hoặc chuyển bài học sang Admin CMS/Database mà không sửa giao diện học.
2. **Đa người dùng & Hồ sơ học tập (`users` + `AuthProvider`):** Toàn bộ dữ liệu học tập gắn `user_id` tham chiếu tới bảng `users` (v1 tự seed 1 bản ghi `owner`). Thay lớp `src/lib/auth/` là lên được hệ thống đăng nhập Google/Email, phân quyền `learner / admin` mà giữ nguyên 100% logic học tập.
3. **Kiểm soát chi phí AI & Hạn mức người dùng (`AiTutorProvider` + `ai_usage_logs`):** Khi public cho nhiều người dùng, chi phí API AI là rủi ro lớn nhất. Việc ghi log token/lượt gọi AI theo `user_id` và `feature` ngay từ v1 (~10 dòng code) giúp bạn vừa theo dõi mức tiêu thụ của chính mình, vừa là nền sẵn cho giới hạn lượt dùng/ngày hoặc gói Free/Pro về sau, đồng thời dễ đổi/kết hợp nhiều model AI qua `AiTutorProvider`.
4. **Nâng cấp âm thanh mượt mà (`audioUrl` optional):** Mọi từ vựng, câu nghe, câu tập nói trong schema đều hỗ trợ trường tùy chọn `audioUrl`. Ở v1 dùng Web Speech API miễn phí; khi lên hệ thống chính thức chỉ cần gán link MP3/Cloudflare R2/AI TTS vào `audioUrl` là trình phát tự chuyển sang giọng chuẩn phòng thu.
5. **Tách lớp nghiệp vụ (`src/services/`):** Toàn bộ luật nghiệp vụ (hoàn thành bài → seed thẻ SRS, tính dashboard, chấm thẻ) nằm ở `src/services/` độc lập với Next.js Route Handlers — dễ kiểm thử tích hợp và sẵn sàng tái sử dụng nếu sau này làm thêm Mobile App (React Native/Flutter) hoặc Admin Dashboard.

---

## 5. Mô hình Dữ liệu & Thuật toán SRS

### 5.1. Cơ sở dữ liệu (6 bảng gọn sạch, chuẩn hóa cho mở rộng)

1. **`users`**
   * `id` (text PK, v1 tự seed `'owner'`), `display_name` (text, default `'Bạn'`), `email` (text nullable), `role` (`'owner' | 'learner' | 'admin'`, default `'owner'`), `current_track_id` (text, default `'toeic-4skills'`), `daily_goal_minutes` (integer, default `10`), `created_at` (integer epoch ms).

2. **`lesson_progress`**
   * `id` (text PK), `user_id` (text FK → `users.id`), `track_id` (text, default `'toeic-4skills'`), `lesson_id` (text), `status` (`'not_started' | 'in_progress' | 'completed'`), `current_step` (integer, 1–5), `mini_check_score` (integer nullable), `updated_at` (integer epoch ms), `completed_at` (integer nullable).
   * Unique index: `(user_id, track_id, lesson_id)`.

3. **`flashcards`**
   * `id` (text PK), `user_id` (text FK → `users.id`), `track_id` (text nullable, default `'toeic-4skills'`), `front_en` (text), `back_vi` (text), `phonetic` (text), `stress_guide` (text nullable), `example_en` (text), `example_vi` (text), `mnemonic_vi` (text nullable), `audio_url` (text nullable), `cefr_level` (text, default `'A1'`), `topic` (text nullable), `tags` (text JSON array, ví dụ `["Oxford 3000","TOEIC"]`), `source_lesson_id` (text nullable), `starred` (integer 0/1, default 0).
   * Trường SRS: `interval_days` (integer, default 0), `ease_factor` (real, default 2.5), `repetitions` (integer, default 0), `next_review_at` (integer epoch ms), `last_reviewed_at` (integer nullable), `created_at` (integer).
   * Index: `(user_id, next_review_at)`. Chống trùng thẻ ở tầng ứng dụng theo `(user_id, front_en.trim().toLowerCase())`.

4. **`study_logs`**
   * `id` (text PK), `user_id` (text FK → `users.id`), `date_key` (text `YYYY-MM-DD` theo giờ địa phương gửi từ client, fallback `Asia/Ho_Chi_Minh`), `lessons_done` (integer, default 0), `cards_reviewed` (integer, default 0), `speaking_attempts` (integer, default 0), `writing_attempts` (integer, default 0).
   * Unique index: `(user_id, date_key)`.

5. **`tutor_messages`**
   * `id` (text PK), `user_id` (text FK → `users.id`), `lesson_id` (text), `role` (`'user' | 'assistant'`), `content` (text), `created_at` (integer).
   * Index: `(user_id, lesson_id, created_at)`.

6. **`ai_usage_logs`**
   * `id` (text PK), `user_id` (text FK → `users.id`), `feature` (`'tutor' | 'writing' | 'speaking' | 'generate_card' | 'mnemonic'`), `model` (text), `prompt_tokens` (integer nullable), `output_tokens` (integer nullable), `status` (`'ok' | 'error'`), `created_at` (integer epoch ms).
   * Index: `(user_id, created_at)`.

### 5.2. Thuật toán SRS (Deterministic, Pure Function)
Hàm `calculateNextReview(cardState, rating, now)` trong `src/lib/srs/`:
* **`forgot` (Quên):** `repetitions = 0`, `interval_days = 1`, `ease_factor = max(1.3, ease_factor - 0.2)`. (Trên UI, thẻ cũng được đẩy lại cuối hàng đợi của phiên ôn hiện tại.)
* **`hard` (Nhớ mang máng):** Nếu `repetitions === 0` thì `interval_days = 1`, `repetitions = 1`; ngược lại `interval_days = max(2, round(interval_days * 1.2))`, `repetitions += 1`; `ease_factor = max(1.3, ease_factor - 0.1)`.
* **`easy` (Nhớ chắc):**
  * `repetitions === 0` → `interval_days = 1`
  * `repetitions === 1` → `interval_days = 3`
  * `repetitions === 2` → `interval_days = 7`
  * `repetitions >= 3` → `interval_days = min(60, round(interval_days * ease_factor))`
  * `repetitions += 1`, `ease_factor = min(2.8, ease_factor + 0.1)`.
* `next_review_at = startOfDay(now) + interval_days * 86_400_000` (tính theo ngày để sáng hôm sau mở app là thấy thẻ đến hạn ngay, không bị lệch theo từng giờ lẻ).

---

## 6. Giao diện API & Luồng AI / Âm thanh

### 6.1. Route Handlers
* **Auth:** `POST /api/auth/unlock` (kiểm tra `APP_PASSCODE`, cấp HTTP-only HMAC-signed cookie), `POST /api/auth/logout`.
* **Dashboard & Lessons:**
  * `GET /api/dashboard` → bài học gợi ý hôm nay, số thẻ đến hạn, tổng số bài đã xong, tổng số ngày đã học.
  * `GET /api/lessons` → danh sách bài học kèm trạng thái tiến độ.
  * `GET /api/lessons/[id]` → nội dung bài + tiến độ + lịch sử chat gia sư gần nhất (tối đa 12 tin).
  * `POST /api/lessons/[id]/progress` → cập nhật bước hiện tại hoặc hoàn thành bài (khi chuyển sang `completed` sẽ tự seed từ vựng của bài vào bảng `flashcards` nếu chưa có).
* **Flashcards:**
  * `GET /api/flashcards?filter=due|all|starred`
  * `POST /api/flashcards` (tạo thẻ thủ công hoặc sau khi AI điền hộ)
  * `PATCH /api/flashcards/[id]` (sửa nội dung, bật/tắt `starred`, lưu `mnemonic_vi`)
  * `DELETE /api/flashcards/[id]`
  * `POST /api/flashcards/[id]/review` (nhận `rating: 'forgot' | 'hard' | 'easy'`, cập nhật lịch SRS & `study_logs`)
* **AI Endpoints (`AiTutorProvider` → `gemini-2.5-flash` + Zod structured output + tự động ghi `ai_usage_logs`):**
  1. `POST /api/ai/tutor` — Nhận `{ lessonId, step, itemContext, message }` + tối đa 8 tin gần nhất → trả lời tiếng Việt ngắn gọn, khích lệ, không hàn lâm, lưu vào `tutor_messages`.
  2. `POST /api/ai/evaluate-writing` — Nhận `{ prompt, requiredKeywords, userSentence, cefrLevel }` → trả JSON `{ isGood, praiseVi, correctedSentence, tipsVi[] }`.
  3. `POST /api/ai/evaluate-speaking` — Nhận `multipart/form-data` (`audio` file + `targetText` + `taskType: 'read_aloud' | 'respond'`) → gửi inline audio lên Gemini → trả JSON `{ transcript, clarityLevel: 'great' | 'good' | 'try_again', praiseVi, tipsVi[] }` (tối đa 2 góp ý phát âm tập trung vào trọng âm & âm cuối).
  4. `POST /api/ai/generate-card` — Nhận `{ termEn }` → trả JSON `{ frontEn, backVi, phonetic, stressGuide, exampleEn, exampleVi, cefrLevel, tags }`.
  5. `POST /api/ai/mnemonic` — Nhận `{ cardId }` → sinh mẹo nhớ tiếng Việt ngắn gọn dễ liên tưởng, lưu thẳng vào `flashcards.mnemonic_vi` và trả về client.

### 6.2. Xử lý Âm thanh phía Trình duyệt (`src/lib/audio/`)
* **Nghe phát âm mẫu (Hybrid Audio Player):** Nếu mục từ/câu có `audioUrl` (cho nâng cấp MP3/CDN/AI TTS tương lai) thì phát bằng `<audio>` với `playbackRate` (`1.0` / `0.75`); nếu không có (mặc định v1) sẽ tự động dùng `window.speechSynthesis`, chọn giọng theo thứ tự `en-US` → `en-GB` → `en-*` với tốc độ `1.0x` và `0.75x`.
* **Ghi âm tập nói (STT/Audio Capture):** Dùng `MediaRecorder`, tự động dò định dạng hỗ trợ theo thứ tự `audio/webm;codecs=opus` → `audio/webm` → `audio/mp4` (tương thích cả Chrome/Android lẫn iOS Safari). Giới hạn độ dài ghi âm từ `0.5s` đến `15s` và dung lượng tối đa `2MB` trước khi tải lên server.

---

## 7. Xử lý Lỗi & Dự phòng (Graceful Degradation)

| Tình huống lỗi | Cách ứng dụng xử lý |
|---|---|
| Không cấp quyền mic / thiết bị không hỗ trợ ghi âm / đang ở nơi ồn | Hiện hướng dẫn ngắn + cho phép chuyển sang **gõ câu trả lời** hoặc bấm **"Bỏ qua bước nói hôm nay"** để vẫn hoàn thành bài học. |
| Gemini API lỗi mạng / quá tải / chạm giới hạn Free Tier | Trả HTTP `503` kèm thông báo thân thiện tiếng Việt (*"Gia sư AI đang bận một chút, bạn có thể học tiếp và thử lại sau nhé"*). Toàn bộ bài học chính, nghe phát âm mẫu và ôn thẻ SRS **vẫn chạy bình thường 100%**. |
| Gemini trả JSON sai định dạng | Kiểm tra bằng Zod; nếu parse thất bại sẽ tự tách/dùng fallback message hợp lệ thay vì làm trắng trang. |
| Ghi âm quá ngắn (< 0.5s) hoặc quá dài (> 15s) | Chặn ngay phía client với nhắc nhở nhẹ nhàng, tự dừng ghi âm ở giây thứ 15 để tiết kiệm dung lượng và phản hồi nhanh. |
| Thiếu giọng đọc tiếng Anh trên trình duyệt | Ẩn cảnh báo lỗi kỹ thuật, hiện ghi chú nhỏ *"Thiết bị chưa bật giọng đọc tiếng Anh"* và vẫn hiển thị đầy đủ phiên âm + mẹo đọc. |

---

## 8. Phạm vi v1 (In-Scope vs Out-of-Scope)

* **Trong phạm vi v1:**
  * 4 màn hình cốt lõi (Trang chủ, Bài học 5 bước + Gia sư AI, Thẻ ghi nhớ SRS + Sổ từ, Lộ trình đầy đủ 4 Chặng) + cổng Passcode tùy chọn.
  * **Chặng 1 hoàn chỉnh:** 12 bài A0→A1 bám sát *Very Easy TOEIC* + 1 bài Mini-Check 4 kỹ năng + từ vựng cốt lõi ghép từ *600 Essential Words* (nội dung biên soạn gốc, sạch bản quyền).
  * Khung mục lục hoàn chỉnh cho Chặng 2, 3, 4 (*Big Step TOEIC 1, 2, 3*) trên Roadmap để sẵn sàng nạp tiếp nội dung theo đúng cùng 1 schema.
  * Đầy đủ 5 tác vụ Gemini AI (kèm ghi log `ai_usage_logs`), Hybrid Audio Player (`audioUrl` fallback Web Speech TTS `1.0x` / `0.75x`), và ghi âm tập nói tương thích PC + Mobile.
  * Sẵn 5 khớp nối mở rộng hệ thống (`users`, `track_id`, `ContentRepository`, `AuthProvider`, `AiTutorProvider`, `src/services/`) mà không tăng độ phức tạp UI ở v1.
  * PWA cài được lên màn hình chính điện thoại + hỗ trợ SQLite local & Turso cloud sync.
* **Chưa làm ở v1 (YAGNI — mở rộng tự nhiên sau khi dùng thực tế ổn định):**
  * Nội dung chi tiết bài học của Chặng 2, 3, 4 (nạp nối tiếp vào `src/content/stage-2..4/`), thêm các khóa học mới (IELTS, Giao tiếp, IT English) và đề thi thử Full Test 200 câu.
  * Giao diện đăng ký nhiều tài khoản OAuth/Email, giới hạn quota/gói trả phí (đã có sẵn nền `users` + `ai_usage_logs` + `AuthProvider`), Admin CMS quản lý khóa học.
  * Tải lên file PDF để AI tự chuyển hóa thành giáo trình và hội thoại nhập vai tự do nhiều lượt.

---

## 9. Chiến lược Kiểm thử (Testing)

1. **Unit Tests (Vitest):**
   * `src/lib/srs/`: Kiểm thử đầy đủ các nhánh `forgot`, `hard`, `easy`, giới hạn `ease_factor`, trần `60 ngày`, và tính mốc đầu ngày.
   * `src/content/`: Validate toàn bộ 12 bài Chặng 1 + Mini-Check + metadata 4 Chặng qua Zod schema (đảm bảo đủ 4–6 từ vựng, có ngữ pháp, có đủ 4 kỹ năng Nghe/Đọc/Viết/Nói, không trùng ID).
   * `src/lib/ai/`: Kiểm thử parser & fallback với mock Gemini responses (JSON chuẩn, JSON bọc markdown fence, JSON lỗi, lỗi mạng) — không tốn API quota.
   * `src/lib/auth/`: Kiểm thử tạo/xác thực cookie ký HMAC và kiểm tra passcode.
2. **Integration Tests (API + SQLite test DB):**
   * Luồng học hoàn thành 1 bài → xác minh tự động tạo thẻ ghi nhớ SRS không trùng lặp và cập nhật `study_logs`.
   * Luồng ôn thẻ SRS → xác minh cập nhật `interval_days` và `next_review_at`.
   * Luồng bảo vệ API khi bật `APP_PASSCODE` (trả `401` nếu chưa mở khóa).
3. **Kiểm thử thủ công trên trình duyệt (Desktop & Mobile viewport):**
   * Chạy xuyên suốt Bài 1 từ Bước 1 → Bước 5, test nghe `1.0x` / `0.75x`, hỏi Gia sư AI, viết 1 câu và ghi âm tập nói thật với Gemini API, rồi sang `/flashcards` lật thẻ & thêm thẻ mới có AI điền hộ.
