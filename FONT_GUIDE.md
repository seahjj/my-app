# 🔤 폰트 설정 가이드

## 폰트 설정 방법

폰트를 설정하는 방법은 두 가지가 있습니다:
1. **Google Fonts 사용** (인터넷 연결 필요, 간단)
2. **로컬 폰트 파일 사용** (오프라인 가능, 더 많은 제어)

---

## 방법 1: Google Fonts 사용 (권장)

### 단계

1. **`src/app/layout.tsx` 파일 열기**

2. **원하는 Google Fonts 가져오기**

   예를 들어, 영문에는 **Inter**, 국문에는 **Pretendard**를 사용하려면:

   ```typescript
   import { Inter, Noto_Sans_KR } from "next/font/google";
   // 또는
   import { Inter } from "next/font/google";
   import localFont from "next/font/local"; // 로컬 폰트용
   ```

3. **폰트 설정**

   ```typescript
   const inter = Inter({
     variable: "--font-en", // 영문 폰트 변수명
     subsets: ["latin"],
     weight: ["400", "500", "600", "700"],
     display: "swap",
   });

   const notoSansKR = Noto_Sans_KR({
     variable: "--font-kr", // 국문 폰트 변수명
     subsets: ["latin"],
     weight: ["400", "500", "700"],
     display: "swap",
   });
   ```

4. **body 태그에 적용**

   ```typescript
   <body className={`${inter.variable} ${notoSansKR.variable} antialiased`}>
   ```

5. **`globals.css`에서 사용**

   ```css
   body {
     font-family: var(--font-kr), var(--font-en), sans-serif;
   }
   ```

   또는 영문과 국문을 분리하려면:

   ```css
   body {
     font-family: var(--font-en), var(--font-kr), sans-serif;
   }

   /* 국문 전용 클래스 */
   .korean {
     font-family: var(--font-kr), sans-serif;
   }

   /* 영문 전용 클래스 */
   .english {
     font-family: var(--font-en), sans-serif;
   }
   ```

---

## 방법 2: 로컬 폰트 파일 사용

### 단계

1. **폰트 파일 준비**
   - `public/fonts/` 폴더에 폰트 파일 넣기
   - 지원 형식: `.woff2`, `.woff`, `.ttf`, `.otf`
   - 예: `PretendardVariable.woff2`, `Inter-Regular.woff2`

2. **`globals.css`에 `@font-face` 추가**

   ```css
   /* 영문 폰트 */
   @font-face {
     font-family: "MyEnglishFont";
     src: url("/fonts/Inter-Regular.woff2") format("woff2");
     font-weight: 400;
     font-style: normal;
     font-display: swap;
   }

   @font-face {
     font-family: "MyEnglishFont";
     src: url("/fonts/Inter-Bold.woff2") format("woff2");
     font-weight: 700;
     font-style: normal;
     font-display: swap;
   }

   /* 국문 폰트 */
   @font-face {
     font-family: "MyKoreanFont";
     src: url("/fonts/PretendardVariable.woff2") format("woff2");
     font-weight: 100 900; /* 가변 폰트인 경우 */
     font-style: normal;
     font-display: swap;
   }
   ```

3. **CSS 변수로 등록 (선택사항)**

   ```css
   :root {
     --font-en: "MyEnglishFont", sans-serif;
     --font-kr: "MyKoreanFont", sans-serif;
   }
   ```

4. **`globals.css`의 body에서 사용**

   ```css
   body {
     font-family: var(--font-kr), var(--font-en), sans-serif;
   }
   ```

---

## 방법 3: 로컬 폰트를 Next.js Font로 사용 (권장)

### 단계

1. **폰트 파일 준비**
   - `public/fonts/` 또는 `src/fonts/` 폴더에 폰트 파일 넣기

2. **`layout.tsx`에서 `localFont` 사용**

   ```typescript
   import localFont from "next/font/local";

   const myEnglishFont = localFont({
     src: [
       {
         path: "../fonts/Inter-Regular.woff2",
         weight: "400",
         style: "normal",
       },
       {
         path: "../fonts/Inter-Bold.woff2",
         weight: "700",
         style: "normal",
       },
     ],
     variable: "--font-en",
     display: "swap",
   });

   const myKoreanFont = localFont({
     src: "../fonts/PretendardVariable.woff2",
     variable: "--font-kr",
     display: "swap",
   });
   ```

3. **body에 적용**

   ```typescript
   <body className={`${myEnglishFont.variable} ${myKoreanFont.variable} antialiased`}>
   ```

4. **`globals.css`에서 사용**

   ```css
   body {
     font-family: var(--font-kr), var(--font-en), sans-serif;
   }
   ```

---

## 실제 적용 예시

### 예시 1: Pretendard (국문) + Inter (영문)

**`layout.tsx`:**
```typescript
import localFont from "next/font/local";
import { Inter } from "next/font/google";

const pretendard = localFont({
  src: "../public/fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className={`${pretendard.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

**`globals.css`:**
```css
body {
  font-family: var(--font-pretendard), var(--font-inter), sans-serif;
}
```

### 예시 2: Noto Sans KR (국문) + Geist Sans (영문)

**`layout.tsx`:**
```typescript
import { Noto_Sans_KR, Geist_Sans } from "next/font/google";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const geistSans = Geist_Sans({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className={`${notoSansKR.variable} ${geistSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

**`globals.css`:**
```css
body {
  font-family: var(--font-noto-kr), var(--font-geist), sans-serif;
}
```

---

## 영문/국문 분리 사용

특정 요소에만 영문 또는 국문 폰트를 적용하려면:

**`globals.css`:**
```css
/* 기본 (국문 우선) */
body {
  font-family: var(--font-kr), var(--font-en), sans-serif;
}

/* 영문 전용 클래스 */
.en {
  font-family: var(--font-en), sans-serif;
}

/* 국문 전용 클래스 */
.kr {
  font-family: var(--font-kr), sans-serif;
}
```

**사용 예시:**
```tsx
<div className="en">English Text</div>
<div className="kr">한글 텍스트</div>
```

---

## 자주 사용하는 폰트 조합

### 국문 폰트
- **Pretendard**: 모던하고 깔끔한 폰트 (가변 폰트)
- **Noto Sans KR**: Google Fonts, 읽기 쉬움
- **Nanum Gothic**: 네이버 폰트, 무료
- **Spoqa Han Sans**: 스포카, 깔끔함

### 영문 폰트
- **Inter**: Google Fonts, 모던하고 가독성 좋음
- **Geist Sans**: Vercel 폰트, 미니멀
- **Roboto**: Google Fonts, 친숙함
- **Poppins**: Google Fonts, 둥글고 부드러움

---

## 팁

1. **폰트 파일 크기**: `.woff2` 형식이 가장 작고 효율적입니다
2. **폰트 로딩**: `font-display: swap`을 사용하면 텍스트가 즉시 표시됩니다
3. **가변 폰트**: 하나의 파일로 여러 weight를 지원합니다 (예: Pretendard Variable)
4. **성능**: 필요한 weight만 로드하세요 (예: 400, 700만 사용)

