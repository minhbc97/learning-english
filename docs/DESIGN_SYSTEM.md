# Frontend & Backend Design System

Tài liệu quy chuẩn bắt buộc (Single Source of Truth) cho toàn bộ mã nguồn dự án. Mọi agent (Antigravity, Claude, Codex) và mọi PR review (`open-codereview`) phải đối chiếu với tài liệu này — **tuyệt đối không tự sáng tạo màu sắc, spacing, component hay cấu trúc thư mục riêng lẻ**.

---

## 1. Frontend Design System (FE)

### 1.1. Định hướng thẩm mỹ ("Design Read")
* **Reading this as:** Personal Vietnamese-first English micro-learning web app (PWA) for anxious beginners rebuilding fundamentals, with a calm editorial study-notebook language, leaning toward **`shadcn/ui` + Tailwind v4 semantic tokens + generous whitespace + gentle restrained motion**.
* **Cấm tuyệt đối (Anti-AI-Slop):**
  * Không dùng gradient tím/xanh AI mặc định, không dùng dark mesh neon, không dùng glassmorphism đại trà, không nhồi animation lặp vô hạn.
  * Không dùng emoji thay icon chức năng trong UI (dùng đồng nhất 1 bộ icon từ `lucide-react` đi kèm `shadcn/ui`, `strokeWidth={1.75}` chuẩn hóa).
  * Không hardcode mã màu hex (`#...`, `rgb(...)`) hoặc font-size tùy tiện (`text-[13.5px]`) trong component TSX — **chỉ dùng Tailwind semantic tokens** ánh xạ từ CSS variables trong `src/app/globals.css`.

### 1.2. Semantic Color Tokens (`src/app/globals.css` — Light-first Warm Editorial Palette)
Định nghĩa một lần duy nhất trong `:root` (và `@theme inline` cho Tailwind v4):

| Token | Vai trò | Giá trị chuẩn (HSL / OKLCH) |
|---|---|---|
| `--background` | Nền trang ấm, dịu mắt khi học buổi tối | `oklch(0.985 0.006 85)` (warm paper) |
| `--foreground` | Chữ chính độ tương phản cao (WCAG AAA) | `oklch(0.21 0.015 255)` (deep slate ink) |
| `--card` / `--card-foreground` | Bề mặt thẻ học, thẻ ghi nhớ | `oklch(1 0 0)` / `--foreground` |
| `--primary` / `--primary-foreground` | Nút hành động chính (Học ngay, Tiếp tục, Nộp bài) | `oklch(0.47 0.12 162)` (calm deep emerald) / `oklch(0.99 0 0)` |
| `--secondary` / `--secondary-foreground` | Nút phụ, thẻ ôn tập | `oklch(0.945 0.012 85)` / `--foreground` |
| `--muted` / `--muted-foreground` | Nền phụ nhẹ, chữ chú thích/phiên âm | `oklch(0.955 0.008 85)` / `oklch(0.50 0.015 255)` |
| `--accent` / `--accent-foreground` | Điểm nhấn nhẹ (mẹo Việt–Anh, highlight mẫu câu) | `oklch(0.95 0.04 82)` (soft warm amber) / `oklch(0.32 0.08 65)` |
| `--border` / `--input` / `--ring` | Viền mảnh, focus ring rõ ràng cho bàn phím | `oklch(0.90 0.008 85)` / `oklch(0.88 0.01 85)` / `--primary` |
| `--success` / `--success-foreground` | Phản hồi đúng, hoàn thành bài, đánh giá "Nhớ chắc" | `oklch(0.52 0.13 155)` / `oklch(0.99 0 0)` |
| `--warning` / `--warning-foreground` | Đánh giá "Nhớ mang máng", nhắc nhẹ (không gây áp lực) | `oklch(0.68 0.14 72)` / `oklch(0.22 0.04 65)` |
| `--destructive` / `--destructive-foreground` | Đánh giá "Quên", xóa thẻ, báo lỗi nghiêm trọng | `oklch(0.57 0.19 25)` / `oklch(0.99 0 0)` |

### 1.3. Typography & Layout Scale
* **Fonts (`next/font/google`, hỗ trợ đầy đủ dấu tiếng Việt):**
  * `--font-sans`: `Be Vietnam Pro` (weights `400, 500, 600, 700`) — hiển thị tiếng Việt cực sắc nét, dễ đọc trên mobile.
  * `--font-mono`: `JetBrains Mono` (weights `400, 500`) — dùng riêng cho phiên âm IPA (`/ˈʃedʒ.uːl/`), công thức mẫu câu, mã bài học.
* **Type Hierarchy (chỉ dùng 5 bậc chuẩn):**
  * Page Title: `text-2xl font-semibold tracking-tight`
  * Section Title: `text-lg font-semibold tracking-tight`
  * Card Title / English Target Sentence: `text-base font-semibold leading-snug`
  * Body Copy: `text-sm leading-relaxed`
  * Meta / Caption / Phonetic: `text-xs text-muted-foreground`
* **Layout & Viewport:**
  * Container chuẩn cho mọi trang học: `mx-auto w-full max-w-6xl px-4 pb-24 pt-6 sm:px-6 sm:pb-12 sm:pt-8 lg:px-8` (mobile 1 cột gọn gàng; desktop tận dụng grid 2–3 cột thoáng mắt, giữ riêng các khu vực đọc/ôn tập tập trung như thẻ flashcard ở `max-w-2xl` hoặc form luyện viết/nói ở `max-w-4xl`).
  * Chiều cao toàn màn hình luôn dùng `min-h-[100dvh]` (cấm `h-screen` để tránh giật thanh địa chỉ trên iOS Safari).
  * Touch target tối thiểu trên mobile: `min-h-11` (`44px`) cho mọi nút bấm chính, nút mic, nút đánh giá SRS.
* **Radius & Elevation:**
  * `--radius: 0.75rem` (`rounded-xl` cho card, `rounded-lg` cho button/input, `rounded-full` cho badge/pill).
  * Ưu tiên bề mặt phẳng với viền `border border-border` và bóng rất nhẹ `shadow-xs` — không dùng drop-shadow nặng.

### 1.4. Bộ Component chuẩn bắt buộc (`shadcn/ui` tại `src/components/ui/`)
Mọi giao diện bắt buộc lắp ghép từ các primitive chính thức của `shadcn/ui` (cài qua `npx shadcn@latest add ...`):
* `Button`, `Card`, `Badge`, `Progress`, `Tabs`, `Sheet` (cho ngăn kéo *Hỏi gia sư AI*), `Input`, `Textarea`, `Separator`, `Skeleton`, `Sonner` (toast thông báo nhẹ nhàng).
* **Quy tắc:** Cấm tự viết `<button className="...">` hay modal/drawer tự chế khi đã có `Button` / `Sheet` từ `src/components/ui/`.
* **Tách lớp UI:**
  * `src/components/ui/` — Chỉ chứa primitive từ `shadcn/ui` (không chứa business logic).
  * `src/components/layout/` — `AppShell`, thanh điều hướng chung.
  * `src/components/features/<domain>/` — Component theo tính năng (`lesson/`, `flashcards/`, `tutor/`, `roadmap/`, `audio/`).

---

## 2. Backend Design System & Clean Architecture (BE)

### 2.1. Quy tắc chia tầng & hướng phụ thuộc (Strict Layered Architecture)
Luồng dữ liệu chỉ đi **một chiều** từ ngoài vào trong — không gọi vòng ngược:

```text
HTTP Route Handler (src/app/api/**)
   │  chỉ parse/validate input + auth via src/http/
   ▼
Service Layer (src/services/**)
   │  chứa 100% luật nghiệp vụ, nhận Repo & Provider qua tham số/factory
   ▼
Repositories (src/repositories/**)  &  Providers (src/providers/**)
   │  chỉ nói chuyện với DB / Static Content / Gemini / Auth
   ▼
Domain & Config (src/domain/**, src/config/**, src/db/**)
      pure functions, typed errors, Zod env & constants — 0 phụ thuộc framework
```

### 2.2. Quy tắc "Cấm Fix Cứng" (Zero Hardcoding Policy)
1. **Biến môi trường (`src/config/env.ts`):** Mọi biến env (`GEMINI_API_KEY`, `GEMINI_MODEL`, `DATABASE_URL`, `DATABASE_AUTH_TOKEN`, `APP_PASSCODE`, `AUTH_SECRET`) đều được parse và validate tập trung bằng Zod. **Cấm gọi trực tiếp `process.env.*` ngoài `src/config/env.ts`**.
2. **Hằng số hệ thống (`src/config/constants.ts`):** Toàn bộ giới hạn và giá trị cấu hình (track mặc định, owner user ID, múi giờ mặc định, giới hạn độ dài/dung lượng audio `500ms–15000ms` / `2MB`, giới hạn lịch sử chat `8` tin, hằng số SRS `minEase/maxEase/maxIntervalDays`, tên cookie phiên, thời hạn cookie) đặt tập trung tại đây — **cấm rải magic number/string trong code logic**.
3. **Thông điệp tiếng Việt (`src/copy/vi.ts`):** Thông báo lỗi chuẩn, nhãn nút chung, prompt nhanh của gia sư, tiêu đề bước học được gom về một file từ điển thống nhất (tự nhiên, súc tích theo chuẩn `humanizer`, không cứng nhắc kiểu dịch máy).
4. **Prompt AI (`src/providers/ai/prompts.ts`):** Tách riêng toàn bộ system prompt & template prompt ra khỏi logic gọi SDK Gemini để dễ tinh chỉnh chất lượng sư phạm mà không đụng code mạng/parse.
5. **Số liệu động:** Số bài học của từng chặng, danh sách chủ đề từ vựng, tên chặng luôn đọc động từ `ContentRepository` — cấm hardcode `"12 bài"` hay danh sách ID bài học trong UI/Service.

### 2.3. Chuẩn hóa HTTP Envelope & Error Handling (`src/http/`)
Mọi API Route Handler bắt buộc bọc bởi `withApiHandler` và trả đúng 1 chuẩn JSON thống nhất:
* **Thành công:** `{ "data": <payload> }` (HTTP `200` / `201`)
* **Thất bại:** `{ "error": { "code": "<ERROR_CODE>", "message": "<thông điệp tiếng Việt thân thiện>", "details"?: <optional> } }`
* **Ánh xạ lỗi tập trung (`src/domain/errors.ts` → `src/http/handler.ts`):**
  * `ValidationError` / `ZodError` → `400` (`VALIDATION_ERROR`)
  * `UnauthorizedError` → `401` (`UNAUTHORIZED`)
  * `NotFoundError` → `404` (`NOT_FOUND`)
  * `AiUnavailableError` → `503` (`AI_UNAVAILABLE`)
  * Lỗi không lường trước → `500` (`INTERNAL_ERROR`, không bao giờ lộ stack trace hay API key ra response).

### 2.4. Nguyên tắc Code sạch (Ponytail + SOLID vừa đủ)
* **Không trừu tượng thừa:** Chỉ giữ interface ở đúng 4 ranh giới mở rộng đã chốt trong Spec (`ContentRepository`, `AuthProvider`, `AiTutorProvider`, và các Repository truy xuất DB cho tầng Service).
* **Hàm ngắn, 1 trách nhiệm:** Route handler ≤ 25 dòng; mỗi file tập trung đúng 1 chức năng rõ ràng.
* **Kiểm thử tại ranh giới tin cậy:** Mọi input từ client, DB seed, nội dung bài học và JSON từ AI đều đi qua Zod schema + unit/integration test.
