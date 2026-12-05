// Let Ex Deorum decode the full recipe JSON, including the per-result probability.
ServerEvents.generateData('after_mods', event => {
    function addStringMeshDrop(input, name, output, chance) {
        event.json(`isocraft:recipe/sieve/${input.split(':')[1]}/string/${name}.json`, {
            type: 'exdeorum:sieve',
            ingredient: { item: input },
            mesh: { item: 'exdeorum:string_mesh' },
            result: { id: output, count: 1 },
            result_amount: { type: 'minecraft:binomial', n: 1, p: chance }
        })
    }

    const saplingChances = {
        oak_sapling: 0.5,
        spruce_sapling: 0.01,
        birch_sapling: 0.01,
        jungle_sapling: 0.01,
        acacia_sapling: 0.01,
        dark_oak_sapling: 0.01,
        cherry_sapling: 0.01
    }

    for (const sapling of Object.keys(saplingChances)) {
        addStringMeshDrop('minecraft:dirt', sapling, `minecraft:${sapling}`, saplingChances[sapling])
    }

    addStringMeshDrop('minecraft:gravel', 'flint', 'minecraft:flint', 0.05)
    addStringMeshDrop('minecraft:gravel', 'bonus_flint', 'minecraft:flint', 0.01)
    addStringMeshDrop('minecraft:sand', 'pottery_sherd', 'exdeorum:random_pottery_sherd', 0.05)
    addStringMeshDrop('minecraft:sand', 'bonus_pottery_sherd', 'exdeorum:random_pottery_sherd', 0.01)
    addStringMeshDrop('exdeorum:dust', 'bone_meal', 'minecraft:bone_meal', 0.05)
    addStringMeshDrop('exdeorum:dust', 'bonus_bone_meal', 'minecraft:bone_meal', 0.01)

    event.json('isocraft:recipe/hammer/sand_to_dust.json', {
        type: 'exdeorum:hammer',
        ingredient: { item: 'minecraft:sand' },
        result: { id: 'exdeorum:dust', count: 1 },
        result_amount: 1
    })
})
