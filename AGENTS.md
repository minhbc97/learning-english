# Project Engineering Rules (AGENTS.md)

Tài liệu quy ước chung cho mọi coding agent (Antigravity, Claude Code, Codex qua `agent-hub`) và reviewer (`open-codereview`) khi làm việc trên repository này.

## 1. Tài liệu nguồn bắt buộc đọc trước khi code
1. **Visual Design System ("Focus" — tối giản, 1 màu nhấn, sáng + tối):** `DESIGN.md` (root repo)
2. **FE & BE Architecture Rules:** `docs/DESIGN_SYSTEM.md`
3. **Design Spec:** `docs/superpowers/specs/2026-12-01-ai-english-learning-app-design.md`
4. **Implementation Plan:** `docs/superpowers/plans/2026-12-01-ai-english-learning-app-v1.md`

## 2. Luật bất di bất dịch (Hard Rules)
- **Cấm fix cứng (No Hardcoding):**
  - Cấm đọc `process.env.*` ngoài `src/config/env.ts`.
  - Cấm rải magic numbers/strings (SRS bounds, audio limits, default track/user, model name, cookie name) — dùng `src/config/constants.ts`.
  - Cấm hardcode mã màu hex (`#...`) trong TSX — chỉ dùng Tailwind semantic tokens định nghĩa trong `src/app/globals.css`.
  - Cấm hardcode số lượng bài học/chặng — đọc động từ `ContentRepository`.
- **FE Design System thống nhất:**
  - Dùng `shadcn/ui` primitives tại `src/components/ui/` (`Button`, `Card`, `Badge`, `Tabs`, `Progress`, `Sheet`, `Input`, `Textarea`, `Separator`, `Skeleton`, `Sonner`). Không tự tạo button/modal/drawer riêng lẻ.
  - Dùng 1 bộ icon duy nhất (`lucide-react`, `strokeWidth={1.75}`), không dùng emoji làm icon UI.
  - Mobile-first (`min-h-[100dvh]`, touch targets >= `44px`).
- **BE Clean Architecture:**
  - Hướng phụ thuộc 1 chiều: `app/api` → `http` → `services` → `repositories` / `providers` → `domain` / `config` / `db`.
  - Route handlers không gọi Drizzle hoặc `@google/genai` trực tiếp — phải đi qua `src/services/` và bọc bởi `withApiHandler()`.
  - Chuẩn response duy nhất: `{ data }` hoặc `{ error: { code, message } }`.
- **Bản quyền & Dữ liệu tham khảo:**
  - Thư mục `materials/` chỉ dùng tham khảo cục bộ và bị chặn bởi `.gitignore`. Toàn bộ nội dung trong `src/content/` phải là câu ví dụ và bài tập biên soạn gốc.
- **Chất lượng code & văn phong:**
  - Tuân thủ TDD (viết test fail trước → code tối giản để pass → refactor sạch → commit).
  - Giữ code tối giản, không over-engineer (`ponytail` discipline).
  - Văn bản tiếng Việt trong UI và nội dung học phải tự nhiên, gần gũi, khích lệ (`humanizer` discipline — tránh văn phong máy móc, giáo điều).
- **Cổng Review bắt buộc:**
  - Chạy `npx vitest run && npm run lint && npm run build` và rà soát diff bằng `open-codereview` (`ocr`) trước khi chốt nhánh.
