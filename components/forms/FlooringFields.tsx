import type { Dispatch, SetStateAction } from "react";
import { TapSelect } from "@/components/TapSelect";

export interface FlooringFieldsValue {
  [key: string]: string | undefined;
  roomCount?: "1" | "2-3" | "4+";
  materialPref?: "hardwood" | "lvp" | "tile" | "carpet" | "other";
  sqftEstimate?: "under-500sqft" | "500-1500sqft" | "1500+sqft";
}

export function FlooringFields({
  value,
  onChange,
}: {
  value: FlooringFieldsValue;
  onChange: Dispatch<SetStateAction<FlooringFieldsValue>>;
}) {
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-medium text-gray-900">How many rooms?</p>
        <TapSelect
          name="roomCount"
          value={value.roomCount}
          onChange={(v) => onChange((prev) => ({ ...prev, roomCount: v }))}
          options={[
            { value: "1", label: "1 room" },
            { value: "2-3", label: "2–3 rooms" },
            { value: "4+", label: "4+ rooms" },
          ]}
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-gray-900">Preferred material?</p>
        <TapSelect
          name="materialPref"
          value={value.materialPref}
          onChange={(v) => onChange((prev) => ({ ...prev, materialPref: v }))}
          options={[
            { value: "hardwood", label: "Hardwood" },
            { value: "lvp", label: "Luxury vinyl" },
            { value: "tile", label: "Tile" },
            { value: "carpet", label: "Carpet" },
            { value: "other", label: "Other" },
          ]}
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-gray-900">About how many sqft?</p>
        <TapSelect
          name="sqftEstimate"
          value={value.sqftEstimate}
          onChange={(v) => onChange((prev) => ({ ...prev, sqftEstimate: v }))}
          options={[
            { value: "under-500sqft", label: "Under 500 sqft" },
            { value: "500-1500sqft", label: "500–1,500 sqft" },
            { value: "1500+sqft", label: "1,500+ sqft" },
          ]}
        />
      </div>
    </div>
  );
}
