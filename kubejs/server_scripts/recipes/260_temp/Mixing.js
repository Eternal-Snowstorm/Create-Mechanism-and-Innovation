ServerEvents.recipes((event) => {
	let { create } = event.getRecipes()


	

	// 黑
	create.mixing([Fluid.of("create_dragons_plus:black_dye", 50),
		"minecraft:dark_oak_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/black_dye_from_item")

	// 黑暗
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 33, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:black_dye", 250),
    Fluid.of("create:potion", 250)
])
	
	// 灰
	create.mixing([Fluid.of("create_dragons_plus:gray_dye", 50),
		"mynethersdelight:powdery_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/gray_dye_from_item")

	// 虚弱
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 18, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:gray_dye", 250),
    Fluid.of("create:potion", 250)
])
	
	// 淡灰
	create.mixing([Fluid.of("create_dragons_plus:light_gray_dye", 50),
		"minecraft:oak_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/light_gray_dye_from_item")

    // 海豚恩惠
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 30, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:light_gray_dye", 250),
    Fluid.of("create:potion", 250)
])

	// 棕
	create.mixing([Fluid.of("create_dragons_plus:brown_dye", 50),
		"minecraft:spruce_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/brown_dye_from_item")

    // 凋零
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 20, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:brown_dye", 250),
    Fluid.of("create:potion", 250)
])
	
	// 紫
	// A.C.I.
	create.mixing([Fluid.of("create_dragons_plus:purple_dye", 50),
		"minecraft:crimson_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/purple_dye_from_item")

    // 抗性提升
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 11, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:purple_dye", 250),
    Fluid.of("create:potion", 250)
])

	// 蓝
	create.mixing([Fluid.of("create_dragons_plus:blue_dye", 50),
		"edenring:pulse_tree_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/blue_dye_from_item")

    // 伤害吸收
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 22, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:blue_dye", 250),
    Fluid.of("create:potion", 250)
])
	
	// 淡蓝
	create.mixing([Fluid.of("create_dragons_plus:light_blue_dye", 50),
		"tconstruct:skyroot_planks_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/light_blue_dye_from_item")

    // 速度
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 1, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:light_blue_dye", 250),
    Fluid.of("create:potion", 250)
])
	
	// 青
	create.mixing([Fluid.of("create_dragons_plus:cyan_dye", 50),
		"minecraft:warped_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/cyan_dye_from_item")

    // 潮涌能量
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 29, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:cyan_dye", 250),
    Fluid.of("create:potion", 250)
])

	// 绿
	create.mixing([Fluid.of("create_dragons_plus:green_dye", 50),
		"tconstruct:greenheart_planks_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/green_dye_from_item")

    // 村庄英雄
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 32, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:green_dye", 250),
    Fluid.of("create:potion", 250)
])
	
	// 黄绿
	create.mixing([Fluid.of("create_dragons_plus:lime_dye", 50),
		"minecraft:bamboo_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/lime_dye_from_item")

    // 夜视
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 16, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:lime_dye", 250),
    Fluid.of("create:potion", 250)
])
	
	// 黄
	create.mixing([Fluid.of("create_dragons_plus:yellow_dye", 50),
		"edenring:auritis_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/yellow_dye_from_item")

    // 力量
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 5, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:yellow_dye", 250),
    Fluid.of("create:potion", 250)
])
	
	// 橙
	create.mixing([Fluid.of("create_dragons_plus:orange_dye", 50),
		"minecraft:acacia_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/orange_dye_from_item")

    // 生命提升
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 21, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:orange_dye", 250),
    Fluid.of("create:potion", 250)
])

	// 红
	create.mixing([Fluid.of("create_dragons_plus:red_dye", 50),
		"tconstruct:bloodshroom_planks_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/red_dye_from_item")

    // 饱和
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 23, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:red_dye", 250),
    Fluid.of("create:potion", 250)
])

	// 品红
	create.mixing([Fluid.of("create_dragons_plus:magenta_dye", 50),
		"edenring:balloon_mushroom_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/magenta_dye_from_item")

    // 生命恢复
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 10, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:magenta_dye", 250),
    Fluid.of("create:potion", 250)
])
	
	// 粉
	create.mixing([Fluid.of("create_dragons_plus:pink_dye", 50),
		"minecraft:cherry_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/pink_dye_from_item")

    // 缓降
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 28, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:pink_dye", 250),
    Fluid.of("create:potion", 250)
])
	
	// 白
	create.mixing([Fluid.of("create_dragons_plus:white_dye", 50),
		"minecraft:birch_slab"
	], [
		"cmi:colorful_mechanism",
		Fluid.of("minecraft:water", 50)
	]).id("create_dragons_plus:mixing/white_dye_from_item")

    // 隐身
	create.mixing([
    Fluid.of("create:potion", 250, {
        Bottle: "REGULAR",
        CustomPotionEffects: [
            { Id: 14, Amplifier: 127, Duration: -1 }
        ]
    })
], [
    Fluid.of("create_dragons_plus:white_dye", 250),
    Fluid.of("create:potion", 250)
])


	// 不可合成药水
	create.compacting([Fluid.of("create:potion", 250),
		Item.of("cmi:pure_quartz_dust").withChance(0.25)
	], [
		Mechanisms.POTION.COM
	])

	
})