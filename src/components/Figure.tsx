type Props = {
  src: string
  width: number
  height: number
  alt: string
  caption?: string
  /** For the first picture on a page, which should not wait for scrolling. */
  eager?: boolean
  /** In pixels, for tall pictures that would fill more than a screen at full width. */
  maxWidth?: number
}

export default function Figure({ src, width, height, alt, caption, eager, maxWidth }: Props) {
  return (
    <figure style={{ maxWidth }}>
      <img src={src} width={width} height={height} alt={alt} loading={eager ? 'eager' : 'lazy'} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
