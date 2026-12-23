import Header from "@/components/common/Header";
import Editor from "@/features/editor/Editor";

export default function EditorPage() {
  return (
    <div className="flex h-screen flex-col bg-[#26262E] text-xs text-zinc-200">
      <Header />
      <Editor />
    </div>
  );
}