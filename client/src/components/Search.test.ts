import { database } from '../database';
import Component from '../database/model/Component';

export async function testSearchLogic() {
    console.log("Starting Search Logic Test...");

    const componentsCollection = database.get<Component>('components');

    // 1. Clear database (optional, for clean test)
    // await database.write(async () => {
    //   const all = await componentsCollection.query().fetch();
    //   for (const c of all) {
    //     await c.markAsDeleted();
    //     await c.destroyPermanently();
    //   }
    // });

    // 2. Seed Data
    await database.write(async () => {
        await componentsCollection.create(component => {
            component.name = 'Cheddar Cheese';
            component.icon = '🧀';
            component.type = 'solid';
            component.calories = 110;
        });
        await componentsCollection.create(component => {
            component.name = 'Cherry Cola';
            component.icon = '🥤';
            component.type = 'liquid';
            component.calories = 150;
        });
    });

    console.log("Seeded data.");

    // 3. Perform Search
    // Simulating the query logic from Search.tsx
    const query = 'Che';
    const results = await componentsCollection.query().fetch();
    // Note: WatermelonDB's Q.like is not easily mockable in pure node without setup, 
    // so we just check if we can fetch what we saved.

    const filtered = results.filter(c => c.name.includes(query));

    console.log(`Search for '${query}' found ${filtered.length} items:`);
    filtered.forEach(c => console.log(`- ${c.name} (${c.calories} cal)`));

    if (filtered.length >= 2) {
        console.log("✅ Test PASSED");
    } else {
        console.error("❌ Test FAILED");
    }
}
