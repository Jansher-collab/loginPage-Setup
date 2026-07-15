

"use client";

import { useState } from "react";
import "./login.css";

export default function LoginPage() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [tab, setTab] = useState<"user" | "dealer">("user");

  const isArabic = lang === "ar";

  return (
    <>
      <div
        className="topbar"
        dir={isArabic ? "rtl" : "ltr"}
      >
        <div className="logo">
          <span className="mark">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M3 9l1.5-5h15L21 9" />
              <path d="M4 9h16v11H4z" />
              <path d="M9 20v-6h6v6" />
            </svg>
          </span>

          SOOQ<span>NA</span>
        </div>

       <div className="lang">
   <button
  onClick={() => {
    console.log("EN clicked");
    setLang("en");
  }}
  aria-pressed={!isArabic}
>
  EN
</button>

  <button
    onClick={() => {
      console.log("AR clicked");
      setLang("ar");
    }}
    aria-pressed={isArabic}
  >
    عربي
  </button>
</div>
      </div>

      <div
        className="stage"
        dir={isArabic ? "rtl" : "ltr"}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 420,
          }}
        >
          <div className="switcher">
            <button
              onClick={() => setTab("user")}
              aria-pressed={tab === "user"}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0116 0" />
              </svg>

              <span>
                {isArabic
                  ? "حساب شخصي"
                  : "Personal"}
              </span>
            </button>

            <button
              onClick={() => setTab("dealer")}
              aria-pressed={tab === "dealer"}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path d="M3 21V8l9-5 9 5v13" />
                <path d="M9 21v-6h6v6" />
              </svg>

              <span>
                {isArabic
                  ? "حساب شركة / معرض"
                  : "Business / Dealer"}
              </span>
            </button>
          </div>

                    {tab === "user" && (
            <div className="panel">
              <h1>
                {isArabic
                  ? "تسجيل الدخول"
                  : "Sign in"}
              </h1>

              <p className="sub">
                {isArabic
                  ? "تصفّح وانشر إعلانك خلال ثوانٍ."
                  : "Browse and post in a couple of taps."}
              </p>

              <div className="field">
                <label>
                  {isArabic
                    ? "رقم الهاتف"
                    : "Phone number"}
                </label>

                <div className="phone-row">
                  <select
                    className="cc"
                    aria-label="Country code"
                  >
                    <option>🇮🇶 +964</option>
                    <option>🇯🇴 +962</option>
                    <option>🇦🇪 +971</option>
                  </select>

                  <input
                    type="tel"
                    placeholder={
                      isArabic
                        ? "٧٧٠ ١٢٣ ٤٥٦٧"
                        : "770 123 4567"
                    }
                  />
                </div>

                <p className="hint">
                  {isArabic
                    ? "سنرسل لك رمزاً مكوناً من ٤ أرقام عبر الرسائل."
                    : "We'll text you a 4-digit code."}
                </p>
              </div>

              <button className="primary">
                <span>
                  {isArabic
                    ? "إرسال الرمز"
                    : "Send code"}
                </span>

                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  style={{
                    transform: isArabic
                      ? "scaleX(-1)"
                      : "scaleX(1)",
                  }}
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>

              <div className="divider">
                <span>
                  {isArabic
                    ? "أو أدخل الرمز"
                    : "or enter code"}
                </span>
              </div>

              <div className="field">
                <label>
                  {isArabic
                    ? "الرمز المكون من ٤ أرقام"
                    : "4-digit code"}
                </label>

               <div className="otp-row">
  {[0, 1, 2, 3].map((_, i) => (
    <input
      key={i}
      type="text"
      maxLength={1}
      onInput={(e) => {
        const next =
          e.currentTarget.nextElementSibling as HTMLInputElement | null;

        if (e.currentTarget.value && next) {
          next.focus();
        }
      }}
    />
  ))}
</div>
              </div>

              <button
                className="primary"
                style={{
                  background: "#0F2E28",
                }}
              >
                <span>
                  {isArabic
                    ? "متابعة"
                    : "Continue"}
                </span>
              </button>

              <p
                className="altlink"
                style={{
                  marginTop: 18,
                }}
              >
                {isArabic
                  ? "ليس لديك حساب؟ "
                  : "Don't have an account? "}

                <a href="#">
                  {isArabic
                    ? "إنشاء حساب"
                    : "Sign up"}
                </a>
              </p>
            </div>
          )}
                    {tab === "dealer" && (
            <div className="panel">
              <h1>
                {isArabic
                  ? "سجّل معرضك"
                  : "Register your dealership"}
              </h1>

              <p className="sub">
                {isArabic
                  ? "مجاني خلال فترة الإطلاق. يتم التحقق خلال ٢٤ ساعة."
                  : "Free while we launch. Verified within 24 hours."}
              </p>

              <div className="badge-note">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M12 2l8 4v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>

                <span>
                  {isArabic
                    ? "يتحقق فريقنا من الإجازة التجارية قبل السماح بالنشر. هذا يمنح المشترين الثقة في الإعلانات الموثقة."
                    : "Our team checks every trade licence before you can post. This keeps buyers confident in verified listings."}
                </span>
              </div>

              <div className="field">
                <label>
                  {isArabic
                    ? "اسم المعرض"
                    : "Company name"}
                </label>

                <input
                  type="text"
                  placeholder={
                    isArabic
                      ? "مثال: معرض الرشيد"
                      : "e.g. Al-Rasheed Motors"
                  }
                />
              </div>

              <div className="grid2">
                <div className="field">
                  <label>
                    {isArabic
                      ? "رقم الإجازة التجارية"
                      : "Trade licence no."}
                  </label>

                  <input
                    type="text"
                    placeholder={
                      isArabic
                        ? "مثال: TL-88213"
                        : "e.g. TL-88213"
                    }
                  />
                </div>

                <div className="field">
                  <label>
                    {isArabic
                      ? "المدينة"
                      : "City"}
                  </label>

                  <input
                    type="text"
                    placeholder={
                      isArabic
                        ? "بغداد"
                        : "Baghdad"
                    }
                  />
                </div>
              </div>

              <div className="field">
                <label>
                  {isArabic
                    ? "اسم المسؤول"
                    : "Contact person"}
                </label>

                <input
                  type="text"
                  placeholder={
                    isArabic
                      ? "الاسم الكامل"
                      : "Full name"
                  }
                />
              </div>

              <div className="field">
                <label>
                  {isArabic
                    ? "هاتف العمل"
                    : "Business phone"}
                </label>

                <div className="phone-row">
                  <select
                    className="cc"
                    aria-label="Country code"
                  >
                    <option>🇮🇶 +964</option>
                    <option>🇯🇴 +962</option>
                    <option>🇦🇪 +971</option>
                  </select>

                  <input
                    type="tel"
                    placeholder={
                      isArabic
                        ? "٧٧٠ ١٢٣ ٤٥٦٧"
                        : "770 123 4567"
                    }
                  />
                </div>
              </div>

              <button className="primary">
                <span>
                  {isArabic
                    ? "إرسال للتحقق"
                    : "Submit for verification"}
                </span>
              </button>

              <p
                className="altlink"
                style={{ marginTop: 18 }}
              >
                {isArabic
                  ? "لديك حساب بالفعل؟ "
                  : "Already registered? "}

                <a href="#">
                  {isArabic
                    ? "تسجيل الدخول"
                    : "Sign in"}
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}