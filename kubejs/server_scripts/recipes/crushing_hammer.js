ServerEvents.recipes(event => {
    event.shaped('kubejs:crushing_hammer', [
        ' C ',
        ' SC',
        'S  '
    ], {
        C: 'minecraft:cobblestone',
        S: 'minecraft:stick'
    }).id('isocraft:crushing_hammer')
})
