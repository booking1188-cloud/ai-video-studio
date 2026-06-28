# 🎬 AI Video Studio Pro

AI Video Studio Pro เป็นแอปพลิเคชันเว็บ (React/Vite) ที่ช่วยให้คุณสร้างวิดีโอด้วย AI ได้อย่างง่ายดายภายในแอปเดียว โดยไม่ต้องเขียน Prompt ภาษาอังกฤษเอง ระบบจะช่วยแปลงความต้องการของคุณเป็น Prompt ระดับมืออาชีพ และส่งไปสร้างวิดีโอผ่านบริการชั้นนำให้ทันที

## ✨ ฟีเจอร์หลัก (Features)
- **Wizard Mode & Director Mode:** เลือกสไตล์ผ่านปุ่มกดง่ายๆ หรือพิมพ์สั่งแบบอิสระ
- **Prompt Generator (Gemini 2.5 Flash):** แปลงคำสั่งภาษาไทย/ตัวเลือก เป็น Prompt ภาษาอังกฤษแบบมืออาชีพ
- **Text-to-Video & Image-to-Video (Fal.ai):** สร้างวิดีโอคุณภาพสูงตรงจากในแอป พร้อมอัปโหลดรูปภาพตั้งต้นได้
- **Split Generation:** ตัวเลือก "สร้างแค่ Prompt (ฟรี)" เพื่อประหยัดเครดิต หรือ "สร้างวิดีโอทันที"
- **Gallery Feed:** ดูประวัติการสร้างวิดีโอทั้งหมดของคุณในรูปแบบ Feed คล้าย TikTok เลื่อนดูได้ไม่รู้จบ
- **Story Mode:** โหมดสร้างวิดีโอ 3 ฉากต่อเนื่องแบบอัตโนมัติ เพื่อนำมาร้อยเรียงเป็นเรื่องราว
- **Advanced Options:** ปรับแต่งมุมกล้อง (Camera) และการจัดแสง (Lighting)
- **PWA Ready:** สามารถติดตั้งลงหน้าจอมือถือ (Add to Home Screen) เพื่อใช้งานเหมือนแอปจริงแบบออฟไลน์และเต็มจอ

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

3. **รันเซิร์ฟเวอร์ (Development):**
   ```bash
   npm run dev
   ```

## ☁️ การนำขึ้นออนไลน์ (Deployment)
โปรเจกต์นี้ได้รับการปรับแต่งให้รองรับการ Deploy บน Netlify อย่างสมบูรณ์ผ่านไฟล์ `netlify.toml`
1. ผูก GitHub Repository กับ Netlify
2. ใน Netlify ให้เข้าไปตั้งค่า Environment Variables (`VITE_GEMINI_API_KEY` และ `VITE_FAL_KEY`) ให้เรียบร้อย
3. กด Trigger Deploy > Deploy without cache 
4. เมื่อสำเร็จ สามารถเข้าใช้งานผ่าน URL ของ Netlify ได้ทันที

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)
- React 18 + Vite
- Vite PWA Plugin
- Lucide React (Icons)
- Vanilla CSS (Glassmorphism & Dynamic Animations UI)
- API: Google Gemini API & Fal.ai API
