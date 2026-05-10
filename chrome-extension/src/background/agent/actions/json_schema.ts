import { zodToJsonSchema } from 'zod-to-json-schema';
import { z } from 'zod';
import {
  clickElementActionSchema,
  doneActionSchema,
  goBackActionSchema,
  goToUrlActionSchema,
  inputTextActionSchema,
  openTabActionSchema,
  searchGoogleActionSchema,
  switchTabActionSchema,
  scrollDownActionSchema,
  scrollUpActionSchema,
  sendKeysActionSchema,
  scrollToTextActionSchema,
  cacheContentActionSchema,
  selectDropdownOptionActionSchema,
  getDropdownOptionsActionSchema,
  closeTabActionSchema,
  waitActionSchema,
} from './schemas';

const agentBrainSchema = z
  .object({
    evaluation_previous_goal: z.string().describe('Evaluation of previous goal'),
    memory: z.string().describe('Memory'),
    next_goal: z.string().describe('Next Goal'),
  })
  .describe('Current state of the agent');

const defaultActions = [
  doneActionSchema,
  searchGoogleActionSchema,
  goToUrlActionSchema,
  goBackActionSchema,
  waitActionSchema,
  clickElementActionSchema,
  inputTextActionSchema,
  switchTabActionSchema,
  openTabActionSchema,
  closeTabActionSchema,
  cacheContentActionSchema,
  scrollDownActionSchema,
  scrollUpActionSchema,
  sendKeysActionSchema,
  scrollToTextActionSchema,
  getDropdownOptionsActionSchema,
  selectDropdownOptionActionSchema,
];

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

export const jsonNavigatorOutputSchema = zodToJsonSchema(agentOutputSchema, {
  name: 'AgentOutput',
  nameStrategy: 'title',
});
