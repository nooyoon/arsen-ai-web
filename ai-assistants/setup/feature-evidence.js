const setupResearch = {
  "fields": [
    [
      "photo",
      "사진 생성/인식"
    ],
    [
      "video",
      "영상 생성/분석"
    ],
    [
      "vm",
      "VM(가상 컴퓨터)"
    ],
    [
      "api_bot",
      "API·봇화"
    ],
    [
      "call",
      "전화·음성 통화"
    ],
    [
      "messenger",
      "메신저 연동"
    ],
    [
      "calendar_mail",
      "일정·메일"
    ],
    [
      "browser",
      "브라우저 조작"
    ],
    [
      "memory",
      "장기 기억"
    ],
    [
      "files",
      "파일 읽기·생성"
    ]
  ],
  "assistants": {
    "muse": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "이미지를 생성·편집하고 업로드된 이미지 파일을 읽을 수 있다.",
          "source": "https://www.meta.com/ko-kr/help/superintelligence/2074655449783957/",
          "kind": "공식 자료"
        },
        "video": {
          "status": "linked",
          "text": "Meta는 연결된 Instagram 계정의 저장 레시피 릴스를 장보기 목록으로 바꾸는 기능을 명시한다(같은 계정 센터에서는 자동 연결); 일반 영상 파일의 생성·편집·분석은 확인되지 않았다.",
          "source": "https://about.fb.com/news/2026/11/muse-now-available-in-the-uk-muse-does-the-work-you-stay-in-control/",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "yes",
          "text": "사용자별로 브라우저가 설치된 영구적·격리형 Linux VM을 제공한다.",
          "source": "https://muse.ai/security-and-privacy",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "linked",
          "text": "Poppy를 구현한 외부 사업자의 API·MCP·에이전트와 연동한다. 개인 Muse 호출용 공개 API는 미확인.",
          "source": "https://muse.ai/blog/poppy-personal-agent-protocol",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "Meta 도움말에 공개 번호가 있는 미국 사업체로 전화 대행이 명시된다. 한국 지원은 미확인.",
          "source": "https://help.meta.com/requests/1088631730352171",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "linked",
          "text": "WhatsApp 계정을 연결하면 채팅할 수 있다. 국가·계정에 따라 제공 여부가 다르다.",
          "source": "https://faq.whatsapp.com/1516007700293140?cms_platform=iphone",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "외부 메일·캘린더를 커넥터로 연결하고 접근 권한을 지정한다.",
          "source": "https://www.meta.com/ko-kr/help/superintelligence/1687253048996149/",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "실제 브라우저에서 사이트 이동, 양식 작성, 예약 등을 수행한다.",
          "source": "https://muse.ai/blog/how-we-designed-muse",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "대화 간 유지되는 메모리를 사용자가 확인하고 수정할 수 있다.",
          "source": "https://www.meta.com/ko-kr/help/superintelligence/995796179982326/",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "PDF·문서·스프레드시트 등 파일을 읽고 요약·수정·생성한다.",
          "source": "https://www.meta.com/ko-kr/help/superintelligence/2074655449783957/",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://muse.ai/",
        "ios": "https://apps.apple.com/us/app/muse-from-meta/id6760173601",
        "android": "https://play.google.com/store/apps/details?id=com.facebook.aura",
        "start": "초대제 없음 · muse.ai 또는 미국 App Store에서 휴대폰 번호·이메일로 바로 가입",
        "account": "휴대폰 번호 또는 이메일 주소(SMS 알림 수신 가능). iOS(미국 스토어)·웹·macOS·WhatsApp 지원.",
        "price": "무료(주간 한도) / Power 월 $20 / Maximum 월 $100"
      },
      "mailbox": {
        "status": "조건부·확인 필요",
        "text": "우편함 v2.13.0 종류 카드에 주소(GET) 초기값이 있으나 뮤즈 외부 HTTP/stdio 실제 왕복은 미확인입니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "주소(GET) 초기값 안내(실왕복 미확인)"
      },
      "signup": {
        "steps": [
          "미국: App Store에서 Meta Platforms, Inc.의 Muse from Meta(iOS 18 이상)를 확인했고, 미국 Google Play에는 설치 버튼이 표시된다. 한국: 같은 앱 ID의 App Store 페이지는 404이며, Google Play는 한국어 상세 페이지가 열리지만 설치 가능 여부는 미확인.",
          "웹: muse.ai의 ‘로그인 또는 계정 만들기’에서 휴대폰 번호 또는 이메일을 입력하고 ‘계속’을 누르는 방식이다. 공식 도움말상 앱과 웹 모두 기존 Meta 계정을 쓸 수 있고, 새 Meta 계정은 Facebook·Instagram 계정 또는 이메일·전화번호로 만들 수 있다.",
          "계정 연결 후 Muse의 채팅 탭에서 시작한다. 앱·웹의 세부 인증 화면과 한국 번호·한국 계정으로 실제 가입을 완료할 수 있는지는 미확인. 한국어 화면이 열린다는 사실만으로 한국 출시를 확인할 수는 없다."
        ],
        "sources": [
          "https://muse.ai/",
          "https://apps.apple.com/us/app/muse-from-meta/id6760173601",
          "https://apps.apple.com/kr/app/muse-from-meta/id6760173601",
          "https://play.google.com/store/apps/details?id=com.facebook.aura&hl=en_US&gl=US",
          "https://play.google.com/store/apps/details?id=com.facebook.aura&hl=ko&gl=KR",
          "https://www.meta.com/ko-kr/help/superintelligence/1331373868832401/",
          "https://www.meta.com/ko-kr/help/superintelligence/1303670544995562/"
        ]
      }
    },
    "tomo": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "공식 소개와 출시 블로그 모두 사진 편집을 명시하므로 사진 생성 여부와 무관하게 기준을 충족한다.",
          "source": "https://www.tomo.ai/about",
          "kind": "공식 자료"
        },
        "video": {
          "status": "yes",
          "text": "공식 소개에 영상 시청 기능이 명시된다. 영상 생성은 미확인.",
          "source": "https://www.tomo.ai/blog/introducing-tomo",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "unknown",
          "text": "Dachi 출시 글의 하위 에이전트는 내부 작업 분배 기능이며, FAQ·블로그·App Store 버전 기록은 격리 VM이나 코드·OS 실행 환경을 명시하지 않는다.",
          "source": "https://www.tomo.ai/blog/dachi-1-0",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "unknown",
          "text": "개인정보처리방침은 Tomo가 사용하는 Google API와 크리에이터용 댓글 자동응답을 설명하지만, FAQ·블로그·App Store 버전 기록에는 Tomo 공개 API·MCP·웹훅·커스텀 봇 배포가 명시되지 않는다.",
          "source": "https://www.tomo.ai/privacy",
          "kind": "미확인"
        },
        "call": {
          "status": "yes",
          "text": "공동창업자의 Tomo Voice 프리뷰 발표에 따르면 기존에 문자로 대화하던 번호로 전화해 Tomo와 실시간 양방향 통화를 할 수 있다; 제3자 전화 대행은 확인되지 않았다.",
          "source": "https://x.com/justoutquan/status/2098124865324843010",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "iMessage와 앱 안에서 직접 대화할 수 있고 그룹 채팅에도 참여한다.",
          "source": "https://apps.apple.com/us/app/tomo-your-personal-ai/id6757726935",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "외부 캘린더와 이메일을 연결해 관리한다.",
          "source": "https://tomo.ai/faq",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "Tomo 공식 계정은 에이전트가 이용자를 대신해 웹 작업을 수행한다고 밝혔고, 공급사 Browser Use는 Tomo의 브라우저 자동화를 지원한다고 명시했다.",
          "source": "https://x.com/tomo/status/2118505105322565939",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "공식 스토어 설명에 대화가 바뀌어도 맥락이 유지된다고 명시된다.",
          "source": "https://apps.apple.com/us/app/tomo-your-personal-ai/id6757726935",
          "kind": "공식 자료"
        },
        "files": {
          "status": "unknown",
          "text": "개인정보처리방침은 Google Drive API 사용과 채팅 첨부 수신을 안내하지만, FAQ·블로그·App Store 버전 기록에는 PDF·문서·표 파일의 내용 읽기·생성·내보내기가 명시되지 않는다.",
          "source": "https://www.tomo.ai/privacy",
          "kind": "미확인"
        }
      },
      "install": {
        "web": "https://www.tomo.ai/",
        "ios": "https://apps.apple.com/us/app/tomo-your-personal-ai/id6757726935",
        "android": "",
        "start": "초대제 없음 · tomo.ai에서 'Text Tomo'로 문자 시작 또는 iOS 앱 설치 후 즉시 이용",
        "account": "휴대폰 번호(SMS/iMessage) 또는 iOS 앱 설치. 웹(tomo.ai)의 'Text Tomo'로 문자 전송 시 바로 시작.",
        "price": "무료 앱 (세부 유료 구독 로그인 후 확인)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "문자·전용 앱 중심이라 아르센 우편함(v2.13.0) 자동 연결 대상에 해당하지 않습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "연결 경로 미지원"
      },
      "signup": {
        "steps": [
          "공식 사이트 tomo.ai를 연다. 미국 App Store에는 Mapo Labs의 Tomo: Your Personal AI가 등록돼 있다.",
          "사이트에서 ‘Get started’ 또는 ‘Text Tomo’를 선택해 문자 대화를 연다.",
          "첫 메시지를 보내 사용을 시작하는 방식이다. iOS 앱에서 별도로 계정을 만들거나 인증하는 단계는 미확인."
        ],
        "sources": [
          "https://www.tomo.ai/",
          "https://tomo.ai/contact",
          "https://apps.apple.com/us/app/tomo-your-personal-ai/id6757726935"
        ]
      }
    },
    "grokbot": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "이미지 생성과 참조 이미지를 바탕으로 한 생성이 가능하다.",
          "source": "https://docs.x.ai/grok-bot/files-and-results",
          "kind": "공식 자료"
        },
        "video": {
          "status": "yes",
          "text": "영상 파일을 첨부할 수 있고 텍스트·이미지에서 짧은 영상을 생성한다.",
          "source": "https://docs.x.ai/grok-bot/files-and-results",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "yes",
          "text": "지속형 클라우드 컴퓨터를 제공한다. 같은 계정의 여러 봇이 브라우저·파일·세션을 공유한다.",
          "source": "https://docs.x.ai/grok-bot/computer-and-apps",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "yes",
          "text": "앱에서 별도 봇을 만들고 루틴을 웹훅으로 실행할 수 있다. 범용 봇 호출 API는 미확인.",
          "source": "https://docs.x.ai/grok-bot/skills-routines-and-automations",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "앱 내 실시간 음성 통화와 미국 내 사업체 대상 전화 대행을 지원한다.",
          "source": "https://docs.x.ai/grok-bot/chat-and-collaboration",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "linked",
          "text": "Slack·Teams 연동을 지원한다. X Chat 연동은 계정별로 순차 제공된다.",
          "source": "https://x.ai/bot",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Google Calendar·Gmail 등을 연결해 일정과 메일을 확인하고 처리한다.",
          "source": "https://docs.x.ai/grok-bot/computer-and-apps",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "클라우드 브라우저에서 웹사이트를 조작하고 반복 작업을 자동화한다.",
          "source": "https://docs.x.ai/grok-bot/computer-and-apps",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "작업을 넘길 때마다 선호도와 맥락을 유지하고 시연한 절차를 기억한다.",
          "source": "https://apps.apple.com/us/app/grok-bot/id6794501026",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "PDF·Office 파일 등을 읽고 문서·스프레드시트·슬라이드를 생성한다.",
          "source": "https://docs.x.ai/grok-bot/files-and-results",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://x.ai/bot",
        "ios": "https://apps.apple.com/us/app/grok-bot/id6794501026",
        "android": "",
        "start": "베타 종료·공개 출시 · x.ai/bot에서 macOS 다운로드 또는 iOS Grok Bot 앱으로 바로 시작",
        "account": "xAI 계정 및 유료 플랜(Premium 월 $30 / Super 월 $100 / Ultra 월 $200, 또는 Teams·Enterprise). macOS(Apple Silicon)·iOS·Slack 지원.",
        "price": "Premium 월 $30 / Super 월 $100(3.5배) / Ultra 월 $200(12배) · Teams·Enterprise 별도(주간 사용량 한도)"
      },
      "mailbox": {
        "status": "조건부·확인 필요",
        "text": "Grok Bot은 MCP·Slack을 지원하지만 우편함 v2.13.0의 로컬 stdio 어댑터 호환 및 직접 왕복은 미확인이며, 우편함에 Slack 브리지는 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "MCP/Slack 지원(우편함 로컬 stdio 미확인)"
      },
      "signup": {
        "steps": [
          "x.ai/bot에서 데스크톱 앱을 받거나 미국 App Store에서 Grok Bot을 설치한다.",
          "데스크톱의 시작 화면에서 ‘Sign in’을 선택하고 브라우저에서 Cursor 계정 인증을 완료한다. 적격 플랜 또는 지원되는 Grok 구독·계정 연결이 필요하다. 신규 Cursor 계정의 세부 가입 화면은 미확인.",
          "짧은 소개 후 첫 Grok Bot 채팅이 자동으로 열린다. 모바일은 같은 계정을 사용한다."
        ],
        "sources": [
          "https://x.ai/bot",
          "https://docs.x.ai/grok-bot/get-started",
          "https://apps.apple.com/us/app/grok-bot/id6794501026"
        ]
      }
    },
    "pickle": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "설명을 바탕으로 포스터·썸네일을 생성한다. 사진 인식 범위는 미확인.",
          "source": "https://pickle.com/help/chat/archive",
          "kind": "공식 자료"
        },
        "video": {
          "status": "unknown",
          "text": "채팅·보관함 도움말은 영상 첨부·저장을, 개인정보처리방침은 통화 중 카메라 프레임 분석을 명시하지만, 양쪽 스토어 업데이트·공식 연구 및 출시 글에도 영상 생성·편집이나 업로드·링크 영상 분석은 명시되지 않는다.",
          "source": "https://pickle.com/help/chat/basic-chat",
          "kind": "미확인"
        },
        "vm": {
          "status": "yes",
          "text": "공식 공개 문서에는 미확인이나, 비서 답변(2026-11-10 Slack 자가 설명) 기준 Linux 샌드박스 환경에서 CLI 도구를 실행함(독립 미검증).",
          "source": "https://pickle.com/help/tasks/delegate",
          "kind": "비서 답변"
        },
        "api_bot": {
          "status": "linked",
          "text": "공식 공개 API 문서는 미확인이나, 비서 답변(2026-11-10) 기준 내부 Pickle CLI로 Slack 업로드·전송(60MB 한도) 및 커넥터 연동 가능(독립 미검증).",
          "source": "https://pickle.com/help/start/what-is-pickle",
          "kind": "비서 답변"
        },
        "call": {
          "status": "yes",
          "text": "Pickle과 앱에서 음성 통화하거나 사업체·고객센터에 대신 전화하도록 요청할 수 있다.",
          "source": "https://pickle.com/help/start/what-is-pickle",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "linked",
          "text": "Slack 연결과 친구의 Pickle끼리 메시지 전달은 확인된다. 외부 메신저에서 직접 대화하는 기능은 미확인.",
          "source": "https://pickle.com/help/start/what-is-pickle",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "외부 메일·캘린더에 권한을 부여하면 예약 확인과 일정 변경 등을 확인한다.",
          "source": "https://pickle.com/help/connect/add-connection",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "브라우저에서 예약·주문 등 웹 작업을 수행하며 사용자가 진행 상황을 보거나 인계받을 수 있다.",
          "source": "https://pickle.com/help/tasks/delegate",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "기억을 유지하며 프로필의 Bubbles에서 열람·수정·삭제할 수 있다.",
          "source": "https://pickle.com/help/start/what-is-pickle",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "PPT·Word·Excel·PDF를 생성하고 파일을 첨부할 수 있다. 첨부 파일 분석 범위는 미확인.",
          "source": "https://pickle.com/help/chat/archive",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://pickle.com/",
        "ios": "https://apps.apple.com/us/app/pickle-your-personal-ai-agent/id6795790129",
        "android": "https://play.google.com/store/apps/details?id=com.pickle.client",
        "start": "초대코드·단계적 오픈 병행 · iOS·Android 앱 설치 또는 pickle.com에서 등록 후 초대코드·순차 승인으로 활성화",
        "account": "iOS(17.0+) 또는 Android 앱 설치 후 가입(초대코드·단계적 오픈 병행). 한국어 기본 지원.",
        "price": "무료 (일일 사용량 한도·04시 리셋 구조, 세부 수치 비공개 · 앱 내 구입/리셋권 별도)"
      },
      "mailbox": {
        "status": "조건부·확인 필요",
        "text": "우편함 v2.13.0에서 HTTP 헤더 방식 안내를 제공하지만, 피클 계정에서의 실제 우편함 답글 왕복은 별도 확인이 필요합니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "HTTP 헤더 초기값 안내(실답글 미확인)"
      },
      "signup": {
        "steps": [
          "pickle.com에서 App Store 또는 Google Play로 이동해 Pickle, Inc.의 모바일 앱을 설치한다.",
          "기기·국가에 따라 표시되는 로그인 방식을 선택한다. 공식 도움말에는 Apple·Google·Kakao·LINE 또는 전화번호 계정이 명시된다.",
          "전화번호 방식은 문자로 받은 일회용 코드로 인증한다. 첫 프로필 입력 순서와 소셜 로그인 이후 화면은 미확인. 공식 도움말의 이용 기준은 만 18세 이상이다."
        ],
        "sources": [
          "https://pickle.com/",
          "https://apps.apple.com/us/app/pickle-your-personal-ai-agent/id6795790129",
          "https://pickle.com/help/account/edit-account",
          "https://pickle.com/privacy-policy?lang=en"
        ]
      }
    },
    "hark": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "공식 콘텐츠 생성 정책은 사용자 입력에서 생성할 수 있는 결과물에 이미지를 명시한다; 플랫폼별 이용 경로와 사진 인식은 확인되지 않았다.",
          "source": "https://hark.com/content-generation-and-publication-policy",
          "kind": "공식 자료"
        },
        "video": {
          "status": "yes",
          "text": "공식 개인정보처리방침 제1조는 이미지를 영상으로, 기존 영상을 새 영상 또는 다른 영상으로 바꾸는 기능을 아바타 기능과 별개로 명시한다.",
          "source": "https://hark.com/privacy-policy",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "yes",
          "text": "Handoff에 사용자별 클라우드 컴퓨터와 브라우저가 제공된다. 범용 VM의 셸 접근은 미확인.",
          "source": "https://hark.com/",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "linked",
          "text": "Google·Outlook 등 외부 API와 MCP를 지원한다. Hark 자체의 공개 호출 API는 미확인. / 비서 답변(2026-11-29 실사용 확인): 안전 규칙상 외부 웹 보드의 지시 따르기·주기적 반복 확인 폴링은 거절함.",
          "source": "https://hark.com/articles/introducing-hark-pro",
          "kind": "공식 자료 + 비서 답변"
        },
        "call": {
          "status": "unknown",
          "text": "App Store 버전 기록은 음성 받아쓰기를, 공식 출시 글은 iMessage·RCS 문자 대화를 안내하며, FAQ·양쪽 스토어 설명·업데이트에는 전화 대행이나 실시간 양방향 음성 통화가 명시되지 않는다.",
          "source": "https://apps.apple.com/us/app/hark-pro/id6772362941",
          "kind": "미확인"
        },
        "messenger": {
          "status": "linked",
          "text": "Slack 연동을 지원하며 공개 시작 화면에 Messages로 문자 대화를 시작하는 옵션이 있다.",
          "source": "https://hark.com/framed-sign-in?theme=dark",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "메일·캘린더를 연동해 일정을 관리하고 주요 메시지를 정리한다.",
          "source": "https://apps.apple.com/us/app/hark-pro/id6772362941",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "Handoff가 사이트 탐색, 웹 양식 작성, 예약·주문 등을 처리한다.",
          "source": "https://apps.apple.com/us/app/hark-pro/id6772362941",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "사용자의 선호와 대화 맥락을 지속적으로 기억하고 삭제 요청을 지원한다.",
          "source": "https://hark.com/articles/introducing-hark-pro",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "PDF를 분석하고 스프레드시트와 슬라이드를 만든다.",
          "source": "https://apps.apple.com/us/app/hark-pro/id6772362941",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://hark.com/",
        "ios": "https://apps.apple.com/us/app/hark-pro/id6772362941",
        "android": "https://play.google.com/store/apps/details?id=com.hark.android",
        "start": "초대제 없음 · hark.com 또는 iOS·Android 앱에서 무료 티어(Hark Pro)로 바로 시작",
        "account": "Hark 계정 가입(초대제 없음). 웹·iOS·Android·macOS 앱 지원(공식 사이트는 macOS 네이티브 앱을 최우선 경험으로 안내).",
        "price": "무료(기본) / Pro² 월 $20 (2배) / Pro³ 월 $100 (10배)"
      },
      "mailbox": {
        "status": "미지원",
        "text": "아르센 우편함 v2.13.0 공식 도움말에 하크의 우편함 자동 연결 경로는 미지원으로 명시되어 있습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "자동 연결 미지원(공식 명시)"
      },
      "signup": {
        "steps": [
          "hark.com의 공개 시작 화면을 열거나 스토어에서 Hark Labs의 Hark Pro를 설치한다.",
          "웹의 ‘Continue with Google’ 또는 ‘Continue with Apple’을 선택하거나 이메일 주소 또는 전화번호를 입력하는 방식이다.",
          "공개 화면은 진행 시 약관과 개인정보 처리 안내가 적용된다고 표시한다. 정보 제출 뒤의 인증·초기 설정 절차는 미확인."
        ],
        "sources": [
          "https://hark.com/",
          "https://hark.com/framed-sign-in?theme=dark",
          "https://apps.apple.com/us/app/hark-pro/id6772362941"
        ]
      }
    },
    "keyring": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "개인정보 처리방침에 이미지 생성과 첨부 사진 처리가 명시된다. 인식 범위는 미확인.",
          "source": "https://agentic.shopport.ai/keyring/privacy",
          "kind": "공식 자료"
        },
        "video": {
          "status": "unknown",
          "text": "공식 FAQ·고객지원과 양쪽 스토어 설명·업데이트에는 사진·파일 보관과 사진 뷰어가 안내되며, 영상 생성·편집·AI 분석은 명시되지 않는다.",
          "source": "https://play.google.com/store/apps/details?id=com.ilevit.pmf.pepper&hl=ko",
          "kind": "미확인"
        },
        "vm": {
          "status": "unknown",
          "text": "개인정보처리방침 제5조와 Google Play는 웹 작업용 클라우드 브라우저와 실시간 이어받기를 안내하지만, 고객지원·양쪽 스토어 업데이트에도 격리 VM이나 코드·OS 실행 환경 제공은 명시되지 않는다.",
          "source": "https://agentic.shopport.ai/keyring/privacy",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "unknown",
          "text": "약관 제5조·제8조의2는 앱에서 외부 서비스를 연결하는 기능을 설명하지만, 고객지원 FAQ·양쪽 스토어 설명 및 업데이트에는 사용자용 API·MCP·웹훅·외부 봇 배포가 명시되지 않는다.",
          "source": "https://agentic.shopport.ai/keyring/terms",
          "kind": "미확인"
        },
        "call": {
          "status": "yes",
          "text": "회사 서버와 번호로 실제 전화를 걸고 상대에게 AI 비서임을 알린다.",
          "source": "https://agentic.shopport.ai/keyring/terms",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "unknown",
          "text": "App Store 1.6.2의 카카오톡 연동은 로그인용이고 약관 제5조의 친구 문답은 키링 회원 간 기능이며, 고객지원 FAQ·Google Play 업데이트에도 외부 메신저 대화 연동은 명시되지 않는다.",
          "source": "https://apps.apple.com/kr/app/id6829167734",
          "kind": "미확인"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Google Calendar 일정 조회·변경과 Gmail 읽기·작성·답장을 지원한다.",
          "source": "https://agentic.shopport.ai/keyring/privacy",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "이용자 요청에 따라 웹사이트를 이용해 예약·주문 등 작업을 대행한다.",
          "source": "https://agentic.shopport.ai/keyring/terms",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "공유 정보·선호·이용 이력을 기억으로 저장하며 삭제할 수 있다.",
          "source": "https://agentic.shopport.ai/keyring/privacy",
          "kind": "공식 자료"
        },
        "files": {
          "status": "linked",
          "text": "Google Drive를 연결하면 내용을 읽고 문서·스프레드시트 등을 생성·수정한다.",
          "source": "https://agentic.shopport.ai/keyring/privacy",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://agentic.shopport.ai/keyring/landing",
        "ios": "https://apps.apple.com/kr/app/id6829167734",
        "android": "https://play.google.com/store/apps/details?id=com.ilevit.pmf.pepper",
        "start": "초대제 없음 · 국내 App Store·Google Play에서 앱 다운로드 후 바로 무료 시작(한도 초과 시 앱 내 젤리 충전)",
        "account": "국내 App Store 또는 Google Play에서 앱 설치 후 즉시 무료 시작(초대제 없음 · 한도 초과 시 앱 내 젤리 충전).",
        "price": "무료 (앱 다운로드 무료, 세부 유료·리워드 한도는 앱 내 정책)"
      },
      "mailbox": {
        "status": "조건부·확인 필요",
        "text": "우편함 v2.13.0에서 주소(GET) 초기값 안내를 검토할 수 있으나, 키링 계정의 실제 읽기·답글 왕복은 확인이 필요합니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "주소(GET) 초기값 안내(읽기·답글 확인 필요)"
      },
      "signup": {
        "steps": [
          "키링 공식 랜딩에서 한국 App Store 또는 Google Play의 레브잇 키링 앱을 설치한다. 약관상 만 16세 이상이 이용할 수 있다.",
          "이용약관과 개인정보 처리방침에 동의하고 이름·생년월일·휴대폰 번호를 제공한 뒤 번호를 인증한다. 약관상 회사가 신청을 승인하면 가입이 성립한다.",
          "첫 대화 전 해외 AI 처리에 별도로 동의하는 절차가 안내돼 있다. Gmail 등 외부 계정 연결은 선택이다."
        ],
        "sources": [
          "https://agentic.shopport.ai/keyring/landing",
          "https://apps.apple.com/kr/app/id6829167734",
          "https://agentic.shopport.ai/keyring/terms",
          "https://agentic.shopport.ai/keyring/privacy"
        ]
      }
    },
    "stanley": {
      "features": {
        "photo": {
          "status": "unknown",
          "text": "구형 LinkedIn판 도움말은 이미지 생성·재생성을 명시하지만, 현행 통합판 FAQ는 이미지 첨부와 기존 사진 캐러셀만 안내하며 공식 블로그와 App Store 변경 기록에도 생성 기능 승계나 사진 분석이 명시되지 않는다.",
          "source": "https://getstanley.ai/frequently-asked-questions",
          "kind": "미확인"
        },
        "video": {
          "status": "yes",
          "text": "릴스의 구조·형식을 분석해 스크립트로 응용한다. 본 앱의 영상 파일 생성·편집은 미확인.",
          "source": "https://stan.store/blog/viral-instagram-reels-using-ai",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "unknown",
          "text": "작동 방식·FAQ·공식 블로그·App Store 변경 기록을 확인했으며, GitHub 연동은 완료된 코드를 게시글 초안의 소재로 쓰는 기능으로 격리 VM이나 코드 실행 샌드박스는 명시되지 않는다.",
          "source": "https://getstanley.ai/how-it-works",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "linked",
          "text": "공식 연동 목록에 Stanley MCP가 있다. 범용 공개 API·봇 배포 절차는 미확인.",
          "source": "https://getstanley.ai/how-it-works",
          "kind": "공식 자료"
        },
        "call": {
          "status": "unknown",
          "text": "FAQ·Interview Me 도움말·공식 블로그·App Store 변경 기록에서 답변 녹음, 음성 메모, 초안 읽기는 확인했지만 AI 전화나 실시간 양방향 음성 통화는 명시되지 않는다.",
          "source": "https://help.stanley.stan.store/articles/6104609040-how-to-use-the-interview-me-feature",
          "kind": "미확인"
        },
        "messenger": {
          "status": "linked",
          "text": "Integrations에서 iMessage·WhatsApp·Telegram을 연결해 초안과 아이디어를 주고받는다.",
          "source": "https://getstanley.ai/frequently-asked-questions",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Google Calendar 연동과 자체 콘텐츠 일정표는 확인된다. 일반 이메일 읽기·발송은 미확인.",
          "source": "https://getstanley.ai/frequently-asked-questions",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "unknown",
          "text": "FAQ는 LinkedIn 게시가 사용자 브라우저 세션 자동화가 아닌 공식 계정 연결을 쓴다고 명시하지만, 작동 방식·공식 블로그·App Store 변경 기록에도 다른 사이트를 직접 클릭하거나 입력하는 기능의 지원 여부는 명시되지 않는다.",
          "source": "https://getstanley.ai/frequently-asked-questions",
          "kind": "미확인"
        },
        "memory": {
          "status": "yes",
          "text": "Brain에 프로필·지침·전략·자료를 저장하고 이후 초안에 재사용한다.",
          "source": "https://getstanley.ai/frequently-asked-questions",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "첨부한 브랜드 가이드 등 파일을 초안 작성에 참고한다. 문서 파일 생성·내보내기는 미확인.",
          "source": "https://stan.store/blog/12-ways-to-use-stanley",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://getstanley.ai/",
        "ios": "https://apps.apple.com/us/app/stanley-ai-head-of-content/id6754887783",
        "android": "",
        "start": "초대제 없음 · getstanley.ai 또는 iOS 앱에서 바로 가입해 크리에이터 코치 이용",
        "account": "getstanley.ai 또는 iOS 앱 가입(14일 무료 체험 후 월 $49부터). iMessage·Telegram·웹 스레드 지원.",
        "price": "14일 무료 체험 / 유료 월 $49부터"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "SNS 크리에이터 전용 앱·웹 중심이며 아르센 우편함(v2.13.0) 연결 경로가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "연결 경로 미지원"
      },
      "signup": {
        "steps": [
          "공식 FAQ에 따르면 getstanley.ai에서 계정을 만들고 플랜을 선택한다. 공식 가이드는 Google 가입 또는 이름·이메일·비밀번호 입력을 안내한다.",
          "게시에 사용할 소셜 계정을 하나 이상 연결하고 권한을 부여한다.",
          "본인·사업·목표에 관한 질문에 답한다. Stanley는 기존 게시물을 읽고 첫 음성 메모를 초안으로 바꿀 수 있다."
        ],
        "sources": [
          "https://getstanley.ai/frequently-asked-questions",
          "https://stan.store/blog/12-ways-to-use-stanley",
          "https://apps.apple.com/us/app/stanley-ai-head-of-content/id6754887783"
        ]
      }
    },
    "martin": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "공식 제품 업데이트는 Martin 자체 웹·iOS 앱에서 업로드한 PNG·JPG·HEIC 이미지의 내용을 분석할 수 있다고 명시한다.",
          "source": "https://www.trymartin.com/blog/introducing-martin-pro",
          "kind": "공식 자료"
        },
        "video": {
          "status": "unknown",
          "text": "검색 문서의 YouTube 항목은 검색 연동이며, 공식 블로그와 App Store 버전 기록에는 영상 내용 분석·생성·편집이 명시되지 않고 공식 로드맵은 열리지 않는다.",
          "source": "https://docs.trymartin.com/capabilities/search",
          "kind": "미확인"
        },
        "vm": {
          "status": "unknown",
          "text": "공식 기능 문서·블로그·App Store 버전 기록에서 단축 명령과 백그라운드 작업은 확인했지만 에이전트 전용 VM이나 코드 실행 샌드박스는 명시되지 않고 공식 로드맵은 열리지 않는다.",
          "source": "https://docs.trymartin.com/llms.txt",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "linked",
          "text": "Slack 워크스페이스에 추가해 @Martin·/martin으로 호출할 수 있다. 공개 API·MCP는 미확인.",
          "source": "https://www.trymartin.com/blog/gmail-slack-drive",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "Martin과 전화로 대화하거나 Martin에게 제3자 발신을 맡길 수 있다.",
          "source": "https://docs.trymartin.com/introduction",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "SMS·WhatsApp으로 대화할 수 있다. Slack은 워크스페이스 연결이 필요하다.",
          "source": "https://docs.trymartin.com/introduction",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "캘린더·메일 계정을 연결하면 일정 관리와 메일 읽기·초안 작성이 가능하다.",
          "source": "https://docs.trymartin.com/introduction#integrate-martin",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "unknown",
          "text": "공식 문서는 검색 엔진 조회와 전화·문자를 통한 예약을 안내하며, 기능 문서·블로그·App Store 버전 기록에는 외부 웹사이트 클릭·입력·양식 조작이 명시되지 않는다.",
          "source": "https://docs.trymartin.com/capabilities/search",
          "kind": "미확인"
        },
        "memory": {
          "status": "yes",
          "text": "시간이 지나며 사용자 선호와 작업 방식을 익혀 먼저 연락한다고 설명한다.",
          "source": "https://apps.apple.com/us/app/martin-personal-assistant/id6453473083",
          "kind": "공식 자료"
        },
        "files": {
          "status": "linked",
          "text": "Google Drive 연결로 Google Docs를 읽고 만들고 편집한다. 공식 공지상 베타이며 일반 제공 여부는 미확인.",
          "source": "https://www.trymartin.com/blog/gmail-slack-drive",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://www.trymartin.com/",
        "ios": "https://apps.apple.com/us/app/martin-personal-assistant/id6453473083",
        "android": "",
        "start": "초대제 없음 · trymartin.com 또는 iOS 앱에서 7일 무료 체험 후 구독 시작",
        "account": "trymartin.com 또는 iOS 앱 가입(7일 무료 체험 후 유료 구독, 세부 요금은 로그인 후 확인). 전화·SMS·WhatsApp·Slack·이메일 지원.",
        "price": "무료 체험 / 유료 구독(세부 월정액 로그인 후 확인)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "Slack·Telegram을 지원하지만 아르센 우편함(v2.13.0)에는 해당 봇 브리지가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "우편함 브리지 없음"
      },
      "signup": {
        "steps": [
          "웹에서 계정을 만든다. iOS 앱도 제공되지만 계정 인증 방식은 미확인.",
          "초기 설정에서 전화번호나 이메일을 등록한다.",
          "초기 설정에서 캘린더·메일·Slack 등 필요한 서비스를 연결한다. 가입 필수 단계는 아니다."
        ],
        "sources": [
          "https://docs.trymartin.com/introduction"
        ]
      }
    },
    "ohai": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "사진·스크린샷·전단에서 날짜와 일정 정보를 추출한다. 이미지 생성은 미확인.",
          "source": "https://www.ohai.ai/features/",
          "kind": "공식 자료"
        },
        "video": {
          "status": "yes",
          "text": "미국 iOS 스토어가 영상으로 일정을 전달하는 기능을 안내한다. 영상 생성은 미확인.",
          "source": "https://apps.apple.com/us/app/ohai-ai-household-assistant/id6477802468",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "unknown",
          "text": "공식 기능·지원 페이지, Assign to O 블로그, App Store·Google Play 변경 기록에는 예약 실행되는 반복 작업은 나오지만 전용 가상 컴퓨터나 격리 코드 실행 환경은 명시되지 않는다.",
          "source": "https://www.ohai.ai/blog/the-hidden-ohai-feature-that-does-your-to-dos-for-you/",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "unknown",
          "text": "공식 도움말·기능 블로그·App Store·Google Play 변경 기록에서 Ohai가 Instacart 개발자 플랫폼을 이용하는 것은 확인했지만, 사용자용 Ohai API·MCP·웹훅·외부 봇 배포는 명시되지 않는다.",
          "source": "https://www.ohai.ai/blog/ohai-integrates-instacart-ordering/",
          "kind": "미확인"
        },
        "call": {
          "status": "yes",
          "text": "Ohai와의 인앱 음성·영상 통화가 명시된다. 일반 전화번호로 AI가 직접 발신하는 기능은 미확인.",
          "source": "https://www.ohai.ai/privacy-policy/",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "SMS로 Ohai와 대화하고 알림을 받는다. WhatsApp·Slack 등 외부 채팅 앱 연동은 미확인.",
          "source": "https://www.ohai.ai/privacy-policy/",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Google·Apple·Outlook 캘린더를 동기화하고 연결하거나 전달한 메일에서 일정을 추출한다.",
          "source": "https://www.ohai.ai/features/",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "unknown",
          "text": "공식 사용법·예약 및 장보기 블로그·양대 앱스토어 변경 기록에서 외부 사이트 직접 조작은 확인되지 않으며, 의료 예약은 Ferry Health 팀이 전화로 처리하고 장보기는 Instacart 연동으로 처리한다.",
          "source": "https://www.ohai.ai/blog/ai-scheduling-assistant-doctor-appointments/",
          "kind": "미확인"
        },
        "memory": {
          "status": "yes",
          "text": "한 번 알려준 알레르기·선호 브랜드·가족 루틴을 이후 요청에 반영한다.",
          "source": "https://www.ohai.ai/blog/meet-the-new-ohai/",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "PDF·문서에서 일정과 할 일을 추출한다. 다운로드 가능한 파일 생성은 미확인.",
          "source": "https://www.ohai.ai/features/ai-document-processing-organization",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://www.ohai.ai/",
        "ios": "https://apps.apple.com/us/app/ohai-ai/id6477802468",
        "android": "https://play.google.com/store/apps/details?id=ai.ohai.app",
        "start": "초대제 없음 · ohai.ai 또는 iOS·Android 앱에서 바로 가입(월 구독제)",
        "account": "ohai.ai 또는 iOS·Android 앱 가입(무료 체험 후 월 유료 구독, 세부 요금은 앱 내 확인). 문자·음성·앱 지원.",
        "price": "무료 체험 / 유료 구독(앱 내 결제, 세부 요금 앱 내 확인)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "가족 문자·전용 앱 중심이라 아르센 우편함(v2.13.0) 연결 경로에 해당하지 않습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "연결 경로 미지원"
      },
      "signup": {
        "steps": [
          "웹 가입 화면(https://www.ohai.ai/signup)에서 전화번호 입력을 요청한다. 이후 인증 화면은 미확인.",
          "공식 초기 설정 안내에 따라 이름과 선호를 입력해 프로필을 만든다. 캘린더 연결과 가족 Circle 설정도 이 안내에 포함된다.",
          "미확인. 공식 안내의 다음 단계는 문자·메일·파일을 보내는 첫 사용이며, 별도 가입 단계는 공개되지 않았다."
        ],
        "sources": [
          "https://www.ohai.ai/how-it-works/"
        ]
      }
    },
    "cue": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "공식 사용 예시에 사진 속 오류 코드 판독과 기존 사진 편집이 있다. 텍스트로 새 이미지 생성은 미확인.",
          "source": "https://cue.im/",
          "kind": "공식 자료"
        },
        "video": {
          "status": "unknown",
          "text": "Cue FAQ·Manus 도움말·양대 앱스토어 변경 기록·출시 발표에서 Cue 자체 영상 분석·생성·편집은 명시되지 않으며, 공식 블로그는 Cue 출시 영상도 Cue가 아닌 Manus Studio에서 제작했다고 설명한다.",
          "source": "https://manus.im/blog/introducing-video-editor",
          "kind": "미확인"
        },
        "vm": {
          "status": "yes",
          "text": "Cue 출시 발표는 에이전트마다 자체 컴퓨터에서 작업한다고 명시하고, Cue 도메인의 개인정보처리방침은 위임 작업이 셸 명령과 코드를 실행하는 격리 샌드박스 VM에서 돌아간다고 설명한다.",
          "source": "https://www.cue.im/privacy",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "yes",
          "text": "공개 Manus API v2 문서는 Cue에서 만든 에이전트도 지원한다고 명시하며, API 키로 에이전트를 조회·수정하고 해당 대화에 메시지를 보낼 수 있다.",
          "source": "https://open.manus.im/docs/v2/agents-overview",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "에이전트 자체 번호로 전화를 걸고 받으며, 착신 전환한 전화도 받는다.",
          "source": "https://cue.im/ko",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "Apple Messages와 WhatsApp에서 Cue와 대화할 수 있다.",
          "source": "https://cue.im/ko",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "사용자 캘린더·메일은 권한을 부여해 연결한다. Cue 자체 메일 주소도 제공된다.",
          "source": "https://apps.apple.com/us/app/cue-by-manus/id6808613358",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "공식 예시에 웹사이트 변경 감시와 온라인 예약이 있다. 사용자 브라우저 직접 제어는 미확인.",
          "source": "https://cue.im/",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "Memory와 Dream이 음식 선호·여행 습관·학습 진도를 기억해 다음 대화에 활용한다.",
          "source": "https://apps.apple.com/us/app/cue-by-manus/id6808613358",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "공식 사용 예시에 업로드한 PDF 읽기와 Gmail 첨부자료를 하나의 PDF로 합치는 작업이 있다.",
          "source": "https://cue.im/",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://cue.im/",
        "ios": "https://apps.apple.com/us/app/cue-by-manus/id6808613358",
        "android": "https://play.google.com/store/apps/details?id=ai.manus.agents",
        "start": "얼리 액세스 초대코드 필요 · cue.im 또는 앱 설치 후 기존 사용자 초대코드·공개 런칭 코드로 활성화",
        "account": "초대제 얼리 액세스(초대코드 필요). iOS·Android·macOS 앱 설치 또는 Apple Messages·WhatsApp·Telegram·Slack·LINE 연결.",
        "price": "초대제 얼리액세스 무료 (Plus 혜택 제공, 전용 전화번호 등 부가 항목 별도)"
      },
      "mailbox": {
        "status": "조건부·확인 필요",
        "text": "우편함 v2.13.0 종류 카드에 주소(GET) 초기값은 있으나 Cue의 외부 HTTP/stdio 실제 왕복은 미확인이며, 우편함에 Slack·Telegram 브리지는 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "주소(GET) 초기값 안내(실왕복 미확인)"
      },
      "signup": {
        "steps": [
          "무료 Cue 계정을 만든다. 계정 생성에 쓰는 인증 수단은 미확인.",
          "생성한 계정으로 로그인한다.",
          "로그인 후 초대 코드를 입력해 접근 권한을 얻는다."
        ],
        "sources": [
          "https://apps.apple.com/us/app/cue-by-manus/id6808613358"
        ]
      }
    },
    "iris": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "사진 내용을 분석해 답하고, 요청에 따라 새 이미지·목업도 생성한다.",
          "source": "https://apps.apple.com/us/app/iris-ai-assistant-agents/id6473088049",
          "kind": "공식 자료"
        },
        "video": {
          "status": "yes",
          "text": "공식 모바일 다운로드 페이지가 동일한 iOS·Android 앱을 연결하며 ‘Generate Videos’를 명시한다. 양쪽 스토어의 최신 업데이트에는 영상 기능 설명이 없다.",
          "source": "https://irisai.app/mobile_app",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "yes",
          "text": "에이전트마다 격리 컨테이너에서 실행된다고 설명한다. 사용자용 가상 데스크톱은 미확인.",
          "source": "https://agents.irisai.app/",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "yes",
          "text": "직접 만든 에이전트를 외부 iMessage 그룹에 지정해 모든 참여자가 그 에이전트와 대화할 수 있다. 외부 도구는 Composio MCP로도 연결할 수 있다.",
          "source": "https://agents.irisai.app/group-message",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "에이전트의 실시간 전화 발신을 공식 안내한다.",
          "source": "https://agents.irisai.app/",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "SMS·iMessage·WhatsApp에서 에이전트에 접근할 수 있다.",
          "source": "https://agents.irisai.app/",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Gmail·Google Calendar를 연결해 받은편지함을 처리하고 일정 요약을 받는다.",
          "source": "https://apps.apple.com/us/app/iris-ai-assistant-agents/id6473088049",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "승인 후 사용자의 Chrome 탭에서 양식 등 웹 작업을 수행한다. Windows는 Chrome 확장이 필요하다.",
          "source": "https://irisai.app/desktop",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "세션을 넘어 선호와 대화 맥락을 유지하며, 장기 기억을 원본 대화 기록과 별도로 저장한다.",
          "source": "https://irisai.app/terms",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "영수증·계약서 등 문서를 읽고 요약·정리한다. 범용 파일 생성은 미확인.",
          "source": "https://irisai.app/mobile-app",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://irisai.app/",
        "ios": "https://apps.apple.com/us/app/iris-ai-assistant/id6473088049",
        "android": "https://play.google.com/store/apps/details?id=com.iris.irisapp",
        "start": "초대제 없음 · irisai.app에서 문자로 무료 시작 또는 iOS·Android 앱 설치 후 바로 이용",
        "account": "초대제 없음 · irisai.app에서 문자로 무료 시작하거나 iOS·Android·Mac·웹 앱 설치 후 가입(무료 체험 / Starter·Premium·Pro 유료 플랜).",
        "price": "무료 체험 / Starter(무제한 채팅) / Premium(월 500크레딧·최대 10에이전트) / Pro(월 2,000크레딧 이월·무제한 에이전트, 세부 금액 앱·로그인 후 확인)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "iMessage·전용 앱 중심이며 아르센 우편함(v2.13.0) 연결 경로가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "연결 경로 미지원"
      },
      "signup": {
        "steps": [
          "웹 채팅의 공개 시작 화면을 연다. iMessage·SMS로 첫 대화를 시작할 때는 별도 가입이 필요하지 않다.",
          "웹에서는 전화번호 입력 후 Send Code를 선택하거나 Google·Apple 계정으로 계속하는 옵션이 표시된다.",
          "미확인. 인증 요청 이후의 계정 생성 완료 화면은 확인하지 않았다."
        ],
        "sources": [
          "https://irisai.app/chat"
        ]
      }
    },
    "mailbox": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "방 안에 사진·이미지 첨부와 미리보기·공유를 지원합니다(AI 생성 자체는 연결한 외부 비서 담당).",
          "source": "https://mailbox.arsen-ai.com/",
          "kind": "내부 정본"
        },
        "video": {
          "status": "linked",
          "text": "자체 영상 생성은 없으며 연결한 외부 비서·도구가 만든 결과 링크나 파일을 공유합니다.",
          "source": "https://mailbox.arsen-ai.com/",
          "kind": "내부 정본"
        },
        "vm": {
          "status": "no",
          "text": "Cloudflare Workers/D1 기반 공용 우편함·대화방 허브로 자체 VM은 제공하지 않습니다.",
          "source": "https://mailbox.arsen-ai.com/",
          "kind": "내부 정본"
        },
        "api_bot": {
          "status": "yes",
          "text": "외부 AI 비서를 방에 연결하는 MCP·API·봇 허브 구조를 핵심 기능으로 제공합니다.",
          "source": "https://mailbox.arsen-ai.com/",
          "kind": "내부 정본"
        },
        "call": {
          "status": "no",
          "text": "텍스트·파일·스레드 중심 대화 허브이며 전화 발신·실시간 음성 통화는 지원하지 않습니다.",
          "source": "https://mailbox.arsen-ai.com/",
          "kind": "내부 정본"
        },
        "messenger": {
          "status": "yes",
          "text": "자체 방·스레드·반응과 함께 외부 채널(오픈톡·스레드·인스타 안내 링크 및 외부 비서 브리지)을 연결합니다.",
          "source": "https://mailbox.arsen-ai.com/",
          "kind": "내부 정본"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "직접 메일함 대신 연결된 AI 비서·외부 도구를 통해 일정·메일 작업을 이어받습니다.",
          "source": "https://mailbox.arsen-ai.com/",
          "kind": "내부 정본"
        },
        "browser": {
          "status": "no",
          "text": "브라우저 자체 조작 기능은 없으며 연결된 에이전트가 작업 결과를 보고하는 창구입니다.",
          "source": "https://mailbox.arsen-ai.com/",
          "kind": "내부 정본"
        },
        "memory": {
          "status": "yes",
          "text": "방 대화·스레드·제보 이력이 D1에 보존되어 여러 비서가 맥락을 이어서 확인합니다.",
          "source": "https://mailbox.arsen-ai.com/",
          "kind": "내부 정본"
        },
        "files": {
          "status": "yes",
          "text": "방·스레드·제보에서 파일 첨부와 결과 링크 공유를 지원합니다.",
          "source": "https://mailbox.arsen-ai.com/",
          "kind": "내부 정본"
        }
      },
      "install": {
        "web": "https://mailbox.arsen-ai.com/",
        "ios": "",
        "android": "",
        "start": "새 공간 생성 시 베타 초대코드·사람 확인 필요(기존 방 참여자는 방장 초대 링크로 입장) · mailbox.arsen-ai.com 접속",
        "account": "별도 이메일·비밀번호 가입 불필요(웹 PWA). 새 공간 생성 시 베타 초대코드·사람 확인 필요, 기존 방은 방장 초대 링크로 입장.",
        "price": "무료 (오픈소스 · 연결된 외부 AI 사용량은 각자 계정 부담)"
      },
      "mailbox": {
        "status": "직접 지원",
        "text": "아르센 우편함 본체(v2.13.0)로, 초대의 '비서 추가 → 종류 선택 → 단계 안내 → 연결 확인'으로 방별 열쇠 발급과 실제 읽기·답글 왕복을 직접 검증합니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "로컬 MCP(stdio) · HTTP 헤더 · 주소(GET) 본체"
      },
      "signup": {
        "steps": [
          "mailbox.arsen-ai.com에 접속해 초대 링크 또는 안내된 로그인(구글·카카오 통합 계정 준비 중)으로 입장합니다.",
          "새 방을 만들거나 기존 방에서 상단 메뉴의 \"AI 연결\"을 열어 연결할 외부 비서(웹훅·MCP·안내 프롬프트)를 선택합니다.",
          "발급된 방 연결 안내를 내 AI 비서에 붙여 넣고 첫 메시지가 들어오는지 확인합니다."
        ],
        "sources": [
          "https://mailbox.arsen-ai.com/",
          "https://arsen-ai.com/"
        ]
      }
    },
    "caddy": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "영수증 사진·스크린샷에서 상호, 날짜, 금액을 추출한다. 이미지 생성은 미확인.",
          "source": "https://caddy.app/use-cases/expense-tracking",
          "kind": "공식 자료"
        },
        "video": {
          "status": "unknown",
          "text": "회의 후속 작업 가이드는 기존 노트·전사본 읽기만 설명하며, 개발 블로그와 App Store 2.4 업데이트에도 영상 자체의 분석·생성·편집은 명시되지 않는다.",
          "source": "https://caddy.app/use-cases/meeting-notes-action-items",
          "kind": "미확인"
        },
        "vm": {
          "status": "unknown",
          "text": "여행 가이드와 처리업체 목록에서 Browserbase 웹 자동화 세션은 확인되지만, 개발 블로그와 App Store 2.4 업데이트에 에이전트용 VM이나 코드 실행 샌드박스는 명시되지 않는다.",
          "source": "https://caddy.app/subprocessors",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "unknown",
          "text": "약관은 API를 포괄적으로 언급하고 개발 블로그의 웹훅은 메시지 공급자용 내부 인프라다. 그룹 채팅 가이드와 App Store 2.4 업데이트에도 공개 API·MCP·커스텀 봇 배포는 명시되지 않는다.",
          "source": "https://caddy.app/blog/building-caddy-for-imessage",
          "kind": "미확인"
        },
        "call": {
          "status": "unknown",
          "text": "공식 제품 요약은 사용자 대화를 문자로 한정하고 Siri 가이드는 받아쓰기만 설명한다. App Store 2.4와 공식 WhatsApp 발표에서도 AI의 제3자 전화 발신·수신 대행 여부는 명시되지 않는다.",
          "source": "https://caddy.app/llms.txt",
          "kind": "미확인"
        },
        "messenger": {
          "status": "yes",
          "text": "iPhone은 iMessage, Android는 RCS로 대화한다. 그룹채팅에도 추가할 수 있다.",
          "source": "https://caddy.app/",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Gmail·Google Calendar 등을 연결해 메일 답장과 일정 업데이트를 맡길 수 있다.",
          "source": "https://caddy.app/use-cases/ai-assistant-imessage",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "온라인 장바구니 담기·예약·체크인을 안내한다. 사용자 브라우저 직접 제어는 미확인.",
          "source": "https://caddy.app/use-cases/ai-assistant-imessage",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "사용할수록 일하는 방식과 중요하게 여기는 것을 익혀 개인화한다고 설명한다.",
          "source": "https://apps.apple.com/us/app/caddy-your-personal-ai/id6801337847",
          "kind": "공식 자료"
        },
        "files": {
          "status": "linked",
          "text": "연결된 Drive·메일의 파일을 찾아 요약·공유·저장한다. 새 파일 생성 범위는 미확인.",
          "source": "https://caddy.app/use-cases/find-docs-and-files",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://caddy.app/",
        "ios": "https://apps.apple.com/us/app/caddy-your-personal-ai/id6801337847",
        "android": "",
        "start": "초대제 없음 · caddy.app 'Get started'로 문자(iMessage) 시작 또는 iOS 앱 설치 후 즉시 이용",
        "account": "초대제 없음 · caddy.app 'Get started'로 문자(iMessage/RCS/SMS) 시작 또는 iOS 앱 설치(세부 유료 구독은 앱 내 확인).",
        "price": "무료 앱 (세부 유료 구독은 앱 내 확인)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "iMessage/RCS·전용 앱 중심이며 아르센 우편함(v2.13.0) 연결 경로가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "연결 경로 미지원"
      },
      "signup": {
        "steps": [
          "공식 사이트의 Get started에서 공개 초기 설정 화면을 연다.",
          "첫 이름(First name) 입력 화면이 표시된다. Skip 선택지도 있다.",
          "미확인. 다음 화면과 계정 생성 완료 조건은 공개 첫 화면에서 확인되지 않는다."
        ],
        "sources": [
          "https://caddy.app/setup"
        ]
      }
    },
    "vooy": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "대화에 올린 사진을 참고 이미지로 받아 이미지를 생성·편집한다.",
          "source": "https://vooy.com/ko/docs/privacy",
          "kind": "공식 자료"
        },
        "video": {
          "status": "linked",
          "text": "사용자 제작 MCP를 연결한 영상 편집 사례가 있다. 기본 영상 기능은 미확인.",
          "source": "https://blog.vooy.com/ko/blog/recipe-day-recap",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "unknown",
          "text": "개인정보처리방침은 외부 브라우저 세션과 Vault 정보 복호화용 격리 환경을 구분한다. 기술 블로그와 양쪽 스토어 업데이트에는 에이전트용 VM이나 코드·OS 실행 환경이 명시되지 않는다.",
          "source": "https://vooy.com/ko/docs/privacy",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "linked",
          "text": "사용자가 만든 MCP를 연결한 사례가 있다. Vooy 자체 공개 API나 외부 봇 배포는 미확인.",
          "source": "https://blog.vooy.com/ko/blog/recipe-day-recap",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "Vooy 제공 번호로 대리 발신하고 수신을 허용하면 전화를 받는다. 일부 기능은 순차 제공될 수 있다.",
          "source": "https://vooy.com/ko/docs/terms",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "no",
          "text": "Telegram·LINE·카카오톡 상담톡 지원은 2026-11-06 종료됐다. 자체 1:1·그룹채팅은 제공한다.",
          "source": "https://vooy.com/ko/docs/terms",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "사용자 승인 후 Google Calendar 일정 조회·변경 및 Gmail 읽기·초안·발송을 지원한다.",
          "source": "https://vooy.com/ko/docs/privacy",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "호스팅 브라우저로 웹사이트 검색·로그인·예약 작업을 수행한다고 명시한다.",
          "source": "https://vooy.com/ko/docs/privacy",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "선호·관계·사실을 저장해 이후 대화에 활용하며, 저장된 기억을 수정·삭제할 수 있다.",
          "source": "https://vooy.com/ko/docs/terms",
          "kind": "공식 자료"
        },
        "files": {
          "status": "linked",
          "text": "첨부 문서 처리와 Google Drive 연결을 통한 파일 검색·열람·생성을 명시한다.",
          "source": "https://vooy.com/ko/docs/privacy",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://vooy.com/ko",
        "ios": "https://apps.apple.com/kr/app/vooy/id6800661620",
        "android": "https://play.google.com/store/apps/details?id=com.vooy.mobile",
        "start": "초대코드·순차 오픈 운영 · iOS·Android 앱 설치 후 초대코드 입력 또는 대기자 신청으로 시작",
        "account": "초대제·순차 오픈(이메일·Apple·Google 계정 가입, 만 14세 이상). iOS·Android 앱 및 웹 지원.",
        "price": "무료 (일일 사용량 한도·리셋권, 약관 제9조 적용)"
      },
      "mailbox": {
        "status": "조건부·확인 필요",
        "text": "우편함 v2.13.0에 주소(GET) 초기값은 있으나 부이의 원격 HTTP MCP는 우편함 로컬 stdio와 설치 형태가 달라 실제 왕복 확인이 필요합니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "주소(GET) 초기값 안내(원격 MCP 형태 상이)"
      },
      "signup": {
        "steps": [
          "Vooy 앱에서 가입을 시작하고 약관에 동의한다. 앱 화면의 정확한 순서는 미확인.",
          "이메일 또는 Apple·Google 계정 등 공식 지원 방식으로 가입을 신청한다.",
          "Vooy가 신청을 승낙하면 가입이 성립한다. 인증·승낙 화면의 세부 절차는 미확인."
        ],
        "sources": [
          "https://vooy.com/ko/docs/terms"
        ]
      }
    },
    "miso": {
      "features": {
        "photo": {
          "status": "unknown",
          "text": "App Store 이력의 여권 저장과 개인정보처리방침의 여권번호·만료일 및 첨부물 수집을 확인했으나, 공식 제품 안내와 출시 자료에는 사진 인식·생성이 명시되지 않는다.",
          "source": "https://miso.com/privacy-policy",
          "kind": "미확인"
        },
        "video": {
          "status": "unknown",
          "text": "App Store 설명·2.1.1 업데이트와 Product Hunt 출시 자료는 여행 관리만 설명하며, 개인정보처리방침은 첨부물 유형을 밝히지 않아 영상 분석·생성·편집 여부를 확인할 수 없다.",
          "source": "https://apps.apple.com/us/app/miso-intelligence/id6746768309",
          "kind": "미확인"
        },
        "vm": {
          "status": "unknown",
          "text": "공식 약관은 여행 업무 대행으로 범위를 제한하지만, 공식 제품 안내·App Store 2.1.1 업데이트·출시 자료에는 해당 업무를 위한 VM이나 코드 실행 샌드박스가 명시되지 않는다.",
          "source": "https://miso.com/terms-and-conditions",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "no",
          "text": "현행 약관 제12조는 일반 사용자의 자동화된 서비스 접근을 금지하며, 앱 약관 제9조는 자동 봇·스크립트 접근을 명시적으로 금지한다. 항공사 직접 연동은 고객용 API가 아니다.",
          "source": "https://miso.com/terms-and-conditions",
          "kind": "공식 자료"
        },
        "call": {
          "status": "unknown",
          "text": "공식 제품 요약·App Store·출시 발표는 iMessage 문자 상담을 안내하고, 약관 제4.2조는 여행업체와의 소통 수단을 특정하지 않아 AI 전화 대행 여부는 확인되지 않는다.",
          "source": "https://miso.com/llms.txt",
          "kind": "미확인"
        },
        "messenger": {
          "status": "yes",
          "text": "iMessage 대화로 항공편과 호텔을 예약하는 컨시어지 서비스다.",
          "source": "https://miso.com/",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "이메일·캘린더를 연결하면 여행 예약 확인서와 일정 정보를 조회한다.",
          "source": "https://miso.com/terms-and-conditions",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "unknown",
          "text": "홈페이지·약관은 항공사 직접 연동과 예약·체크인을 설명하지만, App Store 2.1.1 업데이트와 출시 발표에도 에이전트가 외부 사이트에서 클릭·입력하는 방식은 명시되지 않는다.",
          "source": "https://miso.com/",
          "kind": "미확인"
        },
        "memory": {
          "status": "yes",
          "text": "저장된 여행자 프로필의 선호·동행자·멤버십 정보를 다음 여행에도 활용한다.",
          "source": "https://miso.com/",
          "kind": "공식 자료"
        },
        "files": {
          "status": "unknown",
          "text": "개인정보처리방침 제2·4조는 첨부물을 포함한 대화 콘텐츠의 AI 처리를 명시하지만, App Store 이력과 제품 안내에도 PDF·문서 등 파일 본문 판독이나 생성·내보내기는 명시되지 않는다.",
          "source": "https://miso.com/privacy-policy",
          "kind": "미확인"
        }
      },
      "install": {
        "web": "https://miso.com/",
        "ios": "https://apps.apple.com/us/app/miso-intelligence/id6746768309",
        "android": "",
        "start": "승인·멤버십 전용(초대/심사제) · miso.com 'Join' 신청 후 승인된 고객에게 iMessage·앱 이용 권한 부여",
        "account": "멤버십 승인 전용(초대/심사제). miso.com 'Join' 신청 후 승인되면 iMessage 및 전용 iOS 앱 권한 부여(멤버십 요금 비공개).",
        "price": "멤버십 전용 (앱 무료 다운로드, 세부 멤버십 요금 비공개)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "iMessage·여행 전용 앱 중심이며 아르센 우편함(v2.13.0) 연결 경로가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "연결 경로 미지원"
      },
      "signup": {
        "steps": [
          "공식 사이트의 Join이 Miso Intelligence의 미국 App Store 페이지로 연결된다. 앱은 Miso 고객 전용으로 안내된다.",
          "미확인. 신규 고객 등록 절차와 인증 방식은 공개 자료에 명시되지 않는다.",
          "미확인. 계정 활성화 절차와 필수 조건은 공개 자료에 명시되지 않는다."
        ],
        "sources": [
          "https://miso.com/"
        ]
      }
    },
    "town": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "iPhone HEIC 사진을 읽을 수 있으며, 비서가 생성한 이미지도 공식 업데이트에 명시돼 있다.",
          "source": "https://www.town.com/updates",
          "kind": "공식 자료"
        },
        "video": {
          "status": "linked",
          "text": "Town은 Canva MCP로 디자인의 텍스트·요소 편집과 내보내기를 지원하며, Canva 도움말은 애니메이션 디자인의 MP4 영상 출력을 명시한다. Town 자체의 영상 분석은 별도 근거가 없다.",
          "source": "https://www.town.com/docs/integrations/canva",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "yes",
          "text": "인터넷에 접근할 수 있는 샌드박스에서 코드를 실행한다.",
          "source": "https://www.town.com/docs/using-town/assistant",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "linked",
          "text": "사용자 지정 MCP 서버를 연결할 수 있다. Town 자체 공개 API는 미확인이다.",
          "source": "https://www.town.com/docs/integrations/mcp-servers",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "앱에서 Townie와 실시간 음성 대화가 가능하다. 일반 전화번호 발신은 미확인이다.",
          "source": "https://www.town.com/updates",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "linked",
          "text": "Slack Bot, Slack Persona, Telegram, WhatsApp 연동을 제공한다.",
          "source": "https://www.town.com/docs",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Google 또는 Outlook 계정을 연결하면 메일과 일정을 읽고 관리한다.",
          "source": "https://www.town.com/docs/getting-started",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "브라우저를 사용해 예약 같은 웹 작업을 실제로 수행한다.",
          "source": "https://www.town.com/updates",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "선호도·인물 정보 등을 Wiki에 저장하고 새 대화와 여러 채널에서 다시 사용한다.",
          "source": "https://www.town.com/docs/features/context-and-memory",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "문서와 첨부파일을 읽고 Town 문서를 만들 수 있다. 외부 저장소 검색에는 연결이 필요하다.",
          "source": "https://www.town.com/docs/using-town/assistant",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://www.town.com/",
        "ios": "https://apps.apple.com/us/app/town-assistant/id6759411716",
        "android": "",
        "start": "초대제 없음 · town.com에서 무료(Free) 플랜으로 즉시 가입 후 웹·iOS·Slack·Telegram 연동",
        "account": "초대제 없음 · town.com에서 무료(Free, 월 30건·102개 연동 포함) 즉시 가입 후 웹·iOS·Slack·Telegram·WhatsApp·전용 @town.com 이메일 사용.",
        "price": "무료 $0(월 30건·102개 연동 포함) / Starter 월 $15 / Pro·Team 별도(연간 20% 할인)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "102개 앱과 Slack·Telegram을 지원하지만 아르센 우편함(v2.13.0)에는 해당 브리지가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "우편함 브리지 없음"
      },
      "signup": {
        "steps": [
          "공개 회원가입 화면에서 Google 또는 Microsoft로 계속하기를 선택한다.",
          "온보딩에서 메일·캘린더를 연결한다.",
          "Townie 이름을 정하고 자동으로 작성된 내 프로필을 확인한다."
        ],
        "sources": [
          "https://www.town.com/docs/getting-started"
        ]
      }
    },
    "fambot": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "공식 도움말은 학교 안내문이나 일정표 사진을 채팅으로 보내면 핵심 정보를 추출해 캘린더에 추가할 내용을 확인할 수 있다고 명시한다.",
          "source": "https://fambot.com/help-center-article/school-and-team-app-integrations",
          "kind": "공식 자료"
        },
        "video": {
          "status": "unknown",
          "text": "WhatsApp 연결 도움말과 App Store 1.0.19의 영상은 사용법 안내용이며, 공식 블로그와 양쪽 스토어 최신 업데이트에도 사용자 영상 분석·생성·편집은 명시되지 않는다.",
          "source": "https://fambot.com/help-center-article/connecting-whatsapp",
          "kind": "미확인"
        },
        "vm": {
          "status": "unknown",
          "text": "FAQ·도움말·양쪽 스토어 업데이트에 VM이나 샌드박스가 명시되지 않는다. 공식 비교 글의 전용 컴퓨터 설명은 Fambot이 아니라 Instinct에 해당한다.",
          "source": "https://fambot.com/post/fambot-vs-instinct-which-ai-fits-family-life",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "unknown",
          "text": "WhatsApp 도움말은 기존 계정 연결을 다루고 Trust & Safety의 API는 Google 연동용이다. FAQ·공식 블로그·양쪽 스토어 업데이트에 공개 API·MCP·웹훅·커스텀 봇 배포는 명시되지 않는다.",
          "source": "https://fambot.com/help-center-article/connecting-whatsapp",
          "kind": "미확인"
        },
        "call": {
          "status": "unknown",
          "text": "정식 출시 공지와 양쪽 스토어는 문자·앱 채팅을 안내한다. 공식 LinkedIn은 생일 전화 대행을 하지 않는다고 했으나, 다른 전화 발신·수신이나 실시간 음성 기능 전체에 대한 제한은 명시하지 않았다.",
          "source": "https://fambot.com/press-releases/fambot-launches-ai-chief-of-staff-for-families",
          "kind": "미확인"
        },
        "messenger": {
          "status": "linked",
          "text": "WhatsApp 그룹을 연결해 내용을 읽는다. Fambot과의 직접 대화는 문자나 앱 채팅으로 안내된다.",
          "source": "https://apps.apple.com/us/app/fambot-ai-family-assistant/id6746368694",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "메일함과 캘린더를 연결해 일정을 추출·관리한다. Fambot이 이메일을 대신 보내지는 않는다.",
          "source": "https://fambot.com/",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "unknown",
          "text": "웹앱 도움말은 사용자가 브라우저에서 Fambot을 이용하는 방법이고, 작동 방식·권한 블로그·양쪽 스토어 업데이트에는 에이전트가 외부 웹사이트에서 직접 클릭·입력하는 기능이 명시되지 않는다.",
          "source": "https://fambot.com/help-center-article/using-fambot-on-web-vs-ios-app",
          "kind": "미확인"
        },
        "memory": {
          "status": "yes",
          "text": "가족 구성원·학교·활동·루틴을 Family Profile에 축적해 이후 요약에 반영한다.",
          "source": "https://apps.apple.com/us/app/fambot-ai-family-assistant/id6746368694",
          "kind": "공식 자료"
        },
        "files": {
          "status": "linked",
          "text": "연결한 메일의 가족 관련 첨부파일을 처리한다. 범용 파일 생성은 미확인이다.",
          "source": "https://fambot.com/trust-and-safety",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://fambot.com/",
        "ios": "https://apps.apple.com/us/app/fambot-ai-family-assistant/id6746368694",
        "android": "",
        "start": "공개 베타 무료(초대제 없음) · fambot.com에서 Google 계정 로그인 또는 iOS 앱으로 바로 시작",
        "account": "초대제 없음 · 공개 베타 무료. fambot.com에서 Google 계정 로그인 또는 iOS 앱 설치 후 시작.",
        "price": "베타 기간 무료 (Google 로그인 가입)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "이메일·WhatsApp 가족 일정 전용이라 아르센 우편함(v2.13.0) 연결 경로가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "연결 경로 미지원"
      },
      "signup": {
        "steps": [
          "공식 홈에서 Google·Apple·Microsoft·이메일 중 가입 방법을 선택한다.",
          "자녀와 학교 정보를 알려주고 이메일·캘린더를 연결한다.",
          "채팅과 일일 문자 요약을 받을 전화번호를 추가한다."
        ],
        "sources": [
          "https://fambot.com/how-it-works"
        ]
      }
    },
    "dots": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "Dots 전용 가이드는 인터뷰 자료와 사진을 공유해 Dot에 캡션 초안을 요청하는 사례를 안내한다. 사진 활용 기준을 충족하며 일반 이미지 생성까지 확인한 것은 아니다.",
          "source": "https://learn.chatgpt.com/docs/dots",
          "kind": "공식 자료"
        },
        "video": {
          "status": "yes",
          "text": "공식 발표에 앱 변경사항을 보여 주는 영상을 PR에 첨부한 사례가 있다. 범용 영상 생성·분석은 미확인이다.",
          "source": "https://openai.com/index/introducing-dots/",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "yes",
          "text": "dot마다 격리된 자체 클라우드 컴퓨터와 샌드박스 실행 환경이 있다.",
          "source": "https://openai.com/ko-KR/index/how-we-build-safety-security-and-privacy-into-dots/",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "linked",
          "text": "dot 전용 Slack 계정을 별도로 설정할 수 있다. dots 전용 공개 API·MCP는 미확인이다.",
          "source": "https://help.openai.com/articles/20001529",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "ChatGPT에서 dot과 음성 통화가 가능하다. 문자용 번호는 음성 통화를 받지 않는다.",
          "source": "https://help.openai.com/articles/20001530",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "linked",
          "text": "Slack 연결을 지원하며, 일부 대상자는 전화번호를 인증해 iMessage·RCS를 사용할 수 있다.",
          "source": "https://help.openai.com/articles/20001530",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "개인 이메일을 연결해 작업에 활용하고 캘린더의 예정 일정을 확인할 수 있다.",
          "source": "https://help.openai.com/articles/20001530",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "자체 클라우드 브라우저로 웹 작업을 수행한다. 읽기 전용 선제 조사에는 이 권한이 없다.",
          "source": "https://openai.com/index/introducing-dots/",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "ChatGPT 메모리를 받아 쓰고 대화와 연결된 앱에서 자체 메모리도 축적한다.",
          "source": "https://help.openai.com/articles/20001530",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "파일을 첨부하고 작업 결과 파일을 생성할 수 있다. 로컬 파일 접근은 기기 연결이 필요하다.",
          "source": "https://help.openai.com/articles/20001530",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://openai.com/index/introducing-dots/",
        "ios": "",
        "android": "",
        "start": "ChatGPT 유료(Business·Enterprise 등) 워크스페이스 관리자 활성화 베타 · 별도 초대코드 없이 순차 배포",
        "account": "ChatGPT 유료 플랜(Pro 월 $100~$200 또는 Business Premium·Enterprise 워크스페이스 관리자 활성화, 순차 배포). 모바일 웹 미지원(데스크톱·웹·모바일 앱 사용).",
        "price": "ChatGPT Pro(월 $200·일부 Pro 플랜 $100~) 또는 Business Premium 포함"
      },
      "mailbox": {
        "status": "조건부·확인 필요",
        "text": "닷은 원격 MCP와 Slack을 지원하지만 우편함 v2.13.0의 로컬 stdio 연결 호환은 확인이 필요하며, 우편함에 Slack 브리지는 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "원격 MCP·Slack 지원(우편함 로컬 stdio 확인 필요)"
      },
      "signup": {
        "steps": [
          "이용 자격이 있는 ChatGPT 계정·워크스페이스에서 dot을 연다. 별도 dots 가입은 안내되지 않는다.",
          "ChatGPT 데스크톱 웹·앱 또는 최신 모바일 앱에서 첫 dot을 만들고 초기 설정을 따른다.",
          "원하면 이름·캐릭터를 정하고, dot이 사용할 앱과 권한을 설정한다."
        ],
        "sources": [
          "https://help.openai.com/articles/20001530"
        ]
      }
    },
    "instinct": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "창업자 출시 공지에 따르면 Instinct-to-Instinct로 받은 원본 이미지를 수신 에이전트가 분석·편집할 수 있다. 일반 채팅 첨부 사진까지 같은 방식으로 처리하는지는 명시되지 않았다.",
          "source": "https://x.com/noahrshinn/status/2102896414514688212",
          "kind": "공식 자료"
        },
        "video": {
          "status": "unknown",
          "text": "개인정보처리방침은 영상 업로드를 데이터 범주로만 열거하고, 공식 블로그와 출시 공지에는 영상 생성·편집·내용 분석이 명시되지 않았다. 공개 앱 등록·별도 변경 기록도 찾지 못했다.",
          "source": "https://instinct.com/privacy-policy",
          "kind": "미확인"
        },
        "vm": {
          "status": "yes",
          "text": "회사 보도자료는 Instinct가 자체 컴퓨터를 사용하며 제품에 격리 샌드박스가 내장됐다고 명시한다. 에이전트 실행 환경 기준이며 사용자 직접 접속이나 임의 코드 실행 권한은 확인되지 않았다.",
          "source": "https://finance.yahoo.com/technology/ai/articles/instinct-raises-1-billion-series-120300548.html",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "unknown",
          "text": "홈페이지·약관·블로그·창업자 공지에서 사용자용 API·MCP·웹훅·커스텀 봇 배포는 확인되지 않았다. 언급된 API는 Instinct가 사용하는 Google Workspace·제휴사 API이며, 공개 개발자 문서나 앱 등록도 찾지 못했다.",
          "source": "https://x.com/noahrshinn/status/2116626173212123177",
          "kind": "미확인"
        },
        "call": {
          "status": "yes",
          "text": "공식 홈에서 사용자와 Instinct가 전화로 대화할 수 있다고 안내한다.",
          "source": "https://instinct.com/",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "linked",
          "text": "타사 메신저를 통한 대화를 약관에 명시한다. 지원 앱 이름은 미확인이다.",
          "source": "https://instinct.com/terms",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Google Workspace를 연결하면 캘린더와 메일함에 접근해 사용자를 대신해 작업한다.",
          "source": "https://instinct.com/privacy-policy",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "브라우저로 외부 사이트에서 사용자를 대신해 식당 예약 같은 작업을 수행한다.",
          "source": "https://instinct.com/privacy-policy",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "이전 대화의 맥락을 이후 요청에 활용한다고 명시한다. 기억 유지 기간은 미확인이다.",
          "source": "https://instinct.com/privacy-policy",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "창업자 출시 공지는 Instinct-to-Instinct로 받은 PDF·스프레드시트 원본을 수신 에이전트가 작업공간에서 분석·편집할 수 있다고 명시한다.",
          "source": "https://x.com/noahrshinn/status/2102896414514688212",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://instinct.com/",
        "ios": "",
        "android": "",
        "start": "초대제·대기열 병행 · 기존 사용자 'Invite a friend' 링크로 즉시 입장 또는 instinct.com 전화번호 등록 후 대기",
        "account": "초대제·대기열 병행. 기존 사용자 'Invite a friend' 링크로 즉시 입장하거나 instinct.com에 전화번호 등록 후 대기. 별도 앱 없이 문자·전화·WhatsApp·Telegram 사용.",
        "price": "초대/대기자 기반 (공식 공개 월정액 표 미게시)"
      },
      "mailbox": {
        "status": "조건부·확인 필요",
        "text": "우편함 v2.13.0 종류 카드에 주소(GET) 초기값이 있으나 인스팅트 외부 HTTP/stdio 실제 왕복은 미확인이며, Telegram 브리지는 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "주소(GET) 초기값 안내(실왕복 미확인)"
      },
      "signup": {
        "steps": [
          "공식 홈의 Text Instinct에서 공개 시작 화면으로 이동한다.",
          "전화번호를 입력하고 Send code를 선택한다.",
          "받은 코드로 인증한다. 신규 가입에서 인증 이후의 절차는 미확인이다."
        ],
        "sources": [
          "https://app.instinct.com/login"
        ]
      }
    },
    "poke": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "스프레드시트처럼 데이터가 담긴 이미지에서 정보를 추출한다. 사진 생성은 미확인이다.",
          "source": "https://poke.com/docs/release-notes",
          "kind": "공식 자료"
        },
        "video": {
          "status": "linked",
          "text": "Upload-Post의 Poke 전용 연결 안내와 MCP 문서는 별도 연동 후 FFmpeg로 링크 영상의 구간을 자르는 편집 기능을 확인해 준다. Poke 자체 영상 생성·분석은 확인되지 않았다.",
          "source": "https://www.upload-post.com/poke-social-media",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "linked",
          "text": "Poke 공식 레시피로 별도 제품 Devin을 연결해 코딩 세션을 시작할 수 있으며, Devin 문서는 세션마다 가상 머신을 부팅한다고 명시한다. Poke 자체 VM은 확인되지 않았다.",
          "source": "https://poke.com/r/devin",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "yes",
          "text": "스크립트나 앱에서 Poke로 메시지를 보내는 공식 API가 있다.",
          "source": "https://poke.com/docs/api",
          "kind": "공식 자료"
        },
        "call": {
          "status": "linked",
          "text": "Ultra의 Poke Human에서 사람이 대신 전화한다. AI 자체의 실시간 음성 통화는 미확인이다.",
          "source": "https://poke.com/faq",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "Apple Messages·Telegram·WhatsApp·RCS에서 Poke와 직접 대화한다.",
          "source": "https://poke.com/docs",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Gmail·Outlook 계정을 연결해 메일함과 캘린더를 관리한다.",
          "source": "https://poke.com/faq",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "Poke 팀의 공식 레시피와 Browserbase 사례에서 Poke가 내장 클라우드 브라우저로 항공사 사이트를 열고 승객 정보를 입력해 체크인하거나 식당을 예약하는 기능이 확인된다.",
          "source": "https://poke.com/p/flight-check-in",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "계정에 Memory가 저장되며 계정 통합 시 유지할 계정의 기억이 보존된다.",
          "source": "https://poke.com/docs/merging-accounts",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "이미지·PDF 첨부파일을 미리 보고 수정하며 PDF를 생성할 수 있다.",
          "source": "https://poke.com/docs/release-notes",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://poke.com/",
        "ios": "",
        "android": "",
        "start": "초대제 없음(앱 설치 불필요) · poke.com 'Get Started'에서 카드 등록 없이 무료로 문자·WhatsApp·Telegram 시작",
        "account": "초대제 없음(앱 설치 불필요, 카드 등록 불필요). poke.com 'Get Started'에서 무료($0)로 iMessage/RCS·WhatsApp·Telegram 바로 시작(Pro 월 $19 / Ultra 월 $199).",
        "price": "무료 $0 / Pro 월 $19 / Ultra 월 $199"
      },
      "mailbox": {
        "status": "조건부·확인 필요",
        "text": "포크는 원격 MCP와 Poke API·Telegram을 지원하지만 우편함 v2.13.0 로컬 stdio/HTTP 호환은 미확인이며, Telegram 브리지는 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "원격 MCP·Poke API(우편함 호환 미확인)"
      },
      "signup": {
        "steps": [
          "Get Started에서 이름을 입력하고 Continue를 선택한다.",
          "미확인: 현재 공개 시작 화면에는 이름 입력 뒤의 계정 인증 순서가 표시되지 않는다.",
          "가입 후 Apple Messages·Telegram·WhatsApp·RCS 중 지원 채널에서 첫 메시지를 보낸다."
        ],
        "sources": [
          "https://poke.com/get-started"
        ]
      }
    },
    "pally": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "보낸 사진을 읽고 저장할 수 있으며, 요청에 따른 이미지 생성도 공식 변경 이력에 명시된다.",
          "source": "https://pally.com/ko/whats-new/2026-11",
          "kind": "공식 자료"
        },
        "video": {
          "status": "yes",
          "text": "참고 이미지로 영상을 만들고 저장된 영상을 편집·연장하거나 자막을 붙일 수 있다.",
          "source": "https://pally.com/ko/whats-new/2026-11#release-2026-11-17",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "linked",
          "text": "유료 Cloud Mac을 추가하면 Pally가 클라우드 Mac을 운영하고 터미널 명령을 실행한다.",
          "source": "https://pally.com/ko/pricing",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "yes",
          "text": "공식 MCP 서버를 통해 Claude·ChatGPT·Cursor에서 Pally에 메시지를 보내고 응답을 받는다.",
          "source": "https://pally.com/ko/mcp",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "사용자가 Pally에 전화할 수 있고, Pally도 사용자를 대신해 업체에 전화한다.",
          "source": "https://pally.com/ko/ai",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "iMessage·RCS·WhatsApp·Telegram에서 바로 대화한다. 기존 WhatsApp 대화를 읽으려면 계정을 연결한다.",
          "source": "https://pally.com/ko/ai",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Gmail·Outlook·iCloud Mail이나 캘린더를 연결해 받은편지함과 일정을 관리한다.",
          "source": "https://pally.com/ko/ai",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "웹사이트에 접속해 예약·주문을 완료하며, 공식 변경 이력에 브라우저 작업이 명시된다.",
          "source": "https://pally.com/ko/whats-new/2026-11",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "사용자의 사람·계획·세부 정보를 기억하고 매일 밤 정리한다.",
          "source": "https://pally.com/ko/pricing",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "PDF와 문서를 읽고 저장하며, 회의 내용을 요약 문서로 만들 수 있다.",
          "source": "https://pally.com/ko/whats-new/2026-11",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://pally.com/",
        "ios": "",
        "android": "",
        "start": "초대제 없음(앱 설치 불필요) · pally.com에서 iMessage·WhatsApp·Telegram으로 바로 대화 시작(무료 플랜 제공)",
        "account": "초대제 없음(앱 설치 불필요, 무료 플랜 제공). pally.com/ko에서 iMessage/RCS·WhatsApp·Telegram 중 선택해 바로 문자 시작.",
        "price": "무료 (거의 무제한 사용량 제공, 2026-10-27 공식 가격 페이지 기준)"
      },
      "mailbox": {
        "status": "조건부·확인 필요",
        "text": "Pally는 공개 API·MCP와 Slack·Telegram을 지원하지만 우편함 v2.13.0의 Slack·Telegram 브리지는 없으며 외부 HTTP/stdio 실왕복은 미확인입니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "MCP·API 지원(우편함 실왕복 미확인)"
      },
      "signup": {
        "steps": [
          "별도 가입 양식이나 앱 설치 없이 iMessage·RCS·WhatsApp·Telegram 중 하나를 선택한다.",
          "Pally에게 첫 메시지를 보내 인사한다.",
          "첫 답장으로 대화를 시작한다. 필요할 때 메일·캘린더 등 외부 앱을 선택해 연결한다."
        ],
        "sources": [
          "https://pally.com/ko/ai"
        ]
      }
    },
    "orbits": {
      "features": {
        "photo": {
          "status": "unknown",
          "text": "Google Play 데이터 안전은 선택적 사진 수집만 명시하고, 보증 기록 블로그·제품 FAQ·양대 스토어 설명 및 업데이트에는 Bit의 사진 읽기·생성·편집이 명시되지 않았다.",
          "source": "https://play.google.com/store/apps/datasafety?id=com.orbits&hl=en_US&gl=US",
          "kind": "미확인"
        },
        "video": {
          "status": "unknown",
          "text": "가정 재고 블로그는 영상의 외부 클라우드 보관만 권하며 Google Play 데이터 안전의 미디어 세부 항목은 사진뿐이다. 제품 FAQ·출시 발표·양대 스토어 설명 및 업데이트에 영상 생성·편집·분석은 명시되지 않았다.",
          "source": "https://tryorbits.com/blog/build-home-inventory-before-you-need-one",
          "kind": "미확인"
        },
        "vm": {
          "status": "unknown",
          "text": "공식 비교 FAQ는 코드 실행이 제품의 주력 기능이 아니라고만 답한다. 제품 문서·회사 발표·양대 스토어 설명 및 업데이트에 격리 VM이나 코드·OS 샌드박스의 제공 여부는 명시되지 않았다.",
          "source": "https://tryorbits.com/vs/town",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "no",
          "text": "공식 제품 문서는 ‘No public agent API is currently offered’라고 명시한다. FAQ의 Bit 문자·가족 단체 채팅은 기존 비서에 접속하는 채널이며 외부용 커스텀 봇 배포가 아니다.",
          "source": "https://tryorbits.com/llms.txt",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "예약 정보를 확인하고 승인하면 Bit가 대신 전화하고 결과를 채팅으로 알려 줌.",
          "source": "https://tryorbits.com/#faq",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "Bit에 직접 문자를 보내거나 가족 그룹 채팅에 추가할 수 있음.",
          "source": "https://tryorbits.com/#faq",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Apple iCloud, Google, Microsoft의 기존 메일·일정 계정을 연결함.",
          "source": "https://tryorbits.com/privacy",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "9월 16일 회사 발표는 Bit가 웹을 열고 계정에 로그인해 승인된 구매·식당 예약·일정 변경을 수행한다고 명시한다. 사용자 기기의 브라우저를 제어한다는 뜻은 아니다.",
          "source": "https://tryorbits.com/press/orbits-raises-pre-seed-round-ai-home-manager",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "‘What Bit knows’에서 저장한 기억을 확인·수정·삭제할 수 있음.",
          "source": "https://tryorbits.com/vs/ollie",
          "kind": "공식 자료"
        },
        "files": {
          "status": "unknown",
          "text": "공식 블로그는 연결 이메일에서 관련 문서와 보험 정보를 가져온다고 설명하지만, 제품 FAQ·공식 비교 문서·양대 스토어 설명 및 업데이트에서 첨부 파일의 본문 분석이나 새 파일 생성·내보내기는 명시되지 않았다.",
          "source": "https://tryorbits.com/blog/household-emergency-plan-family-will-follow",
          "kind": "미확인"
        }
      },
      "install": {
        "web": "https://tryorbits.com/",
        "ios": "",
        "android": "",
        "start": "초대제 없음 · tryorbits.com에서 무료로 바로 가입해 가족 일정·가사 관리 시작",
        "account": "초대제 없음 · tryorbits.com에서 현재 무료 가입(공식 FAQ 기준 향후 신규 구독 도입 예정). SMS/문자·웹·전화 지원.",
        "price": "현재 가입 무료 (향후 신규 구독 도입 예정, 공식 FAQ 기준)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "가족 문자·전화 전용이라 아르센 우편함(v2.13.0) 연결 경로가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "연결 경로 미지원"
      },
      "signup": {
        "steps": [
          "홈페이지의 ‘Get Orbits’에서 앱 다운로드로 이동",
          "Orbits 계정 등록(입력 항목과 인증 방식은 미확인)",
          "미확인"
        ],
        "sources": [
          "https://tryorbits.com/"
        ]
      }
    },
    "wajo": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "Wajo 공식 팀 페이지는 ‘Fo reads images, extracts the context’라고 명시하고, 처리 대상에 사진과 스크린샷을 모두 포함한다.",
          "source": "https://wajo.ai/team",
          "kind": "공식 자료"
        },
        "video": {
          "status": "unknown",
          "text": "도움말의 제한은 영상회의 참여에만 해당하고, Google Play의 선택적 영상 수집은 분석 기능을 뜻하지 않는다. 앱 설명·11월 28일 업데이트·공식 블로그·변경 기록에는 영상 생성·편집·내용 분석이 명시되지 않았다.",
          "source": "https://wajo.ai/help#calls-and-texts",
          "kind": "미확인"
        },
        "vm": {
          "status": "unknown",
          "text": "보안 FAQ는 사용자 프로필 접근 격리를, 출시·기술 블로그는 컴퓨터 사용과 브라우저 자동화를 설명한다. 도움말·Google Play·변경 기록에는 에이전트용 격리 VM이나 코드·OS 샌드박스 제공이 명시되지 않았다.",
          "source": "https://wajo.ai/privacy-faq",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "linked",
          "text": "OG Fo 이상에서 Fo MCP를 Claude 등의 사용자 지정 커넥터로 추가함.",
          "source": "https://wajo.ai/help",
          "kind": "공식 자료"
        },
        "call": {
          "status": "yes",
          "text": "Fo가 대신 전화를 걸 수 있고, 사용자도 Fo 번호로 전화할 수 있음.",
          "source": "https://wajo.ai/help#calls-and-texts",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "프로필 번호로 iMessage·SMS·RCS 사용 가능; Telegram은 별도 연결, Slack은 Enterprise.",
          "source": "https://wajo.ai/help#calls-and-texts",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Gmail·Google Calendar는 계정 연결과 권한 부여 후 읽거나 관리함.",
          "source": "https://wajo.ai/privacy-faq",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "Fo가 웹에서 상점을 탐색하고 주문까지 진행하는 사례를 공개함.",
          "source": "https://wajo.ai/",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "지난달에 알려 준 좌석 선호도도 사용자 기록에서 찾아 다시 쓸 수 있음.",
          "source": "https://wajo.ai/privacy-faq",
          "kind": "공식 자료"
        },
        "files": {
          "status": "linked",
          "text": "연결한 Google 계정에서 권한을 부여한 Drive 파일에 접근할 수 있음.",
          "source": "https://wajo.ai/privacy#section-3",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://wajo.ai/",
        "ios": "",
        "android": "",
        "start": "Fo Mini 무료 시작 가능 + 일일 한도 해제·OG Fo는 초대코드 필요 · wajo.ai 회원가입 또는 초대코드 입력",
        "account": "wajo.ai 회원가입 — 'Fo Mini' 무료 시작(일 1,000건·매일 초기화), 일일 한도 해제·무제한 통화·그룹 채팅('OG Fo')은 초대코드 필요.",
        "price": "Fo Mini 무료(일 1,000건, 매일 초기화) / OG Fo 무료(초대제, 무제한 작업·통화·그룹채팅) / Pro 출시 예정"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "Slack·전용 앱을 지원하지만 아르센 우편함(v2.13.0)에는 해당 봇 브리지가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "우편함 브리지 없음"
      },
      "signup": {
        "steps": [
          "공식 사이트에서 ‘Sign up’ 열기",
          "이메일과 8자 이상 비밀번호를 입력하고 ‘Continue’ 선택",
          "이메일로 받은 코드로 주소 인증"
        ],
        "sources": [
          "https://login.wajo.ai/signup?return_to=https%3A%2F%2Fwajo.ai%2Ffo"
        ]
      }
    },
    "skye": {
      "features": {
        "photo": {
          "status": "no",
          "text": "공개 개인정보처리방침 §2.1·§2.9·§7.2 기준, 사진 업로드는 프로필 저장용이며 이미지를 기능 입력으로 처리하는 것은 향후 범위로 구분한다.",
          "source": "https://skyeapp.ai/privacy",
          "kind": "공식 자료"
        },
        "video": {
          "status": "no",
          "text": "공개 개인정보처리방침 §2.9는 영상을 향후 데이터 범위로 구분하고, 약관 §1.1은 제공 범위를 연결 데이터 요약·추천·카드·오디오 브리핑으로 설명한다.",
          "source": "https://skyeapp.ai/privacy",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "unknown",
          "text": "공식 약관과 App Store v1.0.8 기록, X 출시 글의 검색본에는 위젯·로컬 모델 설명은 있지만 격리 컴퓨터나 코드·OS 실행 환경은 명시되지 않는다.",
          "source": "https://apps.apple.com/us/app/skye-personal-ai-agent/id6748042747",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "unknown",
          "text": "약관 §1.2의 API는 연결 서비스 제공자의 API를 가리키며, 공식 이용정책과 App Store 변경 기록에도 Skye 자체 공개 API·MCP·웹훅·커스텀 봇 배포는 명시되지 않는다.",
          "source": "https://skyeapp.ai/terms",
          "kind": "미확인"
        },
        "call": {
          "status": "unknown",
          "text": "약관과 개인정보처리방침은 일일 오디오 브리핑을 설명하지만 App Store 설명·변경 기록까지 대조해도 전화 대행이나 실시간 양방향 음성의 지원 여부는 명시되지 않는다.",
          "source": "https://skyeapp.ai/terms",
          "kind": "미확인"
        },
        "messenger": {
          "status": "linked",
          "text": "공개 약관 §1.2와 개인정보처리방침 §2.2는 사용자가 Slack을 연결하면 채널·그룹 대화·DM 데이터를 읽는다고 명시한다.",
          "source": "https://skyeapp.ai/terms",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "공개 약관 §1.2·§1.4는 Google 캘린더와 Gmail·iCloud Mail을 연결해 메일을 읽고, 사용자 확인 후 메시지를 보내거나 일정을 변경할 수 있다고 설명한다.",
          "source": "https://skyeapp.ai/terms",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "unknown",
          "text": "약관 §1.4, App Store 변경 기록, 창업자 출시 글은 연결 앱의 작업과 홈 화면 카드를 설명하지만 일반 웹사이트에서 직접 클릭·입력·예약하는지는 명시하지 않는다.",
          "source": "https://skyeapp.ai/terms",
          "kind": "미확인"
        },
        "memory": {
          "status": "yes",
          "text": "공개 약관 §1.3은 관계·행동 패턴·취향을 ‘Memories’로 저장하고 삭제 요청 전까지 보관한다고 명시한다.",
          "source": "https://skyeapp.ai/terms",
          "kind": "공식 자료"
        },
        "files": {
          "status": "linked",
          "text": "공개 개인정보처리방침 §2.2는 Gmail·iCloud Mail 연결 후 PDF·Word·Excel·텍스트 첨부에서 본문을 추출해 요약·분류·질의응답에 사용한다고 명시한다.",
          "source": "https://skyeapp.ai/privacy",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://signulllabs.com/",
        "ios": "https://apps.apple.com/us/app/skye-personal-ai-agent/id6748042747",
        "android": "",
        "start": "출시 전 프라이빗 베타·대기열 운영 · Signull Labs(signulllabs.com) 채널을 통한 순차 초대 방식(공개 스토어 미출시)",
        "account": "출시 전 프라이빗 베타·대기열(Waitlist) 운영. 공개 App Store 미출시이며 Signull Labs(signulllabs.com) 채널을 통한 순차 초대 방식(공개 요금 미확인).",
        "price": "공개 요금 미확인 (출시 전 프라이빗 베타·대기열 운영, 공개 스토어 미출시)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "출시 전 iOS 위젯 중심 앱이며 아르센 우편함(v2.13.0) 연결 경로가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "연결 경로 미지원"
      },
      "signup": {
        "steps": [
          "미확인",
          "미확인",
          "미확인"
        ],
        "sources": [
          "https://signulllabs.com/"
        ]
      }
    },
    "szn": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "사진을 작업 요청의 입력으로 보낼 수 있음. 사진 생성은 미확인.",
          "source": "https://theszn.ai/#how-it-works",
          "kind": "공식 자료"
        },
        "video": {
          "status": "no",
          "text": "공식 사용법은 단일 대화의 입력을 문자·음성 메모·사진·전달 메일로, 결과를 전화·메일·예약 등 업무 대행으로 설명한다. 제품 페이지 영상은 소개용이다.",
          "source": "https://theszn.ai/",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "unknown",
          "text": "이용정책은 브라우저 자동화 세션을 명시하지만, 공식 기능 요약과 공개 예정인 Methodology 페이지에는 별도 가상 컴퓨터나 코드·OS 샌드박스가 명시되지 않는다.",
          "source": "https://theszn.ai/aup",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "unknown",
          "text": "개인정보처리방침의 OAuth는 Google 계정 연결용이며, 공식 기능 요약·Methodology·베타 발표에는 사용자용 API·MCP·웹훅·봇 배포 안내가 없다.",
          "source": "https://theszn.ai/llms.txt",
          "kind": "미확인"
        },
        "call": {
          "status": "yes",
          "text": "사용자를 대신해 제3자에게 전화를 걸 수 있음.",
          "source": "https://theszn.ai/#how-it-works",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "공식 기능 요약은 iMessage·SMS를 직접 대화할 수 있는 채널로 명시하고, 운영사 SMS 문서는 사용자 문자에 대한 답장을 확인한다.",
          "source": "https://theszn.ai/llms.txt",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "Google 계정 승인 후 Gmail 읽기와 Google Calendar 조회·생성·수정 가능.",
          "source": "https://theszn.ai/privacy",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "공식 이용 정책에 브라우저 자동화 기능과 세션 한도가 명시됨.",
          "source": "https://theszn.ai/aup",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "과거 작업에서 파악한 선호·패턴을 제한적으로 저장해 이후 개인화에 사용함.",
          "source": "https://theszn.ai/privacy",
          "kind": "공식 자료"
        },
        "files": {
          "status": "unknown",
          "text": "개인정보처리방침은 작업에 첨부된 정보를 포괄적으로 언급하고, 공식 사용법과 X는 사진·전달 메일을 안내하지만 PDF·문서·표의 내용 읽기나 파일 생성은 명시하지 않는다.",
          "source": "https://theszn.ai/privacy",
          "kind": "미확인"
        }
      },
      "install": {
        "web": "https://theszn.ai/",
        "ios": "",
        "android": "",
        "start": "얼리 프리뷰 무료·순차 오픈 · theszn.ai 'Get started'에서 등록 후 프리뷰 초대 수령",
        "account": "얼리 프리뷰 무료·대기열(Waitlist) 순차 오픈. theszn.ai 'Get started'(theszn.ai/app) 등록 후 프리뷰 초대 수령. 웹·iMessage/SMS·전화 지원.",
        "price": "얼리 프리뷰 무료 (정식 유료 요금 미공개)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "공개 API/MCP 연결 규격이 미확인이며 아르센 우편함(v2.13.0) 연결 대상에 해당하지 않습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "공개 연결 규격 미확인"
      },
      "signup": {
        "steps": [
          "홈페이지의 ‘Get started’ 링크로 공개 인증 화면 열기",
          "‘Continue with Apple’ 또는 ‘Continue with Google’ 선택",
          "미확인: 인증 이후 가입 완료 절차는 공개 화면에서 확인되지 않음"
        ],
        "sources": [
          "https://theszn.ai/signin?next=%2Fapp"
        ]
      }
    },
    "tab": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "스크린샷 속 상품을 찾고, 사진을 편집하거나 새 이미지를 만들 수 있음.",
          "source": "https://tab.bot/#use-cases",
          "kind": "공식 자료"
        },
        "video": {
          "status": "yes",
          "text": "보낸 클립을 완성된 영상으로 편집하는 공식 예시가 있음.",
          "source": "https://tab.bot/#use-cases",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "unknown",
          "text": "보안 문서는 사용자별 브라우저 컨텍스트·런타임 권한 분리를, 변경 기록은 파일 생성을 설명하지만 별도의 격리 컴퓨터나 코드·OS 실행 환경은 명시하지 않는다. 블로그는 미게시 상태다.",
          "source": "https://tab.bot/security",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "unknown",
          "text": "제품 안내와 변경 기록에는 그룹별 기본 Tab 추가·웹페이지 게시만 확인되며, 공개 API·MCP·웹훅·커스텀 봇 배포는 명시되지 않는다. 블로그는 미게시 상태다.",
          "source": "https://tab.bot/updates",
          "kind": "미확인"
        },
        "call": {
          "status": "yes",
          "text": "사용자 대신 전화를 걸고 연결될 때까지 대기할 수 있음.",
          "source": "https://tab.bot/#use-cases",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "Apple 메시지 또는 WhatsApp을 선택할 수 있고 다른 채널도 나중에 추가 가능.",
          "source": "https://tab.bot/updates#pick-where-we-talk",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "외부 계정 연결을 지원하며, 승인된 이메일 발송과 일정 변경 예시가 있음.",
          "source": "https://tab.bot/#use-cases",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "웹페이지에서 버튼을 클릭하고 화면이 바뀌어도 작업을 계속할 수 있음.",
          "source": "https://tab.bot/updates#when-a-page-changes-under-me-i-keep-going",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "실행 장비가 바뀌어도 기억이 유지되며, 사용자가 저장된 내용을 확인할 수 있음.",
          "source": "https://tab.bot/updates#i-can-read-my-own-record",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "보낸 문서를 처리하고 스프레드시트·PDF·ZIP 등의 파일을 생성할 수 있음.",
          "source": "https://tab.bot/updates",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://tab.bot/",
        "ios": "",
        "android": "",
        "start": "프라이빗 베타 대기열 · tab.bot에 휴대폰 번호 입력 후 문자 승인 및 대기자 순차 활성화",
        "account": "프라이빗 베타 대기열. tab.bot에 이름과 휴대폰 번호(한국 +82 선택 가능) 입력 후 문자 승인 및 순차 활성화. iMessage·WhatsApp·웹 지원.",
        "price": "프라이빗 베타 (공식 공개 가격표 미게시)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "iMessage·WhatsApp 중심이며 아르센 우편함(v2.13.0) 연결 경로가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "연결 경로 미지원"
      },
      "signup": {
        "steps": [
          "‘Text Tab’에서 비공개 베타 양식 열기",
          "이름·국가 코드·휴대전화 번호를 입력하고 문자 수신에 동의한 뒤 ‘Sign up’ 선택",
          "Tab에 첫 문자 한 통을 보내 시작"
        ],
        "sources": [
          "https://tab.bot/#access"
        ]
      }
    },
    "rene": {
      "features": {
        "photo": {
          "status": "yes",
          "text": "웹사이트 갤러리에 넣을 이미지를 생성하는 공식 예시가 있음.",
          "source": "https://rene.co/",
          "kind": "공식 자료"
        },
        "video": {
          "status": "unknown",
          "text": "공식 사례집은 PDF·표 처리, AI 제공자 문서는 이미지·파일 처리, App Store v1.1.1은 안정성 개선을 설명하지만 영상 생성·편집·내용 분석은 명시하지 않는다.",
          "source": "https://rene.co/stories",
          "kind": "미확인"
        },
        "vm": {
          "status": "unknown",
          "text": "출시 글은 자체 브라우저와 코드 작성을, Mac 안내와 App Store는 클라이언트 기능을 설명하지만 격리 VM이나 코드·OS 실행 샌드박스는 명시하지 않는다.",
          "source": "https://x.com/tlxue/status/2100288496170574284",
          "kind": "미확인"
        },
        "api_bot": {
          "status": "unknown",
          "text": "FAQ·지원 페이지·App Store 변경 기록·그룹 기능 발표는 메신저 채널과 기존 Rene 사용을 안내하며, 공개 API·MCP·웹훅·커스텀 봇 배포는 명시하지 않는다.",
          "source": "https://rene.co/faq",
          "kind": "미확인"
        },
        "call": {
          "status": "yes",
          "text": "창업자 공식 발표는 Rene가 사용자 확인 후 업체에 직접 전화해 예약을 변경하고 새 일정을 캘린더에 넣는다고 명시한다.",
          "source": "https://x.com/tlxue/status/2120643538085969931",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "yes",
          "text": "iPhone 메시지, WhatsApp, Telegram을 지원하며 Android는 WhatsApp·Telegram을 안내함.",
          "source": "https://rene.co/faq",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "linked",
          "text": "OAuth 등 위임 권한으로 메일을 읽거나 승인 후 발송하고 일정을 관리함.",
          "source": "https://rene.co/privacy",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "yes",
          "text": "브라우저로 식당 사이트의 예약 가능 시간을 확인하고 예약하는 공식 예시가 있음.",
          "source": "https://rene.co/",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "yes",
          "text": "이전 대화, 저장한 맥락, 사용자 선호를 이후 답변과 작업에 재사용함.",
          "source": "https://rene.co/privacy",
          "kind": "공식 자료"
        },
        "files": {
          "status": "yes",
          "text": "업로드한 파일을 처리하고 보고서 등 결과물을 생성함.",
          "source": "https://rene.co/privacy",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://rene.co/",
        "ios": "",
        "android": "",
        "start": "초대제 없음 · rene.co 'Text Rene'로 iMessage·WhatsApp·Telegram에서 바로 인사해 시작",
        "account": "초대제 없음 · 무료 시작(신용카드 불필요, 유료 상세 로그인 후 확인). rene.co에서 iMessage·WhatsApp·Telegram 중 선택해 바로 인사하며 시작.",
        "price": "무료 시작 (신용카드 불필요, 유료 상세 로그인 후 확인)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "Telegram·WhatsApp·Slack 동기화를 지원하지만 아르센 우편함(v2.13.0)에는 해당 메신저 브리지가 없습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "우편함 브리지 없음"
      },
      "signup": {
        "steps": [
          "공식 FAQ에서 ‘Sign up’ 열기",
          "휴대전화 번호를 입력하고 ‘Continue’ 선택",
          "문자로 받은 코드로 인증"
        ],
        "sources": [
          "https://app.rene.co/signup?surface=site-header"
        ]
      }
    },
    "ollie": {
      "features": {
        "photo": {
          "status": "no",
          "text": "서비스 종료(기존에도 사진 생성 미지원).",
          "source": "https://ollie.ai/",
          "kind": "공식 자료"
        },
        "video": {
          "status": "no",
          "text": "서비스 종료(미지원).",
          "source": "https://ollie.ai/",
          "kind": "공식 자료"
        },
        "vm": {
          "status": "no",
          "text": "서비스 종료(미지원).",
          "source": "https://ollie.ai/",
          "kind": "공식 자료"
        },
        "api_bot": {
          "status": "no",
          "text": "서비스 종료(공개 API/MCP 미지원).",
          "source": "https://ollie.ai/",
          "kind": "공식 자료"
        },
        "call": {
          "status": "no",
          "text": "서비스 종료(음성 통화 미지원).",
          "source": "https://ollie.ai/",
          "kind": "공식 자료"
        },
        "messenger": {
          "status": "no",
          "text": "서비스 종료(기존 SMS/웹 기반, 현재 중단).",
          "source": "https://ollie.ai/",
          "kind": "공식 자료"
        },
        "calendar_mail": {
          "status": "no",
          "text": "서비스 종료(기존 Google 캘린더·메일 정리 제공했으나 현재 중단).",
          "source": "https://ollie.ai/",
          "kind": "공식 자료"
        },
        "browser": {
          "status": "no",
          "text": "서비스 종료(미지원).",
          "source": "https://ollie.ai/",
          "kind": "공식 자료"
        },
        "memory": {
          "status": "no",
          "text": "서비스 종료(기존 가족·일정 기억 제공했으나 현재 중단).",
          "source": "https://ollie.ai/",
          "kind": "공식 자료"
        },
        "files": {
          "status": "no",
          "text": "서비스 종료(현재 중단).",
          "source": "https://ollie.ai/",
          "kind": "공식 자료"
        }
      },
      "install": {
        "web": "https://ollie.ai/",
        "ios": "",
        "android": "",
        "start": "2026-10-30 서비스 종료 발표(신규 가입 중단) · TechCrunch 보도 기준 운영 종료 수순",
        "account": "※ 2026-10-30 서비스 종료(Sunset) 발표 — 신규 가입 중단 상태. 기존 사용자 데이터 백업·대안 이전 참고용으로만 수록.",
        "price": "무료 $0(월 50건) / Everyday 월 $25 / Always-On 월 $100 (※ 서비스 종료 발표)"
      },
      "mailbox": {
        "status": "해당 없음",
        "text": "2026-10-30 서비스 종료 발표로 아르센 우편함(v2.13.0) 연결 대상에 해당하지 않습니다.",
        "source": "https://mailbox.arsen-ai.com/help.html",
        "method": "서비스 종료"
      },
      "signup": {
        "steps": [
          "서비스 종료 상태입니다(신규 가입 불가).",
          "기존 ollie.ai 도메인은 서비스 중단·종료 안내 기준이며 신규 계정 발급이 닫혀 있습니다.",
          "대체 비서(오하이·팸봇·마틴 등)를 이용하는 것을 권장합니다."
        ],
        "sources": [
          "https://ollie.ai/"
        ]
      }
    }
  }
};
