import RailCorridors from './schematics/RailCorridors';
import ExpressChannels from './schematics/ExpressChannels';
import OversizeEquipment from './schematics/OversizeEquipment';
import './sections.css';

const DIAGRAMS = {
  'rail-corridors': RailCorridors,
  'express-channels': ExpressChannels,
  'oversize-equipment': OversizeEquipment,
};

/**
 * Data-visualisation well used where the client publishes structured values but
 * no photography exists for the service.
 *
 * @param {Object} props
 * @param {string} props.id
 * @param {string} props.title
 * @param {string} [props.caption]
 */
export default function Schematic({ id, title, caption }) {
  const Diagram = DIAGRAMS[id];
  if (!Diagram) return null;

  return (
    <figure className="schematic" data-component="schematic">
      <figcaption className="schematic__head">
        <span className="t-heading-sm">{title}</span>
      </figcaption>
      <Diagram />
      {caption ? <p className="schematic__note">{caption}</p> : null}
    </figure>
  );
}
