/**
 * China–Europe rail corridor schematic. Schematic, not geographic: it shows the
 * origin hubs, the two border crossings, the three fixed corridors and the named
 * European hubs, with the published 15–22 day window. No invented geography.
 */
export default function RailCorridors() {
  const origins = ['Shenzhen CNSZX', 'Ningbo CNNGB', 'Shanghai CNSHA'];
  const corridors = ['West corridor', 'Central corridor', 'East corridor'];
  const hubs = ['Germany', 'Poland', 'France', 'Netherlands', 'Spain'];

  return (
    <svg viewBox="0 0 1000 300" className="schematic__svg" role="img" aria-label="China–Europe rail schematic: Chinese origin hubs, border crossings at Alashankou and Horgos, three fixed corridors, and European destination hubs">
      <text className="schematic__axis" x="0" y="14">
        China origin hubs
      </text>
      <text className="schematic__axis" x="330" y="14">
        Border crossings
      </text>
      <text className="schematic__axis" x="545" y="14">
        Fixed corridors
      </text>
      <text className="schematic__axis" x="810" y="14">
        26 European countries
      </text>

      {origins.map((origin, index) => (
        <g key={origin}>
          <rect className="sch-node" x="0" y={40 + index * 46} width="210" height="34" rx="4" />
          <text className="schematic__label" x="14" y={62 + index * 46}>
            {origin}
          </text>
        </g>
      ))}

      {['Alashankou', 'Horgos'].map((crossing, index) => (
        <g key={crossing}>
          <rect className="sch-node" x="330" y={62 + index * 92} width="150" height="34" rx="4" />
          <text className="schematic__label" x="344" y={84 + index * 92}>
            {crossing}
          </text>
        </g>
      ))}

      <path className="sch-line--strong sch-line" d="M210 57 H 285 Q 305 57 305 79 H 330" />
      <path className="sch-line--strong sch-line" d="M210 103 H 285 Q 305 103 305 125 H 330" />
      <path className="sch-line--strong sch-line" d="M210 149 H 285 Q 305 149 305 171 H 330" />

      <path className="sch-line sch-line--strong" d="M480 79 H 505 Q 525 79 525 97 H 545" />
      <path className="sch-line sch-line--strong" d="M480 125 H 505 Q 525 125 525 125 H 545" />
      <path className="sch-line sch-line--strong" d="M480 171 H 505 Q 525 171 525 153 H 545" />

      {corridors.map((corridor, index) => (
        <g key={corridor}>
          <rect className="sch-fill--primary" x="545" y={68 + index * 56} width="180" height="34" rx="4" />
          <text className="schematic__label" x="559" y={90 + index * 56}>
            {corridor}
          </text>
        </g>
      ))}

      <path className="sch-line sch-line--strong" d="M725 85 H 790" />
      <path className="sch-line sch-line--strong" d="M725 141 H 790" />
      <path className="sch-line sch-line--strong" d="M725 197 H 790" />

      <rect className="sch-frame--navy" x="790" y="40" width="210" height="204" rx="4" />
      <text className="sch-on-navy" x="806" y="66">
        Destination hubs
      </text>
      {hubs.map((hub, index) => (
        <text className="schematic__sub" key={hub} x="806" y={94 + index * 28} style={{ fill: 'var(--c-on-dark-muted)' }}>
          {hub}
        </text>
      ))}

      <line className="sch-line" x1="0" y1="266" x2="1000" y2="266" />
      <text className="schematic__axis" x="0" y="288">
        Door to door
      </text>
      <text className="schematic__label" x="130" y="288">
        15–22 days
      </text>
      <text className="schematic__sub" x="240" y="288">
        published transit window
      </text>
    </svg>
  );
}
