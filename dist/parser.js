"use strict";
/**
 * AIS Protocol Parser
 * Load and validate .ais.yaml files
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AisValidationError = exports.AisParseError = void 0;
exports.parseAisString = parseAisString;
exports.parseAisFile = parseAisFile;
exports.validateAisDocument = validateAisDocument;
exports.parseProtocolSpec = parseProtocolSpec;
exports.parsePack = parsePack;
exports.parseWorkflow = parseWorkflow;
exports.detectDocumentType = detectDocumentType;
exports.isValidAisDocument = isValidAisDocument;
const yaml_1 = require("yaml");
const fs_1 = require("fs");
const schema_js_1 = require("./schema.js");
// ============ Error Types ============
class AisParseError extends Error {
    source;
    cause;
    constructor(message, source, cause) {
        super(message);
        this.source = source;
        this.cause = cause;
        this.name = 'AisParseError';
    }
}
exports.AisParseError = AisParseError;
class AisValidationError extends Error {
    errors;
    constructor(message, errors) {
        super(message);
        this.errors = errors;
        this.name = 'AisValidationError';
    }
}
exports.AisValidationError = AisValidationError;
// ============ Parse Functions ============
/**
 * Parse YAML string into AIS document
 */
function parseAisString(content, source) {
    let parsed;
    try {
        parsed = (0, yaml_1.parse)(content);
    }
    catch (err) {
        throw new AisParseError(`Failed to parse YAML: ${err instanceof Error ? err.message : 'Unknown error'}`, source, err instanceof Error ? err : undefined);
    }
    return validateAisDocument(parsed, source);
}
/**
 * Parse AIS document from file path
 */
function parseAisFile(filePath) {
    let content;
    try {
        content = (0, fs_1.readFileSync)(filePath, 'utf-8');
    }
    catch (err) {
        throw new AisParseError(`Failed to read file: ${err instanceof Error ? err.message : 'Unknown error'}`, filePath, err instanceof Error ? err : undefined);
    }
    return parseAisString(content, filePath);
}
/**
 * Validate parsed object against AIS schema
 */
function validateAisDocument(data, source) {
    const result = schema_js_1.AisDocumentSchema.safeParse(data);
    if (!result.success) {
        const errorMessages = result.error.errors
            .map(e => `  - ${e.path.join('.')}: ${e.message}`)
            .join('\n');
        throw new AisValidationError(`Invalid AIS document${source ? ` (${source})` : ''}:\n${errorMessages}`, result.error.errors);
    }
    return result.data;
}
// ============ Type-Specific Parsers ============
/**
 * Parse and validate as Protocol Spec
 */
function parseProtocolSpec(content, source) {
    const parsed = (0, yaml_1.parse)(content);
    const result = schema_js_1.ProtocolSpecSchema.safeParse(parsed);
    if (!result.success) {
        throw new AisValidationError(`Invalid Protocol Spec${source ? ` (${source})` : ''}`, result.error.errors);
    }
    return result.data;
}
/**
 * Parse and validate as Pack
 */
function parsePack(content, source) {
    const parsed = (0, yaml_1.parse)(content);
    const result = schema_js_1.PackSchema.safeParse(parsed);
    if (!result.success) {
        throw new AisValidationError(`Invalid Pack${source ? ` (${source})` : ''}`, result.error.errors);
    }
    return result.data;
}
/**
 * Parse and validate as Workflow
 */
function parseWorkflow(content, source) {
    const parsed = (0, yaml_1.parse)(content);
    const result = schema_js_1.WorkflowSchema.safeParse(parsed);
    if (!result.success) {
        throw new AisValidationError(`Invalid Workflow${source ? ` (${source})` : ''}`, result.error.errors);
    }
    return result.data;
}
// ============ Utilities ============
/**
 * Detect document type from parsed YAML
 */
function detectDocumentType(data) {
    if (typeof data !== 'object' || data === null)
        return null;
    const obj = data;
    if (obj.type === 'protocol')
        return 'protocol';
    if (obj.type === 'pack')
        return 'pack';
    if (obj.type === 'workflow')
        return 'workflow';
    return null;
}
/**
 * Quick validation check (returns boolean)
 */
function isValidAisDocument(data) {
    return schema_js_1.AisDocumentSchema.safeParse(data).success;
}
