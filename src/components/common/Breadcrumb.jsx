import { Link } from 'react-router-dom';
import './common.css';

/**
 * @param {Object} props
 * @param {Array<{label: string, to: string}>} props.items
 * @param {string} props.current
 */
export default function Breadcrumb({ items, current }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="breadcrumb" data-component="breadcrumb">
        <li>
          <Link to="/">Home</Link>
        </li>
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to}>{item.label}</Link>
          </li>
        ))}
        <li>
          <span className="breadcrumb__current" aria-current="page">
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}
