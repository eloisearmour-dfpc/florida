/* =========================================================
   PRESCRIBED FIRE PLANNING TOOL — REGIONAL CONFIGURATION
   Edition: Florida (Standalone GitHub Pages — No AGOL Required)
   ========================================================= */
window.RX_TOOL_CONFIG = {
  appTitle: "Prescribed Fire Planning Tool — Florida",
  stateCode: "FL",
  stateName: "Florida",
  dispersionMode: "adi", // "adi" (Lavdas 1986) | "vent" (Ventilation Index)
  showSnowDepth: false,
  showKbdi: true,
  showLvori: true,

  // Default Map View (Centered on Florida)
  map: {
    center: [28.35, -82.45],
    zoom: 7,
    minZoom: 5,
    maxZoom: 18
  },

  // Primary & Reference GIS Layers (REST Endpoints)
  layers: {
    // USFS R8 Rx Fire Burn Units (Filtered to exclude Burn History)
    primaryUnits: {
      enabled: true,
      label: "USFS R8 Planned Burn Units",
      url: "https://services1.arcgis.com/gGHDlz6USftL5Pau/arcgis/rest/services/Rx_Fire_Burn_Unit/FeatureServer/0",
      // Exclude burn history while keeping planned & non-burnable units
      excludeHistoryPattern: /burn\s*history/i,
      defaultWhere: "1=1"
    },
    // National TWIG Fallback / Interagency Layer
    twigUnits: {
      enabled: true,
      label: "TWIG Fuel Treatments (Interagency)",
      url: "https://gis.reshapewildfire.org/arcgis/rest/services/Hosted/Treatment_Index_View/FeatureServer/0",
      where: "STATE = 'FL' OR STATE = 'Florida'"
    },
    // Visual-Only Reference Overlays (Off by default to prevent sliver clutter)
    ageOfRough: {
      label: "USFS R8 Age of Rough (Reference)",
      url: "https://services1.arcgis.com/gGHDlz6USftL5Pau/arcgis/rest/services/USFS_R08_FNF_FAM_Age_of_Rough/FeatureServer/0"
    },
    fireFrequency: {
      label: "USFS R8 Fire Frequency / MFRI (Reference)",
      url: "https://services1.arcgis.com/gGHDlz6USftL5Pau/arcgis/rest/services/USFS_R08_FNF_FAM_FireFrequency/FeatureServer/0"
    },
    wuiOverlay: {
      label: "USFS WUI Housing Density",
      url: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_WUI_2010_01/MapServer"
    }
  },

  // Florida Forest Service KBDI Reference Link
  kbdiReferenceUrl: "https://weather.fdacs.gov/KBDI/",

  // Agency Attribution & Disclaimer
  attribution: {
    text: "Tool created for situational awareness only by the Colorado Division of Fire Prevention and Control (DFPC) - Intelligence Unit.",
    orgName: "Colorado Division of Fire Prevention and Control (DFPC) - Intelligence Unit",
    orgUrl: "https://dfpc.colorado.gov/sections/wildland-fire-management",
    contactName: "Eloise Morgan-Armour",
    contactEmail: "eloise.armour@state.co.us"
  }
};
