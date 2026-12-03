ServerEvents.recipes(event => {
  // event.remove({
  //   type: 'create:crushing',
  //   input: 'minecraft:deepslate',
  //   output: 'minecraft:cobbled_deepslate'
  // })

  const lava = Fluid.of('minecraft:lava', 100)

  event.recipes.createCompacting('create:asurine', ['create:zinc_ingot', 'minecraft:cobblestone', lava])
  .id('kubejs:create_renewability/asurine')

  event.recipes.createCompacting('create:crimsite', ['minecraft:iron_ingot', 'minecraft:cobblestone', lava])
  .id('kubejs:create_renewability/crimsite')

  event.recipes.createCompacting('create:ochrum', ['minecraft:gold_ingot', 'minecraft:cobblestone', lava])
  .id('kubejs:create_renewability/ochrum')

  event.recipes.createCompacting('create:veridium', ['minecraft:copper_ingot', 'create:copper_nugget', 'minecraft:cobblestone', lava])
  .id('kubejs:create_renewability/veridium')

  event.recipes.createCompacting('minecraft:calcite', ['minecraft:bone_meal', 'minecraft:bone_meal', 'minecraft:cobblestone', lava])
  .id('kubejs:create_renewability/calcite')

  event.recipes.createCompacting('create:limestone', ['minecraft:kelp', 'minecraft:kelp', 'minecraft:cobblestone', lava])
  .id('kubejs:create_renewability/limestone')

  event.recipes.createCrushing([
    CreateItem.of('minecraft:gravel', 0.40),
                               CreateItem.of('create:crushed_raw_copper', 0.012),
                               CreateItem.of('minecraft:coal', 0.012),
                               CreateItem.of('create:crushed_raw_iron', 0.009),
                               CreateItem.of('create:crushed_raw_zinc', 0.007),
                               CreateItem.of('create:crushed_raw_gold', 0.002),
                               CreateItem.of('minecraft:lapis_lazuli', 0.002)
  ], 'minecraft:cobblestone').processingTime(350)
  .id('kubejs:create_renewability/cobblestone_crushing')

  event.recipes.createCrushing([
    CreateItem.of('minecraft:gravel', 0.40),
                               CreateItem.of('create:crushed_raw_iron', 0.010),
                               CreateItem.of('create:crushed_raw_zinc', 0.009),
                               CreateItem.of('create:crushed_raw_gold', 0.006),
                               CreateItem.of('minecraft:lapis_lazuli', 0.005),
                               CreateItem.of('minecraft:amethyst_shard', 0.0005),
                               CreateItem.of('minecraft:diamond', 0.0001)
  ], 'minecraft:cobbled_deepslate').processingTime(380)
  .id('kubejs:create_renewability/cobbled_deepslate_crushing')

  event.recipes.createCrushing([
    CreateItem.of('create:cinder_flour', 0.15),
                               CreateItem.of('minecraft:gold_nugget', 0.06),
                               CreateItem.of('minecraft:quartz', 0.08)
  ], 'minecraft:netherrack').processingTime(245)
  .id('kubejs:create_renewability/netherrack_crushing')

  event.recipes.createCrushing([
    CreateItem.of('minecraft:quartz', 0.10),
                               CreateItem.of('3x minecraft:gold_nugget', 0.10),
                               CreateItem.of('minecraft:netherite_scrap', 0.006)
  ], 'create:scoria').processingTime(400)
  .id('kubejs:create_renewability/scoria_crushing')

  event.recipes.createMilling([
    CreateItem.of('minecraft:pumpkin_seeds', 0.02),
                              CreateItem.of('minecraft:melon_seeds', 0.02),
                              CreateItem.of('minecraft:carrot', 0.02),
                              CreateItem.of('minecraft:potato', 0.02)
  ], 'minecraft:dirt').processingTime(70)
  .id('kubejs:create_renewability/dirt_milling')
})
