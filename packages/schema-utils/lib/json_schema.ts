import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { agentBrainSchema, defaultActions } from './schemas.js';
import type { JsonSchemaObject } from './helper.js';

let actionSchema = z.object({});
for (const schema of defaultActions) {
  // @ts-expect-error - actionSchema.extend expects strict typings
  actionSchema = actionSchema.extend({
    [schema.name]: schema.schema.nullable().optional().describe(schema.description),
  });
}
actionSchema = actionSchema.describe('ActionModel');

export const agentOutputSchema = z
  .object({
    current_state: agentBrainSchema,
    action: z.array(actionSchema).describe('Action'),
  })
  .describe('AgentOutput');

// Generate the JSON schema using zodToJsonSchema
export const jsonNavigatorOutputSchema = zodToJsonSchema(agentOutputSchema, {
  name: 'AgentOutput',
  nameStrategy: 'title',
}) as JsonSchemaObject;
