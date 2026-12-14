# 제크리 · 2D 애니메이션풍 표정 11종

![제크리 표정 미리보기](preview.jpg)

압축을 푼 뒤 `index.html`을 브라우저에서 열면 표정을 누를 때마다 큰 그림이 바뀝니다. 개별 PNG는 투명 배경이며 모두 1024 × 1536 픽셀입니다.

## 게임에서 보이는 모습

| 기본 | 각성 |
| --- | --- |
| ![기본 장면](game.jpg) | ![각성 장면](awakening.jpg) |

## Codex 연동

[게임에 연결한 브랜치](https://github.com/tyary19-gif/white-ant-studio/tree/codex/zekri-11)에서 `studio.js`와 `studio.css`에 적용한 내용을 확인할 수 있습니다. 파일만 따로 가져오는 경우 다음 순서로 연결합니다.

1. PNG 11개를 게임의 `images/zekri/` 폴더에 넣습니다. 이 묶음의 `index.html`은 표정 확인용이므로 게임의 첫 페이지와 구분합니다.
2. `manifest.json`의 키와 경로를 `studio.js`의 `characterAssets`에 반영합니다. 이 JSON은 그림 경로 목록입니다. 대본 편집기의 프로젝트 불러오기에는 사용하지 않습니다.
3. 스탠딩과 초상화에 같은 PNG를 씁니다. 초상화는 상단 중앙을 기준으로 정사각형으로 자른 뒤 1.5배 확대하면 됩니다. 각성 장면은 `제크리|각성`을 사용합니다. 기존 프로젝트의 수동 등록 이미지가 있으면 그 설정이 우선합니다.

| 순서 | 표정 | 파일 |
| --- | --- | --- |
| 1 | 기본 | [01-neutral.png](01-neutral.png) |
| 2 | 인사 | [02-greeting.png](02-greeting.png) |
| 3 | 호응 | [03-agree.png](03-agree.png) |
| 4 | 감탄 | [04-admire.png](04-admire.png) |
| 5 | 놀람 | [05-surprise.png](05-surprise.png) |
| 6 | 화남 | [06-angry.png](06-angry.png) |
| 7 | 슬픔 | [07-sad.png](07-sad.png) |
| 8 | 감사 | [08-thanks.png](08-thanks.png) |
| 9 | 체념 | [09-resigned.png](09-resigned.png) |
| 10 | 하트 | [10-heart.png](10-heart.png) |
| 11 | 각성 | [11-awakened.png](11-awakened.png) |
