// The authoritative list of the 50 U.S. state names, matching the "name"
// property found in the us-atlas states topojson data (which also includes
// the District of Columbia, deliberately excluded here since it is not one
// of the 50 states).
export const US_STATE_NAMES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
] as const;

export const TOTAL_STATE_COUNT = US_STATE_NAMES.length;

/**
 * Normalizes user input so that differences in casing, punctuation or extra
 * whitespace don't block a match against a canonical state name.
 */
export function normalizeStateName(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[.,]/g, "")
    .replace(/\s+/g, " ");
}

export const NORMALIZED_STATE_NAMES = new Set(
  US_STATE_NAMES.map((name) => normalizeStateName(name))
);
