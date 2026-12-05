ItemEvents.modifyTooltips(event => {
    const pebbleMaterials = [
        'andesite', 'basalt', 'blackstone', 'calcite', 'deepslate', 'diorite',
        'dripstone', 'granite', 'netherrack', 'stone', 'tuff'
    ]

    for (const material of pebbleMaterials) {
        event.modify(`havenpebbles:${material}_pebble`, tooltip => {
            // Haven Pebbles stores the legacy gray code in the literal text.
            tooltip.removeText('\u00a77Eat me if you dare...')
            tooltip.insert(1, [Text.gray('A little piece of...')])
        })
    }
})
