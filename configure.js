/* =========================================================
   PRESCRIBED FIRE PLANNING TOOL — REGIONAL CONFIGURATION
   Edition: USFS Southern Region (Region 8) — Standalone GitHub Pages
   ========================================================= */
window.RX_TOOL_CONFIG = {
  appTitle: "Prescribed Fire Planning Tool — USFS Region 8",
  regionCode: "R8",
  stateCode: "FL",
  dispersionMode: "adi", // Lavdas (1986) Atmospheric Dispersion Index
  showSnowDepth: false,
  showKbdi: true,
  showLvori: true,

  // Default Map View (Centered on USFS Southern Region / Southeast)
  map: {
    center: [31.2, -84.8],
    zoom: 6,
    minZoom: 4,
    maxZoom: 18
  },

  // Primary & Reference GIS Layers (REST Endpoints)
  layers: {
    // USFS R8 Rx Fire Burn Units (Filtered to exclude Burn History)
    primaryUnits: {
      enabled: true,
      label: "USFS R8 Planned Burn Units",
      url: "https://services1.arcgis.com/gGHDlz6USftL5Pau/arcgis/rest/services/Rx_Fire_Burn_Unit/FeatureServer/0"
    },
    // National TWIG Interagency Treatments (R8 States)
    twigUnits: {
      enabled: true,
      label: "TWIG Fuel Treatments (Interagency R8)",
      url: "https://gis.reshapewildfire.org/arcgis/rest/services/Hosted/Treatment_Index_View/FeatureServer/0",
      where: "STATE IN ('FL','GA','AL','MS','LA','TX','AR','OK','TN','NC','SC','VA','KY')"
    },
    // Reference Overlays (Toggleable, off by default; queried by centroid to avoid sliver artifacts)
    ageOfRough: {
      label: "USFS R8 Age of Rough (Reference)",
      url: "https://services1.arcgis.com/gGHDlz6USftL5Pau/arcgis/rest/services/USFS_R08_FNF_FAM_Age_of_Rough/FeatureServer/0"
    },
    fireFrequency: {
      label: "USFS R8 Fire Frequency / MFRI (Reference)",
      url: "https://services1.arcgis.com/gGHDlz6USftL5Pau/arcgis/rest/services/USFS_R08_FNF_FAM_FireFrequency/FeatureServer/0"
    },
    kbdiOverlay: {
      label: "KBDI Drought Index (USFS WFAS)",
      url: "https://fsapps.nwcg.gov/afm/data/kbdi/kbdi.wms",
      layerName: "kbdi"
    },
    wuiOverlay: {
      label: "USFS WUI Housing Density",
      url: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_WUI_2010_01/MapServer"
    }
  },

  // Reference Links
  kbdiReferenceUrl: "https://weather.fdacs.gov/KBDI/",
  superFogUrl: "https://superfog.rxsmoke.org/",

  // Agency Attribution & Disclaimer
  attribution: {
    prefix: "Developed for situational awareness by the ",
    orgName: "Colorado Division of Fire Prevention and Control (DFPC) - Intelligence Unit",
    orgUrl: "https://dfpc.colorado.gov/sections/wildland-fire-management",
    partnerSuffix: " in collaboration with USFS Southern Region - Florida."
  }
};
