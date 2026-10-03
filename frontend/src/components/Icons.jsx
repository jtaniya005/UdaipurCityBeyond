export function WhatsAppIcon({ width = 20, height = 20, style = {} }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 32 32"
      style={{ verticalAlign: 'middle', display: 'inline-block', flexShrink: 0, ...style }}
    >
      {/* Green circular background */}
      <circle cx="16" cy="16" r="16" fill="#25D366" />
      {/* White chat bubble & phone handset */}
      <path
        fill="#FFFFFF"
        d="M16 5.333c-5.891 0-10.667 4.776-10.667 10.667 0 1.884.49 3.719 1.42 5.337L5.333 26.667l5.518-1.448c1.558.85 3.322 1.3 5.149 1.3 5.891 0 10.667-4.776 10.667-10.667S21.891 5.333 16 5.333zm.006 18.257h-.004c-1.597 0-3.164-.43-4.528-1.242l-.325-.193-3.367.883.899-3.282-.212-.337A8.835 8.835 0 0 1 7.16 16c0-4.875 3.965-8.84 8.846-8.84 2.362 0 4.582.921 6.252 2.593A8.784 8.784 0 0 1 24.84 16c0 4.876-3.965 8.84-8.828 8.84zm4.843-6.612c-.266-.133-1.572-.776-1.816-.865-.244-.089-.421-.133-.599.133-.177.266-.687.865-.842 1.042-.155.177-.31.2-.576.066a6.837 6.837 0 0 1-2.135-1.317 7.545 7.545 0 0 1-1.478-1.84c-.155-.266-.017-.41.116-.543.12-.12.266-.31.399-.465.133-.155.177-.266.266-.443.089-.177.044-.333-.022-.466-.067-.133-.599-1.441-.82-1.974-.216-.519-.436-.449-.599-.457l-.51-.008c-.177 0-.465.066-.71.333-.244.266-.931.91-.931 2.218 0 1.309.953 2.573 1.086 2.75.133.177 1.876 2.865 4.545 4.016 2.669 1.151 2.669.767 3.153.722.484-.044 1.572-.643 1.794-1.264.222-.621.222-1.153.155-1.264-.067-.111-.244-.177-.51-.31z"
      />
    </svg>
  )
}

export function InstagramIcon({ width = 20, height = 20, style = {} }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 32 32"
      style={{ verticalAlign: 'middle', display: 'inline-block', flexShrink: 0, ...style }}
    >
      <defs>
        <linearGradient id="igGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f09433" />
          <stop offset="25%" stopColor="#e6683c" />
          <stop offset="50%" stopColor="#dc2743" />
          <stop offset="75%" stopColor="#cc2366" />
          <stop offset="100%" stopColor="#bc1888" />
        </linearGradient>
      </defs>
      {/* Gradient rounded box */}
      <rect x="2" y="2" width="28" height="28" rx="7" ry="7" fill="url(#igGradient)" />
      {/* Outer camera white box */}
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        rx="5"
        ry="5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      {/* Camera lens circle */}
      <circle cx="16" cy="16" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      {/* Camera flash dot */}
      <circle cx="21" cy="11" r="1.2" fill="#FFFFFF" />
    </svg>
  )
}
