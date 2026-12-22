type Props = {
  src: string
  width: number
  height: number
  alt: string
  caption?: string
  /** For the first picture on a page, which should not wait for scrolling. */
  eager?: boolean
}

export default function Figure({ src, width, height, alt, caption, eager }: Props) {
  return (
    <figure>
      <img src={src} width={width} height={height} alt={alt} loading={eager ? 'eager' : 'lazy'} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
