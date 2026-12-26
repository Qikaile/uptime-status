function Link({ text, to, ...rest } = {}) {
  return (
    <a {...rest} href={to} target='_blank' rel='noopener noreferrer'>
      {text}
    </a>
  );
}

export default Link;
