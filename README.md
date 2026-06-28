# 🎬 AI Video Studio

AI Video Studio เป็นแอปพลิเคชันเว็บ (React/Vite) ที่ช่วยให้คุณสร้างวิดีโอด้วย AI (Text-to-Video) ได้อย่างง่ายดายภายในแอปเดียว โดยไม่ต้องเขียน Prompt ภาษาอังกฤษเอง ระบบจะช่วยแปลงความต้องการของคุณเป็น Prompt ระดับมืออาชีพ และส่งไปสร้างวิดีโอให้ทันที

## ✨ ฟีเจอร์หลัก (Features)
- **Prompt Generator (Gemini 2.5 Flash):** แปลงตัวเลือก (สไตล์, สิ่งของ, อารมณ์) เป็น Prompt ภาษาอังกฤษแบบมืออาชีพ
- **Video Generator (Fal.ai / Kling):** สร้างวิดีโอตรงจากในแอป และเล่นหรือดาวน์โหลดวิดีโอได้ทันทีเมื่อเสร็จ
- **Advanced Options:** ปรับแต่งมุมกล้อง (Camera) และการจัดแสง (Lighting) เพิ่มเติม
- **History System:** ระบบประวัติการสร้าง บันทึกลงเครื่องอัตโนมัติ พร้อมปุ่ม Copy Prompt และเปิดดูวิดีโอซ้ำ
- **PWA Ready:** สามารถติดตั้งลงหน้าจอมือถือ (Add to Home Screen) เพื่อใช้งานเหมือนแอปจริงได้

## 🚀 วิธีติดตั้งและรันในเครื่อง (Local Setup)

1. **ติดตั้ง Dependencies:**
   ```bash
   npm install
   ```

2. **ตั้งค่า API Keys (.env):**
   สร้างไฟล์ `.env` ที่โฟลเดอร์หลักของโปรเจกต์ และใส่ค่า API Key ดังนี้:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   VITE_FAL_KEY=your_fal_ai_api_key_here
   ```
   *หมายเหตุ: สมัครรับคีย์ Fal.ai ได้ที่ [fal.ai/dashboard/keys](https://fal.ai/dashboard/keys)*

3. **รันเซิร์ฟเวอร์ (Development):**
   ```bash
   npm run dev
   ```

4. **การ Build สำหรับใช้งานจริง (Production):**
   ```bash
   npm run build
   ```
   ไฟล์ที่รันได้จะอยู่ในโฟลเดอร์ `dist` ซึ่งพร้อมนำไป Deploy บน Netlify หรือ Vercel

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)
- React 18
- Vite
- Vite PWA Plugin
- Lucide React (Icons)
- Vanilla CSS (Glassmorphism UI)
- API: Google Gemini API & Fal.ai API
