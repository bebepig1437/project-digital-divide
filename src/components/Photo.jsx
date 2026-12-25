const RATIOS = {
  '3/2': 'aspect-[3/2]',
  '4/3': 'aspect-[4/3]',
  '4/5': 'aspect-[4/5]',
  '16/9': 'aspect-video',
}

export default function Photo({
  src,
  alt,
  ratio = '3/2',
  position = '50% 50%',
  loading = 'lazy',
  zoom = false,
  className = '',
  ...rest
}) {
  const classes = [
    'block w-full rounded-xl object-cover',
    RATIOS[ratio] || RATIOS['3/2'],
    zoom ? 'photo-zoom' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      style={{ objectPosition: position }}
      className={classes}
      {...rest}
    />
  )
}
