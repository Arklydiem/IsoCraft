const PebbleSoundEvents = Java.loadClass('net.minecraft.sounds.SoundEvents')
const PebbleSoundSource = Java.loadClass('net.minecraft.sounds.SoundSource')
const compressedPebbleMaterials = ['granite', 'diorite', 'andesite', 'calcite', 'tuff']

function canCollectPebbles(event) {
    if (String(event.getHand()) !== 'MAIN_HAND' || !event.getPlayer().isCrouching()) {
        return false
    }

    const heldItem = event.getItem()
    return heldItem.isEmpty() || /^havenpebbles:[a-z_]+_pebble$/.test(heldItem.id)
}

function dropPebbles(event, material, count) {
    const stack = Item.of(`havenpebbles:${material}_pebble`, count)
    event.getBlock().popItemFromFace(stack, event.getFacing())
}

function rollGroundPebble(event) {
    if (canCollectPebbles(event) && Math.random() < 0.75) {
        dropPebbles(event, 'stone', 1)
    }
}

BlockEvents.rightClicked('minecraft:dirt', rollGroundPebble)
BlockEvents.rightClicked('minecraft:grass_block', rollGroundPebble)

function registerCompressedPebbles(blockId, material, count, bonusChance) {
    BlockEvents.rightClicked(blockId, event => {
        if (!canCollectPebbles(event)) {
            return
        }

        dropPebbles(event, material, count)
        if (bonusChance && Math.random() < bonusChance) {
            const bonusIndex = Math.floor(Math.random() * compressedPebbleMaterials.length)
            dropPebbles(event, compressedPebbleMaterials[bonusIndex], 1)
        }
        event.getLevel().playSound(null, event.getBlock().getPos().above(),
            PebbleSoundEvents.BEEHIVE_ENTER, PebbleSoundSource.PLAYERS, 0.75, 0.75)
    })
}

registerCompressedPebbles('omnicomp:cobblestone_1x', 'stone', 1, 0.2)
registerCompressedPebbles('omnicomp:cobblestone_2x', 'stone', 2)
for (const material of compressedPebbleMaterials) {
    registerCompressedPebbles(`omnicomp:${material}_1x`, material, 1)
    registerCompressedPebbles(`omnicomp:${material}_2x`, material, 2)
}
