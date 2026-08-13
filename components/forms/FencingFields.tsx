import type { Dispatch, SetStateAction } from "react";
import { TapSelect } from "@/components/TapSelect";

export interface FencingFieldsValue {
  [key: string]: string | undefined;
  fenceType?: "wood" | "vinyl" | "chain-link" | "aluminum" | "other";
  linearFeetEstimate?: "under-100" | "100-250" | "250+";
  reason?: "privacy" | "security" | "pool-code" | "decorative" | "pets";
}

export function FencingFields({
  value,
  onChange,
}: {
  value: FencingFieldsValue;
  // Dispatch<SetStateAction<T>>, not (v: T) => void: using the functional
  // updater form (onChange(prev => ({...prev, x: v}))) instead of spreading
  // the `value` prop directly avoids a stale-closure bug where two field
  // updates landing in the same React batch would overwrite each other.
  onChange: Dispatch<SetStateAction<FencingFieldsValue>>;
}) {
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-medium text-gray-900">What type of fence?</p>
        <TapSelect
          name="fenceType"
          value={value.fenceType}
          onChange={(v) => onChange((prev) => ({ ...prev, fenceType: v }))}
          options={[
            { value: "wood", label: "Wood" },
            { value: "vinyl", label: "Vinyl" },
            { value: "chain-link", label: "Chain-link" },
            { value: "aluminum", label: "Aluminum" },
            { value: "other", label: "Other" },
          ]}
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-gray-900">About how many linear feet?</p>
        <TapSelect
          name="linearFeetEstimate"
          value={value.linearFeetEstimate}
          onChange={(v) => onChange((prev) => ({ ...prev, linearFeetEstimate: v }))}
          options={[
            { value: "under-100", label: "Under 100 ft" },
            { value: "100-250", label: "100–250 ft" },
            { value: "250+", label: "250+ ft" },
          ]}
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-gray-900">What's it mainly for?</p>
        <TapSelect
          name="reason"
          value={value.reason}
          onChange={(v) => onChange((prev) => ({ ...prev, reason: v }))}
          options={[
            { value: "privacy", label: "Privacy" },
            { value: "security", label: "Security" },
            { value: "pool-code", label: "Pool code" },
            { value: "decorative", label: "Decorative" },
            { value: "pets", label: "Pets" },
          ]}
        />
      </div>
    </div>
  );
}
