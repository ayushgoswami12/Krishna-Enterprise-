import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { LuChevronRight } from "react-icons/lu";

function Breadcrumbs({ items }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-2 text-[14px] text-[#5B6677] mb-6"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-2">
            {idx > 0 && (
              <LuChevronRight
                className="w-4 h-4 text-[#5B6677]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            )}
            {isLast || !item.to ? (
              <span className="font-medium text-[#0F1B2D]">{item.label}</span>
            ) : (
              <Link
                to={item.to}
                className="hover:text-[#1F3A5F] transition-colors py-1"
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

Breadcrumbs.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      to: PropTypes.string,
    })
  ).isRequired,
};

export default Breadcrumbs;
