import { Trash2 } from 'lucide-react';

interface ArrayFieldCardProps {
  title: string;
  index: number;
  onRemove: () => void;
  children: React.ReactNode;
}

export const ArrayFieldCard: React.FC<ArrayFieldCardProps> = ({
  title,
  index,
  onRemove,
  children,
}) => {
  return (
    <div className="border border-gray-200 rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg text-gray-900">
          {title} #{index + 1}
        </h3>
        <button
          type="button"
          onClick={onRemove}
          className="text-red-600 hover:text-red-700 transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      {children}
    </div>
  );
};