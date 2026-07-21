export default function CompleteOverlay({ onClose }: { onClose: () => void }) {
  return <div className="complete-overlay" onClick={onClose}><small>// SEQUENCE ACQUIRED</small><strong>DAY<br/>COMPLETE</strong><p>ALL OBJECTIVES SECURED. ELITE EFFICIENCY STATUS.</p></div>;
}
