ClientEvents.lang("zh_cn", (event) => {

	renameFluid("immersiveengineering:redstone_acid", "液态红石酸水冷剂")
	renameFluid("thermal:redstone", "不稳定红石")

	/**
	 * 
	 * @param {Special.Fluid | Special.FluidType} fluid 
	 * @param {string} name 
	 */
	function renameFluid(fluid, name) {
		event.renameFluid(fluid, name)
	}
})