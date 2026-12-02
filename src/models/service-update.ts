import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageType1Schema, type MessageType1 } from "./message-type1.js";

export type ServiceUpdate = {
  label?: string;
  messageType?: MessageType1;
  start?: Date;
  end?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceUpdateSchema: Schema<ServiceUpdate> = s.object<ServiceUpdate>(
  {
    label: s.optional(s.string()),
    messageType: s.optional(s.lazy(() => messageType1Schema)),
    start: s.optional(s.dateTime()),
    end: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
