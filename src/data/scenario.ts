import type { Character, Evidence, Testimony, DialogEntry } from '../types';

export const characters: Character[] = [
  { id: 'naruhodo', name: '成歩堂 龍一', position: 'defense' },
  { id: 'mitsurugi', name: '御剣 怜侍', position: 'prosecution' },
  { id: 'witness1', name: '高木 信二', position: 'witness' },
  { id: 'witness2', name: '松田 美咲', position: 'witness' },
  { id: 'judge', name: '裁判長', position: 'judge' },
];

export const evidence: Evidence[] = [
  {
    id: 'coffee_cup',
    name: 'コーヒーカップ',
    description: '被害者のデスクにあったコーヒーカップ。毒物が検出された。',
    icon: '☕',
  },
  {
    id: 'security_footage',
    name: '防犯カメラ映像',
    description: '午後3時に給湯室に入る人物が映っている。顔は不鮮明。',
    icon: '📹',
  },
  {
    id: 'autopsy_report',
    name: '司法解剖報告書',
    description: '死因は青酸カリによる中毒死。死亡推定時刻は午後3時30分頃。',
    icon: '📋',
  },
  {
    id: 'keycard_log',
    name: 'カードキー記録',
    description: '被告人のカードキーは午後2時にビルを退出し、午後4時に再入場。',
    icon: '🔑',
  },
  {
    id: 'poison_receipt',
    name: '薬品購入履歴',
    description: '被害者の上司・松田が1週間前に特殊な薬品を購入した記録。',
    icon: '🧪',
  },
];

export const testimonies: Testimony[] = [
  {
    id: 'testimony1',
    title: '高木信二の証言 〜事件当日について〜',
    witnessId: 'witness1',
    lines: [
      {
        text: '私は被害者の隣の席で働いていました。',
        pressText: 'はい、もう3年以上隣同士です。山田さんとは仲が良かったですよ。',
        contradictionEvidenceId: null,
      },
      {
        text: 'あの日、午後3時頃に被告人が給湯室に入るのを見ました。',
        pressText: '確かにこの目で見ました。被告人は何か急いでいる様子でした。',
        contradictionEvidenceId: 'keycard_log',
        onContradiction:
          'カードキー記録によると、被告人は午後2時にビルを退出しています！午後3時にビル内にいるのは不可能です！',
      },
      {
        text: 'その後、山田さんがコーヒーを飲んで倒れたんです。',
        pressText: 'はい、本当に突然のことでした。すぐに救急車を呼びましたが…',
        contradictionEvidenceId: null,
      },
      {
        text: '被告人以外に給湯室に入った人はいませんでした。',
        pressText: '…少なくとも、私が見ていた範囲では。',
        contradictionEvidenceId: null,
      },
    ],
  },
  {
    id: 'testimony2',
    title: '高木信二の証言 〜修正証言〜',
    witnessId: 'witness1',
    lines: [
      {
        text: '…すみません、時刻を間違えていたかもしれません。',
        pressText: 'あの日は忙しくて…時計を見ていなかったんです。',
        contradictionEvidenceId: null,
      },
      {
        text: 'でも、給湯室に入ったのは被告人に間違いありません。',
        pressText: '後ろ姿でしたが…背格好が被告人そのものでした。',
        contradictionEvidenceId: 'security_footage',
        onContradiction:
          '防犯カメラの映像を見てください！給湯室に入った人物は被告人より明らかに背が低い！あなたは本当に被告人を見たんですか？',
      },
      {
        text: '他に怪しい人物は見ていません。',
        pressText: '…ただ、松田部長は何度か給湯室を使っていた気がします。',
        contradictionEvidenceId: null,
      },
    ],
  },
  {
    id: 'testimony3',
    title: '松田美咲の証言 〜事件について〜',
    witnessId: 'witness2',
    lines: [
      {
        text: '私はあの日、ずっと自分のオフィスにいました。',
        pressText: '部長室は給湯室から離れた場所にありますから。',
        contradictionEvidenceId: null,
      },
      {
        text: '薬品を購入したのは、趣味のガーデニング用です。',
        pressText: 'バラの害虫駆除に使う予定でした。一般的な農薬ですよ。',
        contradictionEvidenceId: 'poison_receipt',
        onContradiction:
          'この購入履歴を見てください！あなたが買ったのは一般的な農薬ではありません！青酸カリの原料となる特殊な薬品です！',
      },
      {
        text: '被害者とは良好な関係でした。恨みなどありません。',
        pressText: '…山田さんは優秀な社員でした。',
        contradictionEvidenceId: null,
      },
    ],
  },
];

export const introDialogs: DialogEntry[] = [
  {
    speaker: '裁判長',
    text: 'これより、山田太郎毒殺事件の審理を開始します。',
    expression: 'normal',
    characterPosition: 'judge',
  },
  {
    speaker: '裁判長',
    text: '検察側、冒頭陳述をお願いします。',
    expression: 'normal',
    characterPosition: 'judge',
  },
  {
    speaker: '御剣 怜侍',
    text: '被害者・山田太郎は、勤務先のオフィスでコーヒーに混入された青酸カリにより死亡しました。',
    expression: 'normal',
    characterPosition: 'prosecution',
  },
  {
    speaker: '御剣 怜侍',
    text: '検察側は、被告人・佐藤一郎が給湯室で毒物を混入したと主張します。',
    expression: 'normal',
    characterPosition: 'prosecution',
  },
  {
    speaker: '成歩堂 龍一',
    text: '（毒殺事件…。被告人の無実を証明しなければ！）',
    expression: 'thinking',
    characterPosition: 'defense',
  },
  {
    speaker: '裁判長',
    text: 'では、最初の証人を呼んでください。',
    expression: 'normal',
    characterPosition: 'judge',
  },
];

export const testimonyIntroDialogs: DialogEntry[][] = [
  // testimony1 intro
  [
    {
      speaker: '御剣 怜侍',
      text: '最初の証人は、被害者の同僚・高木信二です。',
      expression: 'normal',
      characterPosition: 'prosecution',
    },
    {
      speaker: '裁判長',
      text: '証人、事件当日のことを証言してください。',
      expression: 'normal',
      characterPosition: 'judge',
    },
  ],
  // testimony2 intro
  [
    {
      speaker: '成歩堂 龍一',
      text: '証人、もう一度証言をやり直してもらえますか？',
      expression: 'normal',
      characterPosition: 'defense',
    },
    {
      speaker: '裁判長',
      text: '証人、改めて証言をお願いします。',
      expression: 'normal',
      characterPosition: 'judge',
    },
  ],
  // testimony3 intro
  [
    {
      speaker: '成歩堂 龍一',
      text: '（高木さんの証言から、松田部長が怪しい…！）',
      expression: 'thinking',
      characterPosition: 'defense',
    },
    {
      speaker: '御剣 怜侍',
      text: '…次の証人を呼びます。被害者の上司、松田美咲です。',
      expression: 'surprised',
      characterPosition: 'prosecution',
    },
    {
      speaker: '裁判長',
      text: '証人、事件についての証言をお願いします。',
      expression: 'normal',
      characterPosition: 'judge',
    },
  ],
];

export const objectionSuccessDialogs: DialogEntry[][] = [
  // After testimony1 contradiction found
  [
    {
      speaker: '高木 信二',
      text: 'う…！そ、それは…',
      expression: 'sweating',
      characterPosition: 'witness',
    },
    {
      speaker: '成歩堂 龍一',
      text: 'あなたの証言には矛盾があります！被告人は午後2時にビルを出ています！',
      expression: 'angry',
      characterPosition: 'defense',
      shake: true,
    },
    {
      speaker: '御剣 怜侍',
      text: 'ぐっ…！証人、説明してもらおうか。',
      expression: 'surprised',
      characterPosition: 'prosecution',
    },
    {
      speaker: '高木 信二',
      text: '…すみません、勘違いだったかもしれません。',
      expression: 'sweating',
      characterPosition: 'witness',
    },
  ],
  // After testimony2 contradiction found
  [
    {
      speaker: '高木 信二',
      text: 'え…！カメラに映ってたんですか！？',
      expression: 'surprised',
      characterPosition: 'witness',
    },
    {
      speaker: '成歩堂 龍一',
      text: '防犯カメラの映像は嘘をつきません！あなたが見た人物は被告人ではなかった！',
      expression: 'angry',
      characterPosition: 'defense',
      shake: true,
    },
    {
      speaker: '高木 信二',
      text: '…そう言われると、確かに自信がなくなってきました。',
      expression: 'sweating',
      characterPosition: 'witness',
    },
    {
      speaker: '成歩堂 龍一',
      text: '（防犯カメラの人物は誰だ…？他に給湯室を使った人物がいるはずだ）',
      expression: 'thinking',
      characterPosition: 'defense',
    },
  ],
  // After testimony3 contradiction found
  [
    {
      speaker: '松田 美咲',
      text: 'な…！！なぜその記録を…！',
      expression: 'surprised',
      characterPosition: 'witness',
      shake: true,
    },
    {
      speaker: '成歩堂 龍一',
      text: 'あなたが購入した薬品は農薬などではない！青酸カリの原料です！',
      expression: 'angry',
      characterPosition: 'defense',
      shake: true,
    },
    {
      speaker: '御剣 怜侍',
      text: '………！',
      expression: 'surprised',
      characterPosition: 'prosecution',
    },
    {
      speaker: '松田 美咲',
      text: 'あ…ああああ！！',
      expression: 'angry',
      characterPosition: 'witness',
      shake: true,
    },
    {
      speaker: '松田 美咲',
      text: '…そうよ、私がやったの。あの男は…私のプロジェクトを横取りしようとした…！',
      expression: 'angry',
      characterPosition: 'witness',
    },
  ],
];

export const verdictDialogs: DialogEntry[] = [
  {
    speaker: '裁判長',
    text: '…真犯人が判明しました。',
    expression: 'normal',
    characterPosition: 'judge',
  },
  {
    speaker: '裁判長',
    text: '被告人・佐藤一郎に対し…',
    expression: 'normal',
    characterPosition: 'judge',
  },
  {
    speaker: '裁判長',
    text: '無罪！！',
    expression: 'happy',
    characterPosition: 'judge',
    shake: true,
  },
  {
    speaker: '成歩堂 龍一',
    text: '（やった…！無罪を勝ち取ったぞ！）',
    expression: 'happy',
    characterPosition: 'defense',
  },
];

export const gameOverDialogs: DialogEntry[] = [
  {
    speaker: '裁判長',
    text: '弁護人、これ以上の弁護は認められません。',
    expression: 'angry',
    characterPosition: 'judge',
  },
  {
    speaker: '裁判長',
    text: '被告人・佐藤一郎に対し…有罪とします。',
    expression: 'normal',
    characterPosition: 'judge',
  },
  {
    speaker: '成歩堂 龍一',
    text: '（そんな…！）',
    expression: 'sad',
    characterPosition: 'defense',
  },
];
