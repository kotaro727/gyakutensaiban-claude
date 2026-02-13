import './CrossExaminationControls.css';

interface CrossExaminationControlsProps {
  onPress: () => void;
  onPresent: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function CrossExaminationControls({
  onPress,
  onPresent,
  onNext,
  onPrev,
}: CrossExaminationControlsProps) {
  return (
    <div className="ce-controls">
      <div className="ce-nav">
        <button className="ce-btn ce-nav-btn" onClick={onPrev}>◀ 前</button>
        <button className="ce-btn ce-nav-btn" onClick={onNext}>次 ▶</button>
      </div>
      <div className="ce-actions">
        <button className="ce-btn ce-press-btn" onClick={onPress}>
          ゆさぶる
        </button>
        <button className="ce-btn ce-present-btn" onClick={onPresent}>
          つきつける
        </button>
      </div>
    </div>
  );
}
