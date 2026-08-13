import type { Dispatch, SetStateAction } from "react";
import { TapSelect } from "@/components/TapSelect";

export interface DecksPatiosFieldsValue {
  [key: string]: string | undefined;
  material?: "wood" | "composite" | "pavers" | "concrete" | "other";
  sizeEstimate?: "under-200sqft" | "200-400sqft" | "400+sqft";
  structureType?: "new" | "replace" | "repair";
}

export function DecksPatiosFields({
  value,
  onChange,
}: {
  value: DecksPatiosFieldsValue;
  onChange: Dispatch<SetStateAction<DecksPatiosFieldsValue>>;
}) {
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-medium text-gray-900">What material?</p>
        <TapSelect
          name="material"
          value={value.material}
          onChange={(v) => onChange((prev) => ({ ...prev, material: v }))}
          options={[
            { value: "wood", label: "Wood" },
            { value: "composite", label: "Composite" },
            { value: "pavers", label: "Pavers" },
            { value: "concrete", label: "Concrete" },
            { value: "other", label: "Other" },
          ]}
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-gray-900">About what size?</p>
        <TapSelect
          name="sizeEstimate"
          value={value.sizeEstimate}
          onChange={(v) => onChange((prev) => ({ ...prev, sizeEstimate: v }))}
          options={[
            { value: "under-200sqft", label: "Under 200 sqft" },
            { value: "200-400sqft", label: "200–400 sqft" },
            { value: "400+sqft", label: "400+ sqft" },
          ]}
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-gray-900">New build or replacement?</p>
        <TapSelect
          name="structureType"
          value={value.structureType}
          onChange={(v) => onChange((prev) => ({ ...prev, structureType: v }))}
          options={[
            { value: "new", label: "New" },
            { value: "replace", label: "Replace" },
            { value: "repair", label: "Repair" },
          ]}
        />
      </div>
    </div>
  );
}
