// components/auth/Divider.tsx
interface DividerProps {
  text: string;
}

export default function Divider({ text }: DividerProps) {
  return (
    <div className="relative my-5 w-full flex items-center justify-center">
      <div className="flex-grow border-t border-purple-900/40"></div>
      <span className="px-4 text-xs font-bold text-gray-500 tracking-wider uppercase">
        {text}
      </span>
      <div className="flex-grow border-t border-purple-900/40"></div>
    </div>
  );
}