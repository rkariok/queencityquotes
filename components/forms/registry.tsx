import type { Dispatch, SetStateAction } from "react";
import { FencingFields, type FencingFieldsValue } from "./FencingFields";
import { DecksPatiosFields, type DecksPatiosFieldsValue } from "./DecksPatiosFields";
import { FlooringFields, type FlooringFieldsValue } from "./FlooringFields";
import type { TradeSlug } from "@/lib/domain/trades";

/**
 * Maps each trade to its field component + completeness check, so LeadForm
 * (a Client Component) can pick the right one purely from a `tradeSlug`
 * string prop — Server Components can't pass functions/components as props
 * across the RSC boundary, so this lookup has to live entirely client-side.
 */
export const TRADE_FIELD_REGISTRY: Record<
  TradeSlug,
  {
    Component: React.ComponentType<{ value: any; onChange: Dispatch<SetStateAction<any>> }>;
    isComplete: (value: any) => boolean;
  }
> = {
  fencing: {
    Component: FencingFields,
    isComplete: (v: FencingFieldsValue) => !!v.fenceType && !!v.linearFeetEstimate && !!v.reason,
  },
  "decks-patios": {
    Component: DecksPatiosFields,
    isComplete: (v: DecksPatiosFieldsValue) => !!v.material && !!v.sizeEstimate && !!v.structureType,
  },
  flooring: {
    Component: FlooringFields,
    isComplete: (v: FlooringFieldsValue) => !!v.roomCount && !!v.materialPref && !!v.sqftEstimate,
  },
};
