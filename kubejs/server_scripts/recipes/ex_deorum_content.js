// Item IDs from Ex Deorum 3.12. The porcelain clay ball remains available for the crucible.
const excludedExDeorumItemPaths = [
    'mechanical_hammer', 'mechanical_sieve',
    'wooden_watering_can', 'stone_watering_can', 'iron_watering_can',
    'golden_watering_can', 'diamond_watering_can', 'netherite_watering_can',
    'porcelain_bucket', 'unfired_porcelain_bucket', 'porcelain_lava_bucket',
    'porcelain_milk_bucket', 'porcelain_water_bucket', 'porcelain_witch_water_bucket',
    'witch_water_bucket',
    'compressed_andesite', 'compressed_blackstone', 'compressed_cobbled_deepslate',
    'compressed_cobblestone', 'compressed_deepslate', 'compressed_diorite', 'compressed_dirt',
    'compressed_dust', 'compressed_end_stone', 'compressed_granite', 'compressed_gravel',
    'compressed_moss_block', 'compressed_netherrack', 'compressed_red_sand',
    'compressed_sand', 'compressed_soul_sand',
    'compressed_crushed_blackstone', 'compressed_crushed_deepslate',
    'compressed_crushed_end_stone', 'compressed_crushed_netherrack',
    'crushed_blackstone', 'crushed_deepslate', 'crushed_end_stone', 'crushed_netherrack',
    'andesite_pebble', 'basalt_pebble', 'blackstone_pebble', 'calcite_pebble',
    'deepslate_pebble', 'diorite_pebble', 'granite_pebble', 'stone_pebble', 'tuff_pebble',
    'aluminum_ore_chunk', 'boron_ore_chunk', 'cobalt_ore_chunk', 'copper_ore_chunk',
    'gold_ore_chunk', 'iridium_ore_chunk', 'iron_ore_chunk', 'lead_ore_chunk',
    'lithium_ore_chunk', 'magnesium_ore_chunk', 'nickel_ore_chunk', 'osmium_ore_chunk',
    'platinum_ore_chunk', 'silver_ore_chunk', 'thorium_ore_chunk', 'tin_ore_chunk',
    'uranium_ore_chunk', 'zinc_ore_chunk',
    'crimson_nylium_spores', 'warped_nylium_spores', 'mycelium_spores', 'grass_seeds',
    'silkworm', 'cooked_silkworm', 'infested_leaves', 'wood_chippings',
    'random_armor_trim', 'sculk_core', 'end_cake'
]

RecipeViewerEvents.removeEntriesCompletely('item', event => {
    for (const path of excludedExDeorumItemPaths) {
        event.remove(`exdeorum:${path}`)
    }
})

RecipeViewerEvents.removeEntries('fluid', event => {
    event.remove('exdeorum:witch_water')
    event.remove('exdeorum:flowing_witch_water')
})

ServerEvents.recipes(event => {
    // Clear the default sieve tables so IsoCraft can define its own outputs.
    event.remove({ id: /^exdeorum:(?:compressed_)?sieve\/.*$/ })

    // Some Ex Deorum serializers do not expose their inputs and outputs to KubeJS filters.
    event.remove({ id: /^exdeorum:(?:compressed_)?hammer\/(?:dust|crushed_[a-z0-9_]+|stone_pebbles|wood_chippings)$/ })
    event.remove({ id: /^exdeorum:(?:crook\/silkworm(?:_bonus)?|ores\/[a-z0-9_]+_from_chunks|(?:iron|gold|copper)_ore)$/ })
    for (const path of excludedExDeorumItemPaths) {
        const id = `exdeorum:${path}`
        event.remove({ id: id })
        event.remove({ output: id })
        if (path.startsWith('compressed_')) {
            const unpackingPath = `${path.slice('compressed_'.length)}_from_${path}`
            event.remove({ id: `minecraft:${unpackingPath}`, input: id })
            event.remove({ id: `exdeorum:${unpackingPath}`, input: id })
        }
    }
    console.info(`[IsoCraft] Applied Ex Deorum recipe exclusions for ${excludedExDeorumItemPaths.length} items.`)
})
