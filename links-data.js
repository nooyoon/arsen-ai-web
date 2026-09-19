// ARSEN AI 모임 링크 목록
//
// 관리자 편집 안내:
// - 아래 배열 안에 한 줄씩 추가/수정/삭제하면 됩니다.
//   { category, root, group, name, url }
//   - category: 플랫폼 구분 (당근마켓 / 소모임 / 네이버 카페 / 카카오 오픈채팅 / 문토). 새 플랫폼을 쓰려면
//     아래 CATEGORY_STYLES에도 같은 이름으로 색·이모지를 한 줄 추가하세요.
//   - root: (선택) 이 카테고리 전체를 아우르는 뿌리 이름. 같은 root끼리 위에 한 번만 크게 표시됩니다.
//   - group: (선택) 이름이 전부 같은 지역별 모임들을 한 카드에 지역 버튼으로 묶고 싶을 때 씁니다.
//     같은 group 값을 가진 항목들은 카드 하나 + 지역 버튼 여러 개로 합쳐집니다.
//   - name: group이 있으면 지역/구분 이름(버튼에 표시), group이 없으면 모임 이름 전체.
//   - url: 참여 링크
// - 수정 후 저장하고 git push 하면 사이트에 바로 반영됩니다. 별도 배포 작업 필요 없습니다.

const CATEGORY_STYLES = {
  "당근마켓": { color: "#FF8A3D", soft: "#FFF1E5", text: "#7A3B0A", emoji: "🥕" }, // 당근 실제 브랜드 오렌지 계열
  "카카오 오픈채팅": { color: "#FEE500", soft: "#FFFBE0", text: "#3C1E1E", emoji: "💬" }, // 카카오 실제 브랜드 옐로우
  "네이버 카페": { color: "#03C75A", soft: "#E6FAF0", text: "#04532B", emoji: "📗" },
  "소모임": { color: "#4E85F4", soft: "#EAF1FF", text: "#1D3E8F", emoji: "🙋" },
  "문토": { color: "#5C4DFF", soft: "#EFEDFF", text: "#332B8F", emoji: "🎈" }, // 문토 공식 브랜드컬러 미확인, 임의 배정
};

const MEETUP_LINKS = [
  // 뿌리: AI 입문자들의 모임 (당근마켓)
  { category: "당근마켓", root: "AI 입문자들의 모임", name: "전국", url: "https://daangn.com/kr/share/community/ref/invite-group/9exyX7BIvK" },
  { category: "당근마켓", root: "AI 입문자들의 모임", name: "경기", url: "https://daangn.com/kr/share/community/ref/invite-group/bagPtaPM9Pa" },

  // 같은 이름 "개발자와 함께하는 AI 실습 모임" 을 지역 버튼으로 묶음
  { category: "당근마켓", root: "AI 입문자들의 모임", group: "개발자와 함께하는 AI 실습 모임", name: "당산", url: "https://daangn.com/kr/share/community/ref/invite-group/bdPTKLA9Rvm" },
  { category: "당근마켓", root: "AI 입문자들의 모임", group: "개발자와 함께하는 AI 실습 모임", name: "양재", url: "https://daangn.com/kr/share/community/ref/invite-group/bdPTMiXYdn6" },
  { category: "당근마켓", root: "AI 입문자들의 모임", group: "개발자와 함께하는 AI 실습 모임", name: "안양", url: "https://daangn.com/kr/share/community/ref/invite-group/bdPTNKCBEVJ" },
  { category: "당근마켓", root: "AI 입문자들의 모임", group: "개발자와 함께하는 AI 실습 모임", name: "양천", url: "https://daangn.com/kr/share/community/ref/invite-group/bdPTO8d8707" },
  { category: "당근마켓", root: "AI 입문자들의 모임", group: "개발자와 함께하는 AI 실습 모임", name: "신사", url: "https://daangn.com/kr/share/community/ref/invite-group/bdO067UyuRt" },
  { category: "당근마켓", root: "AI 입문자들의 모임", group: "개발자와 함께하는 AI 실습 모임", name: "합정", url: "https://daangn.com/kr/share/community/ref/invite-group/bdO09P6edzs" },

  { category: "소모임", name: "강남", url: "https://www.somoim.co.kr/4d684b7c-1e2f-403a-ba77-c20c3d567f861" },
  { category: "소모임", name: "영등포", url: "https://www.somoim.co.kr/67dc6934-a50b-428c-ad74-717d19b2b6511" },

  { category: "네이버 카페", name: "아르센 - AI 실습", url: "https://naver.me/56XkLukZ" },

  { category: "카카오 오픈채팅", name: "공지방", url: "https://open.kakao.com/o/gm9tRoJh" },
  { category: "카카오 오픈채팅", name: "대화방", url: "https://open.kakao.com/o/p5VXOZFi" },

  { category: "문토", name: "AI 실습 모임", url: "https://www.munto.kr/app/detail-club?id=56927" },
];
