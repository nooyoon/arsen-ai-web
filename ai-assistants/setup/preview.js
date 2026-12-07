// Reader copy keyed to the unchanged research data.
const editedFeatures = {
  "muse": {
    "vm": "사용자마다 브라우저가 설치된 독립 Linux 가상 컴퓨터를 제공합니다. 환경은 작업이 끝나도 남습니다.",
    "call": "공개 번호가 있는 미국 업체에 대신 전화합니다. 한국 전화 대행은 확인되지 않았습니다.",
    "messenger": "WhatsApp 계정을 연결해 대화할 수 있습니다. 제공 여부는 국가와 계정에 따라 다릅니다.",
    "calendar_mail": "메일과 캘린더를 연결한 뒤 각각의 접근 권한을 지정합니다.",
    "browser": "실제 브라우저에서 사이트를 열고 양식을 작성하거나 예약합니다.",
    "memory": "대화가 바뀌어도 기억이 이어집니다. 사용자가 내용을 확인하고 수정할 수 있습니다.",
    "files": "PDF, 문서, 스프레드시트를 읽고 요약하거나 새로 만들고 수정합니다."
  },
  "tomo": {
    "vm": "Dachi는 하위 에이전트에 작업을 나눕니다. 사용자가 별도 가상 컴퓨터에서 코드나 운영체제를 실행할 수 있는지는 확인되지 않았습니다.",
    "call": "공동창업자가 공개한 Tomo Voice 프리뷰에서는 문자로 대화하던 번호에 전화해 실시간으로 대화합니다. 다른 사람에게 대신 전화하는 기능은 확인되지 않았습니다.",
    "messenger": "iMessage와 앱에서 직접 대화합니다. 그룹 채팅에도 참여합니다.",
    "calendar_mail": "외부 캘린더와 이메일을 연결해 관리합니다.",
    "browser": "Tomo는 웹 작업을 대신한다고 안내합니다. 공급사 Browser Use도 Tomo에 브라우저 자동화를 제공한다고 밝힙니다.",
    "memory": "대화가 바뀌어도 앞서 나눈 내용이 이어집니다.",
    "files": "정책에는 Google Drive API 사용과 채팅 첨부 수신이 나옵니다. PDF, 문서, 표의 내용을 읽거나 파일을 만들고 내보낼 수 있는지는 확인되지 않았습니다."
  },
  "grokbot": {
    "vm": "작업이 끝나도 클라우드 컴퓨터가 남습니다. 같은 계정의 봇은 브라우저, 파일, 세션을 함께 씁니다.",
    "api_bot": "앱에서 봇을 만들고 웹훅으로 루틴을 실행합니다. 봇을 범용으로 호출하는 API는 확인되지 않았습니다.",
    "call": "앱에서 실시간으로 음성 대화를 하거나 미국 업체에 대신 전화를 걸게 할 수 있습니다.",
    "messenger": "Slack과 Teams를 연결합니다. X Chat은 계정에 따라 순차 제공됩니다.",
    "calendar_mail": "Google Calendar와 Gmail 등을 연결해 일정과 메일을 확인하고 처리합니다.",
    "browser": "클라우드 브라우저에서 웹사이트를 조작하고 반복 작업을 자동화합니다.",
    "memory": "작업을 이어받을 때 선호와 맥락을 유지합니다. 사용자가 보여 준 절차도 기억합니다.",
    "files": "PDF와 Office 파일을 읽고 문서, 스프레드시트, 슬라이드를 만듭니다."
  },
  "pickle": {
    "vm": "11월 10일 Slack의 비서 답변은 Linux 샌드박스에서 CLI를 실행한다고 설명합니다. 공식 공개 문서에서 확인되지 않았고 독립 검증도 되지 않았습니다.",
    "call": "앱에서 피클과 음성으로 대화하거나 업체와 고객센터에 대신 전화하도록 요청할 수 있습니다.",
    "messenger": "Slack을 연결하거나 친구의 피클에 메시지를 전할 수 있습니다. 외부 메신저에서 피클과 직접 대화할 수 있는지는 확인되지 않았습니다.",
    "calendar_mail": "메일과 캘린더에 권한을 주면 예약과 일정 변경을 확인합니다.",
    "browser": "브라우저에서 예약이나 주문을 처리합니다. 진행을 지켜보거나 그 시점에 작업을 이어받을 수 있습니다.",
    "memory": "프로필의 Bubbles에서 저장된 기억을 읽고 수정하거나 지울 수 있습니다.",
    "files": "PPT, Word, Excel, PDF를 만들고 파일을 첨부합니다. 첨부 파일을 어디까지 분석하는지는 확인되지 않았습니다."
  },
  "hark": {
    "vm": "Handoff는 사용자마다 클라우드 컴퓨터와 브라우저를 제공합니다. 범용 VM의 셸까지 열 수 있는지는 확인되지 않았습니다.",
    "api_bot": "Google과 Outlook의 API, MCP를 연결할 수 있습니다. 하크를 호출하는 공개 API는 확인되지 않았습니다. 11월 29일 비서 답변에서는 안전 규칙에 따라 외부 보드의 지시 실행과 주기적 확인을 거절했습니다.",
    "call": "음성 받아쓰기를 지원합니다. iMessage와 RCS에서는 문자로 대화합니다. 실시간 양방향 음성 통화나 전화 대행은 확인되지 않았습니다.",
    "messenger": "Slack을 연결할 수 있습니다. 공개 시작 화면에는 Messages에서 문자 대화를 여는 선택지가 있습니다.",
    "calendar_mail": "메일과 캘린더를 연결해 일정을 관리하고 중요한 메시지를 정리합니다.",
    "browser": "Handoff가 웹을 탐색하고 양식을 채우며 예약이나 주문을 처리합니다.",
    "memory": "선호와 대화 맥락을 기억합니다. 저장된 내용의 삭제를 요청할 수 있습니다.",
    "files": "PDF를 분석하고 스프레드시트와 슬라이드를 만듭니다."
  },
  "keyring": {
    "vm": "웹 작업은 클라우드 브라우저로 진행하며 사용자가 작업을 이어받을 수 있습니다. 격리 VM이나 코드 실행 환경은 확인되지 않았습니다.",
    "api_bot": "앱에서 외부 서비스를 연결합니다. 사용자에게 API, MCP, 웹훅, 봇 배포를 제공하는지는 확인되지 않았습니다.",
    "call": "키링의 서버와 번호로 전화를 겁니다. 통화 상대에게 AI 비서임을 알립니다.",
    "messenger": "카카오톡은 로그인에 쓰고 친구 문답은 키링 회원끼리 합니다. 외부 메신저 대화 연동은 확인되지 않았습니다.",
    "calendar_mail": "Google Calendar에서 일정을 조회하고 바꿉니다. Gmail은 읽기, 작성, 답장을 지원합니다.",
    "browser": "웹사이트에서 예약이나 주문을 대신 처리합니다.",
    "memory": "공유한 정보와 선호, 이용 이력을 기억합니다. 저장된 정보를 지울 수 있습니다.",
    "files": "Google Drive를 연결하면 내용을 읽고 문서나 스프레드시트를 만들거나 수정합니다."
  },
  "stanley": {
    "vm": "GitHub에서 끝낸 작업을 게시글 초안의 소재로 씁니다. 격리 VM이나 코드 샌드박스는 확인되지 않았습니다.",
    "api_bot": "공식 연동 목록에 Stanley MCP가 있습니다. 범용 공개 API와 봇 배포 절차는 확인되지 않았습니다.",
    "call": "답변을 녹음하거나 음성 메모를 남기고 초안을 읽을 수 있습니다. AI 전화나 실시간 음성 대화는 확인되지 않았습니다.",
    "messenger": "연동 화면에서 iMessage, WhatsApp, Telegram을 연결해 초안과 아이디어를 주고받습니다.",
    "calendar_mail": "Google Calendar와 자체 콘텐츠 일정표를 쓸 수 있습니다. 일반 이메일을 읽거나 보내는 기능은 확인되지 않았습니다.",
    "browser": "LinkedIn 게시에는 공식 계정 연결을 씁니다. 다른 웹사이트에서 직접 클릭하고 입력하는 기능은 확인되지 않았습니다.",
    "memory": "Brain에 프로필, 지침, 전략, 자료를 저장했다가 다음 초안에 씁니다.",
    "files": "첨부한 브랜드 가이드 등을 초안에 참고합니다. 문서 파일을 만들거나 내보내는 기능은 확인되지 않았습니다."
  },
  "martin": {
    "vm": "단축 명령을 실행하고 뒤에서 작업을 이어갑니다. 비서 전용 VM이나 코드 실행 환경은 확인되지 않았습니다.",
    "api_bot": "Slack 워크스페이스에 추가하면 @Martin 또는 /martin으로 부를 수 있습니다. 공개 API와 MCP는 확인되지 않았습니다.",
    "call": "마틴과 전화로 대화하거나 다른 사람에게 대신 전화하도록 요청할 수 있습니다.",
    "messenger": "SMS와 WhatsApp에서 대화합니다. Slack은 워크스페이스를 연결해야 합니다.",
    "calendar_mail": "캘린더와 메일을 연결하면 일정을 관리하고 메일을 읽거나 초안을 씁니다.",
    "browser": "검색 엔진에서 정보를 찾고 전화나 문자로 예약합니다. 사이트에서 직접 클릭하거나 양식을 채우는 기능은 확인되지 않았습니다.",
    "memory": "공식 소개는 이용자의 선호와 일하는 방식을 익혀 먼저 연락한다고 설명합니다.",
    "files": "Google Drive를 연결해 Google Docs를 읽고 만들거나 수정합니다. 베타 기능이며 일반 제공 여부는 확인되지 않았습니다."
  },
  "ohai": {
    "vm": "반복 작업을 예약할 수 있습니다. 비서 전용 가상 컴퓨터나 격리된 코드 실행 환경은 확인되지 않았습니다.",
    "api_bot": "장보기 연동에 Instacart 개발자 플랫폼을 씁니다. 이용자를 위한 Ohai API, MCP, 웹훅, 봇 배포는 확인되지 않았습니다.",
    "call": "앱 안에서 오하이와 음성·영상 통화를 할 수 있습니다. 일반 전화번호로 대신 발신하는 기능은 확인되지 않았습니다.",
    "messenger": "SMS로 오하이와 대화하고 알림을 받습니다. WhatsApp이나 Slack 연동은 확인되지 않았습니다.",
    "calendar_mail": "Google, Apple, Outlook 캘린더를 동기화합니다. 연결했거나 전달한 메일에서 일정을 읽습니다.",
    "browser": "의료 예약은 Ferry Health 팀이 전화로 하고 장보기는 Instacart로 처리합니다. 오하이가 외부 웹사이트를 직접 조작하는지는 확인되지 않았습니다.",
    "memory": "알려 준 알레르기, 선호 브랜드, 가족의 일상을 다음 요청에 반영합니다.",
    "files": "PDF와 문서에서 일정과 할 일을 찾습니다. 내려받을 수 있는 파일을 만드는 기능은 확인되지 않았습니다."
  },
  "cue": {
    "vm": "비서마다 전용 컴퓨터가 있습니다. 위임한 작업은 셸 명령과 코드를 실행할 수 있는 격리된 VM에서 진행합니다.",
    "call": "비서 자체 번호로 전화를 걸고 받습니다. 착신 전환한 전화도 받을 수 있습니다.",
    "messenger": "Apple Messages와 WhatsApp에서 큐와 대화합니다.",
    "calendar_mail": "권한을 주면 캘린더와 메일을 연결할 수 있습니다. 큐 자체 메일 주소도 있습니다.",
    "browser": "웹사이트 변경을 지켜보거나 온라인 예약을 처리하는 사례가 있습니다. 사용자 브라우저를 직접 제어하는지는 확인되지 않았습니다.",
    "memory": "Memory와 Dream이 음식 선호와 여행 습관, 학습 진도를 저장해 다음 대화에 씁니다.",
    "files": "올린 PDF를 읽거나 Gmail 첨부자료를 하나의 PDF로 합칠 수 있습니다."
  },
  "iris": {
    "vm": "에이전트마다 별도 컨테이너에서 실행합니다. 사용자가 직접 쓰는 가상 데스크톱은 확인되지 않았습니다.",
    "api_bot": "만든 비서를 외부 iMessage 그룹에 지정하면 모든 참여자가 대화할 수 있습니다. Composio MCP를 통해 외부 도구를 연결할 수도 있습니다.",
    "call": "비서가 실시간으로 전화를 걸 수 있습니다.",
    "messenger": "SMS, iMessage, WhatsApp에서 비서와 대화할 수 있습니다.",
    "calendar_mail": "Gmail과 Google Calendar를 연결하면 받은편지함과 일정 요약을 맡길 수 있습니다.",
    "browser": "승인 후 사용자의 Chrome 탭에서 양식을 채우는 등 웹 작업을 수행합니다. Windows에서는 Chrome 확장이 필요합니다.",
    "memory": "세션이 바뀌어도 선호와 맥락을 기억합니다. 장기 기억은 대화 원문과 별도로 저장합니다.",
    "files": "영수증이나 계약서를 읽고 요약·정리합니다. 범용 파일을 새로 만드는 기능은 확인되지 않았습니다."
  },
  "mailbox": {
    "vm": "여러 비서가 같은 방에서 글과 파일을 주고받습니다. 자체 가상 컴퓨터는 제공하지 않습니다."
  },
  "caddy": {
    "vm": "웹 작업에 Browserbase 세션을 씁니다. 비서 전용 VM이나 코드 실행 환경을 제공하는지는 확인되지 않았습니다.",
    "api_bot": "약관에 API가 나오고 개발 글에는 메시지 공급자용 웹훅이 나옵니다. 공개 API, MCP, 봇 배포는 확인되지 않았습니다.",
    "call": "사용자와는 문자로 대화하고 Siri로 받아쓸 수 있습니다. 다른 사람의 전화를 대신 걸거나 받는 기능은 확인되지 않았습니다.",
    "messenger": "iPhone은 iMessage, Android는 RCS로 대화합니다. 그룹 채팅에도 추가할 수 있습니다.",
    "calendar_mail": "Gmail과 Google Calendar 등을 연결해 메일 답장이나 일정 수정을 맡길 수 있습니다.",
    "browser": "온라인 장바구니에 상품을 담거나 예약, 체크인을 할 수 있습니다. 사용자 브라우저를 직접 제어하는지는 확인되지 않았습니다.",
    "memory": "이용자의 일하는 방식과 중요하게 여기는 내용을 익혀 다음 작업에 반영합니다.",
    "files": "연결한 Drive와 메일에서 파일을 찾아 요약하거나 공유하고 저장합니다. 새 파일 생성 범위는 확인되지 않았습니다."
  },
  "vooy": {
    "vm": "외부 브라우저 세션과 Vault 데이터를 푸는 격리 환경이 각각 있습니다. 비서용 VM이나 코드 실행 환경은 확인되지 않았습니다.",
    "api_bot": "사용자가 만든 MCP를 연결한 사례가 있습니다. 부이를 호출하는 공개 API와 외부 봇 배포는 확인되지 않았습니다.",
    "call": "부이가 제공하는 번호로 대신 전화를 겁니다. 수신을 허용하면 대신 받을 수 있으며 일부 기능은 순차 제공됩니다.",
    "messenger": "Telegram, LINE, 카카오톡 상담톡 지원은 11월 6일 종료됐습니다. 부이 안의 1:1 대화와 그룹 채팅은 쓸 수 있습니다.",
    "calendar_mail": "승인하면 Google Calendar 일정을 보고 수정합니다. Gmail도 읽거나 초안을 쓰고 발송할 수 있습니다.",
    "browser": "호스팅된 브라우저에서 웹 검색, 로그인, 예약을 처리합니다.",
    "memory": "선호와 관계, 사실을 저장해 다음 대화에 씁니다. 저장된 기억은 수정하거나 지울 수 있습니다.",
    "files": "첨부 문서를 처리하고 Google Drive를 연결해 파일을 검색하거나 읽고 만듭니다."
  },
  "miso": {
    "vm": "여행 업무를 대신 처리합니다. 이 작업을 위한 VM이나 코드 실행 환경은 확인되지 않았습니다.",
    "api_bot": "약관은 이용자의 봇이나 스크립트를 통한 자동 접근을 금지합니다. 미소의 항공사 연결은 고객용 API가 아닙니다.",
    "call": "iMessage로 여행 상담을 합니다. 미소가 여행업체에 전화하는지는 확인되지 않았습니다.",
    "messenger": "iMessage 상담으로 항공편과 호텔을 예약합니다.",
    "calendar_mail": "메일과 캘린더를 연결하면 여행 예약 확인서와 일정을 조회합니다.",
    "browser": "항공사와 직접 연결해 예약하고 체크인합니다. 외부 사이트에서 직접 클릭하거나 정보를 입력하는지는 확인되지 않았습니다.",
    "memory": "저장된 여행자 프로필의 선호, 동행자, 멤버십을 다음 여행에 활용합니다.",
    "files": "정책은 첨부물이 든 대화도 AI로 처리한다고 밝힙니다. PDF나 문서의 본문을 읽거나 파일을 만들고 내보내는 기능은 확인되지 않았습니다."
  },
  "town": {
    "vm": "인터넷에 연결된 샌드박스에서 코드를 실행합니다.",
    "api_bot": "사용자 지정 MCP 서버를 연결할 수 있습니다. Town을 호출하는 공개 API는 확인되지 않았습니다.",
    "call": "앱에서 Townie와 실시간 음성 대화를 할 수 있습니다. 일반 전화번호로 대신 발신하는 기능은 확인되지 않았습니다.",
    "messenger": "Slack Bot, Slack Persona, Telegram, WhatsApp을 연결합니다.",
    "calendar_mail": "Google이나 Outlook 계정을 연결해 메일과 일정을 읽고 관리합니다.",
    "browser": "브라우저에서 예약 같은 웹 작업을 처리합니다.",
    "memory": "사용자의 선호와 사람 정보를 Wiki에 저장해 새 대화나 다른 채널에서 다시 씁니다.",
    "files": "문서와 첨부파일을 읽고 Town 문서를 만듭니다. 외부 저장소를 검색하려면 연결해야 합니다."
  },
  "fambot": {
    "vm": "팸봇의 VM이나 샌드박스는 확인되지 않았습니다. 공식 비교 글의 전용 컴퓨터는 Instinct 기능입니다.",
    "api_bot": "WhatsApp 계정과 Google 서비스를 연결합니다. 문서에 나오는 API는 Google 연동용이며, 팸봇 공개 API와 MCP·웹훅·봇 배포는 확인되지 않았습니다.",
    "call": "문자와 앱 채팅을 제공합니다. 공식 계정에서는 생일 전화 대행을 하지 않는다고 밝혔습니다. 그 밖의 전화나 실시간 음성 대화는 확인되지 않았습니다.",
    "messenger": "연결한 WhatsApp 그룹의 글을 읽습니다. 팸봇과는 문자나 앱 채팅에서 대화합니다.",
    "calendar_mail": "메일함과 캘린더를 연결해 일정을 읽고 관리합니다. 메일을 대신 보내지는 않습니다.",
    "browser": "브라우저에서 팸봇 웹앱을 이용할 수 있습니다. 팸봇이 외부 사이트를 직접 조작하는 기능은 확인되지 않았습니다.",
    "memory": "Family Profile에 가족, 학교, 활동, 일상을 기록해 다음 요약에 반영합니다.",
    "files": "연결한 메일에서 가족 관련 첨부파일을 처리합니다. 범용 파일 생성은 확인되지 않았습니다."
  },
  "dots": {
    "vm": "dot마다 별도의 클라우드 컴퓨터와 격리된 실행 환경이 있습니다.",
    "api_bot": "dot에 전용 Slack 계정을 설정할 수 있습니다. dots 자체의 공개 API와 MCP는 확인되지 않았습니다.",
    "call": "ChatGPT에서 dot과 음성으로 대화합니다. 문자용 번호로 건 전화는 받지 않습니다.",
    "messenger": "Slack을 연결할 수 있습니다. 일부 이용자는 전화번호 인증 후 iMessage와 RCS를 쓸 수 있습니다.",
    "calendar_mail": "개인 이메일을 연결해 작업에 쓰고 캘린더의 예정 일정을 확인합니다.",
    "browser": "클라우드 브라우저로 웹 작업을 처리합니다. 읽기 전용 선제 조사에서는 브라우저를 조작할 수 없습니다.",
    "memory": "ChatGPT 메모리를 쓰고, 대화와 연결된 앱에서 별도로 정보를 기억합니다.",
    "files": "파일을 첨부하고 결과 파일을 만들 수 있습니다. 기기에 있는 파일은 해당 기기를 연결해야 합니다."
  },
  "instinct": {
    "vm": "회사 발표에 따르면 비서는 격리된 자체 컴퓨터에서 실행됩니다. 사용자가 직접 접속하거나 임의 코드를 실행할 수 있는지는 확인되지 않았습니다.",
    "api_bot": "Instinct가 쓰는 Google Workspace와 제휴사 API는 확인됐습니다. 사용자용 API, MCP, 웹훅, 봇 배포는 확인되지 않았습니다.",
    "call": "Instinct에 전화해 대화할 수 있습니다.",
    "messenger": "약관은 외부 메신저 대화를 안내합니다. 어떤 앱을 지원하는지는 확인되지 않았습니다.",
    "calendar_mail": "Google Workspace를 연결하면 캘린더와 메일함에 접근해 작업을 대신합니다.",
    "browser": "브라우저에서 외부 사이트를 열고 식당 예약 같은 작업을 처리합니다.",
    "memory": "이전 대화의 맥락을 다음 요청에 활용합니다. 기억을 얼마나 오래 보관하는지는 확인되지 않았습니다.",
    "files": "Instinct끼리 주고받은 PDF나 스프레드시트 원본을 받은 쪽이 작업공간에서 분석하고 수정합니다."
  },
  "poke": {
    "vm": "공식 레시피에 따라 Devin을 연결하면 가상 머신에서 코딩할 수 있습니다. 포크가 자체 VM을 제공하는지는 확인되지 않았습니다.",
    "api_bot": "공식 API로 스크립트나 앱에서 포크에 메시지를 보낼 수 있습니다.",
    "call": "Ultra의 Poke Human에서는 사람이 전화를 대신 겁니다. AI와 실시간으로 음성 대화하는 기능은 확인되지 않았습니다.",
    "messenger": "Apple Messages, Telegram, WhatsApp, RCS에서 포크와 대화합니다.",
    "calendar_mail": "Gmail이나 Outlook을 연결해 메일함과 캘린더를 관리합니다.",
    "browser": "내장 브라우저로 항공사 사이트에 승객 정보를 입력해 체크인하거나 식당을 예약할 수 있습니다.",
    "memory": "기억을 계정에 저장합니다. 계정을 합치면 계속 쓸 계정의 기억이 남습니다.",
    "files": "첨부한 이미지와 PDF를 미리 보고 수정할 수 있습니다. PDF도 만들 수 있습니다."
  },
  "pally": {
    "vm": "유료 Cloud Mac을 추가하면 팰리가 클라우드 Mac을 사용하고 터미널 명령을 실행합니다.",
    "api_bot": "공식 MCP 서버를 연결하면 Claude, ChatGPT, Cursor에서 팰리와 메시지를 주고받습니다.",
    "call": "팰리와 전화로 대화할 수 있습니다. 팰리가 대신 업체에 전화할 수도 있습니다.",
    "messenger": "iMessage, RCS, WhatsApp, Telegram에서 바로 대화합니다. 이전 WhatsApp 대화를 읽히려면 계정을 연결합니다.",
    "calendar_mail": "Gmail, Outlook, iCloud Mail이나 캘린더를 연결해 메일함과 일정을 관리합니다.",
    "browser": "웹사이트에서 예약과 주문을 처리합니다.",
    "memory": "사람과 계획, 세부 정보를 기억해 매일 밤 정리합니다.",
    "files": "PDF와 문서를 읽고 저장합니다. 회의 내용은 요약 문서로 만들 수 있습니다."
  },
  "orbits": {
    "vm": "코드 실행은 주력 기능이 아니라고 안내합니다. 격리 VM이나 코드 실행 환경을 제공하는지는 확인되지 않았습니다.",
    "api_bot": "공개 에이전트 API를 제공하지 않습니다. 문자와 가족 그룹 채팅은 기존 Bit를 쓰는 경로입니다.",
    "call": "예약 정보를 확인하고 승인하면 Bit가 대신 전화하고 채팅으로 결과를 알려 줍니다.",
    "messenger": "Bit에 문자를 보내거나 가족 그룹 채팅에 추가할 수 있습니다.",
    "calendar_mail": "Apple iCloud, Google, Microsoft의 메일과 일정 계정을 연결합니다.",
    "browser": "Bit가 웹사이트에 로그인해 승인한 구매, 식당 예약, 일정 변경을 처리합니다. 사용자 기기의 브라우저를 제어하는 기능은 확인되지 않았습니다.",
    "memory": "‘What Bit knows’에서 저장한 기억을 읽고 수정하거나 지울 수 있습니다.",
    "files": "연결한 이메일에서 관련 문서와 보험 정보를 가져옵니다. 첨부파일의 본문 분석이나 새 파일 생성·내보내기는 확인되지 않았습니다."
  },
  "wajo": {
    "vm": "프로필 접근은 격리되며 웹 작업에는 브라우저 자동화를 씁니다. 비서 전용 VM이나 코드 실행 환경은 확인되지 않았습니다.",
    "api_bot": "OG Fo 이상에서는 Claude 등에 Fo MCP를 사용자 지정 커넥터로 추가할 수 있습니다.",
    "call": "Fo가 대신 전화를 걸고 사용자는 Fo 번호로 전화할 수 있습니다.",
    "messenger": "프로필 번호로 iMessage, SMS, RCS를 사용합니다. Telegram은 따로 연결하고 Slack은 Enterprise에서 씁니다.",
    "calendar_mail": "계정을 연결하고 권한을 주면 Gmail과 Google Calendar를 읽거나 관리합니다.",
    "browser": "Fo가 웹 상점을 둘러보고 주문한 공개 사례가 있습니다.",
    "memory": "지난달에 알려 준 좌석 선호도 사용자 기록에서 찾아 다시 씁니다.",
    "files": "연결한 Google 계정에서 권한을 준 Drive 파일에 접근합니다."
  },
  "skye": {
    "vm": "위젯과 기기에서 동작하는 모델을 안내합니다. 격리된 컴퓨터나 코드 실행 환경은 확인되지 않았습니다.",
    "api_bot": "약관의 API는 연결한 서비스가 제공하는 것입니다. Skye 자체 공개 API, MCP, 웹훅, 봇 배포는 확인되지 않았습니다.",
    "call": "매일 오디오 브리핑을 제공합니다. 전화 대행이나 실시간 음성 대화는 확인되지 않았습니다.",
    "messenger": "Slack을 연결하면 채널, 그룹 대화, DM을 읽습니다.",
    "calendar_mail": "Google Calendar나 Gmail, iCloud Mail을 연결합니다. 확인을 받은 뒤 메일을 보내거나 일정을 바꿀 수 있습니다.",
    "browser": "연결한 앱에서 작업하고 홈 화면에 카드를 띄웁니다. 일반 사이트에서 직접 클릭하거나 입력하고 예약하는 기능은 확인되지 않았습니다.",
    "memory": "관계와 행동 패턴, 취향을 Memories에 저장합니다. 삭제를 요청할 때까지 보관합니다.",
    "files": "Gmail이나 iCloud Mail을 연결하면 PDF, Word, Excel, 텍스트 첨부의 본문을 읽어 요약이나 질문에 활용합니다."
  },
  "szn": {
    "vm": "브라우저 자동화 세션을 제공합니다. 별도 가상 컴퓨터나 코드 실행 환경은 확인되지 않았습니다.",
    "api_bot": "Google 계정을 연결할 때 OAuth를 씁니다. 사용자용 API, MCP, 웹훅, 봇 배포는 확인되지 않았습니다.",
    "call": "다른 사람에게 대신 전화할 수 있습니다.",
    "messenger": "iMessage와 SMS에서 직접 대화할 수 있습니다. 받은 문자에 문자로 답합니다.",
    "calendar_mail": "Google 계정을 승인하면 Gmail을 읽고 Google Calendar 일정을 보거나 만들고 수정합니다.",
    "browser": "이용정책에 브라우저 자동화 기능과 세션 한도가 나옵니다.",
    "memory": "이전 작업에서 알게 된 선호와 패턴 일부를 저장해 다음 작업에 반영합니다.",
    "files": "사진이나 전달한 메일을 보낼 수 있습니다. PDF나 문서·표를 읽거나 파일을 만드는 기능은 확인되지 않았습니다."
  },
  "tab": {
    "vm": "사용자마다 브라우저 환경과 실행 권한을 분리합니다. 별도 VM이나 코드 실행 환경은 확인되지 않았습니다.",
    "api_bot": "그룹에 기본 Tab을 추가하거나 웹페이지를 게시합니다. 공개 API, MCP, 웹훅, 봇 배포는 확인되지 않았습니다.",
    "call": "대신 전화를 걸고 상대와 연결될 때까지 기다릴 수 있습니다.",
    "messenger": "Apple 메시지나 WhatsApp을 고릅니다. 나중에 다른 채널도 추가할 수 있습니다.",
    "calendar_mail": "외부 계정을 연결하면 승인한 메일을 보내거나 일정을 바꿀 수 있습니다.",
    "browser": "웹페이지에서 버튼을 누르고 화면이 바뀌어도 작업을 이어갑니다.",
    "memory": "실행하는 기기가 바뀌어도 기억이 남습니다. 사용자가 저장된 내용을 확인할 수 있습니다.",
    "files": "보낸 문서를 처리하고 스프레드시트, PDF, ZIP 파일을 만들 수 있습니다."
  },
  "rene": {
    "vm": "자체 브라우저와 코드 작성을 안내합니다. 사용자가 쓸 격리 VM이나 코드 실행 환경은 확인되지 않았습니다.",
    "api_bot": "메신저에서 기존 Rene를 쓸 수 있습니다. 공개 API, MCP, 웹훅, 봇 배포는 확인되지 않았습니다.",
    "call": "사용자가 확인하면 업체에 전화해 예약을 바꾸고 새 일정을 캘린더에 넣습니다.",
    "messenger": "iPhone 메시지, WhatsApp, Telegram에서 대화합니다. Android에서는 WhatsApp과 Telegram을 안내합니다.",
    "calendar_mail": "권한을 주면 메일을 읽고 일정을 관리합니다. 메일을 보내기 전에는 승인을 받습니다.",
    "browser": "브라우저에서 식당의 빈 시간을 확인하고 예약하는 공식 예시가 있습니다.",
    "memory": "이전 대화와 저장한 맥락, 사용자 선호를 다음 답변과 작업에 씁니다.",
    "files": "올린 파일을 처리해 보고서 같은 결과물을 만듭니다."
  },
  "ollie": {
    "vm": "서비스가 종료되어 가상 컴퓨터를 제공하지 않습니다.",
    "api_bot": "서비스가 종료됐습니다. 운영 당시에도 공개 API와 MCP는 제공하지 않았습니다.",
    "call": "서비스가 종료됐습니다. 실시간 음성 통화도 지원하지 않았습니다.",
    "messenger": "문자와 웹에서 대화하던 서비스가 종료됐습니다.",
    "calendar_mail": "Google Calendar와 메일을 정리하던 기능이 중단됐습니다.",
    "browser": "서비스가 종료되어 브라우저 기능을 제공하지 않습니다.",
    "memory": "가족과 일정 정보를 기억하던 기능이 중단됐습니다.",
    "files": "서비스가 종료되어 파일 기능을 이용할 수 없습니다."
  }
};
const editedSignup = {
  "muse": {
    "0": "미국 App Store에서 Muse from Meta를 받으려면 iOS 18 이상이 필요합니다. 미국 Google Play에도 설치 버튼이 있습니다. 한국 App Store 페이지는 열리지 않았고, 한국 Google Play에서 실제로 설치할 수 있는지는 확인되지 않았습니다.",
    "1": "muse.ai에서 ‘로그인 또는 계정 만들기’를 누릅니다. 기존 Meta 계정을 쓰거나 Facebook, Instagram, 이메일, 휴대폰 번호로 새 Meta 계정을 만들 수 있습니다.",
    "2": "계정을 연결한 뒤 Muse 채팅 탭을 엽니다. 앱과 웹의 세부 인증 화면, 한국 계정이나 번호로 가입을 마칠 수 있는지는 확인되지 않았습니다."
  },
  "tomo": {
    "0": "tomo.ai를 엽니다. iPhone을 쓰면 미국 App Store에서 Mapo Labs의 Tomo: Your Personal AI를 찾을 수 있습니다.",
    "1": "사이트의 ‘Get started’ 또는 ‘Text Tomo’를 눌러 문자 대화를 엽니다.",
    "2": "첫 문자를 보내 대화를 시작합니다. iOS 앱에서 별도로 계정을 만들거나 인증해야 하는지는 확인되지 않았습니다."
  },
  "grokbot": {
    "0": "x.ai/bot에서 데스크톱 앱을 받거나 미국 App Store에서 Grok Bot을 설치합니다.",
    "1": "데스크톱에서 ‘Sign in’을 선택해 브라우저에서 Cursor 계정을 인증합니다. 대상 Cursor 플랜 또는 지원되는 Grok 구독과 연결된 계정이 필요합니다. 새 Cursor 계정의 가입 화면은 확인되지 않았습니다.",
    "2": "소개 화면 뒤 첫 채팅이 자동으로 열립니다. 모바일에서도 같은 계정을 씁니다."
  },
  "pickle": {
    "0": "pickle.com에서 스토어로 이동해 Pickle, Inc.의 앱을 설치합니다.",
    "1": "기기와 국가에 표시되는 로그인 방식을 고릅니다. 공식 도움말은 Apple, Google, 카카오, LINE, 전화번호를 안내합니다.",
    "2": "전화번호로 가입할 때는 문자로 받은 일회용 코드로 인증합니다. 프로필 입력 순서와 소셜 로그인 다음 화면은 확인되지 않았습니다. 도움말의 이용 기준은 만 18세 이상입니다."
  },
  "hark": {
    "0": "hark.com에서 시작 화면을 열거나 스토어에서 Hark Labs의 Hark Pro를 받습니다.",
    "1": "웹에서 Google 또는 Apple로 계속하거나 이메일 주소나 번호를 입력합니다.",
    "2": "입력 화면에서 약관과 개인정보 안내를 읽을 수 있습니다. 제출한 뒤의 인증과 초기 설정은 확인되지 않았습니다."
  },
  "keyring": {
    "0": "키링 공식 사이트에서 한국 App Store나 Google Play의 레브잇 키링을 받습니다. 약관상 만 16세 이상이 이용할 수 있습니다.",
    "1": "약관과 개인정보 안내에 동의한 뒤 이름, 생년월일, 휴대폰 번호를 입력하고 번호를 인증합니다. 약관에 따르면 회사가 신청을 승인하면 가입됩니다.",
    "2": "첫 대화 전에 해외 AI 처리에 따로 동의하는 절차가 있습니다. Gmail 같은 외부 계정은 필요할 때 연결합니다."
  },
  "stanley": {
    "0": "getstanley.ai에서 계정과 플랜을 만듭니다. Google로 가입하거나 이름, 이메일, 비밀번호로 가입할 수 있습니다.",
    "1": "글을 게시할 소셜 계정을 하나 이상 연결하고 권한을 부여합니다.",
    "2": "본인과 사업, 목표에 대한 질문에 답합니다. Stanley는 이전 게시물을 참고해 첫 음성 메모를 초안으로 바꿀 수 있습니다."
  },
  "martin": {
    "0": "웹에서 계정을 만듭니다. iOS 앱도 있지만 계정을 어떻게 인증하는지는 확인되지 않았습니다.",
    "1": "초기 설정에서 전화번호나 이메일을 등록합니다.",
    "2": "캘린더, 메일, Slack은 필요한 경우에 연결합니다. 가입에 필요한 단계는 아닙니다."
  },
  "ohai": {
    "0": "웹 가입 화면에 전화번호를 입력합니다. 이후 인증 화면은 확인되지 않았습니다.",
    "1": "이름과 선호를 입력해 프로필을 만듭니다. 초기 안내에는 캘린더 연결과 가족 Circle 설정도 나옵니다.",
    "2": "가입을 마친 뒤 문자나 메일, 파일을 보내 사용합니다. 이 전에 별도 가입 단계가 있는지는 확인되지 않았습니다."
  },
  "cue": {
    "0": "무료 Cue 계정을 만듭니다. 가입할 때 사용하는 인증 방식은 확인되지 않았습니다.",
    "1": "만든 계정으로 Cue에 로그인합니다.",
    "2": "로그인한 다음 초대 코드를 입력해 접근 권한을 얻습니다."
  },
  "iris": {
    "0": "웹 채팅의 시작 화면을 엽니다. iMessage나 SMS로 첫 대화를 시작할 때는 별도 가입이 필요하지 않습니다.",
    "1": "웹에서는 번호를 입력해 ‘Send Code’를 누르거나 Google 또는 Apple로 계속합니다.",
    "2": "인증을 요청한 다음 계정 생성이 끝나는 화면은 확인되지 않았습니다."
  },
  "mailbox": {
    "2": "연결 안내에 따라 방 열쇠의 권한을 정한 뒤 비서가 방 글을 읽고 답글을 남기는지 확인합니다."
  },
  "caddy": {
    "0": "공식 사이트에서 ‘Get started’를 눌러 초기 설정을 엽니다.",
    "1": "첫 이름을 입력하거나 ‘Skip’을 눌러 건너뜁니다.",
    "2": "그 다음에 나오는 화면과 계정 생성 완료 조건은 확인되지 않았습니다."
  },
  "vooy": {
    "0": "Vooy 앱에서 가입을 시작하고 약관에 동의합니다. 앱 화면에 나오는 정확한 순서는 확인되지 않았습니다.",
    "1": "이메일이나 Apple·Google 등 지원되는 계정으로 가입을 신청합니다.",
    "2": "Vooy가 신청을 승인하면 가입됩니다. 인증과 승인이 표시되는 화면은 확인되지 않았습니다."
  },
  "miso": {
    "0": "공식 사이트에서 ‘Join’을 누르면 미국 App Store로 이동합니다. 앱은 Miso 고객 전용입니다.",
    "1": "신규 고객을 등록하고 인증하는 방법은 확인되지 않았습니다.",
    "2": "계정을 활성화하는 순서와 조건도 공개 자료에서 확인되지 않았습니다."
  },
  "town": {
    "0": "회원가입 화면에서 Google 또는 Microsoft로 계속합니다.",
    "1": "초기 설정에서 메일과 캘린더를 연결합니다.",
    "2": "Townie 이름을 정하고 자동으로 작성된 프로필을 확인합니다."
  },
  "fambot": {
    "0": "공식 홈에서 Google, Apple, Microsoft, 이메일 중 가입 방식을 고릅니다.",
    "1": "자녀와 학교 정보를 입력한 뒤 메일과 캘린더를 연결합니다.",
    "2": "채팅과 일일 문자 요약을 받을 전화번호를 입력합니다."
  },
  "dots": {
    "0": "이용 자격이 있는 ChatGPT 계정이나 워크스페이스에서 dot을 엽니다. 별도 가입 절차는 안내되지 않았습니다.",
    "1": "ChatGPT 데스크톱 웹이나 앱, 최신 모바일 앱에서 첫 dot을 만들고 초기 설정을 진행합니다.",
    "2": "필요하면 이름과 캐릭터를 정하고 사용할 앱과 권한을 고릅니다."
  },
  "instinct": {
    "0": "공식 홈에서 ‘Text Instinct’를 눌러 시작 화면으로 이동합니다.",
    "1": "전화번호를 입력하고 ‘Send code’를 누릅니다.",
    "2": "받은 코드로 인증합니다. 첫 가입의 인증 후 절차는 확인되지 않았습니다."
  },
  "poke": {
    "0": "‘Get Started’에서 이름을 입력하고 ‘Continue’를 누릅니다.",
    "1": "이름을 입력한 뒤 인증하는 순서는 공개 화면에서 확인되지 않았습니다.",
    "2": "가입을 마치면 Apple Messages, Telegram, WhatsApp, RCS 중 지원되는 채널에서 첫 메시지를 보냅니다."
  },
  "pally": {
    "0": "별도 가입이나 앱 설치 없이 iMessage, RCS, WhatsApp, Telegram 중 하나를 고릅니다.",
    "1": "선택한 메신저에서 팰리에게 첫 메시지를 보냅니다.",
    "2": "답장이 오면 대화를 이어갑니다. 메일과 캘린더는 필요할 때 연결합니다."
  },
  "orbits": {
    "0": "공식 홈의 ‘Get Orbits’를 눌러 앱을 받습니다.",
    "1": "Orbits 계정을 등록합니다. 입력 항목과 인증 방법은 확인되지 않았습니다.",
    "2": "등록 후 처음 나오는 화면은 확인되지 않았습니다."
  },
  "wajo": {
    "0": "공식 사이트에서 ‘Sign up’을 엽니다.",
    "1": "이메일과 8자 이상의 비밀번호를 입력하고 ‘Continue’를 누릅니다.",
    "2": "이메일로 받은 코드로 주소를 인증합니다."
  },
  "skye": {
    "0": "등록 당시 iPhone에서는 iOS 26 이상이 필요했습니다.",
    "1": "공개됐던 개인정보처리방침은 Apple 외에 Google 로그인도 언급합니다. 실제로 선택할 수 있는 화면은 확인되지 않았습니다.",
    "2": "이전 앱 설명은 메일이나 캘린더 연결을 선택 사항으로 안내했습니다."
  },
  "szn": {
    "0": "공식 홈페이지에서 ‘Get started’를 눌러 인증 화면을 엽니다.",
    "1": "‘Continue with Apple’ 또는 ‘Continue with Google’을 고릅니다.",
    "2": "인증 뒤 가입을 마치는 절차는 공개 화면에서 확인되지 않았습니다."
  },
  "tab": {
    "0": "‘Text Tab’에서 비공개 베타 양식을 엽니다.",
    "1": "이름과 국가 코드, 휴대전화 번호를 입력합니다. 문자 수신에 동의하고 ‘Sign up’을 누릅니다.",
    "2": "Tab에 첫 문자를 보내 대화를 시작합니다."
  },
  "rene": {
    "0": "공식 FAQ에서 ‘Sign up’을 엽니다.",
    "1": "휴대전화 번호를 입력하고 ‘Continue’를 누릅니다.",
    "2": "문자로 받은 코드로 번호를 인증합니다."
  }
};

const featureFields = setupResearch.fields;
const skyeAccess = {
  storeRecord: 'https://apps.apple.com/us/app/skye-personal-ai-agent/id6748042747?platform=vision',
  usLookup: 'https://itunes.apple.com/lookup?id=6748042747&country=us',
  krLookup: 'https://itunes.apple.com/lookup?id=6748042747&country=kr',
  terms: 'https://skyeapp.ai/terms',
  install: '미국 App Store에 등록된 이력이 있습니다. 미국·한국 스토어를 조회했으나 현재 설치 가능한지는 확인되지 않았습니다.',
  account: '공개됐던 약관은 Apple로 로그인해 계정을 만들도록 안내했습니다. 현재 가입 방식과 초대 필요 여부는 확인되지 않았습니다.',
  price: '미국 스토어 등록본의 다운로드 가격은 무료였습니다. 현재 사용 요금은 확인되지 않았습니다.',
};
const visibleStatus = (value, id) => id === 'skye' ? '설치 확인 필요' : ({
  '즉시 가입':'바로 가입', '초대제':'초대 필요', '대기열(Waitlist)':'대기 등록',
  '프라이빗 베타':'비공개 베타',
})[value] || value;

const photoNotes = {
  muse:'이미지를 만들고 편집하거나 올린 사진의 내용을 읽을 수 있습니다.',
  tomo:'사진 편집을 안내합니다. 새 이미지 생성은 미확인입니다.',
  grokbot:'이미지를 만들거나 참조 이미지를 바탕으로 새 이미지를 만들 수 있습니다.',
  pickle:'설명을 바탕으로 포스터와 썸네일을 만듭니다. 사진 인식 범위는 미확인입니다.',
  hark:'콘텐츠 정책에 이미지 생성이 명시됩니다. 플랫폼별 이용 경로와 사진 인식은 미확인입니다.',
  keyring:'개인정보처리방침은 이미지 생성과 첨부 사진 처리를 설명합니다. 인식 범위는 미확인입니다.',
  stanley:'구형 LinkedIn판의 이미지 생성은 확인됐습니다. 현재 통합판의 안내는 첨부와 기존 사진 캐러셀까지입니다. 생성 승계와 사진 분석은 미확인입니다.',
  martin:'웹과 iOS 앱에서 올린 PNG·JPG·HEIC 사진의 내용을 읽습니다.',
  ohai:'사진·스크린샷·전단에서 날짜와 일정을 읽습니다. 이미지 생성은 미확인입니다.',
  cue:'사진 속 오류 코드를 읽고 사진을 편집하는 공식 사례가 있습니다. 텍스트로 새 이미지를 만드는 기능은 미확인입니다.',
  iris:'사진 내용을 읽고 답하거나 요청에 따라 이미지와 목업을 만듭니다.',
  mailbox:'방에 이미지를 올려 미리 보고 공유할 수 있습니다. 생성은 연결한 외부 비서가 맡습니다.',
  caddy:'영수증 사진이나 화면 캡처에서 상호·날짜·금액을 읽습니다. 이미지 생성은 미확인입니다.',
  vooy:'대화에 올린 사진을 참고해 이미지를 만들거나 편집합니다.',
  miso:'여권 저장과 첨부물 수집은 확인됐습니다. 사진 인식·생성 기능은 미확인입니다.',
  town:'iPhone의 HEIC 사진을 읽습니다. 공식 업데이트는 비서가 만든 이미지도 소개합니다.',
  fambot:'학교 안내문이나 일정표를 채팅으로 보내면 사진에서 일정 정보를 읽습니다.',
  dots:'인터뷰 자료와 사진을 주고 캡션 초안을 요청하는 사례가 있습니다. 일반 이미지 생성은 미확인입니다.',
  instinct:'Instinct끼리 주고받은 원본 이미지를 받은 쪽이 분석·편집합니다. 일반 채팅 첨부에도 같은 기능을 제공하는지는 미확인입니다.',
  poke:'표처럼 데이터가 든 이미지에서 정보를 읽습니다. 이미지 생성은 미확인입니다.',
  pally:'보낸 사진을 읽고 저장할 수 있습니다. 공식 변경 기록에 이미지 생성도 있습니다.',
  orbits:'Google Play에는 선택적으로 사진을 수집한다고 적혀 있습니다. 사진 읽기·생성·편집 기능은 미확인입니다.',
  wajo:'Fo는 사진과 화면 캡처에서 내용을 읽습니다.',
  skye:'정책상 사진은 프로필 저장용입니다. 기능의 입력으로 사진을 쓰는 것은 향후 범위입니다.',
  szn:'작업을 요청할 때 사진을 보낼 수 있습니다. 이미지 생성은 미확인입니다.',
  tab:'화면 캡처 속 상품을 찾거나 사진을 편집하고 새 이미지를 만들 수 있습니다.',
  rene:'웹사이트 갤러리에 쓸 이미지를 만드는 공식 사례가 있습니다.',
  ollie:'서비스가 종료됐습니다. 운영 당시에도 사진 생성은 지원하지 않았습니다.',
};

const videoNotes = {
  muse:'Instagram을 연결하면 저장한 레시피 릴스를 장보기 목록으로 바꿀 수 있습니다. 일반 영상 파일 생성·편집·분석은 미확인입니다.',
  tomo:'동영상을 볼 수 있습니다. 영상 생성은 미확인입니다.',
  grokbot:'영상 파일을 첨부하거나 텍스트·이미지로 짧은 영상을 만들 수 있습니다.',
  pickle:'영상 첨부·저장을 안내합니다. 개인정보처리방침의 프레임 분석은 통화 중 카메라에 한합니다. 보낸 영상의 분석이나 영상 생성·편집은 미확인입니다.',
  hark:'개인정보처리방침에 이미지나 기존 영상을 바탕으로 새 영상을 만드는 기능이 명시돼 있습니다.',
  keyring:'사진·파일 보관과 사진 뷰어를 안내합니다. 영상 생성·편집·분석은 미확인입니다.',
  stanley:'릴스의 구조를 분석해 대본에 활용합니다. 영상 파일 생성·편집은 미확인입니다.',
  martin:'YouTube 검색을 연결할 수 있습니다. 영상의 내용 분석이나 생성·편집은 미확인입니다.',
  ohai:'미국 iOS 스토어에서 영상으로 일정을 전달하는 기능을 안내합니다. 영상 생성은 미확인입니다.',
  cue:'Cue의 영상 생성·편집·분석은 미확인입니다. 제품 소개 영상은 별도 제품인 Manus Studio로 만들었습니다.',
  iris:'공식 앱 다운로드 페이지에 영상 생성이 나옵니다. 두 스토어의 최근 업데이트에는 세부 설명이 없습니다.',
  mailbox:'자체 영상 생성 기능은 없습니다. 연결한 비서나 도구가 만든 영상 파일과 링크를 공유할 수 있습니다.',
  caddy:'회의 노트와 전사본을 읽습니다. 영상 생성·편집·분석은 미확인입니다.',
  vooy:'사용자가 만든 MCP를 연결해 영상을 편집한 사례가 있습니다. 기본 기능인지는 미확인입니다.',
  miso:'공개 설명은 여행 관리 중심입니다. 영상 생성·편집·분석은 미확인입니다.',
  town:'Canva MCP로 디자인을 고쳐 내보낼 수 있습니다. MP4 출력은 Canva 기능이며 Town의 영상 분석은 미확인입니다.',
  fambot:'공개 영상은 사용법 안내입니다. 사용자 영상 생성·편집·분석은 미확인입니다.',
  dots:'앱 변경을 보여 주는 영상을 PR에 첨부한 공식 사례가 있습니다. 범용 영상 생성·분석은 미확인입니다.',
  instinct:'개인정보처리방침에는 영상 업로드가 데이터 항목으로 나옵니다. 영상 생성·편집·분석 기능은 미확인입니다.',
  poke:'Upload-Post의 MCP를 연결하면 FFmpeg로 링크 영상의 구간을 자를 수 있습니다. 자체 영상 생성·분석은 미확인입니다.',
  pally:'참고 이미지로 영상을 만들고 저장한 영상의 편집·연장과 자막 추가를 할 수 있습니다.',
  orbits:'가정 재고 안내에 외부 클라우드에 영상을 보관하는 방법이 나옵니다. 영상 생성·편집·분석은 미확인입니다.',
  wajo:'도움말은 영상회의 참여 제한을 안내합니다. 스토어의 영상 수집 항목과 별개로 영상 생성·편집·분석은 미확인입니다.',
  skye:'개인정보처리방침에서 영상은 향후 데이터 항목입니다. 현재 약관에 명시된 범위는 요약·추천·카드·오디오 브리핑입니다.',
  szn:'공식 사용법의 입력은 문자·음성 메모·사진·전달 메일입니다. 제품 페이지 영상은 소개용입니다.',
  tab:'보낸 클립을 완성 영상으로 편집하는 공식 예시가 있습니다.',
  rene:'공식 사례에서 PDF와 표 처리를 확인했습니다. 영상 생성·편집·분석은 미확인입니다.',
  ollie:'서비스가 종료됐습니다.',
};

const apiNotes = {
  muse:'외부 사업자가 Poppy를 구현하면 그 API·MCP·에이전트를 연결할 수 있습니다. Muse를 호출하는 공개 API는 미확인입니다.',
  tomo:'정책의 Google API는 Tomo가 내부에서 사용합니다. Tomo의 공개 API·MCP·웹훅·봇 배포는 미확인입니다.',
  pickle:'11월 10일 비서 답변에는 내부 CLI의 Slack 전송(60MB), 커넥터 연결이 나옵니다. 공개 API는 미확인이고 답변 내용은 독립 검증 전입니다.',
  cue:'Manus API v2에 Cue 에이전트가 포함됩니다. API 키로 조회·수정하고 대화에 메시지를 보낼 수 있습니다.',
};

const revisions = {photo:photoNotes, video:videoNotes, api_bot:apiNotes};

function featureNote(key, id, value) {
  return editedFeatures[id]?.[key] || revisions[key]?.[id] || value.text;
}

function fieldSource(parent, url, label) {
  if (!/^https:\/\//i.test(url || '')) return;
  const anchor = make('a', label || new URL(url).hostname, 'source');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.referrerPolicy = 'no-referrer';
  parent.append(anchor);
}

function disclosure(parent, label, open = false) {
  const node = make('details', null, 'disclosure');
  node.open = open;
  node.append(make('summary', label));
  parent.append(node);
  return node;
}

function entryLink(label, url, primary = false) {
  const anchor = make('a', label, primary ? 'action action-primary' : 'action');
  anchor.href = url;
  anchor.referrerPolicy = 'no-referrer';
  return anchor;
}

function officialRoutes({id, setup}) {
  if (setup.retired) return [];
  const data = setupResearch.assistants[id];
  const {web} = data.install;
  const android = data.install.android || (id === 'wajo' ? officialMedia[id].source : '');
  const ios = id==='skye' ? '' : data.install.ios || (['rene','orbits'].includes(id) ? officialMedia[id].source : '');
  const region = ios.includes('/kr/') ? '한국' : ios.includes('/us/') ? '미국' : '';
  const playUS = id === 'muse' && data.signup.sources.find(url=>url.includes('play.google.com/')&&url.includes('gl=US'));
  return [
    [web, id==='skye' ? '개발사 사이트' : /베타|대기열/.test(setup.status) ? '공식 안내' : '공식 웹사이트', null],
    [ios, 'App Store' + (region ? ' (' + region + ')' : ''), 'iPhone'],
    [playUS || android, playUS ? 'Android · Muse from Meta (미국)' : 'Android · Google Play', 'Android'],
  ].filter(([url])=>url);
}

function renderEntry(parent, {id, setup}) {
  const mailbox = setupResearch.assistants[id].mailbox;
  const direct = mailbox.status === '직접 지원';
  const conditional = mailbox.status.startsWith('조건부');
  const address = new URL('https://mailbox.arsen-ai.com/app');
  address.searchParams.set('from', 'setup-' + id);
  const top = make('div', null, 'detail-top span');
  const actions = make('div', null, 'entry-actions');
  actions.append(entryLink(direct ? '우편함에서 연결' : '우편함 열기', address.href, true));
  for (const [url,name] of officialRoutes({id,setup})) {
    const anchor = entryLink(name,url);
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.setAttribute('aria-label',name+' (새 창)');
    actions.append(anchor);
  }
  top.append(actions);
  parent.append(top);
  const connection = make('div', null, 'entry-mailbox');
  const unsupported = mailbox.status === '미지원';
  const info = disclosure(connection, direct ? '우편함 연결 순서' : conditional ? '우편함 연결 미확인' : unsupported ? '우편함 연결 미지원' : '우편함에 자동 연결되지 않습니다');
  const note = id==='tomo' ? '문자와 앱으로 사용합니다. 우편함 자동 연결 대상에는 포함되지 않습니다.'
    : id==='mailbox' ? '비서 추가에서 로컬 MCP(stdio), HTTP 헤더 또는 GET 주소를 고릅니다. 방별 열쇠를 발급한 뒤 읽기와 답글을 확인합니다.'
    : id==='skye' ? '우편함 자동 연결 대상에 포함되지 않습니다.'
    : mailbox.text;
  info.append(make('p', note));
  fieldSource(info, mailbox.source, '우편함 도움말');
  connection.classList.add('span');
  parent.append(connection);
}

function renderProductMedia(parent,id) {
  const media = officialMedia[id];
  const figure = make('figure',null,'product-media');
  const caption = make('figcaption');
  const unavailable = () => {
    figure.querySelector('img')?.remove();
    caption.querySelector('[data-media-zoom]')?.remove();
    caption.prepend(make('span',media?.unavailable || '공식 앱 화면을 불러오지 못했습니다.','hint'));
  };
  if (media?.file) {
    const img = make('img');
    img.src = '/ai-assistants/setup/media/' + media.file;
    img.alt = media.alt || media.product + ' 공식 앱 화면';
    img.width = media.width;
    img.height = media.height;
    img.addEventListener('error',unavailable,{once:true});
    figure.append(img);
  } else unavailable();
  fieldSource(caption, media?.source, media?.file ? media.kind : '공식 페이지');
  if (media?.file) {
    const zoom = make('a', '화면 크게 보기', 'source');
    zoom.href = '/ai-assistants/setup/media/' + media.file;
    zoom.target = '_blank';
    zoom.rel = 'noopener';
    zoom.dataset.mediaZoom = '';
    caption.append(zoom);
  }
  figure.append(caption);
  parent.append(figure);
}

const featurePaths = {
  photo:'M3 5h18v14H3z M4 16l5-5 4 4 3-3 4 4 M16 8h1',
  video:'M3 5h18v14H3z M10 8l6 4-6 4z',
  vm:'M3 4h18v13H3z M8 21h8 M12 17v4',
  api_bot:'M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 5l-4 14',
  call:'M6 3l4 5-2 2a13 13 0 0 0 6 6l2-2 5 4-2 3C10 21 3 14 3 5z',
  messenger:'M3 4h18v13H9l-6 4z M7 9h10 M7 13h7',
  calendar_mail:'M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18',
  browser:'M3 4h18v16H3z M3 9h18 M6 6.5h1 M9 6.5h1',
  memory:'M8 4h8l3 3v10l-3 3H8l-3-3V7z M9 9h6 M9 13h6',
  files:'M5 3h9l5 5v13H5z M14 3v5h5 M8 12h8 M8 16h8',
};

function featureIcon(key) {
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 24 24');
  svg.setAttribute('aria-hidden','true');
  const path=document.createElementNS(ns,'path');
  path.setAttribute('d',featurePaths[key]);
  svg.append(path);
  return svg;
}

function renderFeatures(parent, id) {
  const container = section(parent, '지원 기능', 'span feature-section');
  const list = make('div', null, 'feature-list');
  const statuses = {yes:'지원', no:'미지원', linked:'별도 연결', unknown:'미확인'};
  for (const [key, name] of featureFields) {
    const value = setupResearch.assistants[id].features[key];
    const status = value && value.source && Object.hasOwn(statuses, value.status) ? value.status : 'unknown';
    const row = make('details',null,'feature-item');
    row.dataset.key = key;
    const summary = make('summary');
    const field = make('span',key==='video' ? '영상' : key==='photo' ? '사진' : name,'feature-name');
    const label = make('span', statuses[status], 'feature-state');
    label.dataset.state = status;
    summary.append(featureIcon(key),field,label);
    const content = make('div',null,'feature-note');
    if (value?.text) content.append(make('p', featureNote(key,id,value)));
    else content.append(make('span', '—', 'hint'));
    if (value?.kind.includes('비서 답변')) {
      content.append(make('small', value.kind, 'source-kind'));
      fieldSource(content, value.source, '공식 안내');
    } else if (value?.source) {
      fieldSource(content, value.source, new URL(value.source).hostname);
    }
    row.append(summary,content);
    list.append(row);
  }
  container.append(list);
}

function renderSignup(parent, {id, setup}) {
  const box = disclosure(parent, id==='skye' ? '등록 당시 이용 안내' : '가입 순서');
  if (setup.retired) {
    box.append(make('p', '서비스가 종료되어 새로 가입할 수 없습니다.'));
    return;
  }
  const research = setupResearch.assistants[id].signup;
  // The current public entry uses space keys or invitations. Keep the verified 306 path for Mailbox itself.
  const completed = id === 'mailbox' ? [
    '우편함 입장 화면에서 받은 열쇠나 초대 링크를 사용합니다.',
    '공간에 들어가 방을 열고 비서 추가에서 연결할 종류를 선택합니다.',
    '공식 안내에 따라 방 열쇠 권한을 확인하고 연결을 점검합니다.',
  ] : research.steps;
  const steps = make('ol');
  for (const [index, step] of completed.entries()) steps.append(make('li', editedSignup[id]?.[index] || step));
  const sources = id==='mailbox' ? ['https://mailbox.arsen-ai.com/help.html'] : research.sources;
  if (sources.length) box.append(steps, links(sources.map(url=>({url}))));
  else box.append(steps);
}

function renderFirstRun(parent, setup) {
  const panel = section(parent, '토모 첫 3분', 'span first-run-example');
  const steps = make('ol');
  steps.append(make('li', '문자 수신과 iOS 앱 알림을 켭니다.'));
  const send = make('li', '목표와 확인 시각을 문자로 보냅니다.');
  send.append(make('blockquote', setup.prompts[0].text.replace('[예: 매일 30분 운동·시험 공부]', '매일 30분 운동')));
  steps.append(send, make('li', '답장에 적힌 목표와 확인 시각을 봅니다.'));
  panel.append(steps);
}

const social = [
  ['카톡 공지방','https://open.kakao.com/o/gm9tRoJh','M3 5h18v14H3z M3 6l9 7 9-7'],
  ['카톡 대화방','https://open.kakao.com/o/p5VXOZFi','M3 4h18v13H9l-6 4z M7 9h10 M7 13h7'],
  ['1:1 문의','https://open.kakao.com/o/s88zv6pf','M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0z M5 21v-2a7 7 0 0 1 14 0v2'],
  ['Threads','https://www.threads.com/@arsene.94','M3 4h18v13h-7l-4 4v-4H3z M7 9h10 M7 13h7'],
  ['Instagram','https://www.instagram.com/arsene.ai/','M3 3h18v18H3z M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0z M17 7h1'],
  ['YouTube','https://www.youtube.com/@Arsene-ai','M3 5h18v14H3z M10 8l6 4-6 4z'],
  ['홈페이지','https://arsen-ai.com/','M2 12l10-9 10 9 M5 10v11h14V10 M10 21v-7h4v7'],
];

function socialLinks(parent) {
  const ns = 'http://www.w3.org/2000/svg';
  for (const [label, address, line] of social) {
    const url = new URL(address);
    url.searchParams.set('from', 'setup');
    const link = entryLink(label, url.href);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', label + ' (새 창)');
    const icon = document.createElementNS(ns, 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', line);
    icon.append(path);
    link.prepend(icon);
    parent.append(link);
  }
}

function initCommunity() {
  socialLinks($('community-desktop'));
  socialLinks($('community-links'));
  const dialog = $('community');
  let trigger;
  for (const button of [$('community-menu'), $('community-bottom')]) {
    button.addEventListener('click', () => {
      trigger = button;
      dialog.showModal();
    });
  }
  $('community-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => trigger?.focus({preventScroll:true}));
  $('share-page').addEventListener('click', async () => {
    const result = $('share-result');
    result.hidden = true;
    const url = document.querySelector('link[rel=canonical]').href;
    if (navigator.share) {
      try {
        await navigator.share({title:document.title,url});
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    const copied = await copyText(url);
    result.hidden = false;
    result.textContent = copied ? '공개 가이드 주소를 복사했습니다.' : '주소를 복사하지 못했습니다. ';
    if (!copied) {
      const link = make('a', url);
      link.href = url;
      result.append(link);
    }
  });
}
