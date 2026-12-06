ServerEvents.recipes(event => {
    event.custom({
        "type": "cmi:space_elevator_construction",
        "dimension": "minecraft:overworld",
        "ingredients": [
            {
                "item": "cmi:aeronautic_mechanism",
                "count": 16
            },
            {
                "item": "cmi:tier_1_rocket_body",
                "count": 16
            },
            {
                "item": "ad_astra:steel_engine",
                "count": 4
            },
            {
                "tag": "create:seats",
                "count": 1
            },
            {
                "item": "thermal_extra:polyolefin_sheet",
                "count": 32
            },
            {
                "item": "ad_astra:etrionic_capacitor",
                "count": 4
            },
            {
                "item": "mekanism:dynamic_tank",
                "count": 16
            },
            {
                "item": "create:item_vault",
                "count": 16
            }
        ],
        "fluid_ingredients": [
            {
                "fluid": "cmi:structural_plastic",
                "amount": 16000
            },
            {
                "fluid": "minecraft:water",
                "amount": 16000
            }
        ]
    }).id("cmi:space_elevator_construction/overworld")


    event.custom({
        "type": "cmi:space_elevator_base",
        "dimension": "ad_astra:earth_orbit",
        "ingredients": [
            {
                "item": "cmi:carbon_nanotube",
                "count": 64
            },
            {
                "tag": "forge:plates/aluminum",
                "count": 32
            },
            {
                "tag": "forge:plates/polyolefin",
                "count": 32
            },
            {
                "item": "cmi:aeronautic_mechanism",
                "count": 16
            },
            {
                "item": "mekanism:steel_casing",
                "count": 16
            }
        ]
    }).id("cmi:space_elevator_base/earth_orbit_base")
}
)