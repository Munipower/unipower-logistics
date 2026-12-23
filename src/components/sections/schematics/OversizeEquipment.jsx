/**
 * Equipment schematic for oversize cargo: the three container types the client
 * names — open-top, flat-rack and platform — drawn as simple elevations with the
 * securing note. Shapes are schematic, not to scale.
 */
export default function OversizeEquipment() {
  const types = [
    { name: 'Open-top', note: 'Loaded from above when the cargo is too tall for a door' },
    { name: 'Flat-rack', note: 'End walls fold down for cargo that is too wide to pack' },
    { name: 'Platform', note: 'A base only, for pieces that need no walls at all' },
  ];

  return (
    <svg viewBox="0 0 1000 280" className="schematic__svg" role="img" aria-label="Equipment schematic: open-top, flat-rack and platform containers used for oversize cargo">
      <text className="schematic__axis" x="0" y="14">
        Equipment selected by dimension and lifting points
      </text>

      {types.map((type, index) => {
        const x = index * 340;
        return (
          <g key={type.name}>
            <rect className="sch-frame" x={x} y="34" width="300" height="150" rx="4" />

            {index === 0 ? (
              <>
                <rect className="sch-fill--sunken" x={x + 40} y="120" width="220" height="44" />
                <rect className="sch-fill--bright" x={x + 70} y="74" width="160" height="46" />
                <text className="schematic__sub" x={x + 150} y="102" textAnchor="middle" style={{ fill: 'var(--c-surface)' }}>
                  cargo above the top rail
                </text>
              </>
            ) : null}

            {index === 1 ? (
              <>
                <rect className="sch-fill--sunken" x={x + 40} y="140" width="220" height="24" />
                <rect className="sch-fill--sunken" x={x + 40} y="120" width="14" height="44" />
                <rect className="sch-fill--sunken" x={x + 246} y="120" width="14" height="44" />
                <rect className="sch-fill--bright" x={x + 62} y="96" width="188" height="44" />
                <text className="schematic__sub" x={x + 156} y="123" textAnchor="middle" style={{ fill: 'var(--c-surface)' }}>
                  over-width cargo
                </text>
              </>
            ) : null}

            {index === 2 ? (
              <>
                <rect className="sch-fill--sunken" x={x + 40} y="140" width="220" height="24" />
                <rect className="sch-fill--bright" x={x + 78} y="86" width="144" height="54" />
                <text className="schematic__sub" x={x + 150} y="118" textAnchor="middle" style={{ fill: 'var(--c-surface)' }}>
                  base only
                </text>
              </>
            ) : null}

            <line className="sch-line" x1={x + 40} y1="196" x2={x + 260} y2="196" />
            <text className="schematic__sub" x={x + 40} y="214">
              20ft and 40ft
            </text>

            <text className="schematic__label" x={x} y="242">
              {type.name}
            </text>
            <text className="schematic__sub" x={x} y="260">
              {type.note}
            </text>
          </g>
        );
      })}

      <text className="schematic__axis" x="0" y="276">
        Loading, bracing, lashing and securing included
      </text>
    </svg>
  );
}
