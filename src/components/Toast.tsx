import { useAppStore } from '../store/appStore';

export function Toast() {
  const toast = useAppStore((s) => s.toast);

  return (
    <div
      id="toast"
      className={`fixed top-20 left-1/2 -translate-x-1/2 z-[80] transform transition-all duration-200 pointer-events-none ${
        toast.visible ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'
      }`}
    >
      <div className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white shadow-lg" style={{ backgroundColor: 'var(--ink-1)' }}>
        <span id="toast-message">{toast.message}</span>
      </div>
    </div>
  );
}
