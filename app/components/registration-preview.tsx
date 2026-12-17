"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export function RegistrationPreview() {
  const [preview, setPreview] = useState(false);

  return (
    <div className="form-card">
      <div className="form-card__head">
        <div>
          <span>APPLICATION PREVIEW</span>
          <h3>ลงทะเบียนเข้าร่วมค่าย</h3>
        </div>
        <b>✳</b>
      </div>
      {preview ? (
        <div className="form-preview" role="status">
          <span>
            <Check size={31} />
          </span>
          <h4>นี่คือตัวอย่างหน้าสรุป</h4>
          <p>
            ข้อมูลยังไม่ถูกส่งหรือบันทึก กรุณากลับมาสมัครในช่วงเปิดรับสมัครจริง
            3–24 มกราคม 2570
          </p>
          <button
            className="button button--dark"
            type="button"
            onClick={() => setPreview(false)}
          >
            กลับไปดูฟอร์ม
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPreview(true);
          }}
        >
          <div className="form-row">
            <label>
              ชื่อ–นามสกุล
              <input
                required
                autoComplete="name"
                placeholder="ชื่อและนามสกุลของคุณ"
              />
            </label>
            <label>
              ชื่อเล่น
              <input required placeholder="ชื่อที่อยากให้เราเรียก" />
            </label>
          </div>
          <div className="form-row">
            <label>
              โรงเรียน
              <input required placeholder="ชื่อโรงเรียน" />
            </label>
            <label>
              ระดับชั้น
              <input required placeholder="เช่น ม.5" />
            </label>
          </div>
          <div className="form-row">
            <label>
              อีเมล
              <input
                required
                type="email"
                autoComplete="email"
                placeholder="your@email.com"
              />
            </label>
            <label>
              เบอร์โทรศัพท์
              <input
                required
                type="tel"
                autoComplete="tel"
                placeholder="0XX-XXX-XXXX"
              />
            </label>
          </div>
          <label>
            อะไรทำให้อยากมาค่ายนี้?
            <textarea
              required
              rows={3}
              placeholder="เล่าให้เราฟังสั้น ๆ ว่าอยากลองค้นหาอะไร..."
            />
          </label>
          <p className="form-disclaimer">
            แบบฟอร์มนี้เป็นตัวอย่างเพื่อดูดีไซน์เท่านั้น
            ข้อมูลที่กรอกจะไม่ถูกส่งหรือจัดเก็บ
          </p>
          <button type="submit" className="button button--dark form-submit">
            ดูตัวอย่างหน้าสรุป
          </button>
        </form>
      )}
    </div>
  );
}
