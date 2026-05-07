const quotes = [
  {
    quote: "멈추지 않는다면 얼마나 천천히 가느냐는 중요하지 않다.",
    author: "공자",
  },
  {
    quote:
      "여러분의 시간은 한정되어 있습니다. 그러니 다른 사람의 삶을 사느라 시간을 낭비하지 마세요.",
    author: "스티브 잡스",
  },
  {
    quote:
      "인생의 가장 큰 영광은 결코 넘어지지 않는 데 있는 것이 아니라, 넘어질 때마다 다시 일어서는 데 있다.",
    author: "넬슨 만델라",
  },
  {
    quote:
      "세상에서 보고 싶은 변화가 있다면, 당신 스스로가 그 변화가 되어야 한다.",
    author: "마하트마 간디",
  },
  {
    quote:
      "성공은 최종적인 것이 아니며, 실패는 치명적인 것이 아니다. 중요한 것은 계속 나아가는 용기다.",
    author: "윈스턴 처칠",
  },
  {
    quote: "무언가를 시작하는 방법은 말하기를 그만두고 행동을 시작하는 것이다.",
    author: "월트 디즈니",
  },
  {
    quote:
      "인생은 당신에게 일어나는 일 10%와 그것에 어떻게 반응하는지 90%로 결정된다.",
    author: "찰스 스윈돌",
  },
  {
    quote: "미래를 예측하는 가장 좋은 방법은 그것을 창조하는 것이다.",
    author: "에이브러햄 링컨",
  },
  { quote: "행복은 우리 자신에게 달려 있다.", author: "아리스토텔레스" },
  {
    quote:
      "어제로부터 배우고, 오늘을 위해 살며, 내일을 희망하라. 중요한 것은 질문을 멈추지 않는 것이다.",
    author: "알베르트 아인슈타인",
  },
  {
    quote: "너 자신을 알라.",
    author: "소크라테스",
  },
  {
    quote: "네가 헛되이 보낸 오늘은 어제 죽은 이가 그토록 바라던 내일이다.",
    author: "소포클레스",
  },
  {
    quote: "당신이 세상에서 보고 싶은 변화, 그 자체가 되어라.",
    author: "마하트마 간디",
  },
  {
    quote: "위대한 일을 하는 유일한 방법은 자신이 하는 일을 사랑하는 것이다.",
    author: "스티브 잡스",
  },
  {
    quote: "고난의 한가운데에 기회가 있다.",
    author: "알베르트 아인슈타인",
  },
  {
    quote:
      "한 번도 실수하지 않은 사람은 한 번도 새로운 것을 시도하지 않은 사람이다.",
    author: "알베르트 아인슈타인",
  },
  {
    quote: "오늘 할 수 있는 일을 내일로 미루지 마라.",
    author: "벤저민 프랭클린",
  },
  {
    quote: "인생은 우리가 하루 종일 생각하는 것으로 이루어진다.",
    author: "랄프 왈도 에머슨",
  },
  {
    quote: "남과 비교하지 마라. 그것은 자신을 모욕하는 일이다.",
    author: "빌 게이츠",
  },
  {
    quote: "지금 이 순간을 살아라.",
    author: "호라티우스",
  },
];

const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = todaysQuote.quote;
author.innerText = todaysQuote.author;
