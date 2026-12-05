'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { fal } from '@fal-ai/client';

interface RecommendedStyle {
  name: string;
  englishName: string;
  reason: string;
}

interface AnalysisData {
  faceShape: string;
  faceDescription: string;
  recommendations: RecommendedStyle[];
}

const MAX_GEN_LIMIT = 2; // จำกัดสิทธิ์ลูกค้าคนละ 2 รูป
const STORAGE_KEY = 'veera_barber_gen_count_v1';

// ย่อขนาดรูปให้คมชัดและรักษาสัดส่วนใบหน้าเดิม
function resizeImage(dataUrl: string, maxWidth = 768): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.92));
      } else {
        resolve(dataUrl);
      }
    };
    img.src = dataUrl;
  });
}

async function getAvailableModels(apiKey: string): Promise<string[]> {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );
    const data = await res.json();
    return (data?.models || [])
      .map((m: { name?: string }) => (m.name || '').replace('models/', ''))
      .filter(Boolean);
  } catch {
    return [];
  }
}

export default function AiBarberStudio() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const [generatingStyle, setGeneratingStyle] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [selectedStyleName, setSelectedStyleName] = useState<string>('');
  const [genError, setGenError] = useState<string | null>(null);

  const [usedCount, setUsedCount] = useState<number>(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0) {
          setUsedCount(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const updateUsedCount = (newCount: number) => {
    setUsedCount(newCount);
    try {
      localStorage.setItem(STORAGE_KEY, String(newCount));
    } catch {
      // ignore storage errors
    }
  };

  const remainingQuota = Math.max(0, MAX_GEN_LIMIT - usedCount);
  const isQuotaReached = usedCount >= MAX_GEN_LIMIT;

  // 1. เปิดกล้องเว็บแคม
  const startCamera = async () => {
    try {
      setCapturedImage(null);
      setAnalysisData(null);
      setAnalysisError(null);
      setGeneratedImage(null);
      setGenError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 768 }, height: { ideal: 1024 } },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (error) {
      console.error('เปิดกล้องไม่ได้:', error);
      setAnalysisError('ไม่สามารถเปิดกล้องได้ กรุณาอนุญาตสิทธิ์กล้อง หรือเลือกอัปโหลดรูปภาพแทนครับ');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  // 2. ถ่ายรูปจากกล้อง
  const takeSnapshot = async () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const rawDataUrl = canvas.toDataURL('image/jpeg', 0.92);
        stopCamera();
        const hdImage = await resizeImage(rawDataUrl, 768);
        setCapturedImage(hdImage);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    setAnalysisData(null);
    setAnalysisError(null);
    setGeneratedImage(null);
    setGenError(null);

    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const hdImage = await resizeImage(reader.result, 768);
        setCapturedImage(hdImage);
      }
    };
    reader.readAsDataURL(file);
  };

  // 3. วิเคราะห์โครงหน้า & แนะนำ 3 ทรงผมชายเอเชีย
  const analyzeFace = async () => {
    if (!capturedImage) return;
    setAnalyzing(true);
    setAnalysisData(null);
    setAnalysisError(null);
    setGeneratedImage(null);
    setGenError(null);

    try {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      if (!apiKey) {
        setAnalysisError('ไม่พบ API Key สำหรับระบบวิเคราะห์โครงหน้า');
        return;
      }

      const tinyImage = await resizeImage(capturedImage, 256);
      const base64Data = tinyImage.split(',')[1];

      const promptText = `คุณคือช่างตัดผมบาร์เบอร์ผู้เชี่ยวชาญทรงผมชายเอเชีย (ไทย เกาหลี ญี่ปุ่น) ยุคปัจจุบัน
วิเคราะห์โครงหน้าของบุคคลในภาพนี้ แล้วแนะนำ 3 ทรงผมชายเอเชียสมัยใหม่ที่เข้ากับรูปหน้าและความหนาเส้นผมคนเอเชียมากที่สุด (เช่น Two-Block Cut, Korean Comma Hair, Asian Textured Crop, Drop Fade, Soft Side Part, Modern Mullet, Asian Ivy League)

ตอบกลับเป็น JSON เท่านั้น ตามรูปแบบนี้:
{
  "faceShape": "ประเภทโครงหน้า เช่น หน้ารูปไข่ (Oval), หน้ารูปเพชร (Diamond), หน้ากลม (Round), หน้าเหลี่ยม (Square)",
  "faceDescription": "อธิบายจุดเด่นโครงหน้าสั้นๆ 1 ประโยค",
  "recommendations": [
    { "name": "ชื่อทรงผมฮิตในไทย/เอเชีย 1", "englishName": "Korean Two-Block Cut", "reason": "เหตุผลที่เข้ากับโครงหน้าและเส้นผมคนเอเชีย 1 ประโยค" },
    { "name": "ชื่อทรงผมฮิตในไทย/เอเชีย 2", "englishName": "Asian Textured Crop", "reason": "เหตุผลที่เข้ากับโครงหน้าและเส้นผมคนเอเชีย 1 ประโยค" },
    { "name": "ชื่อทรงผมฮิตในไทย/เอเชีย 3", "englishName": "Soft Side Part Fade", "reason": "เหตุผลที่เข้ากับโครงหน้าและเส้นผมคนเอเชีย 1 ประโยค" }
  ]
}`;

      const allModels = await getAvailableModels(apiKey);
      const validTextModels = allModels.filter(
        (n) =>
          (n.includes('gemini-3') || n.includes('gemini-2.5') || n.includes('gemini-2.0')) &&
          !n.includes('image') &&
          !n.includes('tts') &&
          !n.includes('embedding')
      );

      const analysisModels =
        validTextModels.length > 0 ? validTextModels : ['gemini-2.5-flash'];

      let parsedResult: AnalysisData | null = null;
      const errors: string[] = [];

      for (const modelName of analysisModels) {
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

          const genConfig: Record<string, unknown> = {
            response_mime_type: 'application/json',
            maxOutputTokens: 1024,
            temperature: 0.4,
          };

          if (modelName.startsWith('gemini-3')) {
            genConfig.thinkingConfig = { thinkingBudget: 0 };
          }

          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    { inline_data: { mime_type: 'image/jpeg', data: base64Data } },
                    { text: promptText },
                  ],
                },
              ],
              generationConfig: genConfig,
            }),
          });

          const data = await res.json();
          if (!res.ok) {
            errors.push(`[${modelName}] ${data?.error?.message || `HTTP ${res.status}`}`);
            continue;
          }

          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
          const cleanJson = rawText.replace(/```json|```/g, '').trim();
          const parsed: AnalysisData = JSON.parse(cleanJson);

          if (parsed.faceShape && parsed.recommendations) {
            parsedResult = parsed;
            break;
          }
        } catch (err: unknown) {
          errors.push(`[${modelName}] ${err instanceof Error ? err.message : String(err)}`);
        }
      }

      if (!parsedResult) {
        throw new Error(errors.join(' | ') || 'AI ตอบกลับข้อมูลไม่ครบ กรุณากดลองใหม่อีกครั้ง');
      }

      setAnalysisData(parsedResult);
    } catch (error: unknown) {
      console.error('Error analyzing face:', error);
      const errMsg = error instanceof Error ? error.message : JSON.stringify(error);
      setAnalysisError(`เกิดข้อผิดพลาด: ${errMsg}`);
    } finally {
      setAnalyzing(false);
    }
  };

  // 4. สร้างภาพจำลองทรงผมด้วย SeedEdit v3 บน fal.ai (ล็อกใบหน้าและผิวเดิม ไม่เติมหนวดเครา ไม่ทำให้หน้าแก่)
  const generateHairstyleImage = async (style: RecommendedStyle) => {
    if (!capturedImage) return;

    if (usedCount >= MAX_GEN_LIMIT) {
      setGenError(
        `คุณใช้สิทธิ์ทดลองสร้างภาพทรงผมครบ ${MAX_GEN_LIMIT} รูปแล้วครับ หากสนใจตัดทรงที่แนะนำ สามารถกดจองคิวกับช่างได้เลยครับ`
      );
      return;
    }

    setGeneratingStyle(style.name);
    setSelectedStyleName(`${style.name} (${style.englishName})`);
    setGeneratedImage(null);
    setGenError(null);

    try {
      const falKey = process.env.NEXT_PUBLIC_FAL_KEY;
      if (!falKey) {
        setGenError(
          'ไม่พบค่า NEXT_PUBLIC_FAL_KEY กรุณาใส่ API Key จาก fal.ai ใน .env.local และ GitHub Secrets'
        );
        setGeneratingStyle(null);
        return;
      }

      fal.config({
        credentials: falKey,
      });

      // Prompt สั้นกระชับ เน้นเฉพาะทรงผมเอเชีย ไม่ใส่คำต้องห้ามที่ทำให้เติมหนวดเคราหรือเปลี่ยนอายุใบหน้า
      const prompt = `Change only the hairstyle on top of the head to a modern Korean and Thai barbershop ${style.englishName} with natural straight-to-softly-textured Asian dark hair and a clean neat side taper. Keep the exact same young Asian face, smooth skin texture, age, facial features, clean jawline, expression, clothing, and background completely unchanged.`;

      const result = await fal.subscribe('fal-ai/bytedance/seededit/v3/edit-image', {
        input: {
          prompt: prompt,
          image_url: capturedImage,
          guidance_scale: 0.5,
        },
      });

      const outUrl =
        (result.data as { image?: { url?: string }; images?: { url?: string }[] })?.image?.url ||
        (result.data as { images?: { url?: string }[] })?.images?.[0]?.url;

      if (!outUrl) {
        throw new Error('ไม่ได้รับรูปภาพจาก fal.ai');
      }

      updateUsedCount(usedCount + 1);

      try {
        const imgRes = await fetch(outUrl);
        const blob = await imgRes.blob();
        const reader = new FileReader();
        reader.onloadend = () => {
          setGeneratedImage(typeof reader.result === 'string' ? reader.result : outUrl);
          setGeneratingStyle(null);
        };
        reader.readAsDataURL(blob);
      } catch {
        setGeneratedImage(outUrl);
        setGeneratingStyle(null);
      }
    } catch (error: unknown) {
      console.error('Error generating hairstyle image:', error);
      const errMsg = error instanceof Error ? error.message : JSON.stringify(error);
      setGenError(`เกิดข้อผิดพลาด: ${errMsg}`);
      setGeneratingStyle(null);
    }
  };

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col gap-6 sm:gap-8 text-left">
      {/* แถบแจ้งเงื่อนไขโควตา */}
      <div className="rounded-2xl border border-[#E6C9A2]/30 bg-[#EFE3D3] text-[#1E1712] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
        <div className="flex items-start sm:items-center gap-3">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#1E1712] text-[#E6C9A2] text-xs font-bold shrink-0 mt-0.5 sm:mt-0">
            i
          </span>
          <p className="text-xs sm:text-sm leading-relaxed">
            <span className="font-bold">เงื่อนไขบริการ AI ลองทรง:</span>{' '}
            วิเคราะห์โครงหน้าได้ไม่จำกัด และจำกัดสิทธิ์สร้างภาพจำลองทรงผม{' '}
            <span className="underline font-bold">สูงสุดท่านละ {MAX_GEN_LIMIT} รูป</span>
          </p>
        </div>
        <span
          className={`self-start sm:self-center shrink-0 px-3.5 py-1 rounded-full text-xs font-bold border ${
            isQuotaReached
              ? 'bg-red-900 text-red-100 border-red-700'
              : 'bg-[#1E1712] border-[#1E1712] text-[#E6C9A2]'
          }`}
        >
          {isQuotaReached
            ? `ใช้สิทธิ์ครบ ${MAX_GEN_LIMIT}/${MAX_GEN_LIMIT} รูปแล้ว`
            : `สิทธิ์คงเหลือ ${remainingQuota}/${MAX_GEN_LIMIT} รูป`}
        </span>
      </div>

      {/* สเต็ปที่ 1: ถ่ายรูป / อัปโหลดใบหน้า */}
      <section className="rounded-[24px] border border-[#E6C9A2]/20 bg-[#211A16]/90 backdrop-blur-md p-5 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between gap-3 mb-6">
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E6C9A2]">
              STEP 01 · FACE CAPTURE
            </span>
            <h2 className="text-lg sm:text-2xl font-bold text-[#F7F1E8] mt-1">
              1. ถ่ายรูปหรืออัปโหลดใบหน้าตรง
            </h2>
          </div>
          {capturedImage && (
            <button
              onClick={() => {
                setCapturedImage(null);
                setAnalysisData(null);
                setAnalysisError(null);
                setGeneratedImage(null);
                setGenError(null);
              }}
              className="text-xs sm:text-sm text-[#E6C9A2] underline hover:opacity-80 shrink-0 cursor-pointer"
            >
              เปลี่ยนรูปใหม่
            </button>
          )}
        </div>

        {!capturedImage ? (
          <div className="flex flex-col items-center gap-5">
            <div className="relative w-full max-w-sm aspect-[3/4] bg-[#140F0C] rounded-2xl overflow-hidden border-2 border-[#E6C9A2]/35 flex items-center justify-center shadow-inner">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className={`w-full h-full object-cover scale-x-[-1] ${cameraActive ? 'block' : 'hidden'}`}
              />

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between p-4">
                <div className="w-full border-b border-dashed border-[#E6C9A2]/60 pb-2 text-center">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#1A1512]/85 text-[11px] font-medium text-[#E6C9A2] border border-[#E6C9A2]/40">
                    ↑ เว้นช่องว่างด้านบนไว้สำหรับทรงผม
                  </span>
                </div>

                <div className="relative w-44 h-60 sm:w-48 sm:h-64 rounded-[999px] border-2 border-dashed border-[#E6C9A2]/85 flex flex-col items-center justify-center shadow-[0_0_0_9999px_rgba(20,15,12,0.42)]">
                  <div className="w-full border-t border-dotted border-[#E6C9A2]/40 absolute top-[42%]" />
                  {!cameraActive && (
                    <p className="text-xs text-center text-[#F7F1E8]/85 px-4 leading-relaxed">
                      วางใบหน้าตรงให้อยู่ในกรอบวงรีนี้
                    </p>
                  )}
                </div>

                <div className="w-64 h-8 border-t-2 border-dashed border-[#E6C9A2]/50 rounded-t-[100px] flex items-end justify-center">
                  <span className="text-[11px] text-[#E6C9A2]/85 bg-[#1A1512]/85 px-2.5 py-0.5 rounded-full">
                    ให้เห็นถึงระดับช่วงไหล่
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#EFE3D3]/65 text-center max-w-md leading-relaxed">
              แนะนำให้หันหน้าตรงในที่แสงสว่างสม่ำเสมอ และเว้นพื้นที่ว่างเหนือศีรษะตามเส้นประ เพื่อให้ AI จำลองทรงผมได้เนียนที่สุด
            </p>

            <div className="flex flex-wrap justify-center gap-3 w-full sm:w-auto">
              {!cameraActive ? (
                <button
                  onClick={startCamera}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#E6C9A2] via-[#D8B586] to-[#C69C67] text-[#1A1410] font-bold text-xs sm:text-sm shadow-md active:scale-[0.98] transition cursor-pointer"
                >
                  เปิดกล้องถ่ายรูป
                </button>
              ) : (
                <button
                  onClick={takeSnapshot}
                  className="px-7 py-3 rounded-full bg-[#EFE3D3] text-[#1A1512] font-bold text-xs sm:text-sm hover:bg-[#E6C9A2] transition cursor-pointer"
                >
                  กดชัตเตอร์ถ่ายรูป
                </button>
              )}

              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-3 rounded-full border border-[#E6C9A2]/40 text-[#EFE3D3] hover:border-[#E6C9A2] hover:text-[#E6C9A2] text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                อัปโหลดรูปภาพ
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row items-center gap-6">
            <img
              src={capturedImage}
              alt="รูปใบหน้าลูกค้า"
              className="w-52 sm:w-56 aspect-[3/4] object-cover object-top rounded-2xl border-2 border-[#E6C9A2] shadow-lg shrink-0"
            />
            <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-4">
              <p className="text-xs sm:text-base text-[#EFE3D3]/80 leading-relaxed">
                บันทึกรูปใบหน้าเรียบร้อยแล้ว กดปุ่มด้านล่างเพื่อให้ AI วิเคราะห์สัดส่วนโครงหน้าและคัดเลือกทรงผมสไตล์เอเชียที่เข้ากับคุณที่สุด
              </p>
              <button
                onClick={analyzeFace}
                disabled={analyzing}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E6C9A2] via-[#D8B586] to-[#C69C67] text-[#1A1410] font-bold text-xs sm:text-sm shadow-md disabled:opacity-50 cursor-pointer"
              >
                {analyzing ? 'กำลังวิเคราะห์โครงหน้า...' : 'วิเคราะห์โครงหน้าเลย →'}
              </button>

              {analysisError && (
                <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs sm:text-sm w-full break-words">
                  {analysisError}
                </div>
              )}
            </div>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </section>

      {/* สเต็ปที่ 2: ผลการวิเคราะห์โครงหน้า + การ์ดทรงผมที่แนะนำ */}
      {analysisData && (
        <section className="rounded-[24px] border border-[#E6C9A2]/25 bg-[#211A16]/90 backdrop-blur-md p-5 sm:p-8 flex flex-col gap-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E6C9A2]">
                STEP 02 · FACE SHAPE &amp; RECOMMENDED STYLES
              </span>
              <h2 className="mt-1.5 text-xl sm:text-3xl font-bold text-[#F7F1E8]">
                โครงหน้าของคุณคือ:{' '}
                <span className="text-[#E6C9A2]">{analysisData.faceShape}</span>
              </h2>
              <p className="text-xs sm:text-base text-[#EFE3D3]/75 mt-2 leading-relaxed">
                {analysisData.faceDescription}
              </p>
            </div>
          </div>

          {isQuotaReached && (
            <div className="p-4 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span>
                คุณใช้สิทธิ์สร้างภาพจำลองครบ {MAX_GEN_LIMIT} รูปต่อท่านเรียบร้อยแล้ว หากต้องการตัดทรงที่แนะนำสามารถจองคิวกับช่างได้เลยครับ
              </span>
              <Link
                href="/book"
                className="shrink-0 px-5 py-2 rounded-full bg-[#EFE3D3] text-[#1A1512] text-xs font-bold hover:bg-[#E6C9A2] transition text-center"
              >
                จองคิวตัดผม →
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analysisData.recommendations?.map((style, idx) => {
              const isGeneratingThis = generatingStyle === style.name;
              const isButtonDisabled = generatingStyle !== null || isQuotaReached;

              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#E6C9A2]/20 bg-[#261E19] p-5 flex flex-col justify-between gap-4 shadow-md"
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#E6C9A2]">
                      ทรงแนะนำที่ 0{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-[#F7F1E8] mt-1">
                      {style.name}
                    </h3>
                    <p className="text-xs text-[#E6C9A2]/80 mb-2">
                      {style.englishName}
                    </p>
                    <p className="text-xs sm:text-sm text-[#EFE3D3]/70 leading-relaxed">
                      {style.reason}
                    </p>
                  </div>

                  <button
                    onClick={() => generateHairstyleImage(style)}
                    disabled={isButtonDisabled}
                    className="w-full py-2.5 px-4 rounded-full bg-[#EFE3D3] hover:bg-[#E6C9A2] text-[#1A1512] font-bold text-xs sm:text-sm transition disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shadow"
                  >
                    {isGeneratingThis
                      ? 'กำลังสร้างภาพ...'
                      : isQuotaReached
                        ? 'ใช้สิทธิ์ครบ 2 รูปแล้ว'
                        : 'ลองทรงนี้ (Generate)'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* สเต็ปที่ 3: แสดงภาพผลลัพธ์ */}
      {(generatingStyle || generatedImage || genError) && (
        <section className="rounded-[24px] border border-[#E6C9A2]/40 bg-[#1E1713] p-5 sm:p-8 flex flex-col items-center text-center gap-6 shadow-2xl">
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E6C9A2]">
              AI HAIRSTYLE PREVIEW
            </span>
            <h2 className="text-lg sm:text-2xl font-bold text-[#F7F1E8] mt-1">
              ภาพจำลองทรง:{' '}
              <span className="text-[#E6C9A2]">{selectedStyleName}</span>
            </h2>
          </div>

          {generatingStyle ? (
            <div className="py-12 flex flex-col items-center gap-3">
              <div className="w-10 h-10 border-4 border-[#E6C9A2] border-t-transparent rounded-full animate-spin" />
              <p className="text-xs sm:text-sm text-[#E6C9A2]">
                กำลังจำลองทรง {generatingStyle} บนใบหน้าเดิมของคุณ รอสักครู่ครับ...
              </p>
            </div>
          ) : genError ? (
            <div className="p-4 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs sm:text-sm max-w-lg">
              <p className="font-semibold mb-1">ไม่สามารถสร้างภาพได้:</p>
              <p className="break-words">{genError}</p>
            </div>
          ) : (
            generatedImage && (
              <div className="flex flex-col items-center gap-6 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl w-full">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs text-[#EFE3D3]/65">รูปต้นฉบับ</span>
                    <img
                      src={capturedImage!}
                      alt="Original"
                      className="w-full aspect-[3/4] object-cover object-top rounded-2xl border border-[#E6C9A2]/20"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs text-[#E6C9A2] font-semibold">
                      ทรงใหม่ที่จำลอง
                    </span>
                    <img
                      src={generatedImage}
                      alt={selectedStyleName}
                      className="w-full aspect-[3/4] object-cover object-top rounded-2xl border-2 border-[#E6C9A2] shadow-xl"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={generatedImage}
                    download={`veera-barber-${selectedStyleName}.jpg`}
                    className="px-6 py-3 rounded-full border border-[#E6C9A2]/40 text-[#EFE3D3] hover:border-[#E6C9A2] hover:text-[#E6C9A2] text-xs sm:text-sm font-semibold transition"
                  >
                    บันทึกรูปภาพนี้
                  </a>
                  <Link
                    href="/book"
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-[#E6C9A2] via-[#D8B586] to-[#C69C67] text-[#1A1410] text-xs sm:text-sm font-bold shadow-md"
                  >
                    ถูกใจทรงนี้ · จองคิวตัดเลย →
                  </Link>
                </div>
              </div>
            )
          )}
        </section>
      )}
    </div>
  );
}