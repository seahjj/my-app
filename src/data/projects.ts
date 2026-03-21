export type MediaItem = 
  | { type: "image"; src: string } // 이미지
  | { type: "video"; muxPlaybackId: string }; // Mux 비디오 (playback ID)

export type Project = {
  slug: string; // 고유 식별자 (영문, 하이픈 사용 가능)
  title: string; // 제목
  description: string; // 설명글
  year: string; // 제작년도
  thumbnail: string; // 그리드에 표시할 썸네일 이미지 경로
  media: MediaItem[]; // 이미지와 비디오를 순서대로 배열 (images + videos 통합)
};

export const projects: Project[] = [
  {
    slug: "KDH",
    title: "saja boys album redesign",
    description: "그래픽 토론장 @_bakadashi 에서 첫 프로젝트를 진행했습니다.\n『 케이팝데몬헌터스』'Saja Boys' 의 로고를 디자인했습니다. 사자의 송곳니를 강조한 타이포 디자인에 어울리는 모션을 제작했습니다.",
    year: "baka",
    thumbnail: "/images/KDH.jpg",
    media: [
      { type: "image", src: "/images/KDH.jpg" },
      // 실사용 시: Mux 대시보드에서 발급받은 playback ID 입력
      { type: "video", muxPlaybackId: "nGAWCWHFX5eSohZHLJc4TI9xQSRrFC02bEyxetXYhee4" },
      // { type: "video", muxPlaybackId: "여기에_MuxPlaybackID" },
    ],
  },
  {
    slug: "akk",
    title: "악마의 아이 찌라시",
    description: "선을 규명합니다! 선과 악의 경계를 수집하기 위한 찌라시를 제작하였습니다.",
    year: "dashi",
    thumbnail: "/images/악1.jpg",
    media: [
      { type: "image", src: "/images/악.jpg" },
      { type: "image", src: "/images/악1.jpg" }
    ],
  },
  {
    slug: "이끼숲 part 1",
    title: "이끼숲 part 1",
    description: `[note 01] 이끼숲 part 1

'거대한 고래의 울음 같았어. 대답해주는 고래가 근처에 없는데, 계속 혼자 우는.'

한달 전 쯤, 독서노트를 쓰기 시작했습니다. 오랜만에 읽는 책이라 한 권을 읽는데도 아주 긴 시간을 들인 것 같아요.

⁂ '바다눈' 은 푸르고 맑은 음료 속에 흰 점들이 둥둥 떠다니는 무알콜 칵테일 입니다. 글자를 세우면 기다란 칵테일 잔에 담긴 선율의 흐름과 작은 눈송이가 보일 수 있게 레터링 하였습니다 ⁂

Adobe Illustrator • Adobe Premiere Pro • Adobe After Effects • Midjourney`,
    year: "baka",
    thumbnail: "/images/bada5.png",
    media: [
      { type: "image", src: "/images/bada.png" },     
      { type: "image", src: "/images/bada2.png" },
      { type: "image", src: "/images/bada3.jpg" },
      { type: "image", src: "/images/bada4.jpg" },
      { type: "image", src: "/images/bada5.png" },
      { type: "video", muxPlaybackId: "ii02tTo5qHlvipmrFFr93WrZaDo5BOaBE2k497gkvAnc" },
    ],
  },
  {
    slug: "이끼숲 part 2",
    title: "이끼숲 part 2",
    description: `[note 01] 이끼숲 part 2

'[note 01] 이끼숲 part 2

'의주야, 그거 아니? 엄마는 나를 살리려고 했다는 걸.'

『 이끼숲』은 세 번에 걸쳐 각기 다른 시간, 다른 인물의 이야기를 들려줍니다. 지금 파트2를 업로드했으니까 한 편이 더 남았다는 거죠..

⁂ '우주늪' 은 기울어진 이야기라고 생각했습니다. 납작 엎드린 악어의 모양세는 짓눌린 가로획으로, 늪지대의 끈적임은 필렛으로 표현하려 했습니다. ⁂

Adobe Illustrator • Adobe Premiere Pro • Adobe After Effects • Midjourney`,
    year: "baka",
    thumbnail: "/images/uju.png",
    media: [
      { type: "image", src: "/images/uju.png" },     
      { type: "image", src: "/images/uju2.png" },
      { type: "image", src: "/images/uju3.jpg" },
      { type: "image", src: "/images/uju4.jpg" },
      { type: "image", src: "/images/uju5.png" },
      { type: "video", muxPlaybackId: "m0201ze1LJksUDz02ELvZIKJ00O9argizo3AcsIqnwawhk00" },
    ],
  },
  {
    slug: "이끼숲 part 3",
    title: "이끼숲 part 3",
    description: `[note 01] 이끼숲 part 3

'그 애는 토마토 꽃이 사랑을 이어준 것처럼 말했지만 나는 꼭 그 애가 주문을 건 것처럼 느꼈다. '

『이끼숲 』 은 우리가 지켜야할 환경을 이야기하고 있었어요. 그런 주제의식을 알고도 생성형 ai 를 사용해 작업한 것이 조금 부끄러워, 다른 방식으로 다시 한 번 작업해보고 싶다는 생각이 듭니다.

⁂ '이끼숲' 은 가장 자연스럽게 자라는 이끼처럼, 가장 자연스럽게 적을 수 있는 필기체를 기반으로 레터링 했습니다. 획 끝의 둥글린 돌기는 아무렇게나 구부러지는 이끼를 연상하며 작업했습니다. ⁂

Adobe Illustrator • Adobe Premiere Pro • Adobe After Effects • Midjourney`,
    year: "baka",
    thumbnail: "/images/ikki.png",
    media: [
      { type: "image", src: "/images/ikki.png" },     
      { type: "image", src: "/images/ikki2.png" },
      { type: "image", src: "/images/ikki3.jpg" },
      { type: "image", src: "/images/ikki4.jpg" },
      { type: "image", src: "/images/ikki5.png" },
      { type: "video", muxPlaybackId: "zuTsP600T800js5uCQbp3iQ2bHKurFezbGodRaHBq9Vxk" },
    ],
  },
  {
    slug: "obaa",
    title: "원 배틀 애프터 어나더",
    description: `『 원 배틀 애프터 어나더』 는 영화 속 추격신을 모티프로 시선의 높이에 따라 글자의 형태가 보여지고 보여지지 않는 효과를 주어 작업했습니다.`,
    year: "dashi",
    thumbnail: "/images/obaa1.jpg",
    media: [
      { type: "image", src: "/images/obaa1.jpg" },     
      { type: "image", src: "/images/obaa2.jpg" },
      { type: "image", src: "/images/obaa3.jpg" },
      { type: "image", src: "/images/obaa4.jpg" },
    ],
  },


];
