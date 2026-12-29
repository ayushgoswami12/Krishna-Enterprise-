import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { LuX, LuArrowRight } from "react-icons/lu";
import OptimizedImage from "./OptimizedImage";

function CompareModal({ products, onClose, onRemove }) {
  if (!products || products.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-steel-ink/40 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <div className="bg-steel-card rounded-[16px] border hairline-border shadow-float w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b hairline-border flex items-center justify-between bg-steel-ground">
          <div>
            <h2
              id="compare-modal-title"
              className="text-base font-medium text-steel-ink"
            >
              Specification comparison
            </h2>
            <p className="text-xs font-mono text-steel-muted tabular-specs">
              {products.length} FastMake machines
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="h-8 w-8 inline-flex items-center justify-center rounded-[8px] text-steel-muted hover:text-steel-ink hover:bg-steel-raised transition-colors duration-150 ease-machined"
          >
            <LuX className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="overflow-auto p-6">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr>
                <th className="py-3 px-4 text-xs font-mono text-steel-muted bg-steel-ground border hairline-border w-44">
                  Parameter
                </th>
                {products.map((product) => (
                  <th
                    key={product.id}
                    className="py-3 px-4 border hairline-border bg-steel-card align-top font-normal"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-mono text-fastmake-600">
                        {product.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="text-xs text-steel-muted hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="h-28 flex items-center justify-center bg-steel-ground rounded-[8px] p-2 mb-2">
                      <OptimizedImage
                        src={product.image}
                        alt={product.alt}
                        width={product.width}
                        height={product.height}
                        className="max-h-24 w-auto object-contain mix-blend-multiply"
                      />
                    </div>
                    <p className="text-sm font-medium text-steel-ink leading-snug">
                      {product.shortName}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm font-mono tabular-specs">
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-steel-secondary bg-steel-ground border hairline-border">
                  HP range
                </td>
                {products.map((p) => (
                  <td
                    key={p.id}
                    className="py-3 px-4 border hairline-border text-steel-ink font-medium"
                  >
                    {p.hpRange}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-steel-secondary bg-steel-ground border hairline-border">
                  Phase
                </td>
                {products.map((p) => (
                  <td
                    key={p.id}
                    className="py-3 px-4 border hairline-border text-steel-secondary"
                  >
                    {p.phases.join(", ")}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-steel-secondary bg-steel-ground border hairline-border">
                  Speed / Spec
                </td>
                {products.map((p) => (
                  <td
                    key={p.id}
                    className="py-3 px-4 border hairline-border text-steel-secondary"
                  >
                    {p.rpm}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-steel-secondary bg-steel-ground border hairline-border">
                  Configuration
                </td>
                {products.map((p) => (
                  <td
                    key={p.id}
                    className="py-3 px-4 border hairline-border text-steel-secondary"
                  >
                    {p.bearings}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-steel-secondary bg-steel-ground border hairline-border">
                  Available models
                </td>
                {products.map((p) => {
                  const totalModels = p.tables.reduce(
                    (acc, t) => acc + t.rows.length,
                    0
                  );
                  return (
                    <td
                      key={p.id}
                      className="py-3 px-4 border hairline-border text-steel-secondary"
                    >
                      {totalModels} variants
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium text-steel-secondary bg-steel-ground border hairline-border">
                  Full datasheet
                </td>
                {products.map((p) => (
                  <td key={p.id} className="py-3 px-4 border hairline-border font-sans">
                    <Link
                      to={`/product/${p.id}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-fastmake-600 hover:text-fastmake-700 font-medium text-xs"
                    >
                      <span>View spec table</span>
                      <LuArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

CompareModal.propTypes = {
  products: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default CompareModal;
