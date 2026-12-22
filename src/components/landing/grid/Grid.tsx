import { cn } from "@/lib/utils";
import { blurPlaceholder } from "@/lib/blurPlaceholder";
import { ReactNode } from "react";
import styles from "./Grid.module.css";

interface GridImage {
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

export interface GridItem {
  id: string;
  url: string;
  img: GridImage;
  title: ReactNode;
  actions?: ReactNode;
  background?: string;
}

interface GridProps {
  items: GridItem[];
}
export const Grid = ({ items }: GridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 items-start">
      {items.map((item) => (
        <Box key={item.id} item={item} />
      ))}
    </div>
  );
};

interface BoxProps {
  item: GridItem;
}
const Box = ({ item }: BoxProps) => {
  return (
    <div className={styles.boxWrapper}>
      {item.background == null ? (
        <Img
          className={cn(styles.background, styles.backgroundImage)}
          img={item.img}
        />
      ) : (
        <div
          className={styles.background}
          style={{ backgroundColor: item.background }}
        />
      )}

      <a
        href={item.url}
        target="_blank"
        tabIndex={-1}
        className={cn("block relative", "mb-2")}
      >
        <div className="aspect-video w-full" />
        <Img className={styles.blockImage} img={item.img} />
      </a>

      <footer className={styles.footer}>
        <div className="relative z-10">
          <a
            href={item.url}
            target="_blank"
            className="block p-2 py-3 text-balance select-none outline-hidden relative z-10"
          >
            {item.title}
          </a>
        </div>

        {item.actions && <div className={styles.actions}>{item.actions}</div>}
      </footer>
    </div>
  );
};

interface ImgProps {
  img: GridImage;
  className?: string;
}
const Img = ({ img, className }: ImgProps) => (
  <img
    className={className}
    // Before `src`, because Safari starts loading as soon as `src` is set.
    loading="lazy"
    decoding="async"
    src={img.src}
    width={img.width}
    height={img.height}
    alt=""
    draggable={false}
    style={blurPlaceholder(img.blurDataURL)}
  />
);
