import { Model } from '@nozbe/watermelondb'
import { field, relation, json } from '@nozbe/watermelondb/decorators'

export default class StackItem extends Model {
    static table = 'stack_items'

    @relation('stacks', 'stack_id') stack!: any
    @relation('components', 'component_id') component!: any
    @field('sort_order') sortOrder!: number
    @json('modifiers', (raw: any) => raw) modifiers!: any
}
