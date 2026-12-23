import './sections.css';

/**
 * Market distribution as a real data visualisation — the shares are the client's
 * published storefront figures, not decorative bars.
 *
 * @param {Object} props
 * @param {Array<{region: string, share: number}>} props.items
 */
export default function MarketBars({ items }) {
  return (
    <div className="market-bars" data-component="market-distribution">
      {items.map((item) => (
        <div className="market-bar" key={item.region}>
          <div className="market-bar__head">
            <span className="market-bar__label">{item.region}</span>
            <span className="t-data market-bar__value">{item.share}%</span>
          </div>
          <div className="market-bar__track" role="img" aria-label={`${item.region}: ${item.share}% of buyers`}>
            <div className="market-bar__fill" style={{ width: `${item.share}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
