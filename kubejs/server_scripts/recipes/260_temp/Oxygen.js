ServerEvents.recipes((event) => {
	let { vintageimprovements } = event.getRecipes()

	vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 125), [
        Fluid.of("minecraft:water", 1000),
        "edenring:volvox_block",16
    ]).heated()
    
    vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 250), [
        Fluid.of("minecraft:water", 1000),
        "edenring:volvox_block",4
    ]).heated()
    
    vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 50), [
        Fluid.of("minecraft:water", 1000),
        "edenring:parignum",16
    ]).heated()
    
    vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 50), [
        Fluid.of("minecraft:water", 1000),
        "edenring:eden_vine",16
    ]).heated()
    
    vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 50), [
        Fluid.of("minecraft:water", 1000),
        "edenring:symbiotic_mold",16
    ]).heated()
    
    vintageimprovements.pressurizing(Fluid.of("mekanism:oxygen", 50), [
        Fluid.of("minecraft:water", 1000),
        "edenring:symbiotic_mold_emissive",8
    ]).heated()
})