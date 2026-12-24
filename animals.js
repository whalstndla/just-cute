// 동물 얼굴 밑그림. 숫자 1은 왼쪽 눈, 2는 오른쪽 눈이 들어갈 자리다.
// 역슬래시를 그대로 쓰기 위해 String.raw를 사용한다.
// 그림이 역슬래시로 끝날 수 있으므로 닫는 백틱은 다음 줄에 둔다.
const drawings = {
  cat: String.raw`
  /\_/\
 ( 1.2 )
  > ^ <
`,
  dog: String.raw`
 /^-----^\
 V  1 2  V
  |  Y  |
   \_U_/
`,
  rabbit: String.raw`
 (\   /)
  \\_//
 ( 1.2 )
  /> <\
`,
  bear: String.raw`
 ()___()
 ( 1 2 )
 (  T  )
  '---'
`,
  panda: String.raw`
 @@___@@
 (#1 2#)
 (  w  )
  '---'
`,
  fox: String.raw`
 /\     /\
 | \___/ |
 \  1 2  /
  '. v .'
    '-'
`,
  pig: String.raw`
 ^.___.^
 ( 1 2 )
 ((. .))
  '---'
`,
  mouse: String.raw`
  _     _
 (_)___(_)
  ( 1 2 )
 ==\_Y_/==
`,
  hamster: String.raw`
  o.---.o
 (  1 2  )
 ((  w  ))
  '-...-'
`,
  frog: String.raw`
  (1)_(2)
 (       )
 ( \___/ )
  '-----'
`,
  koala: String.raw`
 .-.   .-.
 (_ '-' _)
  | 1 2 |
  | (_) |
   '---'
`,
  owl: String.raw`
  ,___,
  {1v2}
  /)_(\
  -"-"-
`,
  penguin: String.raw`
   .---.
  / 1 2 \
  | <v> |
 /|     |\
   '"-"'
`,
  chick: String.raw`
    ,,,
   .---.
  ( 1 2 )
  (  v  )
   '---'
`,
  duck: String.raw`
    ,^,
   .---.
  ( 1 2 )
  (<___>)
   '---'
`,
  sheep: String.raw`
  oOOOOOo
 oO 1 2 Oo
<_O  Y  O_>
  'o---o'
`,
  cow: String.raw`
  (     )
<_.-----._>
  | 1 2 |
  (. _ .)
   '---'
`,
  lion: String.raw`
  .vVVVv.
 { /\_/\ }
 {( 1 2 )}
 { ) Y ( }
  '^^^^^'
`,
  tiger: String.raw`
  /\===/\
 (= 1 2 =)
  \= Y =/
   '---'
`,
  monkey: String.raw`
   .---.
 @( 1 2 )@
  ( ... )
   \_-_/
`,
  elephant: String.raw`
  __.-.__
 /  1 2  \
 \_|   |_/
   '| |'
    (_)
`,
  hedgehog: String.raw`
  \|\|/|/
 \\.---.//
 -( 1 2 )-
  (  o  )
   '---'
`,
  raccoon: String.raw`
  /\___/\
 (##1.2##)
  \  w  /
   '---'
`,
  squirrel: String.raw`
  /)___(\
  ( 1 2 )
 (  _Y_  )
   \ W /
`,
  deer: String.raw`
 \|/   \|/
  \|___|/
 <( 1 2 )>
   \   /
    (@)
`,
};

module.exports = Object.entries(drawings).map(([name, drawing]) => ({
  name,
  lines: drawing.split('\n').slice(1, -1),
}));
