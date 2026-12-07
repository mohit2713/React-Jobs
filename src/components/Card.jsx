const Card = ({ children, bg = 'bg - gray - 100' }) => {
  // children is a special React prop that automatically contains everything placed between a component's opening and closing tags,
  // allowing reusable wrapper components like Card to display any content inside them.

  return <div className={`${bg} p-6 rounded-lg shadow-md `}>{children}</div>;
};

export default Card;
