"use strict";
/**
 * @ais-protocol/sdk
 * Parse, validate, and work with AIS Protocol documents
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AisValidationError = exports.AisParseError = exports.isValidAisDocument = exports.detectDocumentType = exports.parseWorkflow = exports.parsePack = exports.parseProtocolSpec = exports.validateAisDocument = exports.parseAisFile = exports.parseAisString = exports.ActionSchema = exports.QuerySchema = exports.ParameterSchema = exports.AssetSchema = exports.ChainIdSchema = exports.AddressSchema = exports.WorkflowSchema = exports.PackSchema = exports.ProtocolSpecSchema = exports.AisDocumentSchema = void 0;
// Schemas (Zod)
var schema_js_1 = require("./schema.js");
Object.defineProperty(exports, "AisDocumentSchema", { enumerable: true, get: function () { return schema_js_1.AisDocumentSchema; } });
Object.defineProperty(exports, "ProtocolSpecSchema", { enumerable: true, get: function () { return schema_js_1.ProtocolSpecSchema; } });
Object.defineProperty(exports, "PackSchema", { enumerable: true, get: function () { return schema_js_1.PackSchema; } });
Object.defineProperty(exports, "WorkflowSchema", { enumerable: true, get: function () { return schema_js_1.WorkflowSchema; } });
Object.defineProperty(exports, "AddressSchema", { enumerable: true, get: function () { return schema_js_1.AddressSchema; } });
Object.defineProperty(exports, "ChainIdSchema", { enumerable: true, get: function () { return schema_js_1.ChainIdSchema; } });
Object.defineProperty(exports, "AssetSchema", { enumerable: true, get: function () { return schema_js_1.AssetSchema; } });
Object.defineProperty(exports, "ParameterSchema", { enumerable: true, get: function () { return schema_js_1.ParameterSchema; } });
Object.defineProperty(exports, "QuerySchema", { enumerable: true, get: function () { return schema_js_1.QuerySchema; } });
Object.defineProperty(exports, "ActionSchema", { enumerable: true, get: function () { return schema_js_1.ActionSchema; } });
// Parser
var parser_js_1 = require("./parser.js");
Object.defineProperty(exports, "parseAisString", { enumerable: true, get: function () { return parser_js_1.parseAisString; } });
Object.defineProperty(exports, "parseAisFile", { enumerable: true, get: function () { return parser_js_1.parseAisFile; } });
Object.defineProperty(exports, "validateAisDocument", { enumerable: true, get: function () { return parser_js_1.validateAisDocument; } });
Object.defineProperty(exports, "parseProtocolSpec", { enumerable: true, get: function () { return parser_js_1.parseProtocolSpec; } });
Object.defineProperty(exports, "parsePack", { enumerable: true, get: function () { return parser_js_1.parsePack; } });
Object.defineProperty(exports, "parseWorkflow", { enumerable: true, get: function () { return parser_js_1.parseWorkflow; } });
Object.defineProperty(exports, "detectDocumentType", { enumerable: true, get: function () { return parser_js_1.detectDocumentType; } });
Object.defineProperty(exports, "isValidAisDocument", { enumerable: true, get: function () { return parser_js_1.isValidAisDocument; } });
Object.defineProperty(exports, "AisParseError", { enumerable: true, get: function () { return parser_js_1.AisParseError; } });
Object.defineProperty(exports, "AisValidationError", { enumerable: true, get: function () { return parser_js_1.AisValidationError; } });
