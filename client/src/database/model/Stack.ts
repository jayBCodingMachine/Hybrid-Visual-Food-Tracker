import { Model } from '@nozbe/watermelondb'
import { text, date, children, readonly } from '@nozbe/watermelondb/decorators'
import StackItem from './StackItem'

export default class Stack extends Model {
    static table = 'stacks'

    @text('name') name!: string
    @readonly @date('created_at') createdAt!: number
    @readonly @date('updated_at') updatedAt!: number

    @children('stack_items') items!: any
}
