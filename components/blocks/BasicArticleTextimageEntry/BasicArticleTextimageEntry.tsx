/* eslint-disable @next/next/no-img-element */
import { image } from "@/lib/links";
import type { BasicArticleTextimageEntryBlock } from "@/lib/types";
import "./basic-article-textimage-entry.css";

export function BasicArticleTextimageEntry({ block }: { block: BasicArticleTextimageEntryBlock }) {
  return (
    <div>
      {(block.items ?? []).map((item, i) => (
        <div key={i} className={item.layout ?? ""} data-entry-uid={item._metadata?.uid}>
          <div className="basic-entry">
            {item.image ? (
              <div className="img-entry">
                <img src={image(item.image, { width: 1170 })} alt={item.alt ?? ""} loading="lazy" {...item.$?.image} />
              </div>
            ) : null}
            <div dangerouslySetInnerHTML={{ __html: item.entry_text3 ?? "" }} {...item.$?.entry_text3} />
          </div>
        </div>
      ))}
    </div>
  );
}
