/* =========================================================
   PRESCRIBED FIRE PLANNING TOOL — REGIONAL CONFIGURATION
   Edition: Florida (Standalone GitHub Pages — No AGOL Required)
   ========================================================= */
window.RX_TOOL_CONFIG = {
  appTitle: "Prescribed Fire Planning Tool",
  stateCode: "FL",
  stateName: "Florida",
  dispersionMode: "adi",
  showSnowDepth: false,
  showKbdi: true,
  showLvori: true,

  map: {
    center: [28.35, -82.45],
    zoom: 7,
    minZoom: 5,
    maxZoom: 18
  },

  layers: {
    primaryUnits: {
      enabled: true,
      label: "USFS R8 Planned Burn Units",
      url: "https://services1.arcgis.com/gGHDlz6USftL5Pau/arcgis/rest/services/Rx_Fire_Burn_Unit/FeatureServer/0",
      excludeHistoryPattern: /burn\s*history/i,
      defaultWhere: "1=1"
    },
    twigUnits: {
      enabled: true,
      label: "TWIG Fuel Treatments (Interagency)",
      url: "https://gis.reshapewildfire.org/arcgis/rest/services/Hosted/Treatment_Index_View/FeatureServer/0",
      where: "STATE = 'FL' OR STATE = 'Florida'"
    },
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

  kbdiReferenceUrl: "https://weather.fdacs.gov/KBDI/",

  attribution: {
    prefix: "Developed for situational awareness by the ",
    orgName: "Colorado Division of Fire Prevention and Control (DFPC) - Intelligence Unit",
    orgUrl: "https://dfpc.colorado.gov/sections/wildland-fire-management",
    partnerSuffix: " in collaboration with USFS Southern Region - Florida."
  }
};
