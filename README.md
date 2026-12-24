<div align="center">

<img src="assets/hero.svg" alt="just-cute: 돌릴 때마다 ASCII 동물 얼굴이 하나씩 나오는 캡슐 뽑기 기계" width="100%">

<br>

![동물 25종](https://img.shields.io/badge/동물-25종-A8E6B8?style=for-the-badge&labelColor=2B1B3D)
![얼굴 1000가지](https://img.shields.io/badge/얼굴-1000가지-FFC93C?style=for-the-badge&labelColor=2B1B3D)
![의존성 0개](https://img.shields.io/badge/의존성-0개-FF9EB5?style=for-the-badge&labelColor=2B1B3D)
![Node.js 18 이상](https://img.shields.io/badge/Node.js-18_이상-8FD8F2?style=for-the-badge&labelColor=2B1B3D&logo=nodedotjs&logoColor=white)

**[뽑아보기](#-뽑아보기)** · **[조합 공식](#-1000가지가-나오는-공식)** · **[동물 도감](#-동물-도감)** · **[뽑기 확률](#-뽑기-확률)** · **[동물 추가하기](#-새-동물-추가하기)**

</div>

<br>

## 🎰 뽑아보기

[Node.js](https://nodejs.org) 18 이상만 있으면 됩니다. 따로 설치할 패키지는 없습니다.

```bash
git clone https://github.com/whalstndla/just-cute.git
cd just-cute
node just-cute.js
```

그러면 이런 친구가 나옵니다. 누가 나올지는 돌려봐야 압니다.

```text
  /\_/\
 ( T.T )  <3
  > ^ <
```

<table>
<tr>
<td width="50%" valign="top">

### 🐾 어디서나 부르기

저장소 폴더에서 한 번만 연결해 두면, 어느 폴더에서든 `just-cute`로 뽑을 수 있습니다.

```bash
npm link
just-cute
```

</td>
<td width="50%" valign="top">

### 🌞 터미널 열 때마다 만나기

`npm link`를 마친 뒤 `~/.zshrc`나 `~/.bashrc` 맨 아래에 한 줄을 더합니다.

```bash
just-cute
```

</td>
</tr>
</table>

<br>

## 🧪 1000가지가 나오는 공식

<img src="assets/formula.svg" alt="동물 25종 × 눈 10가지 × 소품 4가지 = 얼굴 1000가지" width="100%">

동물 밑그림에 눈을 끼우고 소품을 붙입니다. 이렇게 만든 1000개는 모두 서로 다르며, 테스트로 확인합니다.

<br>

## 📖 동물 도감

<img src="assets/zoo.svg" alt="동물 25종 도감: 고양이, 강아지, 토끼, 곰, 판다, 여우, 돼지, 쥐, 햄스터, 개구리, 코알라, 부엉이, 펭귄, 병아리, 오리, 양, 소, 사자, 호랑이, 원숭이, 코끼리, 고슴도치, 너구리, 다람쥐, 사슴" width="100%">

<details>
<summary><b>텍스트로 펼쳐 보기</b> (복사해서 쓰세요)</summary>

```text
                /^-----^\      (\   /)        ()___()        @@___@@
  /\_/\         V  ^ ^  V       \\_//         ( . . )        (#O O#)
 ( o.o )         |  Y  |       ( -.- )        (  T  )        (  w  )
  > ^ <           \_U_/         /> <\          '---'          '---'

 /\     /\
 | \___/ |      ^.___.^         _     _        o.---.o        (^)_(-)
 \  * *  /      ( @ @ )        (_)___(_)      (  > <  )      (       )
  '. v .'       ((. .))         ( u u )       ((  w  ))      ( \___/ )
    '-'          '---'         ==\_Y_/==       '-...-'        '-----'

 .-.   .-.                       .---.           ,,,            ,^,
 (_ '-' _)       ,___,          / - - \         .---.          .---.
  | o o |        {^v^}          | <v> |        ( . . )        ( O O )
  | (_) |        /)_(\         /|     |\       (  v  )        (<___>)
   '---'         -"-"-           '"-"'          '---'          '---'

                 (     )        .vVVVv.
  oOOOOOo      <_.-----._>     { /\_/\ }       /\===/\         .---.
 oO * * Oo       | @ @ |       {( u u )}      (= > < =)      @( ^ - )@
<_O  Y  O_>      (. _ .)       { ) Y ( }       \= Y =/        ( ... )
  'o---o'         '---'         '^^^^^'         '---'          \_-_/

  __.-.__        \|\|/|/                                     \|/   \|/
 /  o o  \      \\.---.//       /\___/\        /)___(\        \|___|/
 \_|   |_/      -( ^ ^ )-      (##-.-##)       ( . . )       <( O O )>
   '| |'         (  o  )        \  w  /       (  _Y_  )        \   /
    (_)           '---'          '---'          \ W /           (@)
```

</details>

<br>

## 🎲 뽑기 확률

모든 얼굴이 나올 확률은 똑같습니다. 희귀 등급도, 천장도 없습니다.

| 노리는 얼굴 | 확률 | 평균 몇 번 만에? |
| :--- | ---: | ---: |
| 💗 하트를 단 아무 동물 | 25% | 4번 |
| 😉 윙크(`^-`)하는 아무 동물 | 10% | 10번 |
| 🐱 고양이 | 4% | 25번 |
| 🎀 나비넥타이를 맨 펭귄 | 1% | 100번 |
| 👑 딱 하나 정해 둔 얼굴 | 0.1% | 1,000번 |
| 📖 동물 25종 모두 만나기 | | 약 95번 |
| 🏆 얼굴 1000개 모두 모으기 | | 약 7,485번 |

<br>

## 🐣 새 동물 추가하기

`animals.js`에 밑그림을 하나 더하면 됩니다. `1`은 왼쪽 눈, `2`는 오른쪽 눈이 들어갈 자리입니다.

```js
  cat: String.raw`
  /\_/\
 ( 1.2 )
  > ^ <
`,
```

- 두 눈은 같은 줄에 한 번씩만 넣고, 그림에는 ASCII 문자만 씁니다.
- 동물 하나가 늘 때마다 얼굴은 40개씩 늘어납니다. `test/just-cute.test.js`의 `25`와 `1000`도 함께 고쳐 주세요.

<br>

## 🗂️ 살펴보기

| 파일 | 하는 일 |
| :--- | :--- |
| [`just-cute.js`](just-cute.js) | 얼굴 하나를 무작위로 골라 출력합니다 |
| [`faces.js`](faces.js) | 동물, 눈, 소품을 조합해 얼굴 1000개를 만듭니다 |
| [`animals.js`](animals.js) | 동물 25종의 밑그림입니다 |
| [`test/`](test/just-cute.test.js) | 개수, 중복, ASCII 문자, 무작위 출력을 확인합니다 |

```bash
npm test
```

<br>

<div align="center">

<img src="assets/parade.svg" alt="동물 25종이 줄지어 행진하는 모습" width="100%">

<br>

**오늘은 누가 나올까요?**

</div>
