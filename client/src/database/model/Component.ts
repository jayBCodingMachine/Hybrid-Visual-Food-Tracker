import { Model } from '@nozbe/watermelondb'
import { field, text, json, date, readonly } from '@nozbe/watermelondb/decorators'

export default class Component extends Model {
    static table = 'components'

    @text('name') name!: string
    @text('icon') icon!: string
    @text('type') type!: string
    @field('calories') calories!: number
    @json('macros', (raw: any) => raw) macros!: any
    @text('base_component_id') baseComponentId!: string | null
    @readonly @date('created_at') createdAt!: number
    @readonly @date('updated_at') updatedAt!: number
}
