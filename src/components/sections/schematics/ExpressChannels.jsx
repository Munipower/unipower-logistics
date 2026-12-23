/**
 * Express channel schematic: the three carriers the client holds negotiated
 * rates with, the door-to-door chain, and the delivery points served. No transit
 * figures — the client publishes none for express.
 */
export default function ExpressChannels() {
  const carriers = ['DHL', 'FedEx', 'UPS'];
  const chain = ['Pickup', 'Export clearance', 'Air uplift', 'Import clearance & duty', 'Final mile'];
  const delivery = ['Amazon warehouse', 'Commercial address', 'Residential address'];

  return (
    <svg viewBox="0 0 1000 300" className="schematic__svg" role="img" aria-label="Express schematic: DHL, FedEx and UPS channels, a five-step door-to-door chain, and delivery to Amazon warehouses, commercial addresses and residential addresses">
      <text className="schematic__axis" x="0" y="14">
        Carriers with negotiated rates
      </text>
      {carriers.map((carrier, index) => (
        <g key={carrier}>
          <rect className="sch-frame--navy" x={index * 110} y="28" width="96" height="36" rx="4" />
          <text className="sch-on-navy" x={index * 110 + 48} y="52" textAnchor="middle">
            {carrier}
          </text>
        </g>
      ))}

      <path className="sch-line" d="M48 64 V 92 H 500" />
      <path className="sch-line" d="M158 64 V 92" />
      <path className="sch-line" d="M268 64 V 92" />

      <text className="schematic__axis" x="0" y="118">
        Door to door
      </text>
      {chain.map((step, index) => (
        <g key={step}>
          <rect
            className={index === 0 ? 'sch-frame--accent' : 'sch-node'}
            x={index * 196}
            y="132"
            width="176"
            height="52"
            rx="4"
          />
          <text className="schematic__label" x={index * 196 + 12} y="154">
            {step}
          </text>
          <text className="schematic__sub" x={index * 196 + 12} y="172">
            {`Step ${index + 1}`}
          </text>
          {index < chain.length - 1 ? (
            <>
              <line className="sch-line" x1={index * 196 + 176} y1="158" x2={index * 196 + 196} y2="158" />
              <path className="sch-fill--navy" d={`M${index * 196 + 190} 154 l6 4 l-6 4 z`} />
            </>
          ) : null}
        </g>
      ))}

      <path className="sch-line" d="M880 184 V 214 H 500" />

      <text className="schematic__axis" x="0" y="238">
        Delivered to
      </text>
      {delivery.map((point, index) => (
        <g key={point}>
          <rect className="sch-frame" x={index * 200} y="252" width="184" height="34" rx="4" />
          <text className="schematic__label" x={index * 200 + 12} y="274">
            {point}
          </text>
        </g>
      ))}
    </svg>
  );
}
