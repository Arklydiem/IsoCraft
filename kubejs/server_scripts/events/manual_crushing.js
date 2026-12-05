const CrushingEquipmentSlot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')

BlockEvents.rightClicked('minecraft:cobblestone', event => {
    const hammer = event.getItem()
    if (String(event.getHand()) !== 'MAIN_HAND' || hammer.id !== 'kubejs:crushing_hammer') {
        return
    }

    const player = event.getPlayer()
    const level = event.getLevel()
    const block = event.getBlock()
    const pos = block.getPos()
    if (!player.mayBuild() || !level.mayInteract(player, pos) || !level.removeBlock(pos, false)) {
        return
    }

    block.popItemFromFace(Item.of('minecraft:gravel'), event.getFacing())
    hammer.hurtAndBreak(1, player, CrushingEquipmentSlot.MAINHAND)
})
