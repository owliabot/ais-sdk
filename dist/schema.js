"use strict";
/**
 * AIS Protocol Zod Schemas
 * Runtime validation for .ais.yaml files
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActionSchema = exports.QuerySchema = exports.ParameterSchema = exports.AssetSchema = exports.ChainIdSchema = exports.AddressSchema = exports.AisDocumentSchema = exports.WorkflowSchema = exports.PackSchema = exports.ProtocolSpecSchema = void 0;
const zod_1 = require("zod");
// ============ Primitive Schemas ============
const AddressSchema = zod_1.z.string().regex(/^0x[a-fA-F0-9]{40}$/, 'Invalid address');
exports.AddressSchema = AddressSchema;
const ChainIdSchema = zod_1.z.number().int().positive();
exports.ChainIdSchema = ChainIdSchema;
const AssetSchema = zod_1.z.object({
    chain: ChainIdSchema,
    address: AddressSchema,
    symbol: zod_1.z.string().optional(),
    decimals: zod_1.z.number().int().min(0).max(18).optional(),
});
exports.AssetSchema = AssetSchema;
// ============ Parameter Schemas ============
const ParamTypeSchema = zod_1.z.enum([
    'address', 'uint256', 'int256', 'bool',
    'bytes', 'bytes32', 'string', 'asset', 'token_amount'
]);
const ParameterConstraintsSchema = zod_1.z.object({
    min: zod_1.z.union([zod_1.z.string(), zod_1.z.number()]).optional(),
    max: zod_1.z.union([zod_1.z.string(), zod_1.z.number()]).optional(),
    enum: zod_1.z.array(zod_1.z.unknown()).optional(),
    pattern: zod_1.z.string().optional(),
}).strict().optional();
const ParameterSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    type: ParamTypeSchema,
    description: zod_1.z.string().optional(),
    required: zod_1.z.boolean().optional(),
    default: zod_1.z.unknown().optional(),
    constraints: ParameterConstraintsSchema,
});
exports.ParameterSchema = ParameterSchema;
// ============ Query Schemas ============
const CallSpecSchema = zod_1.z.object({
    to: zod_1.z.string(),
    method: zod_1.z.string(),
    args: zod_1.z.array(zod_1.z.string()).optional(),
    returns: zod_1.z.array(zod_1.z.string()).optional(),
});
const QuerySchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    description: zod_1.z.string().optional(),
    type: zod_1.z.enum(['eth_call', 'multicall', 'subgraph', 'api']),
    inputs: zod_1.z.array(ParameterSchema).optional(),
    outputs: zod_1.z.array(ParameterSchema).optional(),
    call: CallSpecSchema.optional(),
});
exports.QuerySchema = QuerySchema;
// ============ Action Schemas ============
const CalculatedFieldSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    expr: zod_1.z.string(),
    description: zod_1.z.string().optional(),
});
const ConsistencySpecSchema = zod_1.z.object({
    block_tag: zod_1.z.enum(['latest', 'pending', 'safe', 'finalized']).optional(),
    require_same_block: zod_1.z.boolean().optional(),
});
const ActionStepSchema = zod_1.z.object({
    name: zod_1.z.string().optional(),
    type: zod_1.z.enum(['approve', 'call', 'multicall']),
    to: zod_1.z.string(),
    method: zod_1.z.string().optional(),
    args: zod_1.z.array(zod_1.z.string()).optional(),
    value: zod_1.z.string().optional(),
    condition: zod_1.z.string().optional(),
});
const ActionSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    description: zod_1.z.string().optional(),
    inputs: zod_1.z.array(ParameterSchema),
    outputs: zod_1.z.array(ParameterSchema).optional(),
    requires_queries: zod_1.z.array(zod_1.z.string()).optional(),
    calculated_fields: zod_1.z.array(CalculatedFieldSchema).optional(),
    consistency: ConsistencySpecSchema.optional(),
    steps: zod_1.z.array(ActionStepSchema).min(1),
});
exports.ActionSchema = ActionSchema;
// ============ Protocol Spec Schema ============
const ProtocolMetaSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    version: zod_1.z.string(),
    description: zod_1.z.string().optional(),
    website: zod_1.z.string().url().optional(),
    docs: zod_1.z.string().url().optional(),
    tags: zod_1.z.array(zod_1.z.string()).optional(),
});
const ChainConfigSchema = zod_1.z.object({
    chain_id: ChainIdSchema,
    contracts: zod_1.z.record(zod_1.z.string(), AddressSchema),
});
exports.ProtocolSpecSchema = zod_1.z.object({
    ais: zod_1.z.literal('1.0'),
    type: zod_1.z.literal('protocol'),
    protocol: ProtocolMetaSchema,
    chains: zod_1.z.array(ChainConfigSchema).min(1),
    queries: zod_1.z.array(QuerySchema).optional(),
    actions: zod_1.z.array(ActionSchema).min(1),
});
// ============ Pack Schema ============
const UiHintsSchema = zod_1.z.object({
    icon: zod_1.z.string().optional(),
    color: zod_1.z.string().optional(),
    category: zod_1.z.string().optional(),
});
const SkillSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    description: zod_1.z.string(),
    protocol: zod_1.z.string(),
    action: zod_1.z.string(),
    defaults: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).optional(),
    ui_hints: UiHintsSchema.optional(),
});
const PackMetaSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    version: zod_1.z.string(),
    description: zod_1.z.string().optional(),
});
exports.PackSchema = zod_1.z.object({
    ais: zod_1.z.literal('1.0'),
    type: zod_1.z.literal('pack'),
    pack: PackMetaSchema,
    protocols: zod_1.z.array(zod_1.z.string()).min(1),
    skills: zod_1.z.array(SkillSchema).min(1),
});
// ============ Workflow Schema ============
const WorkflowStepSchema = zod_1.z.object({
    id: zod_1.z.string().min(1),
    skill: zod_1.z.string(), // "pack:skill" format
    params: zod_1.z.record(zod_1.z.string(), zod_1.z.string()),
    condition: zod_1.z.string().optional(),
    on_error: zod_1.z.enum(['abort', 'skip', 'retry']).optional(),
});
const WorkflowMetaSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    version: zod_1.z.string(),
    description: zod_1.z.string().optional(),
});
exports.WorkflowSchema = zod_1.z.object({
    ais: zod_1.z.literal('1.0'),
    type: zod_1.z.literal('workflow'),
    workflow: WorkflowMetaSchema,
    inputs: zod_1.z.array(ParameterSchema),
    steps: zod_1.z.array(WorkflowStepSchema).min(1),
});
// ============ Union Schema ============
exports.AisDocumentSchema = zod_1.z.discriminatedUnion('type', [
    exports.ProtocolSpecSchema,
    exports.PackSchema,
    exports.WorkflowSchema,
]);
