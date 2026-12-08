// Preserve Naturalist's existing clam meat drops; append a useful shell.
LootJS.modifiers(event => {
    event.addEntityModifier('naturalist:clam').addLoot('kubejs:clam_shell')
})
