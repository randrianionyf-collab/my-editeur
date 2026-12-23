export function Row({ label, children }: { label: string; children: React.ReactNode }) {
    return (
      <div className="flex items-center justify-between gap-2">
        <span className="text-zinc-400">{label}</span>
        <div className="flex w-36 justify-end gap-2">{children}</div>
      </div>
    );
  }
  
  interface NumberBoxProps {
    suffix: string;
    value: number;
    onChange: (value: number) => void;
  }
  
  export function NumberBox({ suffix, value, onChange }: NumberBoxProps) {
    return (
      <label className="flex h-8 w-full items-center rounded-md bg-[#2A2A34] px-2">
        <input
          type="number"
          value={Math.round(value)}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full min-w-0 bg-transparent outline-none"
        />
        <span>{suffix}</span>
      </label>
    );
  }