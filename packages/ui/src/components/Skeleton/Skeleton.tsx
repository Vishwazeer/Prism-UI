import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx';
import styles from './Skeleton.module.css';

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** CSS width, e.g. `120` (px) or `'60%'`. Defaults to 100%. */
  width?: number | string;
  /** CSS height. Defaults to one line of body text. */
  height?: number | string;
  /** `text` lines, a `rect` block, or a `circle` avatar. */
  shape?: 'text' | 'rect' | 'circle';
  /** Render several text lines; the last is shorter so it reads like a paragraph. */
  lines?: number;
}

const size = (v: number | string | undefined) => (typeof v === 'number' ? `${v}px` : v);

/**
 * A placeholder that holds the exact space of content still loading, so nothing jumps
 * when it arrives. Decorative: mark the loading container with `aria-busy` instead.
 */
export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(function Skeleton(
  { width, height, shape = 'text', lines, className, style, ...rest },
  ref,
) {
  if (lines && lines > 1) {
    return (
      <span ref={ref} className={cx(styles.stack, className)} aria-hidden style={style} {...rest}>
        {Array.from({ length: lines }, (_, i) => (
          <span
            key={i}
            className={cx(styles.skeleton, styles.text)}
            style={{ width: i === lines - 1 ? '62%' : size(width) }}
          />
        ))}
      </span>
    );
  }
  const s: CSSProperties = { width: size(width), height: size(height), ...style };
  if (shape === 'circle') s.height = s.height ?? s.width;
  return (
    <span
      ref={ref}
      aria-hidden
      className={cx(styles.skeleton, styles[shape], className)}
      style={s}
      {...rest}
    />
  );
});
