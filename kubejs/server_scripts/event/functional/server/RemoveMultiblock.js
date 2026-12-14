MbtoolKJSEvents.InitMbtoolStructures((event) => {
	let { structures } = event

	let removes = [
		"alternator",
		"ballmill",
		"big_alternator",
		"big_steam_turbine",
		"boiler_tank",
		"centrifuge",
		"chemical_reactor",
		"coker",
		"cooling_tower",
		"core_drill",
		"crude_bloomery",
		"crusher",
		"crystallizer",
		"derrick",
		"distillation_tower",
		"distiller",
		"electrolyzer",
		"gas_turbine",
		"geothermal_exchanger",
		"gravity_separator",
		"heat_exchanger",
		"hpru",
		"liquid_burner",
		"oil_tank",
		"pelletizer",
		"pumpjack",
		"reverberation_furnace",
		"rotary_kiln",
		"small_chemical_reactor",
		"solar_melting_tower",
		"solar_reflector",
		"solar_tower",
		"solid_burner",
		"steam_turbine",
		"steel_fluid_tank",
		"tconstruct_smeltery",
	]

	let removeStart = [
		"ie",
		"mekanism"
	]

	let targets = []

	structures.forEach((structure) => {
		let name = String(structure.getName()).replace("mbtool.structure.", "")
		
		if (CmiGlobal.isDebug) {
			console.log(name)
		}

		removes.forEach((remove) => {
			if (name === remove) {
				targets.push(structure)
			}
		})

		removeStart.forEach((remove) => {
			if (name.startsWith(remove)) {
				targets.push(structure)
			}
		})
	})

	targets.forEach((target) => {
		structures["remove(java.lang.Object)"](target)
	})
})