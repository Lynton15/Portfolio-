export function ScrollStackItem({ children }) {
  return <article>{children}</article>;
}

function ScrollStack({ children }) {
  return <div>{children}</div>;
}

export default ScrollStack;