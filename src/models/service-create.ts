import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageType1Schema, type MessageType1 } from "./message-type1.js";

export type ServiceCreate = {
  name?: string;
  label: string;
  messageType?: MessageType1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceCreateSchema: Schema<ServiceCreate> = s.object<ServiceCreate>(
  {
    name: s.optional(s.string()),
    label: s.string(),
    messageType: s.optional(s.lazy(() => messageType1Schema)),
  },
  { additionalProperties: s.json() },
);
