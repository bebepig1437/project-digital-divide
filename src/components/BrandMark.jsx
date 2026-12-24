// Bird logo tile with the outer padding cropped by scale so the bird mark
// itself reads at roughly 30-34px in the header. Size comes from className.
export default function BrandMark({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={['relative block flex-none overflow-hidden rounded-[8px]', className].join(' ')}
    >
      <img
        src="/PDD2048light.jpg"
        alt=""
        className="block h-full w-full scale-[1.38] object-cover dark:hidden"
      />
      <img
        src="/PDD2048dark.jpeg"
        alt=""
        className="hidden h-full w-full scale-[1.38] object-cover dark:block"
      />
    </span>
  )
}
