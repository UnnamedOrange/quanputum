import { useState } from "react";
import { useLanguage } from "../language";
import { repeat, type Ensemble } from "../quantum/ensemble";

export function SampleCounts({ counts }: { counts: readonly number[] }) {
  const { t } = useLanguage();
  const total = counts.reduce((sum, n) => sum + n, 0);
  const bits = (i: number) =>
    i.toString(2).padStart(Math.log2(counts.length), "0");
  const unique = counts.indexOf(total);
  if (unique >= 0) {
    return (
      <span>
        {total > 1 && t(total + " 次都读到 ", "All " + total + " read ")}
        <span className="mono">{bits(unique)}</span>
      </span>
    );
  }
  return (
    <>
      {counts.map(
        (n, i) =>
          n > 0 && (
            <span key={i}>
              <span className="mono">{bits(i)}</span>
              {t(
                " 共 " + n + " 次",
                " · " + n + (n === 1 ? " count" : " counts"),
              )}
            </span>
          ),
      )}
    </>
  );
}

export function Samples({
  source,
  disabled = false,
}: {
  source: Ensemble;
  disabled?: boolean;
}) {
  const { t } = useLanguage();
  const [counts, setCounts] = useState<number[]>();
  return (
    <div className="samples">
      <div className="row">
        {[1, 100].map((n) => (
          <button
            type="button"
            key={n}
            className="shot"
            disabled={disabled}
            onClick={() => setCounts(repeat(source, n))}
          >
            {n === 1
              ? t("测 1 次", "Run once")
              : t("测 100 次", "Run 100 times")}
          </button>
        ))}
      </div>
      <div role="status" className="sample-counts">
        {counts ? (
          <SampleCounts counts={counts} />
        ) : (
          t("每次都从头制备。", "Each run starts fresh.")
        )}
      </div>
    </div>
  );
}
