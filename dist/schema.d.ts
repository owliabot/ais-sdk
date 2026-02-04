/**
 * AIS Protocol Zod Schemas
 * Runtime validation for .ais.yaml files
 */
import { z } from 'zod';
declare const AddressSchema: z.ZodString;
declare const ChainIdSchema: z.ZodNumber;
declare const AssetSchema: z.ZodObject<{
    chain: z.ZodNumber;
    address: z.ZodString;
    symbol: z.ZodOptional<z.ZodString>;
    decimals: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    address: string;
    chain: number;
    symbol?: string | undefined;
    decimals?: number | undefined;
}, {
    address: string;
    chain: number;
    symbol?: string | undefined;
    decimals?: number | undefined;
}>;
declare const ParameterSchema: z.ZodObject<{
    name: z.ZodString;
    type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
    description: z.ZodOptional<z.ZodString>;
    required: z.ZodOptional<z.ZodBoolean>;
    default: z.ZodOptional<z.ZodUnknown>;
    constraints: z.ZodOptional<z.ZodObject<{
        min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
        max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
        enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
        pattern: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        min?: string | number | undefined;
        max?: string | number | undefined;
        enum?: unknown[] | undefined;
        pattern?: string | undefined;
    }, {
        min?: string | number | undefined;
        max?: string | number | undefined;
        enum?: unknown[] | undefined;
        pattern?: string | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
    name: string;
    description?: string | undefined;
    required?: boolean | undefined;
    default?: unknown;
    constraints?: {
        min?: string | number | undefined;
        max?: string | number | undefined;
        enum?: unknown[] | undefined;
        pattern?: string | undefined;
    } | undefined;
}, {
    type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
    name: string;
    description?: string | undefined;
    required?: boolean | undefined;
    default?: unknown;
    constraints?: {
        min?: string | number | undefined;
        max?: string | number | undefined;
        enum?: unknown[] | undefined;
        pattern?: string | undefined;
    } | undefined;
}>;
declare const QuerySchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    type: z.ZodEnum<["eth_call", "multicall", "subgraph", "api"]>;
    inputs: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
        description: z.ZodOptional<z.ZodString>;
        required: z.ZodOptional<z.ZodBoolean>;
        default: z.ZodOptional<z.ZodUnknown>;
        constraints: z.ZodOptional<z.ZodObject<{
            min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
            pattern: z.ZodOptional<z.ZodString>;
        }, "strict", z.ZodTypeAny, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }>, "many">>;
    outputs: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
        description: z.ZodOptional<z.ZodString>;
        required: z.ZodOptional<z.ZodBoolean>;
        default: z.ZodOptional<z.ZodUnknown>;
        constraints: z.ZodOptional<z.ZodObject<{
            min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
            pattern: z.ZodOptional<z.ZodString>;
        }, "strict", z.ZodTypeAny, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }>, "many">>;
    call: z.ZodOptional<z.ZodObject<{
        to: z.ZodString;
        method: z.ZodString;
        args: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        returns: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        to: string;
        method: string;
        args?: string[] | undefined;
        returns?: string[] | undefined;
    }, {
        to: string;
        method: string;
        args?: string[] | undefined;
        returns?: string[] | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    type: "eth_call" | "multicall" | "subgraph" | "api";
    name: string;
    call?: {
        to: string;
        method: string;
        args?: string[] | undefined;
        returns?: string[] | undefined;
    } | undefined;
    description?: string | undefined;
    inputs?: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[] | undefined;
    outputs?: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[] | undefined;
}, {
    type: "eth_call" | "multicall" | "subgraph" | "api";
    name: string;
    call?: {
        to: string;
        method: string;
        args?: string[] | undefined;
        returns?: string[] | undefined;
    } | undefined;
    description?: string | undefined;
    inputs?: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[] | undefined;
    outputs?: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[] | undefined;
}>;
declare const ActionSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    inputs: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
        description: z.ZodOptional<z.ZodString>;
        required: z.ZodOptional<z.ZodBoolean>;
        default: z.ZodOptional<z.ZodUnknown>;
        constraints: z.ZodOptional<z.ZodObject<{
            min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
            pattern: z.ZodOptional<z.ZodString>;
        }, "strict", z.ZodTypeAny, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }>, "many">;
    outputs: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
        description: z.ZodOptional<z.ZodString>;
        required: z.ZodOptional<z.ZodBoolean>;
        default: z.ZodOptional<z.ZodUnknown>;
        constraints: z.ZodOptional<z.ZodObject<{
            min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
            pattern: z.ZodOptional<z.ZodString>;
        }, "strict", z.ZodTypeAny, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }>, "many">>;
    requires_queries: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    calculated_fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        expr: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        expr: string;
        description?: string | undefined;
    }, {
        name: string;
        expr: string;
        description?: string | undefined;
    }>, "many">>;
    consistency: z.ZodOptional<z.ZodObject<{
        block_tag: z.ZodOptional<z.ZodEnum<["latest", "pending", "safe", "finalized"]>>;
        require_same_block: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
        require_same_block?: boolean | undefined;
    }, {
        block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
        require_same_block?: boolean | undefined;
    }>>;
    steps: z.ZodArray<z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        type: z.ZodEnum<["approve", "call", "multicall"]>;
        to: z.ZodString;
        method: z.ZodOptional<z.ZodString>;
        args: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        value: z.ZodOptional<z.ZodString>;
        condition: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        type: "multicall" | "approve" | "call";
        to: string;
        value?: string | undefined;
        name?: string | undefined;
        method?: string | undefined;
        args?: string[] | undefined;
        condition?: string | undefined;
    }, {
        type: "multicall" | "approve" | "call";
        to: string;
        value?: string | undefined;
        name?: string | undefined;
        method?: string | undefined;
        args?: string[] | undefined;
        condition?: string | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    name: string;
    inputs: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[];
    steps: {
        type: "multicall" | "approve" | "call";
        to: string;
        value?: string | undefined;
        name?: string | undefined;
        method?: string | undefined;
        args?: string[] | undefined;
        condition?: string | undefined;
    }[];
    description?: string | undefined;
    outputs?: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[] | undefined;
    requires_queries?: string[] | undefined;
    calculated_fields?: {
        name: string;
        expr: string;
        description?: string | undefined;
    }[] | undefined;
    consistency?: {
        block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
        require_same_block?: boolean | undefined;
    } | undefined;
}, {
    name: string;
    inputs: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[];
    steps: {
        type: "multicall" | "approve" | "call";
        to: string;
        value?: string | undefined;
        name?: string | undefined;
        method?: string | undefined;
        args?: string[] | undefined;
        condition?: string | undefined;
    }[];
    description?: string | undefined;
    outputs?: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[] | undefined;
    requires_queries?: string[] | undefined;
    calculated_fields?: {
        name: string;
        expr: string;
        description?: string | undefined;
    }[] | undefined;
    consistency?: {
        block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
        require_same_block?: boolean | undefined;
    } | undefined;
}>;
export declare const ProtocolSpecSchema: z.ZodObject<{
    ais: z.ZodLiteral<"1.0">;
    type: z.ZodLiteral<"protocol">;
    protocol: z.ZodObject<{
        name: z.ZodString;
        version: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        website: z.ZodOptional<z.ZodString>;
        docs: z.ZodOptional<z.ZodString>;
        tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        version: string;
        description?: string | undefined;
        website?: string | undefined;
        docs?: string | undefined;
        tags?: string[] | undefined;
    }, {
        name: string;
        version: string;
        description?: string | undefined;
        website?: string | undefined;
        docs?: string | undefined;
        tags?: string[] | undefined;
    }>;
    chains: z.ZodArray<z.ZodObject<{
        chain_id: z.ZodNumber;
        contracts: z.ZodRecord<z.ZodString, z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        chain_id: number;
        contracts: Record<string, string>;
    }, {
        chain_id: number;
        contracts: Record<string, string>;
    }>, "many">;
    queries: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        type: z.ZodEnum<["eth_call", "multicall", "subgraph", "api"]>;
        inputs: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
            description: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodOptional<z.ZodUnknown>;
            constraints: z.ZodOptional<z.ZodObject<{
                min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
                pattern: z.ZodOptional<z.ZodString>;
            }, "strict", z.ZodTypeAny, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }>, "many">>;
        outputs: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
            description: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodOptional<z.ZodUnknown>;
            constraints: z.ZodOptional<z.ZodObject<{
                min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
                pattern: z.ZodOptional<z.ZodString>;
            }, "strict", z.ZodTypeAny, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }>, "many">>;
        call: z.ZodOptional<z.ZodObject<{
            to: z.ZodString;
            method: z.ZodString;
            args: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            returns: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        }, {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "eth_call" | "multicall" | "subgraph" | "api";
        name: string;
        call?: {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        } | undefined;
        description?: string | undefined;
        inputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
    }, {
        type: "eth_call" | "multicall" | "subgraph" | "api";
        name: string;
        call?: {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        } | undefined;
        description?: string | undefined;
        inputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
    }>, "many">>;
    actions: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        inputs: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
            description: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodOptional<z.ZodUnknown>;
            constraints: z.ZodOptional<z.ZodObject<{
                min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
                pattern: z.ZodOptional<z.ZodString>;
            }, "strict", z.ZodTypeAny, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }>, "many">;
        outputs: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
            description: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodOptional<z.ZodUnknown>;
            constraints: z.ZodOptional<z.ZodObject<{
                min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
                pattern: z.ZodOptional<z.ZodString>;
            }, "strict", z.ZodTypeAny, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }>, "many">>;
        requires_queries: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        calculated_fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            expr: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            expr: string;
            description?: string | undefined;
        }, {
            name: string;
            expr: string;
            description?: string | undefined;
        }>, "many">>;
        consistency: z.ZodOptional<z.ZodObject<{
            block_tag: z.ZodOptional<z.ZodEnum<["latest", "pending", "safe", "finalized"]>>;
            require_same_block: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        }, {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        }>>;
        steps: z.ZodArray<z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            type: z.ZodEnum<["approve", "call", "multicall"]>;
            to: z.ZodString;
            method: z.ZodOptional<z.ZodString>;
            args: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            value: z.ZodOptional<z.ZodString>;
            condition: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }, {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        name: string;
        inputs: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[];
        steps: {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }[];
        description?: string | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        requires_queries?: string[] | undefined;
        calculated_fields?: {
            name: string;
            expr: string;
            description?: string | undefined;
        }[] | undefined;
        consistency?: {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        } | undefined;
    }, {
        name: string;
        inputs: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[];
        steps: {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }[];
        description?: string | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        requires_queries?: string[] | undefined;
        calculated_fields?: {
            name: string;
            expr: string;
            description?: string | undefined;
        }[] | undefined;
        consistency?: {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        } | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    protocol: {
        name: string;
        version: string;
        description?: string | undefined;
        website?: string | undefined;
        docs?: string | undefined;
        tags?: string[] | undefined;
    };
    type: "protocol";
    ais: "1.0";
    chains: {
        chain_id: number;
        contracts: Record<string, string>;
    }[];
    actions: {
        name: string;
        inputs: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[];
        steps: {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }[];
        description?: string | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        requires_queries?: string[] | undefined;
        calculated_fields?: {
            name: string;
            expr: string;
            description?: string | undefined;
        }[] | undefined;
        consistency?: {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        } | undefined;
    }[];
    queries?: {
        type: "eth_call" | "multicall" | "subgraph" | "api";
        name: string;
        call?: {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        } | undefined;
        description?: string | undefined;
        inputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
    }[] | undefined;
}, {
    protocol: {
        name: string;
        version: string;
        description?: string | undefined;
        website?: string | undefined;
        docs?: string | undefined;
        tags?: string[] | undefined;
    };
    type: "protocol";
    ais: "1.0";
    chains: {
        chain_id: number;
        contracts: Record<string, string>;
    }[];
    actions: {
        name: string;
        inputs: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[];
        steps: {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }[];
        description?: string | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        requires_queries?: string[] | undefined;
        calculated_fields?: {
            name: string;
            expr: string;
            description?: string | undefined;
        }[] | undefined;
        consistency?: {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        } | undefined;
    }[];
    queries?: {
        type: "eth_call" | "multicall" | "subgraph" | "api";
        name: string;
        call?: {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        } | undefined;
        description?: string | undefined;
        inputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
    }[] | undefined;
}>;
export declare const PackSchema: z.ZodObject<{
    ais: z.ZodLiteral<"1.0">;
    type: z.ZodLiteral<"pack">;
    pack: z.ZodObject<{
        name: z.ZodString;
        version: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        version: string;
        description?: string | undefined;
    }, {
        name: string;
        version: string;
        description?: string | undefined;
    }>;
    protocols: z.ZodArray<z.ZodString, "many">;
    skills: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        description: z.ZodString;
        protocol: z.ZodString;
        action: z.ZodString;
        defaults: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        ui_hints: z.ZodOptional<z.ZodObject<{
            icon: z.ZodOptional<z.ZodString>;
            color: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        }, {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        protocol: string;
        name: string;
        description: string;
        action: string;
        defaults?: Record<string, unknown> | undefined;
        ui_hints?: {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        } | undefined;
    }, {
        protocol: string;
        name: string;
        description: string;
        action: string;
        defaults?: Record<string, unknown> | undefined;
        ui_hints?: {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        } | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    pack: {
        name: string;
        version: string;
        description?: string | undefined;
    };
    type: "pack";
    ais: "1.0";
    protocols: string[];
    skills: {
        protocol: string;
        name: string;
        description: string;
        action: string;
        defaults?: Record<string, unknown> | undefined;
        ui_hints?: {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        } | undefined;
    }[];
}, {
    pack: {
        name: string;
        version: string;
        description?: string | undefined;
    };
    type: "pack";
    ais: "1.0";
    protocols: string[];
    skills: {
        protocol: string;
        name: string;
        description: string;
        action: string;
        defaults?: Record<string, unknown> | undefined;
        ui_hints?: {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        } | undefined;
    }[];
}>;
export declare const WorkflowSchema: z.ZodObject<{
    ais: z.ZodLiteral<"1.0">;
    type: z.ZodLiteral<"workflow">;
    workflow: z.ZodObject<{
        name: z.ZodString;
        version: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        version: string;
        description?: string | undefined;
    }, {
        name: string;
        version: string;
        description?: string | undefined;
    }>;
    inputs: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
        description: z.ZodOptional<z.ZodString>;
        required: z.ZodOptional<z.ZodBoolean>;
        default: z.ZodOptional<z.ZodUnknown>;
        constraints: z.ZodOptional<z.ZodObject<{
            min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
            pattern: z.ZodOptional<z.ZodString>;
        }, "strict", z.ZodTypeAny, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }>, "many">;
    steps: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        skill: z.ZodString;
        params: z.ZodRecord<z.ZodString, z.ZodString>;
        condition: z.ZodOptional<z.ZodString>;
        on_error: z.ZodOptional<z.ZodEnum<["abort", "skip", "retry"]>>;
    }, "strip", z.ZodTypeAny, {
        params: Record<string, string>;
        id: string;
        skill: string;
        condition?: string | undefined;
        on_error?: "abort" | "skip" | "retry" | undefined;
    }, {
        params: Record<string, string>;
        id: string;
        skill: string;
        condition?: string | undefined;
        on_error?: "abort" | "skip" | "retry" | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    workflow: {
        name: string;
        version: string;
        description?: string | undefined;
    };
    type: "workflow";
    inputs: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[];
    steps: {
        params: Record<string, string>;
        id: string;
        skill: string;
        condition?: string | undefined;
        on_error?: "abort" | "skip" | "retry" | undefined;
    }[];
    ais: "1.0";
}, {
    workflow: {
        name: string;
        version: string;
        description?: string | undefined;
    };
    type: "workflow";
    inputs: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[];
    steps: {
        params: Record<string, string>;
        id: string;
        skill: string;
        condition?: string | undefined;
        on_error?: "abort" | "skip" | "retry" | undefined;
    }[];
    ais: "1.0";
}>;
export declare const AisDocumentSchema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
    ais: z.ZodLiteral<"1.0">;
    type: z.ZodLiteral<"protocol">;
    protocol: z.ZodObject<{
        name: z.ZodString;
        version: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        website: z.ZodOptional<z.ZodString>;
        docs: z.ZodOptional<z.ZodString>;
        tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        version: string;
        description?: string | undefined;
        website?: string | undefined;
        docs?: string | undefined;
        tags?: string[] | undefined;
    }, {
        name: string;
        version: string;
        description?: string | undefined;
        website?: string | undefined;
        docs?: string | undefined;
        tags?: string[] | undefined;
    }>;
    chains: z.ZodArray<z.ZodObject<{
        chain_id: z.ZodNumber;
        contracts: z.ZodRecord<z.ZodString, z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        chain_id: number;
        contracts: Record<string, string>;
    }, {
        chain_id: number;
        contracts: Record<string, string>;
    }>, "many">;
    queries: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        type: z.ZodEnum<["eth_call", "multicall", "subgraph", "api"]>;
        inputs: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
            description: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodOptional<z.ZodUnknown>;
            constraints: z.ZodOptional<z.ZodObject<{
                min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
                pattern: z.ZodOptional<z.ZodString>;
            }, "strict", z.ZodTypeAny, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }>, "many">>;
        outputs: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
            description: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodOptional<z.ZodUnknown>;
            constraints: z.ZodOptional<z.ZodObject<{
                min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
                pattern: z.ZodOptional<z.ZodString>;
            }, "strict", z.ZodTypeAny, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }>, "many">>;
        call: z.ZodOptional<z.ZodObject<{
            to: z.ZodString;
            method: z.ZodString;
            args: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            returns: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        }, {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "eth_call" | "multicall" | "subgraph" | "api";
        name: string;
        call?: {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        } | undefined;
        description?: string | undefined;
        inputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
    }, {
        type: "eth_call" | "multicall" | "subgraph" | "api";
        name: string;
        call?: {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        } | undefined;
        description?: string | undefined;
        inputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
    }>, "many">>;
    actions: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        inputs: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
            description: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodOptional<z.ZodUnknown>;
            constraints: z.ZodOptional<z.ZodObject<{
                min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
                pattern: z.ZodOptional<z.ZodString>;
            }, "strict", z.ZodTypeAny, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }>, "many">;
        outputs: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
            description: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            default: z.ZodOptional<z.ZodUnknown>;
            constraints: z.ZodOptional<z.ZodObject<{
                min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
                pattern: z.ZodOptional<z.ZodString>;
            }, "strict", z.ZodTypeAny, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }, {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }, {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }>, "many">>;
        requires_queries: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        calculated_fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            expr: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            expr: string;
            description?: string | undefined;
        }, {
            name: string;
            expr: string;
            description?: string | undefined;
        }>, "many">>;
        consistency: z.ZodOptional<z.ZodObject<{
            block_tag: z.ZodOptional<z.ZodEnum<["latest", "pending", "safe", "finalized"]>>;
            require_same_block: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        }, {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        }>>;
        steps: z.ZodArray<z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            type: z.ZodEnum<["approve", "call", "multicall"]>;
            to: z.ZodString;
            method: z.ZodOptional<z.ZodString>;
            args: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            value: z.ZodOptional<z.ZodString>;
            condition: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }, {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        name: string;
        inputs: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[];
        steps: {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }[];
        description?: string | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        requires_queries?: string[] | undefined;
        calculated_fields?: {
            name: string;
            expr: string;
            description?: string | undefined;
        }[] | undefined;
        consistency?: {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        } | undefined;
    }, {
        name: string;
        inputs: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[];
        steps: {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }[];
        description?: string | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        requires_queries?: string[] | undefined;
        calculated_fields?: {
            name: string;
            expr: string;
            description?: string | undefined;
        }[] | undefined;
        consistency?: {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        } | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    protocol: {
        name: string;
        version: string;
        description?: string | undefined;
        website?: string | undefined;
        docs?: string | undefined;
        tags?: string[] | undefined;
    };
    type: "protocol";
    ais: "1.0";
    chains: {
        chain_id: number;
        contracts: Record<string, string>;
    }[];
    actions: {
        name: string;
        inputs: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[];
        steps: {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }[];
        description?: string | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        requires_queries?: string[] | undefined;
        calculated_fields?: {
            name: string;
            expr: string;
            description?: string | undefined;
        }[] | undefined;
        consistency?: {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        } | undefined;
    }[];
    queries?: {
        type: "eth_call" | "multicall" | "subgraph" | "api";
        name: string;
        call?: {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        } | undefined;
        description?: string | undefined;
        inputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
    }[] | undefined;
}, {
    protocol: {
        name: string;
        version: string;
        description?: string | undefined;
        website?: string | undefined;
        docs?: string | undefined;
        tags?: string[] | undefined;
    };
    type: "protocol";
    ais: "1.0";
    chains: {
        chain_id: number;
        contracts: Record<string, string>;
    }[];
    actions: {
        name: string;
        inputs: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[];
        steps: {
            type: "multicall" | "approve" | "call";
            to: string;
            value?: string | undefined;
            name?: string | undefined;
            method?: string | undefined;
            args?: string[] | undefined;
            condition?: string | undefined;
        }[];
        description?: string | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        requires_queries?: string[] | undefined;
        calculated_fields?: {
            name: string;
            expr: string;
            description?: string | undefined;
        }[] | undefined;
        consistency?: {
            block_tag?: "latest" | "pending" | "safe" | "finalized" | undefined;
            require_same_block?: boolean | undefined;
        } | undefined;
    }[];
    queries?: {
        type: "eth_call" | "multicall" | "subgraph" | "api";
        name: string;
        call?: {
            to: string;
            method: string;
            args?: string[] | undefined;
            returns?: string[] | undefined;
        } | undefined;
        description?: string | undefined;
        inputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
        outputs?: {
            type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
            name: string;
            description?: string | undefined;
            required?: boolean | undefined;
            default?: unknown;
            constraints?: {
                min?: string | number | undefined;
                max?: string | number | undefined;
                enum?: unknown[] | undefined;
                pattern?: string | undefined;
            } | undefined;
        }[] | undefined;
    }[] | undefined;
}>, z.ZodObject<{
    ais: z.ZodLiteral<"1.0">;
    type: z.ZodLiteral<"pack">;
    pack: z.ZodObject<{
        name: z.ZodString;
        version: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        version: string;
        description?: string | undefined;
    }, {
        name: string;
        version: string;
        description?: string | undefined;
    }>;
    protocols: z.ZodArray<z.ZodString, "many">;
    skills: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        description: z.ZodString;
        protocol: z.ZodString;
        action: z.ZodString;
        defaults: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        ui_hints: z.ZodOptional<z.ZodObject<{
            icon: z.ZodOptional<z.ZodString>;
            color: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        }, {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        protocol: string;
        name: string;
        description: string;
        action: string;
        defaults?: Record<string, unknown> | undefined;
        ui_hints?: {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        } | undefined;
    }, {
        protocol: string;
        name: string;
        description: string;
        action: string;
        defaults?: Record<string, unknown> | undefined;
        ui_hints?: {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        } | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    pack: {
        name: string;
        version: string;
        description?: string | undefined;
    };
    type: "pack";
    ais: "1.0";
    protocols: string[];
    skills: {
        protocol: string;
        name: string;
        description: string;
        action: string;
        defaults?: Record<string, unknown> | undefined;
        ui_hints?: {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        } | undefined;
    }[];
}, {
    pack: {
        name: string;
        version: string;
        description?: string | undefined;
    };
    type: "pack";
    ais: "1.0";
    protocols: string[];
    skills: {
        protocol: string;
        name: string;
        description: string;
        action: string;
        defaults?: Record<string, unknown> | undefined;
        ui_hints?: {
            icon?: string | undefined;
            color?: string | undefined;
            category?: string | undefined;
        } | undefined;
    }[];
}>, z.ZodObject<{
    ais: z.ZodLiteral<"1.0">;
    type: z.ZodLiteral<"workflow">;
    workflow: z.ZodObject<{
        name: z.ZodString;
        version: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        version: string;
        description?: string | undefined;
    }, {
        name: string;
        version: string;
        description?: string | undefined;
    }>;
    inputs: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        type: z.ZodEnum<["address", "uint256", "int256", "bool", "bytes", "bytes32", "string", "asset", "token_amount"]>;
        description: z.ZodOptional<z.ZodString>;
        required: z.ZodOptional<z.ZodBoolean>;
        default: z.ZodOptional<z.ZodUnknown>;
        constraints: z.ZodOptional<z.ZodObject<{
            min: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            max: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodNumber]>>;
            enum: z.ZodOptional<z.ZodArray<z.ZodUnknown, "many">>;
            pattern: z.ZodOptional<z.ZodString>;
        }, "strict", z.ZodTypeAny, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }, {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }, {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }>, "many">;
    steps: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        skill: z.ZodString;
        params: z.ZodRecord<z.ZodString, z.ZodString>;
        condition: z.ZodOptional<z.ZodString>;
        on_error: z.ZodOptional<z.ZodEnum<["abort", "skip", "retry"]>>;
    }, "strip", z.ZodTypeAny, {
        params: Record<string, string>;
        id: string;
        skill: string;
        condition?: string | undefined;
        on_error?: "abort" | "skip" | "retry" | undefined;
    }, {
        params: Record<string, string>;
        id: string;
        skill: string;
        condition?: string | undefined;
        on_error?: "abort" | "skip" | "retry" | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    workflow: {
        name: string;
        version: string;
        description?: string | undefined;
    };
    type: "workflow";
    inputs: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[];
    steps: {
        params: Record<string, string>;
        id: string;
        skill: string;
        condition?: string | undefined;
        on_error?: "abort" | "skip" | "retry" | undefined;
    }[];
    ais: "1.0";
}, {
    workflow: {
        name: string;
        version: string;
        description?: string | undefined;
    };
    type: "workflow";
    inputs: {
        type: "string" | "address" | "uint256" | "int256" | "bool" | "bytes" | "bytes32" | "asset" | "token_amount";
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        default?: unknown;
        constraints?: {
            min?: string | number | undefined;
            max?: string | number | undefined;
            enum?: unknown[] | undefined;
            pattern?: string | undefined;
        } | undefined;
    }[];
    steps: {
        params: Record<string, string>;
        id: string;
        skill: string;
        condition?: string | undefined;
        on_error?: "abort" | "skip" | "retry" | undefined;
    }[];
    ais: "1.0";
}>]>;
export { AddressSchema, ChainIdSchema, AssetSchema, ParameterSchema, QuerySchema, ActionSchema, };
