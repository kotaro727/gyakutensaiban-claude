import type { Evidence } from '../types';
import './EvidenceMenu.css';

interface EvidenceMenuProps {
  evidence: Evidence[];
  onSelect?: (evidenceId: string) => void;
  onClose: () => void;
  mode: 'view' | 'present';
}

export default function EvidenceMenu({ evidence, onSelect, onClose, mode }: EvidenceMenuProps) {
  return (
    <div className="evidence-overlay" onClick={onClose}>
      <div className="evidence-menu" onClick={(e) => e.stopPropagation()}>
        <div className="evidence-header">
          <h2>{mode === 'present' ? '証拠品をつきつける' : '証拠品'}</h2>
          <button className="evidence-close" onClick={onClose}>✕</button>
        </div>
        {mode === 'present' && (
          <div className="evidence-hint">矛盾する証言に対して証拠品を選んでください</div>
        )}
        <div className="evidence-list">
          {evidence.map((item) => (
            <div
              key={item.id}
              className={`evidence-item ${mode === 'present' ? 'evidence-item-selectable' : ''}`}
              onClick={mode === 'present' && onSelect ? () => onSelect(item.id) : undefined}
            >
              <span className="evidence-icon">{item.icon}</span>
              <div className="evidence-info">
                <div className="evidence-name">{item.name}</div>
                <div className="evidence-desc">{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
