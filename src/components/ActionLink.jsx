export default function ActionLink({
  url,
  children,
  className = 'btn btn-secondary',
  unconfiguredHint,
  onNotify,
  downloadName,
  ariaLabel,
}) {
  const hasUrl = Boolean(url && url.trim());

  if (hasUrl) {
    const isExternal = url.startsWith('http://') || url.startsWith('https://');
    return (
      <a
        href={url}
        className={className}
        aria-label={ariaLabel}
        download={downloadName || undefined}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={`${className} btn-unconfigured`}
      aria-label={ariaLabel}
      title={unconfiguredHint}
      onClick={() => {
        if (onNotify) {
          onNotify(unconfiguredHint);
        }
      }}
    >
      {children}
    </button>
  );
}
