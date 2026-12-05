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

function registerCompressedPebbles(blockId, materials, count) {
    BlockEvents.rightClicked(blockId, event => {
        if (!canCollectPebbles(event)) {
            return
        }

        const material = materials[Math.floor(Math.random() * materials.length)]
        dropPebbles(event, material, count)
        event.getLevel().playSound(null, event.getBlock().getPos().above(),
            PebbleSoundEvents.BEEHIVE_ENTER, PebbleSoundSource.PLAYERS, 0.75, 0.75)
    })
}

registerCompressedPebbles('omnicomp:cobblestone_1x', compressedPebbleMaterials, 1)
registerCompressedPebbles('omnicomp:cobblestone_2x', ['stone'], 2)
for (const material of compressedPebbleMaterials) {
    registerCompressedPebbles(`omnicomp:${material}_2x`, [material], 2)
}
