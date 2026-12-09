/** ページの大きな見出し。1行ずつ黄色の帯で囲む。選んだ文字は帯と逆の色にする。 */
export function Lead({ lines }: { lines: readonly string[] }) {
  return (
    <h1 className="mb-8 text-lead font-medium tracking-label selection:bg-ink selection:text-white">
      {lines.map((line) => (
        <span key={line} className="table bg-mark pr-[0.12em] pl-[0.04em]">
          {line}
        </span>
      ))}
    </h1>
  );
}
