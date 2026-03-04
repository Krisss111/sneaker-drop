import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { state, notify } = useApp();
  const { notification } = state;

  if (!notification) return null;

  const icons = {
    success: <CheckCircle size={20} className="text-neon shrink-0" />,
    error: <AlertCircle size={20} className="text-red shrink-0" />,
    info: <Info size={20} className="text-yellow shrink-0" />,
  };

  const borders = {
    success: 'border-neon border-4',
    error: 'border-red border-4',
    info: 'border-yellow border-4',
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] slide-up">
      <div
        className={`flex items-center gap-4 bg-void ${borders[notification.type]} px-5 py-4 min-w-80 max-w-sm shadow-2xl`}
      >
        {icons[notification.type]}
        <p className="font-body text-base text-cream flex-1">{notification.message}</p>
        <button
          onClick={() => notify('', 'info')}
          className="text-ghost hover:text-orange transition-colors"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
