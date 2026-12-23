/**
 * Image URLs for the project's own photography.
 *
 * These are served from the repository's own `public/assets/images/` folder so
 * the build is self-contained: it can be deployed to any static host on the
 * client's domain without depending on a third-party CDN.
 *
 * The Accio Sites publish pipeline re-uploads these files and may rewrite the
 * paths to its CDN on publish; the local files remain the source of truth.
 */
export const IMAGES = {
  oceanFreight: '/assets/images/ocean-freight.jpg',
  airFreight: '/assets/images/air-freight.jpg',
  fbaWarehouse: '/assets/images/fba-warehouse.jpg',
  dgBattery: '/assets/images/dg-battery.jpg',
  intermodalTrucking: '/assets/images/intermodal-trucking.jpg',
  warehouseConsolidation: '/assets/images/warehouse-consolidation.jpg',
  customsDocs: '/assets/images/customs-docs.jpg',
};
