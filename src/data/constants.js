
// Points systems
export const POINTS_00_02 = [10, 6, 4, 3, 2, 1];
export const POINTS_03_09 = [10, 8, 6, 5, 4, 3, 2, 1];
export const POINTS_2010 = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

export const getPointsTable = (year) => (year <= 2002 ? POINTS_00_02 : year <= 2009 ? POINTS_03_09 : POINTS_2010);

// Suggested race counts by year (approx real)
export const RACE_COUNTS = { 
  2000: 17, 2001: 17, 2002: 17, 2003: 16, 2004: 18, 
  2005: 19, 2006: 18, 2007: 17, 2008: 18, 2009: 17, 2010: 19 
};

// Local Storage
export const LS_KEY = "vida-de-piloto-f1-save-v1";
