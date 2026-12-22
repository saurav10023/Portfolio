const Reveal = ({ children, className = '', as: Tag = 'div' }) => {
  if (!className && Tag === 'div') return children;
  return <Tag className={className}>{children}</Tag>;
};

export default Reveal;
