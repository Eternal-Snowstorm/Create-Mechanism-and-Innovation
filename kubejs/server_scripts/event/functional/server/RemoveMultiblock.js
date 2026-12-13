MbtoolKJSEvents.InitMbtoolStructures((event) => {
	let { structures } = event

	let removes = [
		"ballmill", 
		"coker", 
		"derrick", 
		"distillation_tower", 
		"hpru", 
		"oil_tank", 
		"pumpjack", 
		"big_alternator", 
		"big_steam_turbine", 
		"centrifuge", 
		"chemical_reactor", 
		"core_drill", 
		"crude_bloomery", 
		"crystallizer", 
		"geothermal_exchanger", 
		"gravity_separator", 
		"heat_exchanger", 
		"pelletizer", 
		"reverberation_furnace", 
		"rotary_kiln", 
		"small_chemical_reactor", 
		"alternator", 
		"boiler_tank", 
		"cooling_tower", 
		"distiller", 
		"gas_turbine", 
		"liquid_burner", 
		"solar_melting_tower", 
		"solar_reflector", 
		"solar_tower", 
		"solid_burner", 
		"steel_fluid_tank", 
		"tconstruct_smeltery"
	]

	let targets = []

	structures.forEach((structure) => {
		if (CmiGlobal.isDebug) {
			console.log(structure.getName())
		}
		removes.forEach((remove) => {
			if (structure.getName().includes(remove)) {
				targets.push(structure)
			}
		})
	})

	targets.forEach((target) => {
		structures["remove(java.lang.Object)"](target)
	})
})