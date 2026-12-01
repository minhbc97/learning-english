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
Nội dung học được thiết kế bám sát cấu trúc và độ khó của các tài liệu chuẩn thực tế:
* **Khung cấp độ:** CEFR (**Chặng 1: A1 Nền tảng**, mục tiêu ~0 → 350 TOEIC ở v1; các chặng A2, B1 mở rộng sau).
* **Từ vựng cốt lõi:** Chọn lọc từ **Oxford 3000 (cấp A1–A2)** kết hợp **600 Essential Words for the TOEIC**, gắn nhãn `cefrLevel` và `tags` (`Oxford 3000`, `TOEIC`) rõ ràng trên từng từ và thẻ ghi nhớ.
* **Ngữ pháp:** Bám theo trình tự tăng dần của **Essential Grammar in Use (Raymond Murphy)** và lộ trình **Very Easy / Starter TOEIC**, diễn giải lại hoàn toàn bằng tiếng Việt đời thường.
* **Định dạng bài tập:** Mô phỏng ở quy mô mini cấu trúc **TOEIC 4 kỹ năng**:
  * *Nghe:* Format TOEIC Part 2 rút gọn (nghe câu hỏi ngắn, chọn câu phản hồi tự nhiên).
  * *Đọc:* Format TOEIC Part 5 (điền từ ngữ pháp) & Part 7 (đọc tin nhắn/email 2–4 dòng).
  * *Viết:* Format TOEIC Writing Q1–5 (viết 1 câu hoàn chỉnh dùng 2 từ khóa cho sẵn).
  * *Nói:* Format TOEIC Speaking Q1–2 (đọc to đoạn ngắn) & Q5–7 (trả lời 1 câu hỏi ngắn).
* **Nguyên tắc bản quyền:** Toàn bộ câu ví dụ, hội thoại, đoạn đọc và câu hỏi đều được **biên soạn gốc (original)** theo đúng khung chuẩn trên — không sao chép nguyên văn sách thương mại (ETS, Economy, Compass, Barron's...) để đảm bảo 100% an toàn nếu public ứng dụng về sau.

### 2.2. 5 nguyên tắc biên soạn bắt buộc cho từng bài học
1. **Học theo cụm ghép câu (Chunks):** Mỗi bài chỉ dạy 4–5 từ/cụm gắn trực tiếp vào 2 mẫu câu khung dùng được ngay.
2. **Ngữ pháp so sánh Việt – Anh:** Tránh thuật ngữ hàn lâm; mỗi bài chỉ làm rõ **đúng 1 bẫy người Việt hay mắc nhất**.
3. **Ôn kiểu xoắn ốc (Spiral):** Bài $N$ chủ động tái sử dụng ít nhất 1–2 từ hoặc mẫu câu của Bài $N-1$ trong phần ví dụ/luyện tập.
4. **Phát âm thiết kế cho người Việt:** Đánh dấu rõ trọng âm (ví dụ `sched-ULE` / `to-MOR-row`) và ghi chú 1 mẹo phát âm ngắn (âm cuối `/s/`, `/t/`, `/d/`, `/k/` hoặc âm dễ nhầm).
5. **Ngữ cảnh thực tế của người trưởng thành:** Ưu tiên tình huống đời sống, công sở, làm việc, giao tiếp thường ngày.

### 2.3. Lộ trình Chặng 1 — Nền tảng A1 (v1: 10 bài + 1 bài Mini-Check)

| ID | Bài | Chủ đề & Đầu ra thực tế | Mẫu câu lõi | Ngữ pháp (chuẩn Essential Grammar) & Bẫy Việt–Anh |
|---|---|---|---|---|
| `a1-01` | Bài 1 | Chào hỏi & giới thiệu công việc | `I'm...`, `I work as...` | Động từ `to be` (`am/is/are`) — tiếng Anh luôn cần cầu nối |
| `a1-02` | Bài 2 | Thích / không thích & thói quen | `I like...`, `I don't like...`, `I usually...` | Hiện tại đơn phủ định — dùng `don't`, không nói *"I no like"* |
| `a1-03` | Bài 3 | Giờ giấc & lịch làm việc trong ngày | `At 8 AM, I...`, `In the morning...` | Giới từ thời gian (`at` giờ, `on` ngày, `in` buổi) |
| `a1-04` | Bài 4 | Gọi đồ uống, ăn trưa & đề nghị lịch sự | `I'd like...`, `Can I have...?` | Phân biệt `I want` vs `I'd like` trong giao tiếp lịch sự |
| `a1-05` | Bài 5 | Hỏi thông tin cơ bản (Ở đâu / Khi nào / Giá) | `Where is...?`, `What time...?`, `How much...?` | Đảo trật tự trợ động từ trong câu hỏi `Wh-` |
| `a1-06` | Bài 6 | Nói việc đang làm lúc này (công sở/hàng ngày) | `I'm working on...`, `Right now, I'm...` | Hiện tại tiếp diễn (`am/is/are + V-ing`) vs Hiện tại đơn |
| `a1-07` | Bài 7 | Nói về đồng nghiệp, gia đình (`He / She`) | `He works...`, `She manages...`, `He doesn't...` | Thêm `-s/-es` & `doesn't` cho ngôi thứ 3 số ít + bật âm `/s/` |
| `a1-08` | Bài 8 | Vị trí văn phòng, hỏi đường & di chuyển | `It's next to...`, `How do I get to...?` | Giới từ vị trí (`in`, `on`, `at`, `next to`, `across from`) |
| `a1-09` | Bài 9 | Kế hoạch, lịch hẹn & dự định sắp tới | `I'm going to...`, `I plan to...` | Tương lai gần (`be going to`) & hẹn lịch cơ bản |
| `a1-10` | Bài 10 | Kể lại việc hôm qua & báo cáo ngắn | `Yesterday, I went / had / finished...` | Quá khứ đơn cơ bản (`-ed` & động từ bất quy tắc phổ biến) |
| `a1-check` | Mini-Check | Đánh giá tổng hợp 4 kỹ năng Chặng 1 (~6 phút) | Tổng hợp A1 | 2 câu Nghe (Part 2) + 2 câu Đọc (Part 5 & 7) + 1 câu Viết + 1 lượt Nói |

---

## 3. Luồng Người dùng & 4 Màn hình Cốt lõi

### 3.1. Trang chủ (`/`) — "1 việc duy nhất"
* Thẻ trung tâm nổi bật: **"Bài học hôm nay (~6–8 phút)"** (tự trỏ tới bài đang dở hoặc bài kế tiếp trong lộ trình).
* Nút phụ gọn gàng nếu có thẻ đến hạn: **"Ôn nhanh X thẻ ghi nhớ (~1 phút)"**.
* Thanh tiến độ Chặng 1 (`X/10 bài`) và số ngày học tích lũy (**không phạt, không reset mất tinh thần** khi nghỉ vài ngày).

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
* **Bài Mini-Check cuối chặng (`/lessons/a1-check`):** Dùng chung route `/lessons/[id]` nhưng nhận diện `kind: 'mini_check'` để chạy luồng đánh giá 4 bước gọn (Nghe → Đọc → Viết → Nói) và lưu kết quả tổng quan vào `lesson_progress.mini_check_score`.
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
* Hiển thị danh sách toàn bộ Chặng 1 (10 bài + Mini-Check) kèm trạng thái (`Chưa học` / `Đang học ở bước X` / `Đã hoàn thành`), chủ đề và nhãn ngữ pháp. Bấm vào bất kỳ bài nào để học hoặc ôn lại.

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

### 4.2. Phân tách Module (Isolation & Clear Boundaries)

```text
src/
├── app/                     # Next.js App Router (UI pages + API Route Handlers)
│   ├── page.tsx             # Trang chủ
│   ├── lessons/[id]/        # Trình chạy bài học 5 bước + Gia sư AI
│   ├── flashcards/          # Ôn thẻ SRS + Sổ từ + Thêm thẻ
│   ├── roadmap/             # Lộ trình Chặng 1
│   ├── unlock/              # Màn hình nhập mã PIN cá nhân
│   └── api/                 # Server Route Handlers (auth, dashboard, lessons, flashcards, ai/*)
├── components/              # UI components tách nhỏ (lesson steps, flashcard, audio controls, tutor drawer)
├── content/                 # Giáo trình tách rời khỏi code UI & DB
│   ├── schema.ts            # Zod schema định nghĩa Lesson, VocabItem, Exercises, MiniCheck
│   ├── stage-1/             # 10 bài A1 + 1 Mini-Check (dữ liệu TypeScript có kiểm kiểu chặt)
│   └── index.ts             # Truy vấn bài học theo ID / thứ tự chặng
├── db/
│   ├── schema.ts            # Drizzle schema (4 bảng, sẵn cột user_id)
│   └── index.ts             # Khởi tạo libSQL client (hỗ trợ local SQLite & Turso)
└── lib/
    ├── auth/                # Passcode cookie signing/verification + getCurrentUserId()
    ├── srs/                 # Thuật toán SRS thuần (pure functions, không phụ thuộc DB/UI)
    ├── ai/                  # 5 tác vụ Gemini + Zod output parser + fallback an toàn
    └── audio/               # Client helpers: Web Speech TTS + MediaRecorder (Chrome/iOS Safari)
```

**Sẵn sàng mở rộng nhiều người dùng (Public Readiness):**  
Mọi bảng dữ liệu người dùng đều có cột `user_id` (v1 luôn mang giá trị `'owner'`). Toàn bộ Route Handlers lấy `userId` thông qua đúng 1 hàm `getCurrentUserId()` trong `src/lib/auth/`. Khi mở app cho công chúng, chỉ cần thay lớp `src/lib/auth/` bằng Auth.js / Clerk / Supabase Auth mà không cần sửa schema DB hay logic học tập.

---

## 5. Mô hình Dữ liệu & Thuật toán SRS

### 5.1. Cơ sở dữ liệu (4 bảng)

1. **`lesson_progress`**
   * `id` (text PK), `user_id` (text, default `'owner'`), `lesson_id` (text), `status` (`'not_started' | 'in_progress' | 'completed'`), `current_step` (integer, 1–5), `mini_check_score` (integer nullable), `updated_at` (integer epoch ms), `completed_at` (integer nullable).
   * Unique index: `(user_id, lesson_id)`.

2. **`flashcards`**
   * `id` (text PK), `user_id` (text, default `'owner'`), `front_en` (text), `back_vi` (text), `phonetic` (text), `stress_guide` (text nullable), `example_en` (text), `example_vi` (text), `mnemonic_vi` (text nullable), `cefr_level` (text, default `'A1'`), `tags` (text JSON array, ví dụ `["Oxford 3000","TOEIC"]`), `source_lesson_id` (text nullable), `starred` (integer 0/1, default 0).
   * Trường SRS: `interval_days` (integer, default 0), `ease_factor` (real, default 2.5), `repetitions` (integer, default 0), `next_review_at` (integer epoch ms), `last_reviewed_at` (integer nullable), `created_at` (integer).
   * Index: `(user_id, next_review_at)`. Chống trùng thẻ ở tầng ứng dụng theo `(user_id, front_en.trim().toLowerCase())`.

3. **`study_logs`**
   * `id` (text PK), `user_id` (text), `date_key` (text `YYYY-MM-DD` theo giờ địa phương gửi từ client, fallback `Asia/Ho_Chi_Minh`), `lessons_done` (integer, default 0), `cards_reviewed` (integer, default 0), `speaking_attempts` (integer, default 0), `writing_attempts` (integer, default 0).
   * Unique index: `(user_id, date_key)`.

4. **`tutor_messages`**
   * `id` (text PK), `user_id` (text), `lesson_id` (text), `role` (`'user' | 'assistant'`), `content` (text), `created_at` (integer).
   * Index: `(user_id, lesson_id, created_at)`.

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
* **AI Endpoints (`gemini-2.5-flash` + Zod structured output):**
  1. `POST /api/ai/tutor` — Nhận `{ lessonId, step, itemContext, message }` + tối đa 8 tin gần nhất → trả lời tiếng Việt ngắn gọn, khích lệ, không hàn lâm, lưu vào `tutor_messages`.
  2. `POST /api/ai/evaluate-writing` — Nhận `{ prompt, requiredKeywords, userSentence, cefrLevel }` → trả JSON `{ isGood, praiseVi, correctedSentence, tipsVi[] }`.
  3. `POST /api/ai/evaluate-speaking` — Nhận `multipart/form-data` (`audio` file + `targetText` + `taskType: 'read_aloud' | 'respond'`) → gửi inline audio lên Gemini → trả JSON `{ transcript, clarityLevel: 'great' | 'good' | 'try_again', praiseVi, tipsVi[] }` (tối đa 2 góp ý phát âm tập trung vào trọng âm & âm cuối).
  4. `POST /api/ai/generate-card` — Nhận `{ termEn }` → trả JSON `{ frontEn, backVi, phonetic, stressGuide, exampleEn, exampleVi, cefrLevel, tags }`.
  5. `POST /api/ai/mnemonic` — Nhận `{ cardId }` → sinh mẹo nhớ tiếng Việt ngắn gọn dễ liên tưởng, lưu thẳng vào `flashcards.mnemonic_vi` và trả về client.

### 6.2. Xử lý Âm thanh phía Trình duyệt (`src/lib/audio/`)
* **Nghe phát âm mẫu (TTS):** Dùng `window.speechSynthesis`, tự động chọn giọng theo thứ tự ưu tiên `en-US` → `en-GB` → bất kỳ `en-*`. Hỗ trợ tốc độ `1.0x` (bình thường) và `0.75x` (chậm cho người mới).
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
  * 4 màn hình cốt lõi (Trang chủ, Bài học 5 bước + Gia sư AI, Thẻ ghi nhớ SRS + Sổ từ, Lộ trình) + cổng Passcode tùy chọn.
  * Chặng 1 hoàn chỉnh: **10 bài A1 nền tảng + 1 bài Mini-Check 4 kỹ năng** (nội dung gốc chuẩn hóa theo CEFR/Oxford 3000/TOEIC).
  * Đầy đủ 5 tác vụ Gemini AI, Web Speech TTS (`1.0x` / `0.75x`), và ghi âm tập nói tương thích PC + Mobile.
  * PWA cài được lên màn hình chính điện thoại + hỗ trợ SQLite local & Turso cloud sync.
* **Chưa làm ở v1 (YAGNI — để dành sau khi dùng thực tế ổn định):**
  * Đăng ký nhiều tài khoản, thanh toán, bảng xếp hạng xã hội.
  * Chặng 2 (A2) & Chặng 3 (B1) và đề thi thử TOEIC Full Test 200 câu.
  * Tải lên file PDF để AI tự chuyển hóa thành giáo trình.
  * Hội thoại nhập vai tự do kéo dài nhiều lượt không theo bài.

---

## 9. Chiến lược Kiểm thử (Testing)

1. **Unit Tests (Vitest):**
   * `src/lib/srs/`: Kiểm thử đầy đủ các nhánh `forgot`, `hard`, `easy`, giới hạn `ease_factor`, trần `60 ngày`, và tính mốc đầu ngày.
   * `src/content/`: Validate toàn bộ 10 bài học + Mini-Check qua Zod schema (đảm bảo đủ 4–5 từ vựng, có ngữ pháp, có đủ 4 kỹ năng Nghe/Đọc/Viết/Nói, không trùng ID).
   * `src/lib/ai/`: Kiểm thử parser & fallback với mock Gemini responses (JSON chuẩn, JSON bọc markdown fence, JSON lỗi, lỗi mạng) — không tốn API quota.
   * `src/lib/auth/`: Kiểm thử tạo/xác thực cookie ký HMAC và kiểm tra passcode.
2. **Integration Tests (API + SQLite test DB):**
   * Luồng học hoàn thành 1 bài → xác minh tự động tạo thẻ ghi nhớ SRS không trùng lặp và cập nhật `study_logs`.
   * Luồng ôn thẻ SRS → xác minh cập nhật `interval_days` và `next_review_at`.
   * Luồng bảo vệ API khi bật `APP_PASSCODE` (trả `401` nếu chưa mở khóa).
3. **Kiểm thử thủ công trên trình duyệt (Desktop & Mobile viewport):**
   * Chạy xuyên suốt Bài 1 từ Bước 1 → Bước 5, test nghe `1.0x` / `0.75x`, hỏi Gia sư AI, viết 1 câu và ghi âm tập nói thật với Gemini API, rồi sang `/flashcards` lật thẻ & thêm thẻ mới có AI điền hộ.
