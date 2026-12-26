# Portfolio Hưng Nguyễn

Next.js 16, React 19, TypeScript, Tailwind CSS 4 và Motion. Chữ H 3D vẽ bằng WebGL, không dùng thư viện 3D.

## Chạy trên máy

Cần Node.js 20.9 trở lên.

```
npm install
npm run dev
```

Trên Windows có thể bấm đúp `chay-thu.bat` thay cho hai lệnh trên.

Mở http://localhost:3000 (tiếng Việt) hoặc http://localhost:3000/en (tiếng Anh).

CV nằm ở `public/assets/cv/resume.pdf`, nguồn LaTeX ở `cv/resume.tex`. Sửa CV thì xuất PDF mới đè lên file cũ.

## Đưa lên Vercel

Mỗi lần `git push` nhánh `main`, Vercel tự build và cập nhật website.

Vercel nhận Next.js nhờ `vercel.json`. Nếu trong Settings của dự án từng đặt riêng Build Command hoặc Output Directory thì tắt phần ghi đè đó đi.

## Sửa ở đâu

| Muốn sửa | File |
|---|---|
| Nội dung tiếng Việt, tiếng Anh | `src/content/vi.ts`, `src/content/en.ts` |
| Trang chi tiết DramaTool | `src/content/dramatool.ts` |
| Email, link GitHub, link dự án | `src/lib/site.ts` |
| Màu, chất kính, ảnh nền | đầu file `src/app/globals.css` |
| Thứ tự các mục trên trang | `src/components/home-page.tsx` |
| Phần bấm thử của từng dự án | `src/components/projects/` |
| Hình dáng, ánh sáng chữ H | `src/lib/glass-shader.ts` |

Thiếu câu nào trong `en.ts` so với `vi.ts`, TypeScript sẽ báo lỗi khi build.

Font Geist dùng giấy phép SIL OFL, xem `public/fonts/OFL.txt`.
