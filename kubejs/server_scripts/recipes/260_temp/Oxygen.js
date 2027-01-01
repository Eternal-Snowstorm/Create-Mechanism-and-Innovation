ServerEvents.recipes((event) => {
	let { vintageimprovements } = event.getRecipes()

	vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 10), [
        Fluid.of("minecraft:water", 100),
        "edenring:volvox_block"
    ]).heated()
    
    vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 50), [
        Fluid.of("minecraft:water", 100),
        "edenring:volvox_block_dense"
    ]).heated()
    
    vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 10), [
        Fluid.of("minecraft:water", 100),
        "edenring:parignum"
    ]).heated()
    
    vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 10), [
        Fluid.of("minecraft:water", 100),
        "edenring:eden_vine"
    ]).heated()
    
    vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 10), [
        Fluid.of("minecraft:water", 100),
        "edenring:symbiotic_mold"
    ]).heated()
    
    vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 20), [
        Fluid.of("minecraft:water", 100),
        "edenring:symbiotic_mold_emissive"
    ]).heated()
})