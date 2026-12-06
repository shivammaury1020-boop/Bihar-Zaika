import React, { useState } from 'react';
import { Eye, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../data/products';
import { formatINR } from '../utils/commerce';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, packSizeId: string, quantity: number) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
  onSelectProduct,
}) => {
  const [selectedPackId, setSelectedPackId] = useState<string>(
    product.packSizes[0].id
  );
  const [justAdded, setJustAdded] = useState(false);

  const activePack =
    product.packSizes.find((p) => p.id === selectedPackId) ||
    product.packSizes[0];

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, activePack.id, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group bg-[#FFF8EC] border border-[#641E24]/14 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Product Photograph Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2E7D5]">
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          aria-label={`View details for ${product.name}`}
          className="block w-full h-full text-left focus:outline-none"
        >
          <ResilientImage
            src={product.image}
            alt={`${product.name} - ${product.categoryName} by Bihar Zaika`}
            className="w-full h-full"
            imgClassName="group-hover:scale-105 transition-transform duration-700"
            fallbackTitle={product.name}
          />
        </button>

        {/* Quick View Action Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          aria-label={`Quick view ${product.name}`}
          className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-[#FFF8EC]/95 backdrop-blur-sm text-[#241C19] hover:bg-[#641E24] hover:text-[#FFF8EC] text-xs font-medium transition-colors inline-flex items-center gap-1.5 shadow-sm"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Product Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Clean Unboxed Metadata with Separator */}
          <div className="flex items-center gap-2 text-xs text-[#641E24]/80 font-medium mb-1.5">
            <span>{product.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>{product.highlightTag}</span>
          </div>

          {/* Product Name */}
          <h3 className="font-serif-display text-2xl font-bold text-[#241C19] group-hover:text-[#641E24] transition-colors">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="text-left focus:outline-none hover:underline"
            >
              {product.name}
            </button>
          </h3>

          {/* Product Description */}
          <p className="mt-1.5 text-sm text-[#241C19]/75 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="space-y-3 pt-2 border-t border-[#641E24]/10">
          {/* Pack Size Selector */}
          <div>
            <span className="block text-xs font-medium text-[#241C19]/70 mb-1.5">
              Available Pack Sizes:
            </span>
            <div
              role="group"
              aria-label={`Select pack size for ${product.name}`}
              className="flex flex-wrap gap-1.5"
            >
              {product.packSizes.map((pack) => {
                const isSelected = pack.id === activePack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setSelectedPackId(pack.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#641E24] text-[#FFF8EC]'
                        : 'bg-[#F2E7D5] text-[#241C19] hover:bg-[#641E24]/15'
                    }`}
                  >
                    {pack.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Demo Price & Add to Cart Row */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-[#641E24] tabular-nums">
                  {formatINR(activePack.demoPrice)}
                </span>
                <span className="text-xs font-medium text-[#241C19]/65">
                  · Demo Price
                </span>
              </div>
              <span className="block text-[11px] text-[#241C19]/60">
                Sample price for {activePack.label}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              aria-label={`Add ${product.name} (${activePack.label}) to cart`}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                justAdded
                  ? 'bg-[#401419] text-[#D99B36]'
                  : 'bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 text-[#D99B36]" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-[#D99B36]" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
