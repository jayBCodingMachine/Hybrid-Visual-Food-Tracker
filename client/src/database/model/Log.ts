import { Model } from '@nozbe/watermelondb'
import { field, date, json, readonly } from '@nozbe/watermelondb/decorators'

export default class Log extends Model {
    static table = 'logs'

    @date('date') date!: number
    @field('total_calories') totalCalories!: number
    @json('snapshot', (raw: any) => raw) snapshot!: any
    @readonly @date('created_at') createdAt!: number
}
