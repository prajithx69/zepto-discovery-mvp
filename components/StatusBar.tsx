import { SignalIcon } from "./Icons";

export function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3.5 pb-1">
      <span className="text-[15px] font-semibold tracking-tight">9:41</span>
      <div className="flex items-center gap-2">
        <SignalIcon className="h-3 w-[18px]" />
        <span className="block h-[15px] w-[15px] rounded-full border-[2px] border-ink" />
        <span className="rounded-[6px] bg-ink px-1.5 py-[2px] text-[10.5px] font-semibold text-white">
          85
        </span>
      </div>
    </div>
  );
}
