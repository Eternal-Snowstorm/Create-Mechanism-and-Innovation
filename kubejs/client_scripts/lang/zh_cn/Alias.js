ClientEvents.lang("zh_cn", (event) => {
	addAliasLang("cardboard_box", "纸箱")
	addAliasLang("fluid_transporter.1", "流体溜槽")
	addAliasLang("fluid_transporter.2", "铜溜槽")
	addAliasLang("salts", "盐巴")
	addAliasLang("caustic_soda_solution.1", "氢氧化钠")
	addAliasLang("caustic_soda_solution.2", "碱液")
	addAliasLang("latex", "熔融橡胶")
	addAliasLang("dustsWood", "木屑")

	let aliasLangs = {
		"andesite_casing": "安山机器外壳",
		"brass_casing": "黄铜机器外壳",
		"copper_casing": "铜制机器外壳",
		"railway_casing": "列车机器外壳",
		"shadow_steel_casing": "暗影钢机器外壳",
		"refined_radiance_casing": "光辉石机器外壳",
		"bronze_casing": "青铜机器外壳",

		"iron_casing": "铁制机器外壳",
		"steel_casing": "钢制机器外壳",
		"smart_casing": "智能机器外壳",
		"computing_casing": "计算机器外壳",
		"airtight_casing": "气密机器外壳",
		"mechanium_casing": "机械机器外壳",

		"mekanism.steel_casing": "不锈钢机器外壳",

		"machine_frame.1": "殷钢机壳",
		"machine_frame.2": "殷钢机器外壳"
	}
	Object.keys(aliasLangs).forEach((key) => {
		addAliasLang(key, aliasLangs[key])
	})

	/**
	 * @param {string} key
	 * @param {string} name
	 */
	function addAliasLang(key, name) {
		event.add(`alias.${Cmi.MODID}.${key}`, name)
	}
})