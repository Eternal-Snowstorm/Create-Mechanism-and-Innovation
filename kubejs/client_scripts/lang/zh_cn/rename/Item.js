ClientEvents.lang("zh_cn", (event) => {
	renameItem("create:brass_hand", "橡胶手部零件")
	renameItem("create:rare_up_package", "植物捆")

	renameItem("ad_astra:steel_engine", "钨钢火箭引擎")

	renameItem("functionalstorage:copper_upgrade", "紫水晶青铜升级")
	renameItem("functionalstorage:diamond_upgrade", "钢升级")
	renameItem("functionalstorage:gold_upgrade", "玫瑰金升级")
	renameItem("functionalstorage:iron_downgrade", "生铁降级")
	
	renameItem("thermal:redstone_bucket", "不稳定红石桶")
	renameItem("thermal:laser_diode", "二极管")
	renameItem("thermal:chiller_ball_cast", "球形青铜质铸模")
	renameItem("thermal:chiller_ingot_cast", "锭青铜质铸模")
	renameItem("thermal:chiller_rod_cast", "杆青铜质铸模")
	renameItem("thermal_extra:chiller_plate_cast", "板青铜质铸模")

	renameItem("immersiveengineering:redstone_acid_bucket", "液态红石酸水冷剂桶")
	renameItem("immersiveengineering:mold_plate", "金属模具: 板材")
	renameItem("immersiveengineering:mold_gear", "金属模具: 齿轮")
	renameItem("immersiveengineering:mold_rod", "金属模具: 金属棒")
	renameItem("immersiveengineering:mold_bullet_casing", "金属模具: 弹壳")
	renameItem("immersiveengineering:mold_wire", "金属模具: 线缆")
	renameItem("immersiveengineering:mold_packing_4", "金属模具: 2x2压包")
	renameItem("immersiveengineering:mold_packing_9", "金属模具: 3x3压包")
	renameItem("immersiveengineering:mold_unpacking", "金属模具: 解包")
	renameItem("immersiveindustry:refractory_kiln_brick", "耐火砖")

	renameItem("naturescompass:naturescompass", "生物群系指南针")

	renameItem("vintageimprovements:andesite_wire", "安山合金线")
	renameItem("vintageimprovements:enderium_rod", "末影杆")
	renameItem("vintageimprovements:enderium_sheet", "末影板")
	renameItem("vintageimprovements:enderium_spring", "末影弹簧")
	renameItem("vintageimprovements:enderium_wire", "末影线")
	renameItem("vintageimprovements:small_enderium_spring", "末影小弹簧")
	renameItem("vintageimprovements:hepatizon_rod", "黑色科斯林青铜杆")
	renameItem("vintageimprovements:hepatizon_sheet", "黑色科斯林青铜板")
	renameItem("vintageimprovements:hepatizon_spring", "黑色科斯林青铜弹簧")
	renameItem("vintageimprovements:hepatizon_wire", "黑色科斯林青铜线")
	renameItem("vintageimprovements:small_hepatizon_spring", "黑色科斯林青铜小弹簧")
	renameItem("vintageimprovements:lumium_rod", "流明杆")
	renameItem("vintageimprovements:laser_item", "激光发射器")

	/**
	 * 
	 * @param {Internal.ItemStack_} item 
	 * @param {string} name 
	 */
	function renameItem(item, name) {
		event.renameItem(item, name)
	}
})