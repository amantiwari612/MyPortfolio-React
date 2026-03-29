export const Button = ({ className, classname, size, children, href, ...props }) => {
  const baseClasses =
    "relative overflow-hidden inline-block text-center rounded-full font-medium focus:outline-none focus-visible:ring-primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25";

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const customClass = className || classname || "";
  const classes = `${baseClasses} ${sizeClasses[size] || sizeClasses.default} ${customClass}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        <span className="relative flex items-center justify-center gap-2">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button className={classes} {...props} >
      <span className="relative flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};
