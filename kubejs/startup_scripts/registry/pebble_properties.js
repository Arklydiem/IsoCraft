ItemEvents.modification(event => {
    const pebbleMaterials = [
        'andesite', 'basalt', 'blackstone', 'calcite', 'deepslate', 'diorite',
        'dripstone', 'granite', 'netherrack', 'stone', 'tuff'
    ]

    for (const material of pebbleMaterials) {
        event.modify(`havenpebbles:${material}_pebble`, item => {
            item.remove('minecraft:food')
        })
    }
})
