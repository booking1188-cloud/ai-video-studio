import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Copy, ExternalLink, Clapperboard, Check, History, Trash2, Settings2, Video, Download, Wand2, PenTool, Image as ImageIcon, Upload, Smartphone } from 'lucide-react';

const STYLES = [
  { id: 'chibi', emoji: '👼', label: 'Chibi 3D', desc: 'น่ารักอบอุ่น' },
  { id: 'anime', emoji: '✨', label: 'อนิเมะ', desc: 'สไตล์ญี่ปุ่น' },
  { id: 'realistic', emoji: '📷', label: 'สมจริง', desc: 'เหมือนจริง' },
  { id: 'cartoon', emoji: '🎨', label: 'การ์ตูน', desc: 'สดใส มีสีสัน' },
  { id: 'cinematic', emoji: '🎬', label: 'ซีนีมา', desc: 'สไตล์หนัง' },
  { id: 'watercolor', emoji: '💧', label: 'สีน้ำ', desc: 'นุ่มนวล' },
  { id: 'cyberpunk', emoji: '🤖', label: 'ไซเบอร์พังค์', desc: 'โลกอนาคต' },
  { id: 'pixel', emoji: '👾', label: 'พิกเซล', desc: 'เกมยุคเก่า' },
  { id: 'clay', emoji: '🧱', label: 'ดินน้ำมัน', desc: 'สตอปโมชัน' },
  { id: 'vintage', emoji: '📺', label: 'ย้อนยุค', desc: 'คลาสสิกเรโทร' },
  { id: '3d', emoji: '🧊', label: '3D เรนเดอร์', desc: 'สามมิติล้ำๆ' },
  { id: 'oil', emoji: '🖼️', label: 'สีน้ำมัน', desc: 'งานศิลปะ' }
];

const SUBJECTS = [
  { id: 'cute_girl', emoji: '👧', label: 'สาวน่ารัก' },
  { id: 'handsome_boy', emoji: '👦', label: 'หนุ่มหล่อ' },
  { id: 'nature', emoji: '🌲', label: 'ธรรมชาติ' },
  { id: 'food', emoji: '🍔', label: 'อาหาร' },
  { id: 'store', emoji: '🏪', label: 'ร้านค้า' },
  { id: 'animal', emoji: '🐱', label: 'สัตว์' },
  { id: 'city', emoji: '🏢', label: 'เมือง' },
  { id: 'product', emoji: '📦', label: 'สินค้า' },
  { id: 'cooking', emoji: '🍳', label: 'ทำอาหาร' },
  { id: 'robot', emoji: '⚙️', label: 'หุ่นยนต์' },
  { id: 'space', emoji: '🚀', label: 'อวกาศ' },
  { id: 'fantasy', emoji: '🏰', label: 'วิวแฟนตาซี' },
  { id: 'car', emoji: '🚗', label: 'รถยนต์' },
  { id: 'monster', emoji: '🦖', label: 'สัตว์ประหลาด' }
];

const EMOTIONS = [
  { id: 'joyful', emoji: '😊', label: 'สนุกสนาน' },
  { id: 'romantic', emoji: '💕', label: 'โรแมนติก' },
  { id: 'exciting', emoji: '⚡', label: 'ตื่นเต้น' },
  { id: 'relaxing', emoji: '🌸', label: 'ผ่อนคลาย' },
  { id: 'mysterious', emoji: '🌙', label: 'ลึกลับ' },
  { id: 'energetic', emoji: '🔥', label: 'มีพลัง' },
  { id: 'epic', emoji: '🌟', label: 'ยิ่งใหญ่' },
  { id: 'scary', emoji: '👻', label: 'น่ากลัว' },
  { id: 'sad', emoji: '💧', label: 'เศร้าหมอง' },
  { id: 'dreamy', emoji: '☁️', label: 'เหมือนฝัน' },
  { id: 'funny', emoji: '😆', label: 'ตลกขบขัน' }
];

const CAMERAS = [
  { id: 'none', emoji: '🎥', label: 'ไม่ระบุ' },
  { id: 'pan', emoji: '➡️', label: 'แพนกล้อง' },
  { id: 'zoom_in', emoji: '🔍', label: 'ซูมเข้า' },
  { id: 'drone', emoji: '🚁', label: 'มุมโดรน' },
];

const LIGHTINGS = [
  { id: 'none', emoji: '💡', label: 'ไม่ระบุ' },
  { id: 'cinematic', emoji: '🎬', label: 'แสงซีนีมา' },
  { id: 'neon', emoji: '🟣', label: 'แสงนีออน' },
  { id: 'natural', emoji: '☀️', label: 'แสงธรรมชาติ' },
];

export default function AIVideoStudio() {
  const [appMode, setAppMode] = useState('wizard'); // 'wizard', 'director', 'image', 'gallery'
  
  // Wizard Mode State
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  
  // Director Mode State
  const [directorIdea, setDirectorIdea] = useState('');
  
  // Image Mode State
  const [imageFile, setImageFile] = useState(null);
  const [imageBase64, setImageBase64] = useState('');
  const fileInputRef = useRef(null);
  
  // Story Mode State
  const [isStoryMode, setIsStoryMode] = useState(false);
  
  // Common State
  const [selectedCamera, setSelectedCamera] = useState('none');
  const [selectedLighting, setSelectedLighting] = useState('none');
  const [isGeneratingText, setIsGeneratingText] = useState(false);
  const [isVideoGenerating, setIsVideoGenerating] = useState(false);
  const [generatedPrompts, setGeneratedPrompts] = useState([]);
  const [videoUrls, setVideoUrls] = useState([]);
  const [videoProgress, setVideoProgress] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(-1);
  const [error, setError] = useState('');
  
  // History State
  const [history, setHistory] = useState([]);
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('ai-video-history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  }, []);

  const saveToHistory = (item) => {
    setHistory(prev => {
      const newHistory = [item, ...prev].slice(0, 20);
      localStorage.setItem('ai-video-history', JSON.stringify(newHistory));
      return newHistory;
    });
  };

  const clearHistory = () => {
    if (confirm('ยืนยันการล้างประวัติทั้งหมด?')) {
      setHistory([]);
      localStorage.removeItem('ai-video-history');
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('ขนาดไฟล์รูปภาพห้ามเกิน 5MB ครับ');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateGeminiPrompt = async (storyModeActive) => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) throw new Error('ไม่พบ VITE_GEMINI_API_KEY');

    let userPromptText = '';
    const camera = selectedCamera !== 'none' ? CAMERAS.find(c => c.id === selectedCamera).label : 'AI chooses';
    const lighting = selectedLighting !== 'none' ? LIGHTINGS.find(l => l.id === selectedLighting).label : 'AI chooses';

    if (appMode === 'wizard' || appMode === 'image') {
      const style = STYLES.find(s => s.id === selectedStyle)?.label || 'Any style';
      const subject = SUBJECTS.find(s => s.id === selectedSubject)?.label || 'Something interesting';
      const emotion = EMOTIONS.find(s => s.id === selectedEmotion)?.label || 'Neutral';
      
      userPromptText = `Create a prompt with:
- Style: ${style}
- Subject/Scene: ${subject}
- Mood/Emotion: ${emotion}
- Camera: ${camera}
- Lighting: ${lighting}`;
    } else if (appMode === 'director') {
      userPromptText = `Enhance this user's raw idea into a professional cinematic prompt:
Raw Idea: "${directorIdea}"
- Camera: ${camera}
- Lighting: ${lighting}`;
    }

    let systemPrompt = `You are an expert AI video prompt engineer. Your task is to create a high-quality, descriptive prompt in English for Kling Video.`;
    
    if (storyModeActive) {
      systemPrompt += ` The user wants a 3-scene continuous story based on their input. Output a valid JSON array containing exactly 3 string elements, each representing a cinematic prompt for Scene 1, Scene 2, and Scene 3 in chronological sequence. Do NOT wrap in markdown blocks like \`\`\`json. Output ONLY the raw JSON array.`;
      userPromptText += `\nMake it a 3-scene sequence.`;
    } else {
      systemPrompt += ` Do not include any pleasantries or conversational text. Output ONLY the English prompt.`;
    }

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ parts: [{ text: userPromptText }] }]
      })
    });

    if (!response.ok) throw new Error('Failed to generate prompt from Gemini');

    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text.trim();
    
    if (storyModeActive) {
      try {
         const jsonStr = text.replace(/```json/gi, '').replace(/```/g, '').trim();
         const arr = JSON.parse(jsonStr);
         if (Array.isArray(arr) && arr.length > 0) return arr;
         return [text];
      } catch (e) {
         console.error("Failed to parse JSON array from Gemini", text);
         return [text];
      }
    }
    
    return [text];
  };

  const handleGeneratePromptOnly = async () => {
    setIsGeneratingText(true);
    setError('');
    setVideoUrls([]);
    setGeneratedPrompts([]);
    
    try {
      const prompts = await generateGeminiPrompt(isStoryMode);
      setGeneratedPrompts(prompts);
      // Save all prompts to history
      prompts.forEach(p => {
        saveToHistory({ text: p, video: null, date: new Date().toISOString() });
      });
    } catch (err) {
      console.error(err);
      setError(err.message || 'เกิดข้อผิดพลาด กรุณาตรวจสอบ API Key ของ Gemini');
    } finally {
      setIsGeneratingText(false);
    }
  };

  const handleGenerateVideoDirectly = async () => {
    setIsGeneratingText(true);
    setError('');
    setGeneratedPrompts([]);
    setVideoUrls([]);
    
    try {
      // 1. Get Prompts
      const prompts = await generateGeminiPrompt(isStoryMode);
      setGeneratedPrompts(prompts);
      
      // 2. Prepare Base64
      let base64Raw = null;
      if (appMode === 'image' && imageBase64) {
        base64Raw = imageBase64.split(',')[1]; 
      }

      // 3. Call Video API sequentially for each prompt
      setIsGeneratingText(false);
      setIsVideoGenerating(true);
      const falKey = import.meta.env.VITE_FAL_KEY;
      
      if (!falKey || falKey === 'YOUR_FAL_API_KEY_HERE') {
        throw new Error('ไม่พบ VITE_FAL_KEY ในไฟล์ .env');
      }

      const endpoint = base64Raw 
        ? 'https://queue.fal.run/fal-ai/kling-video/v1/standard/image-to-video'
        : 'https://queue.fal.run/fal-ai/kling-video/v1/standard/text-to-video';

      let newUrls = [];
      
      for (let i = 0; i < prompts.length; i++) {
        setVideoProgress(`ฉากที่ ${i+1}/${prompts.length}: กำลังส่งคำสั่ง...`);
        const payload = { prompt: prompts[i], aspect_ratio: '9:16' };
        if (base64Raw) payload.image_url = base64Raw;

        const submitRes = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Authorization': `Key ${falKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (!submitRes.ok) throw new Error('ไม่สามารถส่งคำสั่งสร้างวิดีโอได้ (อาจจะไม่มีเครดิต)');

        const submitData = await submitRes.json();
        const statusUrl = submitData.status_url;
        
        setVideoProgress(`ฉากที่ ${i+1}/${prompts.length}: กำลังประมวลผล (รอ 2-4 นาที)...`);
        let isCompleted = false;

        while (!isCompleted) {
          await new Promise(resolve => setTimeout(resolve, 5000));
          const statusRes = await fetch(statusUrl, {
            method: 'GET',
            headers: { 'Authorization': `Key ${falKey}` }
          });
          const statusData = await statusRes.json();
          
          if (statusData.status === 'IN_PROGRESS' || statusData.status === 'IN_QUEUE') {
            setVideoProgress(`ฉากที่ ${i+1}/${prompts.length}: AI กำลังทำงาน...`);
          } else if (statusData.status === 'COMPLETED') {
            isCompleted = true;
            if (statusData.video && statusData.video.url) {
              const url = statusData.video.url;
              newUrls.push(url);
              setVideoUrls([...newUrls]); // Update state iteratively to show videos as they finish
              saveToHistory({ text: prompts[i], video: url, date: new Date().toISOString() });
            } else {
              throw new Error('Video generation completed but no URL returned.');
            }
          } else {
            throw new Error('การสร้างวิดีโอล้มเหลว');
          }
        }
      }
      
      setVideoProgress('สร้างวิดีโอสำเร็จทั้งหมด!');
    } catch (err) {
      console.error(err);
      setError(err.message || 'เกิดข้อผิดพลาดในการสร้างวิดีโอ');
      setIsVideoGenerating(false);
    } finally {
      setIsGeneratingText(false);
      setTimeout(() => { setIsVideoGenerating(false); setVideoProgress(''); }, 3000);
    }
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(-1), 2000);
  };

  const isReady = () => {
    if (appMode === 'wizard') return selectedStyle && selectedSubject && selectedEmotion;
    if (appMode === 'director') return directorIdea.trim().length > 5;
    if (appMode === 'image') return imageBase64 && selectedStyle && selectedSubject && selectedEmotion;
    return false;
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>🎬 AI Video Studio <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>PRO</span></h1>
        <p>ยกระดับจินตนาการของคุณด้วยพลัง AI ขั้นสุดยอด</p>
      </header>

      {/* Mode Switcher */}
      <div className="mode-tabs">
        <button className={`mode-tab ${appMode === 'wizard' ? 'active' : ''}`} onClick={() => setAppMode('wizard')}>
          <Wand2 size={18} /> ผู้ช่วย
        </button>
        <button className={`mode-tab ${appMode === 'director' ? 'active' : ''}`} onClick={() => setAppMode('director')}>
          <PenTool size={18} /> ผู้กำกับ
        </button>
        <button className={`mode-tab ${appMode === 'image' ? 'active' : ''}`} onClick={() => setAppMode('image')}>
          <ImageIcon size={18} /> รูปภาพ
        </button>
        <button className={`mode-tab ${appMode === 'gallery' ? 'active' : ''}`} onClick={() => setAppMode('gallery')} style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', marginLeft: '0.25rem' }}>
          <Smartphone size={18} /> แกลเลอรี
        </button>
      </div>

      <main>
        {/* === GALLERY MODE === */}
        {appMode === 'gallery' && (
          <div className="gallery-container">
             <div className="step-header" style={{ justifyContent: 'space-between' }}>
                <h2 className="step-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Smartphone size={24} color="var(--primary-color)" /> คลังวิดีโอของคุณ
                </h2>
                <button className="clear-history-btn" onClick={clearHistory}>
                  <Trash2 size={16} /> ล้างประวัติ
                </button>
             </div>
             
             {history.length === 0 ? (
               <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                 <Video size={48} style={{ opacity: 0.3, margin: '0 auto 1rem' }} />
                 <p>ยังไม่มีประวัติการสร้างวิดีโอ</p>
               </div>
             ) : (
               <div className="tiktok-feed">
                 {history.map((item, idx) => (
                   <div key={idx} className="feed-item">
                     {item.video ? (
                       <video src={item.video} controls loop className="feed-video" preload="metadata" />
                     ) : (
                       <div className="feed-no-video">
                         <p>วิดีโอนี้ยังไม่ได้สร้าง (มีแค่ Prompt)</p>
                       </div>
                     )}
                     <div className="feed-overlay">
                       <p className="feed-prompt">{item.text}</p>
                       <div className="feed-actions">
                         <button className="icon-btn" onClick={() => handleCopy(item.text, `hist-${idx}`)} title="คัดลอก Prompt">
                           {copiedIndex === `hist-${idx}` ? <Check size={18} /> : <Copy size={18} />}
                         </button>
                         {item.video && (
                           <a href={item.video} download={`scene-${idx}.mp4`} target="_blank" rel="noreferrer" className="icon-btn" title="ดาวน์โหลด">
                             <Download size={18} />
                           </a>
                         )}
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
             )}
          </div>
        )}

        {/* === INPUT MODES === */}
        {appMode !== 'gallery' && (
          <>
            {/* Image Upload Zone */}
            {appMode === 'image' && (
              <section className="step-container">
                <div className="step-header">
                  <div className="step-number">📸</div>
                  <h2 className="step-title">อัปโหลดรูปภาพต้นฉบับ</h2>
                </div>
                <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
                  <input 
                    type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/jpeg, image/png, image/webp" onChange={handleImageUpload}
                  />
                  {imageBase64 ? (
                    <img src={imageBase64} alt="Preview" className="image-preview" />
                  ) : (
                    <div className="upload-placeholder">
                      <Upload size={32} style={{ marginBottom: '1rem', opacity: 0.7 }} />
                      <p>คลิกเพื่ออัปโหลดรูปภาพ (JPG, PNG)</p>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ขนาดไม่เกิน 5MB</span>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Wizard & Image Mode Style Selections */}
            {(appMode === 'wizard' || appMode === 'image') && (
              <>
                <section className="step-container">
                  <div className="step-header">
                    <div className="step-number">1</div>
                    <h2 className="step-title">เลือกสไตล์</h2>
                  </div>
                  <div className="options-grid">
                    {STYLES.map(style => (
                      <div key={style.id} className={`option-card ${selectedStyle === style.id ? 'selected' : ''}`} onClick={() => setSelectedStyle(style.id)}>
                        <div className="option-emoji">{style.emoji}</div>
                        <div className="option-label">{style.label}</div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="step-container">
                  <div className="step-header">
                    <div className="step-number">2</div>
                    <h2 className="step-title">เลือกสิ่งที่จะแสดง</h2>
                  </div>
                  <div className="options-grid">
                    {SUBJECTS.map(subject => (
                      <div key={subject.id} className={`option-card ${selectedSubject === subject.id ? 'selected' : ''}`} onClick={() => setSelectedSubject(subject.id)}>
                        <div className="option-emoji">{subject.emoji}</div>
                        <div className="option-label">{subject.label}</div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="step-container">
                  <div className="step-header">
                    <div className="step-number">3</div>
                    <h2 className="step-title">เลือกอารมณ์/มู้ด</h2>
                  </div>
                  <div className="options-grid">
                    {EMOTIONS.map(emotion => (
                      <div key={emotion.id} className={`option-card ${selectedEmotion === emotion.id ? 'selected' : ''}`} onClick={() => setSelectedEmotion(emotion.id)}>
                        <div className="option-emoji">{emotion.emoji}</div>
                        <div className="option-label">{emotion.label}</div>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* Director Mode Textarea */}
            {appMode === 'director' && (
              <section className="step-container">
                <div className="step-header">
                  <div className="step-number">✍️</div>
                  <h2 className="step-title">เล่าไอเดียของคุณเลย (ภาษาไทยได้)</h2>
                </div>
                <textarea
                  className="director-textarea"
                  placeholder="เช่น หมาปั๊กใส่ชุดนักบินอวกาศกำลังลอยตัวกินชานมไข่มุกในสภาวะไร้น้ำหนัก..."
                  value={directorIdea}
                  onChange={(e) => setDirectorIdea(e.target.value)}
                  rows={4}
                />
              </section>
            )}

            {/* Advanced Settings */}
            <section className="step-container advanced-section">
              <div className="step-header clickable-header" onClick={() => setShowAdvanced(!showAdvanced)}>
                <div className="step-number" style={{ background: '#334155' }}>+</div>
                <h2 className="step-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Settings2 size={20} /> ตั้งค่าเพิ่มเติม (มุมกล้อง & แสง)
                </h2>
              </div>
              
              {showAdvanced && (
                <div className="advanced-content">
                  <h3 className="sub-title">มุมกล้อง (Camera)</h3>
                  <div className="options-grid small">
                    {CAMERAS.map(cam => (
                      <div key={cam.id} className={`option-card small-card ${selectedCamera === cam.id ? 'selected' : ''}`} onClick={() => setSelectedCamera(cam.id)}>
                        <span className="emoji">{cam.emoji}</span> {cam.label}
                      </div>
                    ))}
                  </div>

                  <h3 className="sub-title" style={{ marginTop: '1rem' }}>การจัดแสง (Lighting)</h3>
                  <div className="options-grid small">
                    {LIGHTINGS.map(light => (
                      <div key={light.id} className={`option-card small-card ${selectedLighting === light.id ? 'selected' : ''}`} onClick={() => setSelectedLighting(light.id)}>
                        <span className="emoji">{light.emoji}</span> {light.label}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
            
            {/* Story Mode Toggle */}
            <div className="story-mode-toggle" style={{ margin: '1rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(99,102,241,0.15)', padding: '1rem', borderRadius: '1rem', border: '1px solid rgba(99,102,241,0.4)' }}>
              <input 
                type="checkbox" 
                id="story-mode" 
                checked={isStoryMode} 
                onChange={e => setIsStoryMode(e.target.checked)} 
                style={{ width: '20px', height: '20px', accentColor: 'var(--primary-color)', cursor: 'pointer' }} 
              />
              <label htmlFor="story-mode" style={{ cursor: 'pointer', fontWeight: '500', color: 'var(--text-main)', flex: 1 }}>
                🎞️ โหมด Story (สร้าง 3 ฉากต่อเนื่อง)
              </label>
              <span style={{ fontSize: '0.8rem', color: '#ec4899', fontWeight: '600' }}>(ใช้เวลาและโควต้าเพิ่ม)</span>
            </div>

            {/* Action Buttons (Split) */}
            <div className="action-buttons">
              <button 
                className="generate-btn secondary-btn"
                disabled={!isReady() || isGeneratingText || isVideoGenerating}
                onClick={handleGeneratePromptOnly}
              >
                {isGeneratingText && !isVideoGenerating ? (
                  <><span className="loader"></span> กำลังคิดบท...</>
                ) : (
                  <><Sparkles size={20} /> 1. สร้างแค่ Prompt (ฟรี)</>
                )}
              </button>

              <button 
                className="generate-btn"
                disabled={!isReady() || isGeneratingText || isVideoGenerating}
                onClick={handleGenerateVideoDirectly}
              >
                {isVideoGenerating || (isGeneratingText && !isVideoGenerating) ? (
                  <><span className="loader"></span> {videoProgress || 'กำลังเตรียมข้อมูล...'}</>
                ) : (
                  <><Video size={20} /> 2. สร้างวิดีโอ {isStoryMode ? '(รอนาน 5-10 นาที)' : '(รอ 2-3 นาที)'}</>
                )}
              </button>
            </div>

            {error && (
              <div className="error-message" style={{ color: '#ef4444', textAlign: 'center', marginTop: '1rem', background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '0.5rem' }}>
                {error}
              </div>
            )}

            {/* Result Area (Can be multiple videos) */}
            {(videoUrls.length > 0 || generatedPrompts.length > 0) && (
              <div className="result-container" style={{ textAlign: 'center' }}>
                <div className="step-header">
                  <Clapperboard size={28} style={{ color: 'var(--primary-color)' }} />
                  <h2 className="step-title">ผลลัพธ์ของคุณ!</h2>
                </div>
                
                {/* Videos */}
                {videoUrls.map((vUrl, idx) => (
                  <div key={`vid-${idx}`} style={{ marginBottom: '2rem' }}>
                    {isStoryMode && <h3 style={{ marginBottom: '0.5rem', color: 'var(--accent-color)' }}>ฉากที่ {idx + 1}</h3>}
                    <div style={{ position: 'relative', margin: '0 auto 1rem', maxWidth: '400px', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                      <video src={vUrl} controls autoPlay loop style={{ width: '100%', display: 'block', backgroundColor: '#000' }} />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                      <a href={vUrl} download={`scene-${idx+1}.mp4`} target="_blank" rel="noreferrer" className="link-btn link-runway">
                        <Download size={18} /> ดาวน์โหลดฉากที่ {idx + 1}
                      </a>
                    </div>
                  </div>
                ))}
                
                {/* Loading Placeholders for Story Mode */}
                {isVideoGenerating && videoUrls.length < generatedPrompts.length && (
                   <div style={{ margin: '2rem 0', padding: '2rem', border: '2px dashed var(--card-border)', borderRadius: '1rem', color: 'var(--text-muted)' }}>
                     <span className="loader" style={{ margin: '0 auto 1rem' }}></span>
                     <p>{videoProgress}</p>
                   </div>
                )}

                {/* Prompt Fallbacks (If no video yet) */}
                {videoUrls.length === 0 && generatedPrompts.map((pText, idx) => (
                  <div key={`prompt-${idx}`} style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                    {isStoryMode && <h3 style={{ marginBottom: '0.5rem', color: 'var(--accent-color)' }}>Prompt ฉากที่ {idx + 1}</h3>}
                    <div className="prompt-box">
                      <button className="copy-btn" onClick={() => handleCopy(pText, idx)}>
                        {copiedIndex === idx ? <Check size={16} /> : <Copy size={16} />}
                        {copiedIndex === idx ? 'คัดลอกแล้ว!' : 'คัดลอก'}
                      </button>
                      <div className="prompt-text">{pText}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
