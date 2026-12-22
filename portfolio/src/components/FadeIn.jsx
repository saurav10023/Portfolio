const FadeIn = ({ children, className = '', style = {}, as: Tag = 'div', ...rest }) => {
  return (
    <Tag className={className} style={style} {...rest}>
      {children}
    </Tag>
  );
};

export default FadeIn;
