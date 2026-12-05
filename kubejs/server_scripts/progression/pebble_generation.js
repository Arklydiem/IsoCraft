const PebbleSoundEvents = Java.loadClass('net.minecraft.sounds.SoundEvents')
const PebbleSoundSource = Java.loadClass('net.minecraft.sounds.SoundSource')
const compressedPebbleMaterials = ['granite', 'diorite', 'andesite', 'calcite', 'tuff', 'deepslate']

function canCollectPebbles(event) {
    if (String(event.getHand()) !== 'MAIN_HAND' || !event.getPlayer().isCrouching()) {
        return false
    }

    const heldItem = event.getItem()
    return heldItem.isEmpty() || /^havenpebbles:[a-z_]+_pebble$/.test(heldItem.id)
}

function dropHarvestItem(event, itemId, count) {
    const stack = Item.of(itemId, count)
    event.getBlock().popItemFromFace(stack, event.getFacing())
}

function rollGroundPebble(event) {
    if (canCollectPebbles(event) && Math.random() < 0.75) {
        dropHarvestItem(event, 'havenpebbles:stone_pebble', 1)
    }
}

BlockEvents.rightClicked('minecraft:dirt', rollGroundPebble)
BlockEvents.rightClicked('minecraft:grass_block', rollGroundPebble)

function registerCompressedHarvest(rock, pebbleMaterial, level) {
    const blockId = `allthecompressed:${rock}_${level}x`
    const output = level <= 4 ? `havenpebbles:${pebbleMaterial}_pebble` : `minecraft:${rock}`
    const hasBonus = rock === 'cobblestone' && level === 1

    BlockEvents.rightClicked(blockId, event => {
        if (!canCollectPebbles(event)) {
            return
        }

        dropHarvestItem(event, output, level)
        if (hasBonus && Math.random() < 0.2) {
            const bonusIndex = Math.floor(Math.random() * compressedPebbleMaterials.length)
            dropHarvestItem(event, `havenpebbles:${compressedPebbleMaterials[bonusIndex]}_pebble`, 1)
        }
        event.getLevel().playSound(null, event.getBlock().getPos().above(),
            PebbleSoundEvents.BEEHIVE_ENTER, PebbleSoundSource.PLAYERS, 0.75, 0.75)
    })
}

const compressedHarvestRocks = ['cobblestone'].concat(compressedPebbleMaterials)
compressedHarvestRocks.forEach(rock => {
    const pebbleMaterial = rock === 'cobblestone' ? 'stone' : rock
    for (let level = 1; level <= 9; level++) {
        registerCompressedHarvest(rock, pebbleMaterial, level)
    }
})
