export default function BackgroundGlow() {
  return (
    <>
      {/* Main Purple Glow */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[180px]" />

      {/* Top Glow */}
      <div className="absolute top-[-120px] left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-[120px]" />

      {/* Bottom Glow */}
      <div className="absolute bottom-[-180px] right-[-80px] h-[420px] w-[420px] rounded-full bg-purple-700/20 blur-[160px]" />
    </>
  );
}