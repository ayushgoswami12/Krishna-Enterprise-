import { useEffect, useState } from "react";
import PropTypes from "prop-types";

function OptimizedImage({
  src,
  alt = "",
  width,
  height,
  priority = false,
  className,
  style,
  onClick,
  loading,
  decoding,
  fetchPriority,
  sizes,
  onError,
  ...rest
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const resolvedLoading = loading ?? (priority ? "eager" : "lazy");
  const resolvedDecoding = decoding ?? (priority ? "sync" : "async");
  const resolvedFetchPriority = fetchPriority ?? (priority ? "high" : undefined);

  const handleError = (event) => {
    setHasError(true);
    if (typeof onError === "function") {
      onError(event);
    }
  };

  const resolvedStyle = hasError ? { ...style, display: "none" } : style;

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={resolvedLoading}
      decoding={resolvedDecoding}
      fetchPriority={resolvedFetchPriority}
      sizes={sizes}
      className={className}
      style={resolvedStyle}
      onClick={onClick}
      onError={handleError}
      {...rest}
    />
  );
}

OptimizedImage.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string,
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  priority: PropTypes.bool,
  className: PropTypes.string,
  style: PropTypes.object,
  onClick: PropTypes.func,
  loading: PropTypes.string,
  decoding: PropTypes.string,
  fetchPriority: PropTypes.string,
  sizes: PropTypes.string,
  onError: PropTypes.func,
};

export default OptimizedImage;
