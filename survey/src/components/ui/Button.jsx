import { memo } from "react";
import { motion } from "framer-motion";

const Button = memo(function Button({
  children,
  onClick,
  disabled = false,
  variant = "primary",
  type = "button",
  loading = false,
  className = "",
  ...rest
}) {
  const classes = [
    "btn-ui",
    variant === "primary" && "btn-ui-primary",
    variant === "secondary" && "btn-ui-secondary",
    variant === "outline" && "btn-ui-outline",
    variant === "edit" && "btn-ui-edit",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <motion.button
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      type={type}
      whileHover={!disabled && !loading ? { scale: 1.03, y: -1 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.97 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      {...rest}
    >
      {loading && <span className="btn-ui-spinner" />}
      <span>{children}</span>
    </motion.button>
  );
});

export default Button;