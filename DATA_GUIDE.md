# 📝 데이터 관리 가이드

## 1. 이미지 파일 넣는 곳

### 위치: `my-app/public/images/` 폴더

이미지 파일을 이 폴더에 넣으세요.

```
my-app/
  public/
    images/          ← 여기에 이미지 넣기!
      box-1.jpg
      box-2.jpg
      my-project.jpg
      project-1-1.jpg
      project-1-2.jpg
```

**중요**: 이미지 파일명은 영문, 숫자, 하이픈(`-`)만 사용하는 것을 권장합니다.

---

## 2. 비디오 파일 (Mux 사용)

### Mux란?

Mux는 비디오 스트리밍 플랫폼으로, 비디오를 업로드하면 자동으로 최적화된 스트림을 제공합니다.

### Mux 사용 방법

1. **Mux 계정 생성 및 비디오 업로드**
   - [Mux 공식 사이트](https://www.mux.com/)에서 계정 생성
   - 비디오를 업로드하면 `playback ID`를 받게 됩니다

2. **Playback ID 확인**
   - Mux 대시보드에서 업로드한 비디오의 `playback ID`를 복사하세요
   - 예: `abc123xyz456`

3. **데이터에 추가**
   - `src/data/projects.ts` 파일에서 `media` 배열에 비디오 추가:
   ```typescript
   media: [
     { type: "image", src: "/images/project-1.jpg" },
     { type: "video", muxPlaybackId: "abc123xyz456" }, // Mux playback ID
     { type: "image", src: "/images/project-2.jpg" },
   ]
   ```

---

## 3. 글 작성하는 곳

### 위치: `my-app/src/data/projects.ts` 파일

이 파일에서 모든 프로젝트 정보를 관리합니다.

---

## 4. 새 프로젝트 추가하기

`src/data/projects.ts` 파일의 `projects` 배열에 새 객체를 추가하세요:

```typescript
{
  slug: "my-new-project",           // 고유 식별자 (영문, 하이픈 사용)
  title: "나의 새 프로젝트",          // 제목
  description: "이 프로젝트는...",   // 설명글
  year: 2024,                        // 제작년도
  thumbnail: "/images/my-project.jpg",  // 썸네일 이미지 경로
  media: [                           // 이미지와 비디오를 순서대로 배열
    { type: "image", src: "/images/my-project-1.jpg" },
    { type: "video", muxPlaybackId: "your-mux-playback-id" }, // Mux 비디오
    { type: "image", src: "/images/my-project-2.jpg" },
    { type: "image", src: "/images/my-project-3.jpg" },
  ]
}
```

### 예시: 완전한 새 프로젝트 추가 (이미지 + 비디오 혼합)

```typescript
export const projects: Project[] = [
  // ... 기존 프로젝트들 ...
  
  {
    slug: "branding-project",
    title: "브랜딩 프로젝트",
    description: "2024년에 진행한 브랜드 아이덴티티 디자인 프로젝트입니다. 미니멀한 디자인과 강렬한 컬러를 결합했습니다.",
    year: 2024,
    thumbnail: "/images/branding-thumb.jpg",
    media: [
      { type: "image", src: "/images/branding-1.jpg" },
      { type: "image", src: "/images/branding-2.jpg" },
      { type: "video", muxPlaybackId: "abc123xyz456" }, // Mux 비디오
      { type: "image", src: "/images/branding-3.jpg" },
    ]
  },
];
```

---

## 5. 기존 프로젝트 수정하기

`src/data/projects.ts` 파일에서 해당 프로젝트 객체를 찾아 수정하세요:

```typescript
{
  slug: "item-1",  // slug는 변경하지 않는 것을 권장
  title: "수정된 제목",
  description: "수정된 설명글",
  year: 2025,  // 년도 변경
  thumbnail: "/images/new-thumb.jpg",  // 썸네일 변경
  media: [
    { type: "image", src: "/images/new-image.jpg" },
    { type: "video", muxPlaybackId: "new-playback-id" }, // 비디오 추가
  ]
}
```

---

## 6. 프로젝트 삭제하기

`src/data/projects.ts` 파일에서 해당 프로젝트 객체를 삭제하세요.

---

## 7. 필드 설명

| 필드 | 필수 여부 | 설명 | 예시 |
|------|----------|------|------|
| `slug` | ✅ 필수 | 고유 식별자 (영문, 하이픈 사용) | `"my-project"` |
| `title` | ✅ 필수 | 프로젝트 제목 | `"나의 프로젝트"` |
| `description` | ✅ 필수 | 프로젝트 설명글 | `"이 프로젝트는..."` |
| `year` | ✅ 필수 | 제작년도 | `2024` |
| `thumbnail` | ✅ 필수 | 썸네일 이미지 경로 | `"/images/thumb.jpg"` |
| `media` | ✅ 필수 | 미디어 배열 (이미지/비디오 혼합 가능) | 아래 참고 |

### `media` 배열 구조

`media` 배열에는 이미지와 비디오를 순서대로 넣을 수 있습니다:

```typescript
media: [
  { type: "image", src: "/images/img1.jpg" },           // 이미지
  { type: "video", muxPlaybackId: "abc123xyz456" },      // Mux 비디오
  { type: "image", src: "/images/img2.jpg" },           // 이미지
]
```

---

## 8. 경로 규칙

- 모든 이미지 경로는 `/`로 시작합니다
- `public` 폴더가 루트이므로 `/images/파일명.jpg` 형식으로 작성합니다
- 예: `public/images/test.jpg` → 경로는 `"/images/test.jpg"`
- Mux 비디오는 `playback ID`만 사용합니다 (경로가 아님)

---

## 9. 작업 순서

1. **이미지 준비**: 이미지 파일을 `public/images/` 폴더에 넣기
2. **비디오 업로드 (선택)**: Mux에 비디오 업로드하고 playback ID 받기
3. **데이터 작성**: `src/data/projects.ts` 파일 열기
4. **프로젝트 추가/수정**: 배열에 객체 추가 또는 수정
5. **저장**: 파일 저장
6. **확인**: 브라우저에서 확인 (개발 서버가 자동으로 새로고침됨)

---

## 10. 팁

- **이미지와 비디오 순서**: `media` 배열에 넣은 순서대로 표시됩니다
- **이미지와 비디오 혼합**: 이미지와 비디오를 자유롭게 섞어서 사용할 수 있습니다
  ```typescript
  media: [
    { type: "image", src: "/images/1.jpg" },
    { type: "video", muxPlaybackId: "video1" },
    { type: "image", src: "/images/2.jpg" },
    { type: "video", muxPlaybackId: "video2" },
  ]
  ```
- **Mux 최적화**: Mux를 사용하면 비디오가 자동으로 최적화되어 모든 기기에서 빠르게 재생됩니다
- `slug`는 URL에 사용되므로 영문, 숫자, 하이픈만 사용하는 것을 권장합니다
- 프로젝트 순서는 배열 순서와 같습니다 (위에 있는 것이 먼저 표시됨)

