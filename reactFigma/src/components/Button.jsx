export default function Button({ children, variant }) {
  const className =
    variant === "primary" ? "btn btn-primary" : "btn";
  return <button className={className}>{children}</button>;
}
