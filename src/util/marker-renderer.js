export const UfoodMarkerRenderer = {
  render: ({ count, position }) => {
    const color = '#4F4DCF'

    const svg = window.btoa(`
      <svg fill="${color}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
        <circle cx="120" cy="120" opacity=".6" r="70" />
        <circle cx="120" cy="120" opacity=".3" r="90" />
        <circle cx="120" cy="120" opacity=".2" r="110" />
        <circle cx="120" cy="120" opacity=".1" r="130" />
      </svg>
    `)

    // eslint-disable-next-line no-undef
    return new google.maps.Marker({
      position,
      icon: {
        url: `data:image/svg+xml;base64,${svg}`,
        // eslint-disable-next-line no-undef
        scaledSize: new google.maps.Size(45, 45),
      },
      label: {
        text: String(count),
        color: 'white',
        fontSize: '12px',
      },
      zIndex: 1000 + count,
    })
  },
}
