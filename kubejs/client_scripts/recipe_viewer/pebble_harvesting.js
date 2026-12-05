const pebbleHarvestingCategory = 'isocraft:pebble_harvesting'
const pebbleHarvestingIcon = 'havenpebbles:stone_pebble'
const pebbleLabelMethod = 'drawString(net.minecraft.client.gui.Font,net.minecraft.network.chat.Component,int,int,int,boolean)'
const pebbleHarvestingMaterials = ['granite', 'diorite', 'andesite', 'calcite', 'tuff', 'deepslate']
const pebbleBonusSlotSpacing = 24
const pebbleHarvestingEntries = [
    { source: 'minecraft:dirt', output: pebbleHarvestingIcon, count: 1, chance: '75%' },
    { source: 'minecraft:grass_block', output: pebbleHarvestingIcon, count: 1, chance: '75%' }
]

const pebbleHarvestingRocks = ['cobblestone'].concat(pebbleHarvestingMaterials)
pebbleHarvestingRocks.forEach(rock => {
    const pebbleMaterial = rock === 'cobblestone' ? 'stone' : rock
    for (let level = 1; level <= 9; level++) {
        pebbleHarvestingEntries.push({
            source: `allthecompressed:${rock}_${level}x`,
            output: level <= 4 ? `havenpebbles:${pebbleMaterial}_pebble` : `minecraft:${rock}`,
            count: level,
            chance: '100%',
            bonus: rock === 'cobblestone' && level === 1
        })
    }
})

KubeJEIEvents.registerCategories(event => {
    const guiHelper = event.registration.jeiHelpers.guiHelper

    event.custom(pebbleHarvestingCategory, category => {
        category.title = Text.of('Pebble Harvesting')
        category.icon = guiHelper.createDrawableItemStack(Item.of(pebbleHarvestingIcon))
        category.background = guiHelper.createBlankDrawable(160, 83)

        category.recipeSetHandler = (layout, recipe) => {
            const data = recipe.data
            layout.addInputSlot(8, 27).addItemStack(Item.of(data.source))
            layout.addOutputSlot(80, 27).addItemStack(Item.of(data.output, data.count))

            if (data.bonus) {
                pebbleHarvestingMaterials.forEach((material, index) => {
                    layout.addOutputSlot(8 + index * pebbleBonusSlotSpacing, 62).addItemStack(Item.of(`havenpebbles:${material}_pebble`))
                })
            }
        }

        category.drawHandler = (recipe, graphics) => {
            const font = Client.font
            const data = recipe.data
            // Select the Java overload explicitly because Rhino can coerce components to strings.
            const drawLabel = (label, x, y) => graphics[pebbleLabelMethod](font, Text.of(label), x, y, 0x404040, false)
            drawLabel('Sneak + right-click', 8, 3)
            drawLabel('Primary output', 79, 15)
            guiHelper.slotDrawable.draw(graphics, 7, 26)
            guiHelper.recipeArrow.draw(graphics, 39, 26)
            guiHelper.slotDrawable.draw(graphics, 79, 26)
            drawLabel(data.chance, 103, 31)

            if (data.bonus) {
                drawLabel('Secondary output (20%)', 8, 49)
                for (let index = 0; index < pebbleHarvestingMaterials.length; index++) {
                    guiHelper.slotDrawable.draw(graphics, 7 + index * pebbleBonusSlotSpacing, 61)
                }
            }
        }
    })
})

KubeJEIEvents.registerRecipes(event => {
    event.custom(pebbleHarvestingCategory).addAll(pebbleHarvestingEntries)
})

KubeJEIEvents.registerRecipeCatalysts(event => {
    event.addItemCatalyst([Item.of(pebbleHarvestingIcon)], pebbleHarvestingCategory)
})
