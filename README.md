# just-cute

실행할 때마다 귀여운 ASCII 동물 얼굴이 하나씩 무작위로 나옵니다.

```text
  /\_/\
 ( T.T )  <3
  > ^ <
```

## 실행하기

[Node.js](https://nodejs.org) 18 이상이 필요합니다. 따로 설치할 패키지는 없습니다.

```bash
git clone https://github.com/whalstndla/just-cute.git
cd just-cute
node just-cute.js
```

## 1000가지 얼굴

동물 25종 × 눈 10가지 × 소품 4가지를 조합해 서로 다른 얼굴 1000개를 만듭니다.

- **동물:** 고양이, 강아지, 토끼, 곰, 판다, 여우, 돼지, 쥐, 햄스터, 개구리, 코알라, 부엉이, 펭귄, 병아리, 오리, 양, 소, 사자, 호랑이, 원숭이, 코끼리, 고슴도치, 너구리, 다람쥐, 사슴
- **소품:** 없음, 하트, 꽃, 나비넥타이

동물 밑그림은 `animals.js`에, 눈과 소품은 `faces.js`에 있습니다.

## 테스트

```bash
npm test
```
