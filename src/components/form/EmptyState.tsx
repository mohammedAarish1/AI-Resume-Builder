import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  message: string;
  buttonText: string;
  onAdd: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  message,
  buttonText,
  onAdd,
}) => {
  return (
    <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
      <Icon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
      <p className="text-gray-600 mb-4">{message}</p>
      <button
        type="button"
        onClick={onAdd}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        {buttonText}
      </button>
    </div>
  );
};