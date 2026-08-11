// components/auth/SocialButton.tsx
interface SocialButtonProps {
  provider: 'google';
}

export default function SocialButton({ provider }: SocialButtonProps) {
  const googleIcon = (
    <svg width="20" height="20" viewBox="0 0 48 48">
      <defs>
        <path id="a" d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 11.8 2 2 11.8 2 24s9.8 22 22 22c11 0 21-8 21-22 0-1.3-.2-2.7-.5-4z"/>
      </defs>
      <clipPath id="b"><use href="#a" overflow="visible"/></clipPath>
      <path clipPath="url(#b)" fill="#FBBC05" d="M0 37V11l17 13z"/>
      <path clipPath="url(#b)" fill="#EA4335" d="M0 11l17 13 7-6.1L48 14V0H0z"/>
      <path clipPath="url(#b)" fill="#34A853" d="M0 37l30-23 7.9 1L48 0v48H0z"/>
      <path clipPath="url(#b)" fill="#4285F4" d="M48 48L17 24l-4-3 35-10z"/>
    </svg>
  );

  return (
    <button 
      type="button" 
      className="w-full h-[52px] bg-[#17103C] border border-purple-500/30 rounded-full text-white font-semibold text-sm flex items-center justify-center gap-3 transition-all duration-200 hover:bg-[#1f164f] hover:border-purple-500/50 active:scale-[0.99]"
    >
      <span className="flex items-center justify-center">
        {googleIcon}
      </span>
      Continue with Google
    </button>
  );
}