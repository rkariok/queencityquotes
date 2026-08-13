/**
 * Pilot-area town config, driving the /fencing/[town] dynamic route. Each
 * blurb is a real, verifiable local detail (not a templated city-name swap)
 * specifically to avoid the "scaled content abuse" pattern Google's spam
 * policy targets — thin, near-identical pages differing only by place name.
 * Same reasoning behind fenceNote: a genuinely locally-relevant detail, not
 * filler.
 */
export interface Town {
  slug: string;
  name: string;
  state: "NC" | "SC";
  county: string;
  primaryZip: string; // pre-fills the form's ZIP field for a small conversion lift
  blurb: string;
  fenceNote: string;
}

export const TOWNS: Town[] = [
  {
    slug: "fort-mill",
    name: "Fort Mill",
    state: "SC",
    county: "York County",
    primaryZip: "29708",
    blurb:
      "Fort Mill sits just across the state line from Charlotte in York County, SC — one of the fastest-growing pockets of the metro, with new subdivisions going up throughout the area.",
    fenceNote:
      "Many of Fort Mill's newer neighborhoods have HOA rules on fence height and material — we match you with pros who know how to work within them.",
  },
  {
    slug: "concord",
    name: "Concord",
    state: "NC",
    county: "Cabarrus County",
    primaryZip: "28025",
    blurb:
      "Concord, home to Charlotte Motor Speedway and Concord Mills, is one of North Carolina's fastest-growing cities, with a steady mix of established neighborhoods and new construction.",
    fenceNote:
      "From established Concord neighborhoods to new-construction subdivisions, we match you with a fencing pro who covers your specific area.",
  },
  {
    slug: "huntersville",
    name: "Huntersville",
    state: "NC",
    county: "Mecklenburg County",
    primaryZip: "28078",
    blurb:
      "Huntersville, on the north side of Charlotte near Lake Norman, has a mix of lakefront properties, golf-course communities, and growing suburban neighborhoods.",
    fenceNote:
      "Lakefront and golf-course community HOAs in Huntersville often have specific fencing guidelines — we match you with a pro who can navigate them.",
  },
  {
    slug: "matthews",
    name: "Matthews",
    state: "NC",
    county: "Mecklenburg County",
    primaryZip: "28105",
    blurb:
      "Matthews pairs a walkable historic downtown with surrounding suburban neighborhoods, southeast of Charlotte in Mecklenburg County.",
    fenceNote:
      "Whether you're near Matthews' historic downtown or in a newer subdivision, we match you with a fencing pro who covers your area.",
  },
  {
    slug: "waxhaw",
    name: "Waxhaw",
    state: "NC",
    county: "Union County",
    primaryZip: "28173",
    blurb:
      "Waxhaw, known for its walkable historic downtown, is one of the fastest-growing towns in Union County, with new neighborhoods expanding around its original core.",
    fenceNote:
      "Waxhaw's newer subdivisions frequently have HOA fencing requirements — we match you with a pro experienced working within them.",
  },
];
