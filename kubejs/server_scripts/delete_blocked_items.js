ServerEvents.tags('item', event => {
    global.blockedItems.forEach(id => {
        event.removeAllTagsFrom(id)
    })
})

ServerEvents.tags('block', event => {
    global.blockedItems.forEach(id => {
        event.removeAllTagsFrom(id)
    })
})

ServerEvents.recipes(event => {
    event.remove([
        { output: global.blockedItems },
        { input: global.blockedItems }
    ])
})

LootJS.lootTables(event => {
    event.modifyLootTables(/.*/).removeItem(global.blockedItems)
})

RecipeViewerEvents.removeEntriesCompletely('item', event => {
    event.remove(global.blockedItems)
    event.remove(global.viewerBlockedItems)
})