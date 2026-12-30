export default function ProductImage({ product, className = '', loading = 'lazy', fetchPriority }) {
  const crop = product.crop || {}

  return (
    <img
      className={`product-crop ${className}`}
      src={product.image}
      alt={product.alt}
      loading={loading}
      fetchPriority={fetchPriority}
      style={{
        '--crop-scale': crop.scale || 1,
        '--crop-origin-x': crop.x || '50%',
        '--crop-origin-y': crop.y || '50%',
      }}
    />
  )
}
