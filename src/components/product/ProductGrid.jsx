import ProductCard from './ProductCard'

export default function ProductGrid({ products, columns = 'shop', showStockStatus = false }) {
  const gridClasses =
    columns === 'shelf'
      ? 'grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 min-[360px]:gap-3.5 sm:gap-6 lg:grid-cols-4'
      : 'grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 min-[360px]:gap-3.5 sm:gap-6 xl:grid-cols-3'

  return (
    <div className={gridClasses}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          showStockStatus={showStockStatus}
        />
      ))}
    </div>
  )
}
