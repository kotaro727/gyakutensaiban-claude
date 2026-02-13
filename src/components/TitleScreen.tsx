import './TitleScreen.css';

interface TitleScreenProps {
  onStart: () => void;
}

export default function TitleScreen({ onStart }: TitleScreenProps) {
  return (
    <div className="title-screen">
      <div className="title-bg-effect" />
      <div className="title-content">
        <h1 className="title-main">
          <span className="title-sub">逆転裁判</span>
          <span className="title-case">〜毒殺のオフィス〜</span>
        </h1>
        <p className="title-episode">第1話</p>
        <button className="title-start-btn" onClick={onStart}>
          ゲームスタート
        </button>
        <div className="title-instructions">
          <p>クリックでテキストを進める</p>
          <p>証言の矛盾を見抜いて、被告人の無罪を証明しよう！</p>
        </div>
      </div>
    </div>
  );
}
