import { appSchema, tableSchema } from '@nozbe/watermelondb'

export const mySchema = appSchema({
    version: 1,
    tables: [
        tableSchema({
            name: 'components',
            columns: [
                { name: 'name', type: 'string' },
                { name: 'icon', type: 'string' }, // e.g., "cheddar"
                { name: 'type', type: 'string' }, // "solid", "liquid", "meat"
                { name: 'calories', type: 'number' },
                { name: 'macros', type: 'string' }, // JSON: {p: 10, c: 5, f: 20}
                { name: 'base_component_id', type: 'string', isOptional: true }, // If this is a fork
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ]
        }),
        tableSchema({
            name: 'stacks', // A "Burger"
            columns: [
                { name: 'name', type: 'string' },
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ]
        }),
        tableSchema({
            name: 'stack_items', // Items in a stack
            columns: [
                { name: 'stack_id', type: 'string', isIndexed: true },
                { name: 'component_id', type: 'string', isIndexed: true },
                { name: 'sort_order', type: 'number' },
                { name: 'modifiers', type: 'string', isOptional: true }, // JSON: {cookLevel: 0.5}
            ]
        }),
        tableSchema({
            name: 'logs',
            columns: [
                { name: 'date', type: 'number', isIndexed: true },
                { name: 'total_calories', type: 'number' },
                { name: 'snapshot', type: 'string' }, // JSON blob of the entire meal at that time
                { name: 'created_at', type: 'number' },
            ]
        }),
    ]
})
