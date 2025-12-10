import { Database } from '@nozbe/watermelondb'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'

import { mySchema } from './schema'
import Component from './model/Component'
import Stack from './model/Stack'
import StackItem from './model/StackItem'
import Log from './model/Log'

// First, create the adapter to the underlying database:
const adapter = new SQLiteAdapter({
    schema: mySchema,
    // (You might want to comment out migrations if you haven't defined them yet)
    // migrations, 
    // dbName: 'myapp', // optional, defaults to 'watermelon'
    // jsi: true, // (optional, but you should implement this method)
    onSetUpError: error => {
        // Database failed to load -- offer the user to reload the app or log out
        console.error("Database failed to load", error)
    }
})

// Then, make a Watermelon database from it!
export const database = new Database({
    adapter,
    modelClasses: [
        Component,
        Stack,
        StackItem,
        Log,
    ],
})
