import './sections.css';

/**
 * Image well. Captions name the imagery as illustrative industry photography so
 * it is never mistaken for the client's own facilities or shipments.
 *
 * @param {Object} props
 * @param {string} props.src
 * @param {string} props.alt
 * @param {string} [props.caption]
 * @param {boolean} [props.priority]
 */
export default function MediaWell({ src, alt, caption, priority = false }) {
  return (
    <figure className="media-well" data-component="media-well">
      <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" width="1536" height="1024" />
      {caption ? <figcaption className="media-well__caption">{caption}</figcaption> : null}
    </figure>
  );
}
