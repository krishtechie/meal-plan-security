// ================= FOOD DATABASE =================
// [id, name, portion, kcal, protein, carbs, fat, type] type: v veg, e egg, n non-veg, t treat(veg), tn treat non-veg, te treat egg
const CATS = {
  type:'✎ Type it', all:'All foods', custom:'Custom / what we ate', mine:'My foods', bf:'Breakfast', carb:'Rice, roti, millets', prot:'Protein', veg:'Vegetables', side:'Dal, rasam, sides', treat:'Treat meals', snack:'Snacks', sweet:'Sweets', fruit:'Fruit', drink:'Drinks & tablets', gym:'Gym'
};
const RAW = {
bf:[
['b_smapple','Smoothie: apple, banana, 1 tbsp nut butter, 200 ml 3% milk','400 ml',330,12,46,12,'v'],
['b_smberry','Smoothie: banana, berries, 1 tbsp peanut butter, 200 ml 3% milk','400 ml',320,12,42,12,'v'],
['b_idli2','Idli with sambar','2 idli + 150 g sambar',220,8,40,2,'v'],
['b_idli3','Idli with chutney','3 idli',260,7,48,4,'v'],
['b_dosa1','Plain dosa with chutney (1 tsp oil)','1 dosa',200,5,30,7,'v'],
['b_dosa2','Plain dosa with chutney','2 dosa',400,10,60,14,'v'],
['b_mdosa','Masala dosa','1 dosa',320,7,50,10,'v'],
['b_pesarattu','Pesarattu with ginger chutney','2 pesarattu',260,12,36,7,'v'],
['b_upma','Rava upma with veg','40 g rava dry',180,4,32,4,'v'],
['b_mupma','Millet upma (foxtail rava)','40 g dry',150,4,30,2,'v'],
['b_poha','Poha with peanuts','40 g dry',200,5,32,6,'v'],
['b_chilla','Moong dal chilla with curd','2 + 100 g curd',300,17,36,8,'v'],
['b_ragi','Ragi java (ragi malt) with 3% milk','30 g + 200 ml',240,10,36,8,'v'],
['b_oats','Oats cooked in water','40 g dry',150,5,27,3,'v'],
['b_oatsmilk','Oats with 3% milk','40 g + 200 ml',260,12,38,9,'v'],
['b_oatsnuts','Oats with nuts and 3% milk','40 g + 20 g nuts + 200 ml',380,16,42,19,'v'],
['b_oatswhey','Oats with whey and berries','40 g + 30 g whey + 100 g berries',320,30,45,5,'v'],
['b_ovn','Overnight oats with Greek yogurt and berries','40 g + 100 g + 50 g',330,20,48,5,'v'],
['b_granola','Granola with 3% milk','50 g + 200 ml',350,12,50,13,'v'],
['b_granolasmall','Granola with 3% milk, small','30 g + 150 ml',215,7,30,8,'v'],
['b_granolanuts','Granola 30 g + nuts 15 g + 3% milk 200 ml','1 serving',320,13,35,16,'v'],
['b_granolaberries','Granola 40 g + frozen berries 100 g + 3% milk 200 ml','1 serving',350,12,50,11,'v'],
['b_nutsberriesyog','Greek yogurt 170 g + nuts 20 g + berries 50 g','1 serving',255,21,13,10,'v'],
['b_granolagy','Granola with Greek yogurt and berries','40 g + 170 g + 50 g',330,24,42,8,'v'],
['b_eggs32','Free-range eggs, boiled: 3 whole + 2 whites','3 whole eggs + 2 whites (about 200 g)',250,26,2,15,'e'],
['b_eggs22','Free-range eggs, boiled: 2 whole + 2 whites','2 whole eggs + 2 whites (about 150 g)',210,19,1,10,'e'],
['b_eggs2','Free-range eggs, boiled: 2 whole','2 eggs (100 g)',140,12,1,10,'e'],
['b_omelette','Free-range veg omelette: 2 whole + 3 whites','2 whole eggs + 3 whites, 100 g veg',220,24,4,11,'e'],
['b_whites','Egg whites 5 + 1 whole, scrambled','5 whites + 1 whole egg',160,24,1,5,'e'],
['b_bhurji','Egg bhurji: 2 whole + 2 whites','2 whole eggs + 2 whites',200,19,3,11,'e'],
['b_pbhurji','Paneer bhurji (low-fat paneer)','100 g',260,18,6,18,'v'],
['b_toastpb','Whole wheat toast with peanut butter','2 slices + 1 tbsp',250,11,30,10,'v'],
['b_toasteggs','Whole wheat toast with 2 boiled eggs','2 slices',300,20,30,12,'e'],
['b_toastavo','Avocado toast','2 slices + half avocado',280,9,32,14,'v'],
['b_toast','Whole wheat toast, plain','2 slices',160,8,28,2,'v'],
['b_toastcheese','Whole wheat toast with cheese slice','2 slices + 20 g',240,13,28,9,'v'],
['b_ppancake','Protein pancakes (oats, 1 egg, 3 whites, half banana)','3 pancakes',350,28,42,7,'e'],
['b_pancake','Regular pancakes with maple syrup','2 medium + 1 tbsp',380,8,60,10,'t'],
['b_puri','Puri with aloo kurma','2 puri + 100 g',420,7,50,20,'t'],
['b_rotibhurji','Roti with egg bhurji (2 whole + 2 whites)','2 roti',400,27,44,12,'e'],
['b_rotipaneer','Roti with paneer bhurji','2 roti + 80 g',390,22,44,14,'v'],
['b_gyberries','Greek yogurt with berries','200 g + 100 g',180,21,15,1,'v'],
['b_wheymilk','Whey with 3% milk and banana','30 g + 200 ml + 1',340,32,40,8,'v'],
['b_smoothie','Green smoothie: whey, spinach, half banana, 3% milk','30 g whey, 50 g spinach, half banana, 200 ml milk',280,30,22,8,'v'],
['b_sprouts','Sprouts chaat','150 g',150,10,24,2,'v'],
['b_berries','Berries (blueberry, strawberry)','100 g',50,1,12,0,'v'],
['b_nuts','Almonds and walnuts','20 g',120,4,4,10,'v'],
['b_idlieggs','2 idli + 2 free-range eggs (boiled)','2 idli + 2 eggs',260,16,25,10,'e'],
['b_dosaeggs','1 dosa + 2 free-range eggs','1 dosa + 2 eggs',340,17,31,17,'e'],
['b_pohaeggs','Poha + 2 free-range eggs','40 g dry + 2 eggs',340,17,33,16,'e'],
['b_upmaeggs','Upma + 2 free-range eggs','40 g rava + 2 eggs',320,16,33,14,'e'],
['b_idliwhey','2 idli + sambar + whey shake','2 idli + 150 g sambar + 30 g whey',340,32,43,3,'v'],
['b_dosawhey','1 dosa + whey shake','1 dosa + 30 g whey',320,29,33,8,'v'],
['b_pesarattuwhey','Pesarattu 2 + whey shake','2 small + 30 g whey',380,36,39,8,'v'],
['b_pohawhey','Poha + whey shake','40 g dry + 30 g whey',320,29,35,7,'v'],
['b_upmacurd','Upma + curd','40 g rava + 150 g curd',270,10,39,7,'v'],
['b_breadmaple','Whole wheat bread with maple syrup','2 slices + 1 tbsp',215,8,44,2,'t'],
['b_breadmapleeggs','Bread with maple syrup + 2 free-range eggs','2 slices + 1 tbsp + 2 eggs',355,20,45,12,'te'],
['b_bananagy','Banana + Greek yogurt 170 g + nuts 15 g','1 serving',300,20,37,10,'v'],
['b_fruitbowl','Fruit bowl: banana, apple, papaya + nuts 15 g','300 g fruit + 15 g nuts',330,5,65,8,'v'],
['b_fruitwhey','Fruit bowl 200 g + whey shake','200 g fruit + 30 g whey',240,26,35,2,'v'],
['b_oatsmilkchia','Oats in 3% milk with chia and frozen berries','40 g + 200 ml + 10 g chia + 50 g berries',345,15,46,12,'v'],
['b_oatsmilksmall','Oats in 3% milk, small','30 g + 150 ml',200,9,29,7,'v'],
['b_oatswheychia','Oats + whey + chia + frozen berries','40 g + 30 g + 10 g + 100 g',370,32,50,9,'v'],
['b_eggs2bread','2 free-range eggs + 1 slice whole wheat bread','2 eggs + 1 slice (35 g)',220,16,15,11,'e'],
['b_eggs2bread2','2 free-range eggs + 2 slices whole wheat bread','2 eggs + 2 slices (70 g)',300,20,29,12,'e'],
['b_eggs2oats','2 free-range eggs + oats in 3% milk','2 eggs + 40 g oats + 200 ml milk',400,24,39,17,'e'],
['b_chiapudding','Chia pudding: chia, 3% milk, frozen berries (overnight)','20 g + 150 ml + 100 g',230,8,24,13,'v'],
['b_pboats','Oats with 1 tbsp peanut butter and half banana (3 min, microwave)','40 g oats',320,12,45,12,'v'],
['b_dahioats','Dahi oats: oats soaked in curd, cucumber, jeera (overnight)','40 g + 150 g curd',250,13,34,6,'v'],
['b_besan','Besan chilla with curd (5 min)','2 + 100 g curd',280,15,32,9,'v'],
['b_curdrice','Curd rice, small, with pomegranate','150 g',230,8,36,5,'v'],
['b_wheyoatsbanana','Oats + whey + half banana shake (2 min, blender)','40 g + 30 g',330,30,48,4,'v'],
],
carb:[
['t_sambarrice_h','Sambar rice, home style: ghee, mixed veg, potato, cashews','350 g',460,13,66,15,'v'],
['c_rice150','Rice, cooked (sona masoori / basmati)','150 g',195,4,43,0,'v'],
['c_rice100','Rice, cooked, small','100 g',130,3,29,0,'v'],
['c_brown','Brown rice, cooked','150 g',165,4,35,1,'v'],
['c_handpound','Hand-pounded rice (dampudu biyyam), cooked','150 g',190,4,40,1,'v'],
['c_uggani','Uggani (puffed rice upma)','150 g',220,5,38,6,'v'],
['c_sweetpotair','Sweet potato cubes, air fryer, 1 tsp oil','150 g',180,2,34,4,'v'],
['c_roti2','Roti / phulka, no ghee','2 roti',140,5,28,1,'v'],
['c_roti1','Roti / phulka, no ghee','1 roti',70,3,14,0,'v'],
['c_rotighee','Roti with 1 tsp ghee each','2 roti',220,5,28,9,'v'],
['c_mroti2','Millet roti (jowar / ragi)','2 roti',170,5,34,1,'v'],
['c_mroti1','Millet roti (jowar / ragi)','1 roti',85,3,17,0,'v'],
['c_millet150','Foxtail or little millet (korralu / samalu), cooked','150 g',170,5,34,1,'v'],
['c_millet100','Foxtail or little millet, cooked, small','100 g',115,3,23,1,'v'],
['c_quinoa150','Quinoa, cooked','150 g',180,6,32,3,'v'],
['c_quinoa100','Quinoa, cooked, small','100 g',120,4,21,2,'v'],
['c_wwpasta','Whole wheat pasta, cooked, plain','150 g',190,8,37,1,'v'],
['c_pasta','Regular pasta, cooked, plain','150 g',200,7,40,1,'v'],
['c_potato','Potato, boiled','150 g',130,3,30,0,'v'],
['c_sweetpot','Sweet potato, boiled','150 g',130,2,30,0,'v'],
['c_bread','Whole wheat bread','2 slices',160,8,28,2,'v'],
['c_puri2','Puri','2 puri',300,5,32,17,'t'],
['c_pulihora','Pulihora (tamarind rice)','150 g',280,5,45,9,'v'],
['c_bagararice','Bagara rice (Hyderabadi spiced rice)','200 g',330,6,56,9,'v'],
['c_noodles','Noodles with veg, 1 tsp oil','150 g cooked',280,8,45,8,'v'],
['c_orgpasta','Organic pasta, cooked, plain','150 g',200,7,40,1,'v'],
['c_upma','Upma, dry rava weight','40 g',180,4,32,4,'v'],
['c_poha','Poha, dry weight','40 g',200,5,32,6,'v'],
['c_idli2','Idli','2 idli',120,4,24,0,'v'],
['c_dosa1','Plain dosa','1 dosa',200,5,30,7,'v'],
['c_none','No carb this meal (extra veg instead)','0 g, add 100 g more veg',0,0,0,0,'v'],
],
prot:[
['p_chk150','Chicken breast curry','150 g',250,40,4,8,'n'],
['p_chk120','Chicken breast curry, small','120 g',200,32,3,6,'n'],
['p_chkthigh','Chicken thigh curry','150 g',300,33,4,17,'n'],
['p_tandoori','Tandoori / grilled chicken','150 g',240,42,2,7,'n'],
['p_fish150','Fish curry (tilapia, basa, rohu, salmon)','150 g',220,35,4,7,'n'],
['p_fish120','Fish curry, small','120 g',175,28,3,6,'n'],
['p_fishgrill','Grilled or pan fish, 1 tsp oil','150 g',200,36,0,6,'n'],
['p_prawn150','Prawns (royyalu) curry or fry','150 g',180,32,3,5,'n'],
['p_prawn120','Prawns, small','120 g',145,26,2,4,'n'],
['p_mutton','Mutton (goat) curry, lean','120 g',260,30,3,15,'n'],
['p_eggc3','Egg curry','3 eggs',260,20,5,18,'e'],
['p_eggc2','Egg curry','2 eggs',180,13,4,12,'e'],
['p_eggbhurji','Egg bhurji: 2 whole + 3 whites','2 whole eggs + 3 whites',220,24,3,11,'e'],
['p_paneer100','Paneer curry (low-fat paneer)','100 g',260,18,6,18,'v'],
['p_paneer80','Paneer curry, small','80 g',210,14,5,14,'v'],
['p_ptikka','Paneer tikka, grilled','100 g',240,20,5,16,'v'],
['p_tofu','Tofu curry or stir-fry','150 g',180,24,5,9,'v'],
['p_paneerair','Paneer cubes, marinated, air fryer (tikka style)','100 g',250,19,6,17,'v'],
['p_chkbreastair','Chicken breast, air fryer, spiced','150 g',250,46,0,6,'n'],
['p_soyasalad','Soya chunks salad (chunks, onion, tomato, cucumber, lemon)','50 g dry + veg',230,27,20,5,'v'],
['p_pesarapalak','Pesarapappu palakura (moong dal with spinach)','200 g',190,11,26,4,'v'],
['p_soya','Soya chunks curry','50 g dry',170,26,16,0,'v'],
['p_chana200','Chana / rajma curry','200 g',250,12,40,4,'v'],
['p_chana100','Chana / rajma curry, small','100 g',125,6,20,2,'v'],
['p_pappu','Pappu (thick dal: toor / moong / masoor)','200 g',230,14,32,5,'v'],
['p_gy170','Greek yogurt, plain','170 g',110,17,6,0,'v'],
['p_curd200','Curd, low-fat','200 g',120,8,10,4,'v'],
['p_cottage','Cottage cheese, low-fat','150 g',130,17,5,4,'v'],
['p_cheese','Cheddar / mozzarella cheese','30 g',120,7,1,10,'v'],
['p_freshmozz','Fresh mozzarella (bocconcini)','100 g',250,18,3,19,'v'],
['p_mozzsalad','Caprese bowl: 80 g fresh mozzarella, tomato, basil, 1 tsp olive oil','80 g mozzarella + 150 g tomato',245,14,5,19,'v'],
['p_mozzveg','Mozzarella melted over roasted veg','50 g + 150 g veg',230,14,12,14,'v'],
['p_whey','Whey protein in water','30 g',120,24,3,1,'v'],
['p_mushpan','Mushroom and paneer curry','150 g + 50 g',230,13,8,16,'v'],
['p_basa','Basa fillet, baked or pan, 1 tsp oil (frozen, cheap)','150 g',180,30,0,6,'n'],
['p_chklegs','Chicken drumsticks or legs, skinless, curry','150 g',260,36,0,12,'n'],
['p_sardines','Canned sardines','106 g',190,22,0,11,'n'],
['p_whites','Egg whites from carton, scrambled','200 ml (6 whites)',100,22,2,0,'e'],
['p_skyr','Skyr, plain','170 g',110,19,7,0,'v'],
['p_milk300','3% organic milk','300 ml',170,10,15,9,'v'],
['p_chanasalad','Chickpea salad: chana, onion, tomato, lemon','200 g',260,12,38,6,'v'],
['p_tofusalad','Tofu salad: pan tofu, veg, soy-lemon dressing','150 g tofu',220,24,10,12,'v'],
['p_paneersalad','Paneer salad: grilled paneer, cucumber, capsicum','80 g paneer',240,14,8,16,'v'],
['p_sproutsalad','Sprouted moong salad','200 g',200,14,34,1,'v'],
['p_peanutchaat','Boiled peanut chaat','100 g',230,12,12,15,'v'],
['p_dalchana','Chana dal or moong dal, thick, extra portion','150 g',170,10,24,4,'v'],
['p_edamame','Edamame, steamed (frozen bag, 5 min)','150 g',190,17,14,8,'v'],
['p_tofuscramble','Tofu scramble with onion, tomato, turmeric (5 min)','150 g',200,20,6,12,'v'],
['p_chanachaat','Chana chaat from canned chickpeas, onion, lemon (5 min)','150 g',200,10,30,4,'v'],
['p_kalechana','Sweet Kale mix + 150 g chickpeas + lemon','100 g kale mix + 150 g chickpeas',250,12,40,5,'v'],
['p_kalepaneer','Sweet Kale mix + 80 g grilled paneer','100 g kale mix + 80 g paneer',310,17,14,20,'v'],
['p_kaleegg','Sweet Kale mix + 2 free-range eggs','100 g kale mix + 2 eggs',200,15,10,11,'e'],
['p_kaletofu','Sweet Kale mix + 150 g pan tofu','100 g kale mix + 150 g tofu',280,27,14,15,'v'],
['p_gybowl','Greek yogurt bowl: 200 g + berries + 10 g seeds','200 g yogurt + 100 g berries + 10 g seeds',230,22,18,7,'v'],
['p_skyrnuts','Skyr 170 g + 15 g walnuts','170 g skyr + 15 g walnuts',210,21,8,10,'v'],
['p_khichdi','Millet moong khichdi, complete meal (Instant Pot, 15 min)','300 g',320,13,50,6,'v'],
['p_soyakeema','Soya keema with peas (20 min)','50 g dry + 50 g peas',220,28,20,3,'v'],
['p_palakpaneer','Palak paneer from frozen spinach (15 min)','150 g + 80 g paneer',290,17,10,20,'v'],
['p_cabbagepappu','Cabbage pesarapappu (cabbage + moong dal)','200 g',180,10,22,5,'v'],
['p_dalfrozenveg','Dal with a cup of frozen mixed veg stirred in','250 g',260,15,36,5,'v'],
['p_shrimpstirfry','Frozen shrimp stir-fry with capsicum, 1 tsp oil (10 min)','150 g + veg',220,33,8,6,'n'],
['p_eggfrozenveg','Egg bhurji with frozen veg: 2 whole + 2 whites (8 min)','2 whole + 2 whites + 100 g veg',240,21,8,12,'e'],
['p_chkairfry','Chicken drumsticks, air fryer, skinless (25 min, hands-off)','150 g',260,36,0,12,'n'],
['p_rajmacan','Rajma from a can, quick masala (10 min)','200 g',250,13,40,3,'v'],
['p_chkfry','Chicken fry (kodi vepudu)','150 g',290,36,4,14,'n'],
['p_chk65','Chicken 65 / chilli chicken (fried)','150 g',380,30,14,22,'n'],
['p_chkkurma','Chicken kurma','150 g',300,32,6,16,'n'],
['p_chkpepper','Pepper chicken','150 g',260,38,4,10,'n'],
['p_muttonfry','Mutton fry','120 g',300,28,3,19,'n'],
['p_eggpulusu','Egg pulusu','2 eggs',220,13,10,14,'e'],
['p_paneerbm','Paneer butter masala','150 g',380,16,12,30,'v'],
['p_palakpaneer2','Palak paneer','150 g',260,14,9,19,'v'],
['p_paneerfry','Paneer fry (tawa)','100 g',280,18,5,21,'v'],
['p_tofupepper','Tofu pepper fry','150 g',200,22,6,11,'v'],
['p_soyafry','Soya chunks fry (meal maker vepudu)','50 g dry',200,26,17,5,'v'],
['p_mushroom_masala','Mushroom masala','150 g',130,5,9,8,'v'],
['p_senagalu','Guggillu / boiled chana (senagalu) with onion','150 g',200,10,32,3,'v'],
['p_pesaralu','Boiled green moong (pesalu) sundal','150 g',180,12,30,1,'v'],
['p_chkveg','Chicken and veg curry, one pot (150 g chicken + 150 g veg)','300 g',350,43,14,15,'n'],
['p_chkveg120','Chicken and veg curry, one pot, small (120 g + 150 g veg)','270 g',300,35,12,12,'n'],
['p_fishveg','Fish and veg curry, one pot (150 g fish + 150 g veg)','300 g',300,38,12,12,'n'],
['p_fishveg120','Fish and veg curry, one pot, small (120 g + 150 g veg)','270 g',260,31,11,10,'n'],
['p_prawnveg','Prawns and veg stir-fry, one pan (150 g + 150 g veg)','300 g',270,35,12,10,'n'],
['p_eggveg','Egg curry with veg, one pot (3 eggs + 150 g veg)','3 eggs + 150 g veg (about 300 g)',360,23,15,23,'e'],
['p_soyaveg','Soya chunks and veg curry, one pot (50 g dry + 150 g veg)','300 g',260,29,26,7,'v'],
['p_tofuveg','Tofu and veg stir-fry, one pan (150 g + 150 g veg)','300 g',270,27,15,14,'v'],
['p_paneerveg','Paneer and veg curry, one pot (100 g + 150 g veg)','300 g',350,21,16,22,'v'],
['p_dalveg','Dal with veg, one pot (200 g dal + 150 g veg)','350 g',320,17,40,8,'v'],
['p_mushpaneer','Mushroom and paneer curry, one pot (150 g + 100 g)','250 g',350,23,10,24,'v'],
['p_chkmush','Chicken and mushroom curry, one pot (150 g + 100 g)','250 g',310,42,6,13,'n'],
['p_falafel','Costco falafel, ready to eat (low protein, treat it as a carb)','4 falafel (100 g)',280,8,30,14,'v'],
['p_falafelkale','Falafel 3 pcs + Sweet Kale mix + 100 g Greek yogurt dip','3 falafel + 100 g kale mix + 100 g yogurt',350,19,30,13,'v'],
['p_chkkale','Grilled chicken 120 g on Sweet Kale mix, lemon','120 g chicken + 100 g kale mix',260,36,10,8,'n'],
['p_paneerkale','Grilled paneer 80 g on Sweet Kale mix, 1 tsp olive oil','80 g paneer + 100 g kale mix',290,15,10,22,'v'],
['p_tofukale','Pan tofu 150 g on Sweet Kale mix','150 g tofu + 100 g kale mix',240,25,10,13,'v'],
['p_cheesemix','Triple mix shredded cheese','30 g',110,7,1,9,'v'],
],
veg:[
['v_bhendi','Bhendi (okra) fry, 1 tsp oil','150 g',110,3,10,7,'v'],
['v_dondakaya','Dondakaya (ivy gourd) fry','150 g',110,3,10,7,'v'],
['v_chikkudu','Chikkudukaya (broad beans) curry','150 g',120,5,14,5,'v'],
['v_sorakaya','Sorakaya (bottle gourd) curry','150 g',70,2,8,4,'v'],
['v_beerakaya','Beerakaya (ridge gourd) curry','150 g',70,2,8,4,'v'],
['v_palak','Palak (spinach) curry','150 g',80,4,6,5,'v'],
['v_palakdal','Palak pappu (spinach dal)','200 g',200,12,26,5,'v'],
['v_carrot','Carrot poriyal / curry','150 g',90,2,14,4,'v'],
['v_tomato','Tomato curry / pachadi','100 g',80,2,8,5,'v'],
['v_aloo','Aloo (potato) curry','150 g',180,3,30,6,'v'],
['v_aloofry','Aloo fry','150 g',230,3,30,11,'v'],
['v_mushroom','Mushroom stir-fry / curry','150 g',90,5,6,5,'v'],
['v_capsicum','Bell pepper (capsicum) stir-fry','150 g',90,2,10,5,'v'],
['v_cabbage','Cabbage poriyal (cooked)','150 g',90,3,12,4,'v'],
['v_beans','Beans poriyal','150 g',90,3,12,4,'v'],
['v_gobi','Cauliflower (gobi) curry','150 g',100,3,10,6,'v'],
['v_broccoli','Broccoli, steamed','150 g',50,4,8,0,'v'],
['v_baingan','Baingan (vankaya) curry','150 g',110,2,10,7,'v'],
['v_mixed','Mixed veg curry','150 g',90,3,12,4,'v'],
['v_frozen','Frozen mixed veg, steamed','150 g',80,4,12,0,'v'],
['v_salad','Veggie salad (cucumber, onion, tomato, carrot)','150 g',35,1,7,0,'v'],
['v_bigsalad','Big veggie salad (lettuce, cucumber, capsicum, carrot, tomato)','250 g',60,2,12,0,'v'],
['v_gsalad','Green salad with 1 tsp olive oil','150 g',80,2,7,5,'v'],
['v_sweetkale','Sweet Kale salad kit with its dressing and toppings','150 g',180,4,14,12,'v'],
['v_sweetkaleplain','Sweet Kale mix, no dressing, lemon + 1 tsp olive oil','150 g',100,3,10,6,'v'],
['v_koshimbir','Cucumber peanut salad (koshimbir)','150 g',110,4,8,7,'v'],
['v_beetcarrot','Beet and carrot salad, lemon','150 g',70,2,14,1,'v'],
['v_spinachsalad','Baby spinach, tomato, 1 tsp olive oil','150 g',80,3,6,5,'v'],
['v_kachumber','Kachumber with lemon and chaat masala','200 g',50,2,10,0,'v'],
['v_dosakaya','Dosakaya (yellow cucumber) curry or pachadi','150 g',70,2,9,3,'v'],
['v_beetroot','Beetroot curry (poriyal)','150 g',90,2,14,3,'v'],
['v_methi','Methi (fenugreek leaves) curry','150 g',80,4,7,5,'v'],
['v_peas','Green peas, frozen, steamed','100 g',80,5,14,0,'v'],
['v_mushcap','Mushroom and capsicum stir-fry','150 g',90,4,8,5,'v'],
['v_beanscarrot','Beans and carrot poriyal','150 g',90,3,13,4,'v'],
['v_avocado','Avocado','half',120,1,6,11,'v'],
['v_kalemix','Salad pack mix (Sweet Kale or similar), no dressing','100 g',40,2,7,1,'v'],
['v_carrotfry','Carrot fry (carrot vepudu)','150 g',120,2,15,6,'v'],
['v_potatofry','Potato fry (bangaladumpa vepudu)','150 g',230,3,30,11,'v'],
['v_bhendifry','Bhendi fry (bendakaya vepudu)','150 g',130,3,10,9,'v'],
['v_dondafry','Dondakaya fry (ivy gourd vepudu)','150 g',130,3,10,9,'v'],
['v_cabbagefry','Cabbage fry with moong dal','150 g',120,5,13,5,'v'],
['v_beansfry','Beans fry (french beans vepudu)','150 g',110,3,12,6,'v'],
['v_beetrootfry','Beetroot fry','150 g',110,2,15,5,'v'],
['v_gobifry','Cauliflower fry (gobi vepudu)','150 g',140,4,10,9,'v'],
['v_vankayafry','Brinjal fry (vankaya vepudu)','150 g',140,2,10,10,'v'],
['v_palaktomato','Palak tomato curry (spinach and tomato)','150 g',90,4,9,4,'v'],
['v_gobitomato','Cauliflower tomato curry','150 g',100,4,10,5,'v'],
['v_capsicumfry','Capsicum fry','150 g',110,2,10,7,'v'],
['v_mushroomfry','Mushroom fry (pepper mushroom)','150 g',110,5,6,8,'v'],
['v_mixedfry','Mixed vegetable fry','150 g',120,3,13,6,'v'],
['v_sorakayacurry','Sorakaya curry with milk (anapakaya paalu kura)','150 g',110,4,10,6,'v'],
['v_beerakayacurry','Beerakaya curry (ridge gourd kura)','150 g',80,2,9,4,'v'],
['v_tomatopappu','Tomato pappu','200 g',210,12,28,5,'v'],
['v_sorakayapappu','Sorakaya pappu','200 g',200,12,27,5,'v'],
['v_dosakayapappu','Dosakaya pappu','200 g',200,12,27,5,'v'],
['v_gongura','Gongura pappu / pachadi','150 g',160,9,18,6,'v'],
['v_aloogobi','Aloo gobi','150 g',170,4,20,8,'v'],
['v_aloopalak','Aloo palak','150 g',150,4,18,7,'v'],
['v_alootomato','Aloo tomato curry','150 g',160,3,24,6,'v'],
['v_chanamasala','Chana masala','150 g',190,9,27,5,'v'],
['v_rajmamasala','Rajma masala','150 g',180,9,26,4,'v'],
['v_egg_fry','Egg fry / egg pepper fry','2 eggs',190,13,2,14,'e'],
['v_eggomelette_curry','Omelette curry','2 eggs',230,13,6,17,'e'],
],
side:[
['s_rasam','Rasam / charu','200 ml',40,1,7,1,'v'],
['s_sambar','Sambar','200 g',120,6,18,3,'v'],
['s_pappu','Pappu (dal)','150 g',170,10,24,4,'v'],
['s_curd100','Curd, low-fat','100 g',60,4,5,2,'v'],
['s_raita','Raita','100 g',70,4,6,3,'v'],
['s_buttermilk','Buttermilk (majjiga)','300 ml',60,3,6,2,'v'],
['s_pickle','Pickle (avakaya etc.)','1 tsp',15,0,1,1,'v'],
['s_papad','Papad, roasted','1 papad',40,2,6,0,'v'],
['s_ghee','Ghee','1 tsp',45,0,0,5,'v'],
['s_tomatopickle','Tomato pickle (tomato pachadi)','1 tsp (10 g)',20,0,2,1.5,'v'],
['s_cucumber','Cucumber, raw','150 g',25,1,5,0,'v'],
['s_peanutoil','Cold-pressed peanut oil (extra, beyond the 1 tsp in curries)','1 tsp',45,0,0,5,'v'],
['s_oliveoil','Olive oil, on salad','1 tsp',45,0,0,5,'v'],
['s_coconutoil','Coconut oil','1 tsp',45,0,0,5,'v'],
['s_chutney','Coconut / peanut chutney','2 tbsp',70,2,4,6,'v'],
['s_tomatochutney','Tomato chutney / pachadi','2 tbsp',40,1,5,2,'v'],
['s_avakaya','Avakaya (mango pickle)','1 tsp',20,0,1,2,'v'],
['s_podi','Kandi podi / karam podi with 1 tsp ghee','1 tbsp',90,3,6,6,'v'],
['s_majjigapulusu','Majjiga pulusu','200 ml',110,5,10,6,'v'],
['s_pulusu','Pulusu (tamarind gravy)','200 ml',90,2,16,2,'v'],
['s_dalrasam','Pappu charu','200 ml',80,4,12,2,'v'],
['s_curd150','Curd, low-fat','150 g',90,6,7,3,'v'],
],
treat:[
['t_thaliveg','Veg thali: rice, dal, 2 curries, curd, pickle, papad','1 serving',650,20,100,18,'v'],
['t_thalichk','Chicken thali: rice, chicken curry, dal, curry, curd, pickle','1 serving',760,38,95,22,'n'],
['t_chkbir','Chicken biryani','350 g',600,30,70,20,'tn'],
['t_mutbir','Mutton biryani','350 g',700,30,70,30,'tn'],
['t_eggbir','Egg biryani','350 g',580,22,70,22,'te'],
['t_vegbir','Veg biryani','350 g',500,10,80,15,'t'],
['t_vegbir200','Veg biryani, small','200 g',290,6,46,9,'t'],
['t_chkbir200','Chicken biryani, small','200 g',340,17,40,11,'tn'],
['t_eggfriedrice','Egg fried rice','300 g',480,16,70,14,'te'],
['t_vegfriedrice','Veg fried rice','300 g',420,9,72,11,'t'],
['t_vegnoodles','Veg noodles (hakka)','300 g',450,10,75,12,'t'],
['t_chkfriedrice','Chicken fried rice','300 g',520,25,70,15,'tn'],
['t_curdrice','Curd rice','300 g',380,12,60,9,'t'],
['t_lemonrice','Lemon rice','250 g',380,6,65,10,'t'],
['t_tomatorice','Tomato rice / tomato bath','250 g',380,6,65,10,'t'],
['t_sambarrice','Sambar rice','300 g',360,11,62,6,'t'],
['t_dosa2chutney','Dosa 2 with chutney and sambar','1 serving',480,12,72,16,'t'],
['t_idli4','Idli 4 with sambar and chutney','1 serving',380,12,70,5,'t'],
['t_upmafull','Upma, big plate','80 g rava',360,8,64,8,'t'],
['t_pongal','Ven pongal','250 g',420,12,60,14,'t'],
['t_chapati2curry','Chapati 2 with mixed veg curry','1 serving',360,10,52,12,'t'],
['t_parotta','Parotta with kurma','2 parotta',620,12,70,32,'t'],
['t_pulao','Veg pulao with raita','300 g',450,10,70,14,'t'],
['t_pastachk','Pasta with chicken, white sauce','300 g',600,30,60,25,'tn'],
['t_pastaarr','Pasta arrabbiata with veg','300 g',450,12,70,12,'t'],
['t_pastaalfredo','Organic pasta with Alfredo sauce','300 g',540,16,60,26,'t'],
['t_pastapan','Pasta with paneer or tofu, tomato sauce','300 g',520,22,65,18,'t'],
['t_pastaww','Whole wheat pasta with chicken and veg, olive oil','300 g',520,35,55,15,'tn'],
['t_pizza','Pizza, thin crust','2 slices',500,20,55,22,'t'],
['t_dosaghee','Ghee roast dosa','1 dosa',350,6,45,16,'t'],
['t_bajji','Mirchi bajji / punugulu','4 pieces',320,6,36,18,'t'],
['t_panbir','Paneer biryani','350 g',550,18,75,18,'t'],
['t_murukku','Murukku / mixture / chakli','30 g',150,3,18,8,'t'],
['t_samosa','Samosa','1 samosa',260,5,30,13,'t'],
['t_vada','Medu vada with chutney','2 vada',300,8,32,16,'t'],
['t_puripotato','Puri 2 + potato curry 100 g','2 puri + 100 g curry',420,7,50,20,'t'],
],
snack:[
['k_curdchana','Low-fat curd 200 g + roasted chana 30 g','200 g curd + 30 g chana',230,15,28,5,'v'],
['k_gy','Greek yogurt, plain','170 g',110,17,6,0,'v'],
['k_gyberries','Greek yogurt with berries','170 g + 50 g',135,17,12,0,'v'],
['k_whey','Whey protein in water','30 g',120,24,3,1,'v'],
['k_wheymilk','Whey with 3% milk','30 g + 200 ml',240,31,15,7,'v'],
['k_eggs2','Free-range eggs, boiled','2 eggs (100 g)',140,12,1,10,'e'],
['k_whites','Boiled egg whites','4 whites',70,14,1,0,'e'],
['k_chana','Roasted chana','50 g',180,10,30,3,'v'],
['k_peanuts','Peanuts, roasted, unsalted','30 g',170,8,5,14,'v'],
['k_almonds','Almonds','15 almonds (20 g)',120,4,4,10,'v'],
['k_nuts','Mixed nuts','25 g',150,5,5,13,'v'],
['k_bmchana','Buttermilk 300 ml + roasted chana 30 g','300 ml + 30 g chana',180,10,25,3,'v'],
['k_bar','Protein bar (20 g protein)','1 bar',200,20,22,7,'v'],
['k_paneer','Paneer cubes, low-fat','80 g',200,14,3,15,'v'],
['k_cottage','Cottage cheese','100 g',90,11,3,3,'v'],
['k_cheeseapple','Cheese 30 g + apple','30 g cheese + 1 apple',200,7,22,10,'v'],
['k_hummus','Hummus with carrot and cucumber sticks','50 g + 150 g',150,5,15,8,'v'],
['k_sprouts','Sprouts','100 g',100,7,16,1,'v'],
['k_makhana','Makhana, dry roasted (low protein)','30 g',100,3,20,0,'v'],
['k_chai','Masala chai, 3% milk, 1/2 tsp sugar','1 cup',75,3,8,4,'v'],
['k_choc','Dark chocolate 70%','2 squares (20 g)',110,2,9,8,'v'],
['k_fruitnuts','Fruit + 10 almonds','1 fruit + 10 almonds (12 g)',160,3,24,7,'v'],
['k_pbapple','Apple with 1 tbsp peanut butter','1 apple + 1 tbsp (16 g)',175,4,24,8,'v'],
['k_chanachaat','Roasted chana chaat with onion, tomato, lemon','50 g chana',200,10,34,3,'v'],
['k_bananamilk','Banana + 200 ml 3% milk','1 banana + 200 ml milk',215,8,37,6,'v'],
['k_curdcuc','Curd 150 g with cucumber and jeera','150 g curd + 100 g cucumber',100,6,9,3,'v'],
['k_cornchaat','Sweet corn chaat (frozen corn, 3 min)','150 g',150,5,30,2,'v'],
['k_nutsberries','Mixed nuts 20 g + frozen berries 100 g','20 g nuts + 100 g berries',170,5,16,10,'v'],
['k_gychia','Greek yogurt 170 g + chia 10 g + berries 50 g','170 g yogurt + 10 g chia + 50 g berries',200,20,18,6,'v'],
['k_cheesestick','Mozzarella cheese stick','1 stick (21 g)',70,6,1,5,'v'],
['k_cheesestick2','Mozzarella cheese sticks','2 sticks (42 g)',140,12,2,10,'v'],
['k_cheesefruit','Cheese stick + apple','1 stick (21 g) + 1 apple',150,6,22,5,'v'],
['k_freshmozz','Fresh mozzarella with tomato and basil (caprese)','60 g',150,11,2,11,'v'],
['k_none','Skip this snack','nothing',0,0,0,0,'v'],
],
fruit:[
['f_apple','Apple','1 medium',80,0,21,0,'v'],
['f_banana','Banana','1 medium',100,1,27,0,'v'],
['f_hbanana','Banana','half',50,0,13,0,'v'],
['f_orange','Orange','1 medium',60,1,15,0,'v'],
['f_guava','Guava','1 medium',70,3,14,1,'v'],
['f_papaya','Papaya','150 g',60,1,15,0,'v'],
['f_berries','Berries','100 g',50,1,12,0,'v'],
['f_pomeg','Pomegranate','100 g',80,2,19,1,'v'],
['f_grapes','Grapes','100 g',70,1,18,0,'v'],
['f_pear','Pear','1 medium',100,1,27,0,'v'],
['f_mango','Mango','100 g',60,1,15,0,'v'],
['f_melon','Watermelon / muskmelon','200 g',60,1,15,0,'v'],
['f_kiwi','Kiwi','2 kiwi',90,2,22,1,'v'],
['f_clementine','Clementine','1 clementine',35,1,9,0,'v'],
['f_clementine2','Clementines','2 clementines',70,1,18,0,'v'],
['f_honeydew','Honeydew melon','200 g',70,1,18,0,'v'],
['f_mixedberries','Mixed berries, frozen','100 g',50,1,12,0,'v'],
['f_none','Skip fruit','nothing',0,0,0,0,'v'],
],
drink:[
['eo_dd_med','Tim Hortons double double, medium','1 medium (14 oz)',230,2,29,11,'v'],
['eo_coffee1m1s','Coffee with 1 milk 1 sugar, medium','1 medium',80,1,13,2,'v'],
['eo_icedcappm','Tim Hortons Iced Capp, medium','1 medium',360,3,55,15,'v'],
['eo_frenchvanilla','Tim Hortons French Vanilla, medium','1 medium',260,4,45,7,'v'],
['eo_latte','Latte with 2% milk, medium','1 medium (16 oz)',190,12,18,7,'v'],
['d_water','Warm water','250 ml',0,0,0,0,'v'],
['d_limewater','Warm water 500 ml with a squeeze of lime','500 ml + half a lime',5,0,1,0,'v'],
['d_coffee','Black coffee or green tea, no sugar','250 ml',5,0,0,0,'v'],
['d_jeera','Jeera / ajwain water','200 ml',5,0,1,0,'v'],
['d_creatine','Creatine in water','5 g',5,0,0,0,'v'],
['d_tablet','Morning tablet with plain water first, lime water only after 45 to 60 min','1 tablet + 250 ml water',0,0,0,0,'v'],
['d_milk','3% organic milk','200 ml',115,7,10,6,'v'],
['d_milk6','6% milk','200 ml',170,7,10,12,'v'],
['d_curdbed','Curd, low-fat','100 g',60,4,5,2,'v'],
['d_gybed','Greek yogurt','100 g',65,10,4,0,'v'],
['d_casein','Casein or whey in water','30 g',120,24,3,1,'v'],
['d_skip','Skip','nothing',0,0,0,0,'v'],
],
sweet:[
],
gym:[
['g_gym','1 hr workout. 500 ml water, nothing else needed','60 min, 500 ml water',0,0,0,0,'v'],
['g_gymcreat','Workout + 5 g creatine in water','60 min, 5 g creatine',5,0,0,0,'v'],
['g_walk','Rest day: 30 min brisk walk','30 min',0,0,0,0,'v'],
['g_skip','Skipped today','rest',0,0,0,0,'v'],
],
};
// Cost per 30 g protein in Canada, rough: 1 = cheap, 2 = mid, 3 = pricey
const COST = {p_whey:1,k_whey:1,k_wheymilk:1,d_casein:1,p_soya:1,p_pappu:1,s_pappu:1,p_dalchana:1,p_chana200:1,p_chana100:1,p_chanasalad:1,p_sproutsalad:1,p_milk300:1,d_milk:1,p_sardines:1,p_curd200:1,s_curd100:1,k_curdchana:1,k_chana:1,k_peanuts:1,p_peanutchaat:1,k_sprouts:1,k_bmchana:1,b_oatswhey:1,b_wheymilk:1,b_smoothie:1,b_chilla:1,b_sprouts:1,
p_whites:2,b_whites:2,p_chkfry:3,p_chk65:3,p_chkkurma:3,p_chkpepper:3,p_muttonfry:3,p_eggpulusu:2,p_paneerbm:3,p_palakpaneer2:3,p_paneerfry:3,p_tofupepper:2,p_soyafry:1,p_mushroom_masala:2,p_senagalu:1,p_pesaralu:1,b_idlieggs:2,b_dosaeggs:2,b_pohaeggs:2,b_upmaeggs:2,b_idliwhey:1,b_dosawhey:1,b_pesarattuwhey:1,b_pohawhey:1,b_upmacurd:1,b_bananagy:2,b_fruitwhey:1,p_mushpaneer:3,p_chkmush:3,p_falafel:2,p_falafelkale:2,p_chkkale:3,p_paneerkale:3,p_tofukale:2,p_cheesemix:2,p_chkveg:3,p_chkveg120:3,p_fishveg:3,p_fishveg120:3,p_prawnveg:3,p_eggveg:2,p_soyaveg:1,p_tofuveg:2,p_paneerveg:3,p_dalveg:1,k_cheesestick:2,k_cheesestick2:2,k_cheesefruit:2,k_freshmozz:2,p_freshmozz:2,p_mozzsalad:2,p_mozzveg:2,p_khichdi:1,p_soyakeema:1,p_cabbagepappu:1,p_dalfrozenveg:1,p_rajmacan:1,p_eggfrozenveg:2,p_shrimpstirfry:3,p_chkairfry:2,p_palakpaneer:3,b_dahioats:1,b_besan:1,b_pboats:1,b_wheyoatsbanana:1,p_edamame:2,p_tofuscramble:2,p_kaletofu:2,p_kaleegg:2,p_gybowl:2,p_skyrnuts:2,p_chanachaat:1,p_kalechana:1,p_kalepaneer:3,k_whites:2,p_eggc3:2,p_eggc2:2,p_eggbhurji:2,b_eggs32:2,b_eggs22:2,b_eggs2:2,b_omelette:2,b_bhurji:2,k_eggs2:2,b_toasteggs:2,b_ppancake:2,b_rotibhurji:2,p_gy170:2,k_gy:2,k_gyberries:2,b_gyberries:2,b_granolagy:2,d_gybed:2,p_skyr:2,p_cottage:2,k_cottage:2,p_tofu:2,p_tofusalad:2,p_basa:2,p_chklegs:2,p_chkthigh:2,k_bar:2,
p_chk150:3,p_chk120:3,p_tandoori:3,p_fish150:3,p_fish120:3,p_fishgrill:3,p_prawn150:3,p_prawn120:3,p_mutton:3,p_paneer100:3,p_paneer80:3,p_ptikka:3,p_paneersalad:3,p_mushpan:3,b_pbhurji:3,b_rotipaneer:3,k_paneer:3,p_cheese:3,k_cheeseapple:3};
const costTxt=(id)=>COST[id]?['','$','$$','$$$'][COST[id]]:'';
const REC = new Set(['k_eggs2','b_eggs2oats','b_eggs2bread','b_idlieggs','b_dosaeggs','b_pohaeggs','b_upmaeggs','b_idliwhey','b_dosawhey','b_pesarattuwhey','b_pohawhey','b_ovn','b_bananagy','b_fruitwhey','b_granolasmall','b_granolanuts','b_nuts','b_oatsmilkchia','b_oatsmilksmall','b_oatswheychia','k_gychia','k_nutsberries','b_eggs32','b_eggs22','b_oatsmilk','b_oats','b_oatswhey','b_pesarattu','b_idli2','b_dosa1','b_poha','b_upma','b_chilla','b_gyberries','b_toasteggs',
 'c_rice150','c_rice100','c_mroti2','c_mroti1','c_quinoa150','c_quinoa100','c_millet100','c_potato','c_bread','c_none',
 'p_chkveg','p_chkveg120','p_chkmush','p_chkkale','p_tandoori','p_soyaveg','p_tofuveg','p_tofukale','p_paneerveg','p_mushpaneer','p_dalveg','p_eggveg','p_eggbhurji','p_gy170','p_whey',
 'v_bhendi','v_dondakaya','v_sorakaya','v_beerakaya','v_dosakaya','v_beans','v_palak','v_methi','v_gobi','v_cabbage','v_mushcap','v_salad','v_kalemix',
 's_rasam','s_pappu','s_curd100','k_gy','k_whey','k_eggs2','k_cheesestick','k_bar','k_curdcuc','k_fruitnuts','k_pumpkin','d_limewater','f_apple','f_banana','f_clementine','f_papaya','f_pear','t_chkbir','t_panbir','t_eggbir','t_pizza']);
// Ingredients for custom entries: [name, kcal, protein, carbs, fat] per 100 g (or 100 ml); pc = grams per piece when counted in pieces
const ING = [
 ['Dark chocolate 80% (square)',590,9,38,46,5,'lindt square piece'],['Dark chocolate 70% (square)',580,8,45,42,10,'square piece'],
 ['Omelette, 1 egg, 1/2 tsp oil',190,13,1,15,60,'omlette omelet'],['Omelette, 2 eggs, 1 tsp oil',175,12.5,1,14,110,'omlette omelet 2 eggs'],['Omelette, 3 eggs, 1 tsp oil',170,12.5,1,13,160,'omlette omelet 3 eggs'],
 ['Egg, boiled whole (piece)',145,12.5,1,10,50,'boiled egg guddu'],['Egg white, boiled (piece)',52,11,0.7,0,33,'white'],['Egg, fried, 1/2 tsp oil (piece)',180,12.5,1,14,55,'fried egg'],
 ['Bread, white (slice)',265,8,50,3,30,'white bread slice'],['Bread, multigrain (slice)',250,10,43,4,35,'multigrain slice'],['Toast with 1 tsp butter (slice)',320,9,40,10,40,'butter toast'],
 ['Cheese slice (processed)',310,18,5,25,20,'cheese slice'],['Paneer cube (piece)',290,18,4,22,15,'paneer cube'],['Chapati / roti with 1/2 tsp ghee (piece)',270,8,45,6,35,'chapati ghee'],
 ['Banana, small (piece)',89,1.1,23,0.3,90,'small banana'],['Orange, medium (piece)',47,0.9,12,0.1,130,'orange'],['Kiwi (piece)',61,1.1,15,0.5,75,'kiwi'],['Guava (piece)',68,2.6,14,1,120,'guava jama'],
 ['Almond (piece)',580,21,22,50,1.2,'almond badam'],['Cashew (piece)',555,18,30,44,1.5,'cashew kaju'],['Walnut half (piece)',650,15,14,65,4,'walnut akhrot'],['Pistachio, shelled (piece)',560,20,28,45,0.7,'pista'],['Brazil nut (piece)',660,14,12,67,5,'brazil'],['Date, medjool (piece)',280,2,75,0.4,15,'khajoor'],['Dried fig / anjeer (piece)',250,3,64,1,8,'anjeer'],
 ['Idli, small (piece)',150,4,30,0.5,35,'idli'],['Vada, medu (piece)',280,7,30,15,40,'medu vada garelu'],['Samosa (piece)',260,5,30,14,50,'samosa'],['Biscuit, marie (piece)',430,7,75,12,6,'marie biscuit'],['Ladoo (piece)',420,6,60,18,30,'laddu'],
 ['Whey protein (half scoop)',400,80,10,3,15,'half scoop'],['Protein shake with 3% milk, 1 scoop + 250 ml',110,13,6,3,280,'whey milk shake'],
 ['Milk 6%',85,3.5,5,6,0,'milk'],['Milk 3% organic',60,3.3,5,3,0,'milk'],['Milk 1%',42,3.4,5,1],['Curd / dahi',60,4,5,2,0,'yogurt perugu'],['Greek yogurt 0%',60,10,4,0],['Skyr',63,11,4,0.2],['Cottage cheese',98,11,3,4],['Paneer',290,18,4,22,0,'cottage cheese indian'],['Cheese (mozzarella / cheddar / mix)',330,24,2,25],['Cheese stick',330,24,2,25,21],
 ['Whey protein (scoop)',400,80,10,3,30,'protein powder shake'],['Egg, whole',145,12.5,1,10,50,'eggs'],['Sweet potato cracker, RW Garcia (piece)',500,7,64,25,1.75,'crackers costco 3 seed'],['Falafel patty, Hannah organic (piece)',219,6,28,9,32,'falafel chickpea costco'],['Sriracha (tbsp)',100,2,20,1,15,'hot sauce chilli sauce'],['Ranch dressing (tbsp)',430,1,6,45,15,'ranch dip'],['Egg white',52,11,0.7,0,33,'whites'],
 ['Chicken breast, cooked',165,31,0,3.6],['Chicken thigh / legs, cooked, skinless',180,25,0,9],['Mutton, cooked, lean',215,27,0,11],['Tofu, firm',120,14,3,7],['Soya chunks, dry',340,52,33,0.5],['Dal, cooked thick',115,7,16,2.5,0,'pappu lentils toor moong'],['Chana / rajma, cooked',160,8,27,2.5,0,'chickpeas kidney beans senagalu'],['Peas',80,5,14,0.4],['Mushrooms',22,3,3,0],['Falafel (piece)',280,8,30,14,25],
 ['Oats, dry',380,13,67,7],['Granola',460,10,65,18],['Chia seeds',490,17,42,31],['Almonds',580,21,22,50,1.2,'badam'],['Walnuts',650,15,14,65,4,'akhrot'],['Mixed nuts',600,18,20,52],['Peanuts',570,26,16,49,0,'groundnut palli'],['Cashews',555,18,30,44,1.5,'kaju jeedipappu'],['Pistachios, shelled',560,20,28,45,0.7,'pista'],['Pistachios in shell (weight with shell)',280,10,14,22,1.2,'pista unshelled'],['Pumpkin seeds',560,30,11,49,0,'pepitas'],['Sunflower seeds',580,21,20,51],['Flax seeds, ground',535,18,29,42,0,'avise'],['Raisins',300,3,79,0.5,0.5,'kismis'],['Dried figs',250,3,64,1,8,'anjeer'],['Dates',280,2,75,0.4,7,'kharjura'],['Sweet potato bites (Costco, roasted)',110,2,24,1,12,'sweet potato'],['Peanut butter',590,25,20,50],
 ['Rice, cooked',130,2.7,28,0.3,0,'annam sona masoori basmati'],['Quinoa, cooked',120,4.4,21,1.9],['Millet, cooked',115,3.5,23,1],['Potato, boiled',87,2,20,0.1],['Bread, whole wheat (slice)',230,11,40,3,35],['Roti / phulka (piece)',230,8,45,2,30],['Idli (piece)',150,4,30,0.5,40],['Dosa (piece)',200,5,30,7,100],['Poha, dry',350,7,77,1,0,'atukulu flattened rice'],['Upma rava, dry',360,10,76,1,0,'sooji semolina suji'],['Idli rava, dry',350,7,78,0.5,0,'rice rava'],['Pasta, cooked',130,5,26,1],['Noodles, cooked',140,4.5,25,2],['Puri (piece)',150,2.5,16,8.5,30],
 ['Veg curry, cooked with 1 tsp oil per 150 g',60,2,7,3],['Spinach, cooked',35,3,4,1],['Salad veg, raw',20,1,4,0],['Sweet Kale salad kit with dressing',120,3,9,8],['Avocado',160,2,9,15],
 ['Banana',89,1.1,23,0.3,120],['Apple',52,0.3,14,0.2,180],['Pear',57,0.4,15,0.1,180],['Clementine',47,0.8,12,0.1,75,'orange mandarin'],['Papaya',43,0.5,11,0.3],['Honeydew',36,0.5,9,0.1],['Blueberries',57,0.7,14,0.3,1.5,'berries'],['Strawberries',32,0.7,8,0.3,12],['Mixed frozen berries',50,0.8,12,0.3,0,'berries mix'],['Grapes',69,0.7,18,0.2,5],['Mango',60,0.8,15,0.4],
 ['Ghee / oil (tsp)',900,0,0,100,5],['Maple syrup / honey (tbsp)',300,0,75,0,20],['Sugar (tsp)',400,0,100,0,4],['Protein bar (piece)',330,33,37,12,60],['Dark chocolate 70%',580,8,45,42,10],
];
const ICON = {
  // SF-style glyphs: 1.6 stroke, round caps, drawn to the 24-grid
  prot:'<svg viewBox="0 0 24 24"><path d="M12 3.5c3.6 0 6.5 4.3 6.5 9S15.6 20.5 12 20.5 5.5 17.2 5.5 12.5 8.4 3.5 12 3.5z"/><path d="M9.2 13.2c0-1.5 1.1-2.7 2.6-2.9"/></svg>',
  carb:'<svg viewBox="0 0 24 24"><path d="M3.5 11.5h17v1.2a7 7 0 0 1-7 7h-3a7 7 0 0 1-7-7v-1.2z"/><path d="M8 11.5c0-2.2 1.3-3.5 2.8-3.5s2.4 1 2.4 2.2M12.8 10.2c.4-1.4 1.5-2.2 2.8-2.2 1.4 0 2.6 1.3 2.6 3.5"/></svg>',
  bf:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5"/></svg>',
  veg:'<svg viewBox="0 0 24 24"><path d="M5 19.5c0-8 5.5-13.5 14.5-14.5-.5 9-6 14.5-14.5 14.5z"/><path d="M5 19.5c2.8-4 6-7.2 9.5-9.5"/></svg>',
  side:'<svg viewBox="0 0 24 24"><path d="M3.5 12.5h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 9.5c0-1.5.8-2 .8-3.5M12.5 9.5c0-1.5.8-2 .8-3.5"/></svg>',
  fruit:'<svg viewBox="0 0 24 24"><path d="M12 8.5c-1.2-.9-2.6-1.2-4-.8C5 8.6 4 12 5.2 15.3 6.3 18.6 8.5 21 10.3 21c.6 0 1.1-.2 1.7-.5.6.3 1.1.5 1.7.5 1.8 0 4-2.4 5.1-5.7C20 12 19 8.6 16 7.7c-1.4-.4-2.8-.1-4 .8z"/><path d="M12 8.5c0-2 1-3.8 2.8-4.5"/></svg>',
  sweet:'<svg viewBox="0 0 24 24"><path d="M12 3.5l1.8 4.2 4.5.4-3.4 3 1 4.4L12 13.2l-3.9 2.3 1-4.4-3.4-3 4.5-.4z"/><path d="M9 20.5h6"/></svg>',
  snack:'<svg viewBox="0 0 24 24"><rect x="3.5" y="7" width="17" height="10" rx="4"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></svg>',
  drink:'<svg viewBox="0 0 24 24"><path d="M12 3s6 6.8 6 11.2A6 6 0 0 1 6 14.2C6 9.8 12 3 12 3z"/><path d="M9 14.5a3 3 0 0 0 2 2.8"/></svg>',
  fat:'<svg viewBox="0 0 24 24"><path d="M12 3s6 6.8 6 11.2A6 6 0 0 1 6 14.2C6 9.8 12 3 12 3z"/></svg>',
  treat:'<svg viewBox="0 0 24 24"><path d="M4 13.5c1.5 0 1.5 1.5 3 1.5s1.5-1.5 3-1.5 1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5"/><path d="M4.5 13V11a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v2M5 15v4.5h14V15M12 9V6.5M12 4.5v.3"/></svg>',
  gym:'<svg viewBox="0 0 24 24"><path d="M7 8.5v7M17 8.5v7M3.5 10.5v3M20.5 10.5v3M4.5 9.5v5M19.5 9.5v5M7 12h10"/></svg>',
  steps:'<svg viewBox="0 0 24 24"><circle cx="13.5" cy="4.5" r="1.6"/><path d="M10.5 21l2-5.5-2.5-2.2 1-4.8 2.5 1.5 2.5 2.5M9 12.5l1.5-4 3-1.2 2.5 1.2 1.5 2.5M14 15.5l2 1.5v4"/></svg>',
  sleep:'<svg viewBox="0 0 24 24"><path d="M19.5 14.8A8 8 0 0 1 9.2 4.5a8 8 0 1 0 10.3 10.3z"/><path d="M15 3h3.5L15 7h3.5"/></svg>',
  mine:'<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.2 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.2 5.9-.9z"/></svg>',
  water:'<svg viewBox="0 0 24 24"><path d="M12 3s6 6.8 6 11.2A6 6 0 0 1 6 14.2C6 9.8 12 3 12 3z"/></svg>',
};
const ic=(cat)=>`<span class="ico ${cat}">${ICON[cat]||ICON.mine}</span>`;
const ALIAS = {
 s_papad:'appadam papad papadum',c_rice150:'white rice annam plain rice',c_handpound:'hand pound rice handpound dampudu',c_uggani:'uggani borugula upma puffed rice',p_paneerair:'paneer air fryer airfried paneer cubes marinated tikka',p_chkbreastair:'air fried chicken airfryer chicken breast',c_sweetpotair:'air fried sweet potato airfryer',p_soyasalad:'soya chunks salad meal maker salad',p_pesarapalak:'pesarapappu palakura moong dal spinach pesara pappu palak',v_palaktomato:'palak tomato palakura tomato',v_gobitomato:'cauliflower tomato gobi tomato',s_tomatopickle:'tomato pickle tomato pachadi',s_cucumber:'cucumber dosakaya raw',eo_gd_eggwrap:'grill daddy egg wrap milton',eo_eggwrap:'egg wrap',eo_vegwrap:'veggie wrap veg wrap',eo_eggsandwich:'egg sandwich',eo_chksandwich:'chicken sandwich',eo_homefries:'home fries potatoes diner',h_chikkudutomato:'chikkudu kaya tomato chikkudukaya tomato',v_chikkudu:'chikkudu kaya chikkudukaya broad beans',v_carrotfry:'carrot fry carrot vepudu',h_tomatorasam:'tomato rasam tomato charu',
 eo_timbit:'timbits tims tim hortons donut hole',eo_honeycruller:'tims cruller',eo_bostoncream:'tims donut doughnut',eo_chocdip:'tims donut doughnut',eo_dd_med:'tims coffee double double dd',eo_icedcappm:'tims iced cappuccino',eo_bigmac:'mcd mcdonalds burger',eo_mcdouble:'mcd mcdonalds burger',eo_qpc:'mcd mcdonalds burger quarter pounder',eo_mcchicken:'mcd mcdonalds chicken burger',eo_jrchicken:'mcd mcdonalds junior chicken burger',eo_nuggets6:'mcd nuggets chicken nuggets',eo_friesm:'mcd fries french fries',eo_friess:'mcd fries french fries',eo_eggmcmuffin:'mcd mcmuffin',eo_sub_turkey6:'subway sub turkey sandwich',eo_sub_teriyaki6:'subway sub chicken teriyaki sandwich',eo_sub_tuna6:'subway sub tuna sandwich',eo_sub_veggie6:'subway sub veggie sandwich',eo_sub_chkwrap:'subway chicken wrap',eo_osm_chkwrap:'osmows osmow shawarma wrap chicken shawarma',eo_osm_rocks:'osmows osmow on the rocks shawarma rice',eo_osm_falafelwrap:'osmows osmow falafel',eo_shawarma_home:'shawarma wrap chicken',eo_pizza_pep:'pizza slice pepperoni',eo_pizza_cheese:'pizza slice cheese',eo_pizza_veg:'pizza slice veggie',eo_wrap_grilled:'chicken wrap wrap',eo_wrap_caesar:'caesar wrap',eo_wrap_hummus:'veg wrap veggie wrap hummus',eo_wrap_paneerroll:'paneer roll kathi roll frankie',eo_wrap_chkroll:'chicken roll kathi roll frankie',eo_waffle_syrup:'waffle waffles syrup',eo_kitkat:'chocolate bar kit kat',eo_snickers:'chocolate bar',eo_dairymilk:'chocolate bar cadbury',eo_milkchoc4:'chocolate squares',eo_cake_choc:'cake slice chocolate cake',eo_icecream:'ice cream icecream',
 pc_egg1:'boiled egg 1 whole egg guddu',pc_white1:'egg white 1',pc_om1:'omelette 1 egg omlette',pc_om2:'omelette 2 eggs omlette',pc_om3:'omelette 3 eggs omlette',pc_bread1:'bread slice 1 brown bread',pc_toast1:'toast butter slice',pc_choc80:'dark chocolate square 80',pc_choc70:'dark chocolate square 70',pc_roti1:'roti 1 phulka chapati',pc_cheese1:'cheese slice',pc_almond10:'almonds 10 badam',pc_date1:'date khajoor',pc_swcracker:'sweet potato cracker crackers rw garcia costco 3 seed',pc_falafel1:'falafel patty patties hannah chickpea costco',pc_crackerpizza:'cracker pizza mozzarella bell pepper capsicum salsa sriracha ranch',pc_sriracha:'sriracha hot sauce chilli sauce',bf_idli1:'idli idly 1 single',bf_dosa1:'dosa 1 single plain',bf_setdosa1:'set dosa sponge dosa',bf_uttapam1:'uttapam utappam onion tomato',bf_pesarattu1:'pesarattu 1 single moong dosa',bf_mlapesarattu:'mla pesarattu upma pesarattu',bf_vada1:'vada garelu medu vada garee',bf_punugulu:'punugulu bonda',bf_bonda1:'bonda batata vada aloo',bf_upma1:'upma rava 1 cup',bf_poha1:'poha atukulu 1 cup',bf_pongal1:'pongal ven pongal',bf_paratha1:'paratha plain',bf_alooparatha1:'aloo paratha potato',bf_puri1:'puri 1 single poori',bf_cereal1:'cereal cornflakes cheerios',bf_pancake1:'pancake 1',bf_waffle1:'waffle waffles',bf_oatsplain:'oats plain water oatmeal',bf_chai1:'tea chai milk sugar',bf_coffeemilk1:'coffee milk sugar',bf_filtercoffee:'filter coffee kaapi',sd_peanutch1:'peanut chutney palli pachadi 1 tbsp',sd_coconutch1:'coconut chutney kobbari pachadi 1 tbsp',sd_gingerch1:'ginger chutney allam pachadi',sd_tomatoch1:'tomato chutney pachadi 1 tbsp',sd_idlipodi:'idli podi karam podi gunpowder',sd_sambarhalf:'sambar half cup',sd_butter1:'butter 1 tsp',sd_pb1:'peanut butter',sd_jam1:'jam',sd_honey1:'honey',sd_sugar1:'sugar 1 tsp',sd_maple1:'maple syrup',sd_nutella1:'nutella hazelnut spread',sd_ketchup1:'ketchup tomato sauce',sd_mayo1:'mayo mayonnaise',sd_soy1:'soy sauce',sd_hummus2:'hummus',sd_salsa2:'salsa',sd_guac2:'guacamole avocado dip',sd_sourcream1:'sour cream',sd_creamcheese1:'cream cheese',sd_onionraw:'onion raw ullipaya',sn_popair:'popcorn air popped light kirkland',bs_idli1:'idli 1 idly single',bs_pesarattu1:'pesarattu 1 pesara attu moong dosa',bs_setdosa1:'set dosa 1',bs_uttapam1:'uttapam onion 1',bs_vada1:'vada garelu medu vada 1',bs_upma1:'upma 1 cup rava',bs_pongal1:'pongal ven pongal 1 cup',bs_poha1:'poha 1 cup atukulu',bs_puri1:'puri 1 poori',bs_paratha1:'paratha plain 1',bs_alooparatha1:'aloo paratha 1',bs_chilla1:'chilla besan 1',bs_cornflakes:'cornflakes cereal',bs_oats40:'oats plain dry',sd_tomatochutney:'tomato chutney tomato pachadi',sd_mintchutney:'mint chutney coriander pudina kothimeera',sd_sambar1:'sambar 1 cup',sd_rasam1:'rasam 1 cup charu',sd_ghee1:'ghee 1 tsp neyyi',sd_oil1:'oil 1 tsp cooking oil',sd_butter1:'butter 1 tsp',sd_pb1:'peanut butter 1 tbsp',sd_mayo1:'mayo mayonnaise',sd_ketchup1:'ketchup tomato sauce',sd_pickle1:'pickle avakaya achar',sd_podi1:'podi karam kandi podi dry',sd_sugar1:'sugar 1 tsp',sd_jaggery1:'jaggery bellam gur',sd_honey1:'honey 1 tsp',cs_rice1cup:'rice 1 cup annam cooked',cs_rice05cup:'rice half cup annam',cs_chapati1:'chapati 1 roti single',sn_pop1cup:'popcorn 1 cup air popped',sn_popbutter1cup:'popcorn butter 1 cup microwave',sn_peanuts1tbsp:'peanuts 1 tbsp palli roasted',sn_popmw:'popcorn microwave butter orville',sn_popskinny:'popcorn skinnypop skinny pop',sn_popmovie:'popcorn cinema movie theatre',sn_chips:'chips lays potato crisps',sn_doritos:'doritos cheetos nacho chips',sn_tortilla:'tortilla chips corn chips',sn_pringles:'pringles chips',sn_veggiestraw:'veggie straws',sn_pretzel:'pretzels',sn_protchips:'quest protein chips',sn_mixture:'mixture chivda boondi namkeen karam',sn_bananachips:'banana chips arati',sn_khakra:'khakra',sn_samosa:'samosa',sn_pakora:'pakora pakoda bajji onion',sn_bhel:'bhel puri chaat',sn_panipuri:'pani puri gol gappa chaat',sn_chikki:'chikki peanut palli patti jaggery',sn_laddu:'laddu ladoo besan rava sweet',sn_mysorepak:'mysore pak sweet',sn_gulab:'gulab jamun sweet',sn_kulfi:'kulfi',sn_icecream:'ice cream',sn_parleg:'parle g biscuits',sn_marie:'marie biscuits',sn_digestive:'digestive biscuit',sn_oreo:'oreo cookies',sn_cookie:'cookie chocolate chip',sn_ricecake:'rice cake',sn_granola:'granola bar nature valley',sn_kind:'kind bar nut bar',sn_trail:'trail mix',sn_seaweed:'seaweed snack nori',sn_nachos:'nachos cheese',sn_hummuscr:'hummus crackers',pc_ranch:'ranch dressing dip sauce',
 c_tandoori:'tandoori chicken tikka grilled',c_grillbreast:'grilled chicken breast grill plain',c_breastcurry:'chicken breast curry kodi kura',c_thighcurry:'chicken thigh curry boneless',c_legq1:'leg quarter chicken quarter air fryer bone in skin',c_legqskinless:'leg quarter skinless air fryer',p_soyasnack:'soya snack meal maker air fryer soya chunks snack',t_sambarrice_h:'sambar rice ghee veggies potato cashew home',t_thaliveg:'thali veg thali meals plate',t_thalichk:'chicken thali non veg thali meals plate',b_smapple:'smoothie apple banana nut butter almond butter milk',b_smberry:'smoothie banana berries peanut butter milk',sw_gulab1:'sweet dessert gulab jamun',sw_rasmalai1:'sweet dessert rasmalai',sw_kheer:'sweet dessert kheer payasam semiya',sw_jalebi:'sweet jalebi',sw_mysorepak:'sweet mysore pak',sw_dkm:'sweet double ka meetha bread pudding',sw_halwa:'sweet halwa gajar sooji',sw_bobbatlu:'sweet bobbatlu puran poli obbattu',sw_laddu_h:'sweet laddu ladoo motichoor',sw_barfi:'sweet barfi burfi kaju katli',sw_choc_bar:'chocolate bar candy kitkat snickers',sw_choc_fun:'candy halloween fun size chocolate',sw_candy_hard:'candy toffee hard candy',sw_candy_gummy:'candy gummy gummies gummy bears worms',sw_cookie:'cookie biscuit dessert',sw_cake:'cake dessert pastry slice birthday cake',sw_donut:'donut doughnut tim hortons',sw_icecream:'ice cream dessert scoop',c_thighair1:'air fryer chicken thigh airfryer thigh boneless skinless',c_thighairskin1:'air fryer chicken thigh skin on airfryer',c_thighgrill:'grilled chicken thigh tandoori thigh',c_kebab1:'kebab seekh kabab chicken kebab skewer',c_tikka:'chicken tikka grilled pieces boti',c_wing1:'chicken wing single wings',c_drum1:'drumstick chicken leg single air fryer',c_shawarma:'shawarma chicken shawarma meat',c_strips:'grilled chicken strips chicken salad topping',c_popcornchk:'popcorn chicken nuggets air fryer',c_legs2:'chicken legs drumsticks leg piece',c_wings6:'chicken wings baked air fryer',c_wingsfried:'chicken wings fried restaurant',c_chk65:'chicken 65 pakoda pakora',c_keema:'chicken keema minced peas',c_pesarapappudal:'pesara pappu dal moong plain pesalu',c_pesarapappufry:'pesara pappu fry podi dry moong',
 n_brazil:'brazil nut',n_chia:'chia seeds',n_sunflower:'sunflower seeds',n_pumpkin:'pumpkin seeds gummadi ginjalu',n_flax:'flax seeds avise alsi',n_sesame:'sesame til nuvvulu',n_anjeer:'anjeer dried fig figs',n_dates2:'dates khajur kharjuram',n_raisins:'raisins kismis endu draksha',n_almonds10:'almonds badam',n_mixseeds:'mixed seeds',n_trail30:'trail mix nuts mix',
 h_chikkudutomato:'chikkudu tomato chikkudukaya broad beans valor papdi',h_chikkudufry:'chikkudu fry chikkudukaya vepudu broad beans',h_munagatomato:'munagakaya tomato drumstick mulakkada',h_thotakura:'thotakura fry thota kura amaranth leafy',h_capsicumaloo:'capsicum aloo curry potato capsicum bell pepper',h_alookurma:'aloo kurma potato kurma korma',h_eggtomato:'egg tomato curry guddu tamata',
 h_khichdi:'khichdi kichidi kichdi rice moong pongal',h_pohaplain:'poha atukulu upma flattened rice',h_pulihora:'pulihora tamarind rice chitrannam',h_jeerarice:'jeera rice cumin rice',h_curdrice:'curd rice daddojanam perugu annam',
 h_eggbhurji:'egg bhurji scrambled eggs guddu',h_paneerbhurji:'paneer bhurji paneer scramble',h_tofu:'tofu plain pan fried pan fry fried tofu',h_tofucurry:'tofu curry tofu gravy',
 h_muddapappu:'mudda pappu plain dal kandi pappu toor',h_methipappu:'methi pappu menthikura dal fenugreek',h_pesarapappu:'pesara pappu moong dal pesalu',h_senagapappu:'beerakaya senaga pappu ridge gourd chana dal berakaya',h_dosakayapappu:'dosakaya pappu cucumber dal',
 h_sambar:'sambar sambhar',h_chickencurry:'chicken curry kodi kura chicken gravy',h_chickencurry200:'chicken curry big kodi kura',h_chickenfry:'chicken fry kodi vepudu chicken 65 dry',h_mandi:'mandi chicken mandi arabic rice',h_mandihalf:'mandi half plate',
 h_paneerbm:'paneer butter masala paneer gravy',h_eggfry:'egg fry guddu vepudu egg bhurji omelette',h_eggcurry:'egg curry guddu kura egg masala',
 h_tomatocurry:'tomato curry tomato kura tamata',h_tomatorasam:'tomato rasam charu tamata rasam',h_dosakayatomato:'dosakaya tomato curry cucumber',h_beerakayatomato:'beerakaya tomato berakaya ridge gourd',h_sorakaya:'sorakaya curry bottle gourd anapakaya lauki',h_sorakayatomato:'sorakaya tomato bottle gourd',
 h_bhendifry:'bhendi fry bendakaya vepudu okra bhindi',h_bendapulusu:'bendakaya pulusu bhendi pulusu okra tamarind gravy bhindi stew',h_sorapulusu:'sorakaya pulusu bottle gourd lauki tamarind gravy',h_kakarakaya:'kakarakaya fry bitter gourd karela vepudu',h_chamadumpa:'chamadumpa vepudu arbi taro colocasia fry',h_ulavacharu:'ulava charu horse gram kulthi soup',h_gonguracurry:'gongura chicken sorrel chicken curry kodi',h_chepalapulusu:'chepala pulusu fish curry tamarind',h_kodipulao:'kodi pulao chicken pulao pulav',h_semiyaupma:'semiya upma vermicelli upma',h_dondafry:'dondakaya fry ivy gourd tindora',h_potatofry:'potato fry bangaladumpa vepudu aloo fry',h_cabbagefry:'cabbage fry kosu vepudu',h_beansfry:'beans fry french beans vepudu',h_carrotfry:'carrot fry vepudu',h_vankaya:'gutti vankaya stuffed brinjal eggplant',h_bagara:'bagara baingan brinjal',h_pulusu:'pulusu tamarind gravy',
 h_rotichutney:'roti chutney chilli garlic tamarind endu mirapakaya',h_peanutchutney:'peanut chutney palli chutney',h_allamchutney:'allam chutney ginger chutney',h_coconutchutney:'coconut chutney kobbari',h_tomatopachadi:'tomato pachadi',h_gongurapachadi:'gongura pachadi',h_avakaya:'avakaya mango pickle',h_podi:'podi kandi podi karam podi gunpowder',h_roti2:'roti phulka chapati',h_rotighee:'roti ghee chapati',
 s_tadka:'tadka curry base onion tomato ginger garlic popu talimpu oil masala base',s_tadka2:'tadka rich curry base 2 tsp oil',s_curd6:'curd perugu dahi yogurt 6% thick',s_curd3:'curd perugu dahi yogurt 3%',p_mushtom:'mushroom tomato curry puttagodugu kura',p_vegbirleft:'veg biryani leftover biriyani pulao',v_bhendi40:'bhendi fry okra bendakaya vepudu bhindi',v_sweetkalehalf:'sweet kale salad kit costco half bag shared',v_tomcurry:'tomato curry tomato kura',k_mixnuts:'mixed nuts pista walnut cashew trail',k_pista10:'pista pistachio',k_walnut10:'walnut akhrot',k_cashew10:'cashew kaju jeedipappu',k_choc80:'dark chocolate 80 lindt',k_peanut30:'peanuts palli groundnut verusenaga',
 v_carrotfry:'carrot fry carrot curry carrot poriyal gajar',v_carrot:'carrot fry carrot curry gajar',v_potatofry:'potato fry aloo fry bangaladumpa alu urulagadda',v_aloofry:'potato fry aloo fry',v_aloo:'potato curry aloo curry bangaladumpa',
 v_bhendifry:'bhendi fry okra fry bendakaya ladyfinger bhindi',v_bhendi:'bhendi fry okra bendakaya bhindi ladyfinger',v_dondafry:'dondakaya fry ivy gourd tindora tendli',v_dondakaya:'dondakaya ivy gourd tindora',
 v_cabbagefry:'cabbage fry cabbage curry kosu',v_cabbage:'cabbage kosu patta gobi',v_beansfry:'beans fry french beans',v_beans:'beans fry',v_beetrootfry:'beetroot fry beet',v_beetroot:'beetroot curry beet',
 v_gobifry:'cauliflower fry gobi fry phool gobi',v_gobi:'cauliflower gobi',v_vankayafry:'brinjal fry eggplant vankaya baingan gutti',v_baingan:'brinjal eggplant vankaya baingan',v_capsicumfry:'capsicum fry bell pepper shimla mirch',v_capsicum:'capsicum bell pepper',
 v_mushroomfry:'mushroom fry pepper mushroom puttagodugulu',v_mushroom:'mushroom curry puttagodugulu',v_mixedfry:'mixed veg fry mixed vegetable',v_mixed:'mixed veg curry',
 v_sorakayacurry:'sorakaya bottle gourd anapakaya lauki',v_sorakaya:'sorakaya bottle gourd lauki anapakaya',v_beerakayacurry:'beerakaya ridge gourd turai',v_beerakaya:'beerakaya ridge gourd turai',v_dosakaya:'dosakaya yellow cucumber',
 v_tomatopappu:'tomato pappu tomato dal',v_sorakayapappu:'sorakaya pappu bottle gourd dal',v_dosakayapappu:'dosakaya pappu',v_palakdal:'palak pappu spinach dal palakura',v_palak:'palak spinach palakura',v_gongura:'gongura sorrel',v_methi:'methi menthikura fenugreek',
 v_aloogobi:'aloo gobi potato cauliflower',v_aloopalak:'aloo palak',v_alootomato:'aloo tomato potato tomato',v_chanamasala:'chana masala chole chickpea curry senagalu',v_rajmamasala:'rajma kidney beans',v_peas:'peas matar batani',
 v_egg_fry:'egg fry egg pepper fry boiled egg fry',v_eggomelette_curry:'omelette curry',
 p_pappu:'pappu dal toor dal kandi pappu',s_pappu:'pappu dal',p_dalveg:'dal veg pappu',p_dalfrozenveg:'dal veg',s_sambar:'sambar sambhar',s_rasam:'rasam charu chaaru',s_dalrasam:'pappu charu dal rasam',
 p_chk150:'chicken curry kodi kura chicken gravy',p_chk120:'chicken curry small',p_chkfry:'chicken fry kodi vepudu chicken roast',p_chk65:'chicken 65 chilli chicken fried chicken',p_chkkurma:'chicken kurma korma',p_chkpepper:'pepper chicken',p_chkveg:'chicken veg curry one pot',p_chkmush:'chicken mushroom',p_tandoori:'tandoori grilled chicken',p_chklegs:'drumstick chicken legs',p_chkairfry:'air fryer chicken drumsticks',
 p_mutton:'mutton curry goat curry mamsam',p_muttonfry:'mutton fry goat fry',p_eggc3:'egg curry guddu kura anda curry',p_eggc2:'egg curry small',p_eggpulusu:'egg pulusu guddu pulusu',p_eggbhurji:'egg bhurji scrambled eggs',
 p_paneer100:'paneer curry',p_paneerbm:'paneer butter masala',p_palakpaneer2:'palak paneer',p_palakpaneer:'palak paneer frozen',p_paneerfry:'paneer fry tawa paneer',p_ptikka:'paneer tikka',p_paneerveg:'paneer veg curry',
 p_tofu:'tofu curry',p_tofupepper:'tofu pepper fry',p_tofuveg:'tofu veg stir fry',p_soya:'soya chunks meal maker',p_soyafry:'soya fry meal maker vepudu',p_soyaveg:'soya veg curry meal maker',p_soyakeema:'soya keema',p_mushroom_masala:'mushroom masala',
 p_senagalu:'senagalu guggillu boiled chana chickpeas sundal',p_pesaralu:'pesalu green moong sundal sprouts boiled',p_chana200:'chana rajma chickpeas',p_chanachaat:'chana chaat chickpea chaat',
 c_rice150:'rice white rice annam steamed rice sona masoori basmati',c_rice100:'rice white rice small annam',c_brown:'brown rice',c_roti2:'roti chapati phulka',c_roti1:'roti chapati one',c_mroti2:'millet roti jowar ragi jonna',c_quinoa150:'quinoa',c_millet150:'millet korralu foxtail',c_potato:'boiled potato',
 c_idli2:'idli idly',c_dosa1:'dosa dosai',c_upma:'upma',c_poha:'poha atukulu',c_pulihora:'pulihora tamarind rice chitrannam',c_noodles:'noodles',c_orgpasta:'pasta',c_bread:'bread toast slices',
 t_vegbir:'veg biryani vegetable biryani',t_vegbir200:'veg biryani small',t_chkbir:'chicken biryani',t_chkbir200:'chicken biryani small',t_eggbir:'egg biryani',t_panbir:'paneer biryani',t_mutbir:'mutton biryani',t_pulao:'pulao pulav',
 t_eggfriedrice:'egg fried rice',t_vegfriedrice:'veg fried rice',t_chkfriedrice:'chicken fried rice',t_vegnoodles:'veg noodles hakka chowmein',t_curdrice:'curd rice daddojanam perugannam',t_lemonrice:'lemon rice nimmakaya pulihora chitrannam',t_tomatorice:'tomato rice tomato bath',t_sambarrice:'sambar rice',
 t_dosa2chutney:'dosa plate 2 dosa',t_idli4:'idli plate 4 idli',t_upmafull:'upma plate',t_pongal:'pongal ven pongal',t_chapati2curry:'chapati curry roti curry',t_parotta:'parotta kurma',t_pizza:'pizza',t_pastachk:'pasta chicken',t_pastaarr:'pasta arrabbiata red sauce',t_pastapan:'pasta paneer',t_puripotato:'puri aloo poori',t_bajji:'bajji punugulu mirchi',t_vada:'vada medu vada garelu',t_samosa:'samosa',t_murukku:'murukku mixture chakli chegodilu',
 s_chutney:'chutney coconut peanut pachadi',s_tomatochutney:'tomato chutney pachadi',s_avakaya:'avakaya pickle mango pickle achar',s_pickle:'pickle achar',s_podi:'podi kandi podi karam podi gunpowder',s_majjigapulusu:'majjiga pulusu kadhi',s_pulusu:'pulusu tamarind',s_curd100:'curd perugu dahi yogurt',s_curd150:'curd perugu dahi',s_buttermilk:'buttermilk majjiga chaas',s_raita:'raita',s_papad:'papad appadam',s_ghee:'ghee neyyi',
 k_gy:'greek yogurt',k_whey:'whey protein shake',k_curdchana:'curd chana',k_chana:'roasted chana putnalu',k_peanuts:'peanuts palli groundnut',k_eggs2:'boiled eggs',k_cheesestick:'cheese stick string cheese',k_pbapple:'apple peanut butter',
 f_apple:'apple',f_banana:'banana arati pandu',f_hbanana:'half banana',f_orange:'orange',f_clementine:'clementine mandarin',f_papaya:'papaya boppayi',f_guava:'guava jama',f_mango:'mango mamidi',f_grapes:'grapes draksha',f_pomeg:'pomegranate danimma anar',f_melon:'watermelon muskmelon',f_berries:'berries blueberries strawberries',f_mixedberries:'mixed berries frozen',
 b_eggs2:'2 eggs boiled eggs',b_eggs32:'3 eggs boiled',b_oatsmilkchia:'oats milk chia berries',b_oats:'oats water',b_granola:'granola milk',b_idli2:'idli sambar',b_dosa1:'dosa chutney',b_pesarattu:'pesarattu moong dosa',b_poha:'poha atukulu',b_upma:'upma rava',b_toasteggs:'toast eggs bread eggs',b_breadmaple:'bread maple syrup',b_pancake:'pancakes',b_ppancake:'protein pancakes',b_ovn:'overnight oats',
 d_limewater:'lime water lemon water nimmakaya',d_coffee:'coffee tea green tea',d_milk:'milk 3%',d_milk6:'milk 6%',k_chai:'chai tea masala chai',
};
const F = {}; const CAT_OF = {};
for(const c in RAW) RAW[c].forEach(r=>{ F[r[0]]={id:r[0],n:r[1],g:r[2],k:r[3],p:r[4],c:r[5],f:r[6],t:r[7],cat:c}; CAT_OF[r[0]]=c; });
// Telugu kitchen extras: logged as you actually cook and eat them
const EXTRA = {
  side:[
    ['s_tadka','Curry base (tadka): onion, tomato, ginger-garlic, 1 tsp cold-pressed peanut oil','1 serving (60 g)',80,1,6,5,'v'],
    ['s_tadka2','Curry base, 2 tsp oil (richer tadka)','1 serving (70 g)',125,1,6,10,'v'],
    ['s_curd6','Curd / perugu from 6% milk','100 g',85,4,5,6,'v'],
    ['s_curd3','Curd / perugu from 3% milk','100 g',62,4,5,3,'v'],
  ],
  prot:[
    ['p_mushtom','Mushroom tomato curry, home (with tadka)','100 g',75,3,6,5,'v'],
    ['p_vegbirleft','Veg biryani, home, leftover (with the oil it was cooked in)','100 g',155,3,24,5,'v'],
  ],
  veg:[
    ['v_bhendi40','Bhendi fry (bendakaya vepudu), home, with tadka','100 g',95,2,8,6,'v'],
    ['v_sweetkalehalf','Sweet Kale salad kit, half bag shared, with dressing and toppings','1/2 bag (about 175 g)',230,5,18,15,'v'],
    ['v_tomcurry','Tomato pappu-less curry (tomato kura) with tadka','100 g',70,1,7,4,'v'],
  ],
  snack:[
    ['k_mixnuts','Pista + walnut + cashew, roasted','30 g (10 g each)',180,5,7,15,'v'],
    ['k_pista10','Pistachios, roasted, shelled','10 g',56,2,3,4,'v'],
    ['k_walnut10','Walnuts','10 g',65,2,1,7,'v'],
    ['k_cashew10','Cashews, roasted','10 g',56,2,3,4,'v'],
    ['k_choc80','Dark chocolate 80%','10 g',58,1,4,4,'v'],
    ['k_peanut30','Peanuts, roasted (palli)','30 g',170,8,5,14,'v'],
  ],
  hyd_prot:[
    ['h_muddapappu','Mudda pappu (plain thick toor dal, no tadka)','150 g',165,11,25,2,'v'],
    ['h_methipappu','Methi pappu (fenugreek leaves dal)','150 g',175,10,22,5,'v'],
    ['h_pesarapappu','Pesara pappu (moong dal) with tadka','150 g',170,11,24,4,'v'],
    ['h_senagapappu','Beerakaya senaga pappu (ridge gourd + chana dal)','150 g',185,10,24,6,'v'],
    ['h_dosakayapappu','Dosakaya pappu (yellow cucumber dal)','150 g',165,9,22,5,'v'],
    ['h_sambar','Sambar, home (dal + veg + tamarind)','200 ml',150,7,20,5,'v'],
    ['h_chickencurry','Chicken curry, home (kodi kura, bone-in, 1 tsp oil)','150 g',220,24,5,11,'n'],
    ['h_gonguracurry','Gongura chicken (sorrel leaf chicken curry)','150 g',260,26,5,15,'n'],
    ['h_chepalapulusu','Chepala pulusu (fish in tamarind gravy)','200 g',280,26,10,15,'n'],
    ['h_kodipulao','Kodi pulao (chicken pulao)','300 g',520,28,60,18,'n'],
    ['h_chickencurry200','Chicken curry, home (kodi kura), big serving','200 g',295,32,7,15,'n'],
    ['h_chickenfry','Chicken fry (kodi vepudu), boneless','120 g',230,30,3,11,'n'],
    ['h_mandi','Chicken mandi (rice + chicken), restaurant','1 plate (400 g)',720,38,80,26,'tn'],
    ['h_mandihalf','Chicken mandi, half plate','200 g',360,19,40,13,'tn'],
    ['h_paneerbm','Paneer butter masala, home (less cream)','150 g',260,12,10,19,'v'],
    ['h_eggfry','Egg fry (2 eggs, onion, 1 tsp oil)','2 eggs',200,13,3,15,'e'],
    ['h_eggcurry','Egg curry (2 eggs, tadka gravy)','2 eggs + 100 g gravy',260,14,8,19,'e'],
  ],
  hyd_veg:[
    ['h_tomatocurry','Tomato curry (tomato kura) with tadka','150 g',95,2,10,6,'v'],
    ['h_semiyaupma','Semiya upma (vermicelli upma) with veg, 1 tsp oil','200 g',260,6,45,6,'v'],
    ['h_tomatorasam','Tomato rasam','200 ml',60,2,9,2,'v'],
    ['h_dosakayatomato','Dosakaya tomato curry','150 g',90,2,10,5,'v'],
    ['h_beerakayatomato','Beerakaya (ridge gourd) tomato curry','150 g',85,2,9,5,'v'],
    ['h_sorakaya','Sorakaya (bottle gourd) curry','150 g',75,2,8,4,'v'],
    ['h_sorakayatomato','Sorakaya tomato curry','150 g',85,2,9,5,'v'],
    ['h_bhendifry','Bhendi fry (bendakaya vepudu), 1 tsp oil','100 g',95,2,8,6,'v'],
    ['h_dondafry','Dondakaya fry (ivy gourd vepudu), 1 tsp oil','100 g',100,2,9,6,'v'],
    ['h_potatofry','Potato fry (bangaladumpa vepudu), 1 tsp oil','100 g',150,2,22,6,'v'],
    ['h_cabbagefry','Cabbage fry (kosu vepudu) with chana dal','100 g',90,3,9,4,'v'],
    ['h_beansfry','Beans fry (french beans vepudu)','100 g',80,2,8,4,'v'],
    ['h_carrotfry','Carrot fry (carrot vepudu)','100 g',85,1,11,4,'v'],
    ['h_vankaya','Gutti vankaya (stuffed brinjal) curry','150 g',190,4,12,14,'v'],
    ['h_bagara','Bagara baingan','150 g',210,4,12,16,'v'],
    ['h_pulusu','Pulusu (tamarind gravy, any veg)','150 g',110,2,16,4,'v'],
    ['h_bendapulusu','Bendakaya pulusu (okra in tamarind gravy), 1 tsp oil','200 g',150,3,18,7,'v'],
    ['h_sorapulusu','Sorakaya pulusu (bottle gourd in tamarind gravy)','200 g',110,2,16,4,'v'],
    ['h_kakarakaya','Kakarakaya fry (bitter gourd vepudu), 1 tsp oil','100 g',110,2,10,7,'v'],
    ['h_chamadumpa','Chamadumpa vepudu (arbi / taro fry), 1 tsp oil','150 g',200,3,30,7,'v'],
    ['h_ulavacharu','Ulava charu (horse gram soup)','200 ml',130,7,20,2,'v'],
  ],
  hyd_side:[
    ['h_rotichutney','Roti chutney (dry chilli, garlic, tamarind) for roti','2 tbsp (30 g)',45,1,5,2,'v'],
    ['h_peanutchutney','Peanut chutney (palli chutney)','2 tbsp (30 g)',80,3,4,6,'v'],
    ['h_allamchutney','Allam (ginger) chutney','1 tbsp (15 g)',40,0,6,2,'v'],
    ['h_coconutchutney','Coconut chutney','2 tbsp (30 g)',70,1,3,6,'v'],
    ['h_tomatopachadi','Tomato pachadi','2 tbsp (30 g)',45,1,4,3,'v'],
    ['h_gongurapachadi','Gongura pachadi','1 tbsp (15 g)',35,1,3,2,'v'],
    ['h_avakaya','Avakaya (mango pickle)','1 tsp (10 g)',30,0,2,2,'v'],
    ['h_podi','Kandi podi / karam podi with 1 tsp ghee','1 tbsp + 1 tsp ghee',95,3,6,6,'v'],
    ['h_roti2','Roti (phulka), home, no ghee','2',160,5,32,2,'v'],
    ['h_rotighee','Roti with 1/2 tsp ghee','1',100,3,16,3,'v'],
  ],
  hyd_veg2:[
    ['h_chikkudutomato','Chikkudukaya (broad beans) tomato curry','150 g',110,4,14,4,'v'],
    ['h_chikkudufry','Chikkudukaya fry (broad beans vepudu), 1 tsp oil','100 g',95,3,10,5,'v'],
    ['h_munagatomato','Munagakaya (drumstick) tomato curry','150 g',95,3,11,4,'v'],
    ['h_thotakura','Thotakura fry (amaranth leaves vepudu) with dal','100 g',85,4,7,4,'v'],
    ['h_capsicumaloo','Capsicum aloo curry (1 tsp oil)','150 g',150,3,20,6,'v'],
    ['h_alookurma','Aloo kurma (potato in coconut-peanut gravy)','150 g',190,4,22,10,'v'],
    ['h_eggtomato','Egg tomato curry (2 eggs in tomato gravy)','2 eggs + 100 g gravy',245,14,8,17,'e'],
  ],
  hyd_carb:[
    ['h_khichdi','Rice moong khichdi (kichidi), home, 1 tsp ghee','200 g',260,9,42,6,'v'],
    ['h_pohaplain','Poha (atukulu upma) with peanuts, 1 tsp oil','150 g cooked (40 g dry)',210,5,34,6,'v'],
    ['h_pulihora','Pulihora (tamarind rice) with peanuts','200 g',330,7,54,10,'v'],
    ['h_jeerarice','Jeera rice, 1 tsp ghee','150 g',225,4,42,4,'v'],
    ['h_curdrice','Curd rice (daddojanam) with 3% curd','200 g',230,8,36,5,'v'],
  ],
  pieces:[
    ['pc_egg1','Boiled egg, 1 whole','1 (50 g)',72,6,1,5,'e'],
    ['pc_white1','Egg white, 1','1 (33 g)',17,4,0,0,'e'],
    ['pc_om1','Omelette, 1 egg, 1/2 tsp oil','1 egg',115,8,1,9,'e'],
    ['pc_om2','Omelette, 2 eggs, 1 tsp oil','2 eggs',190,14,1,15,'e'],
    ['pc_om3','Omelette, 3 eggs, 1 tsp oil','3 eggs',270,20,2,21,'e'],
    ['pc_bread1','Bread, whole wheat, 1 slice','1 slice (35 g)',80,4,14,1,'v'],
    ['pc_toast1','Toast with 1 tsp butter, 1 slice','1 slice',115,4,14,5,'v'],
    ['pc_choc80','Dark chocolate 80%, 1 square','1 square (5 g)',30,0,2,2,'v'],
    ['pc_choc70','Dark chocolate 70%, 1 square','1 square (10 g)',58,1,5,4,'v'],
    ['pc_roti1','Roti / phulka, 1','1 (30 g)',70,2,14,1,'v'],
    ['pc_cheese1','Cheese slice, 1','1 (20 g)',62,4,1,5,'v'],
    ['pc_almond10','Almonds, 10','10 (12 g)',70,3,3,6,'v'],
    ['pc_date1','Date, 1','1 (7 g)',20,0,5,0,'v'],
    ['pc_swcracker','Sweet potato cracker, RW Garcia 3 seed, 1','1 (1.75 g)',9,0.1,1.1,0.4,'v'],
    ['pc_falafel1','Falafel patty, Hannah organic (Costco), 1','1 (32 g)',70,2,9,3,'v'],
    ['pc_crackerpizza','Cracker pizza: 28 sweet potato crackers, 40 g mozzarella, 1/2 bell pepper, green chilli, 1 tbsp sriracha, 1 tbsp ranch','1 serving',465,13,40,28,'v'],
    ['pc_sriracha','Sriracha, 1 tbsp','1 tbsp (15 g)',15,0,3,0,'v'],
    ['pc_ranch','Ranch dressing, 1 tbsp','1 tbsp (15 g)',65,0,1,7,'v'],
  ],
  bf2:[
    ['bf_idli1','Idli, 1','1 (40 g)',58,2,12,0,'v'],
    ['bf_dosa1','Plain dosa, 1 (1 tsp oil)','1 (90 g)',130,3,20,4,'v'],
    ['bf_setdosa1','Set dosa, 1','1 (60 g)',90,2,15,2,'v'],
    ['bf_uttapam1','Onion or tomato uttapam, 1','1 (120 g)',180,4,28,6,'v'],
    ['bf_pesarattu1','Pesarattu, 1 medium','1 (80 g)',110,6,14,3,'v'],
    ['bf_mlapesarattu','Pesarattu with upma inside (MLA pesarattu), 1','1',230,7,32,7,'v'],
    ['bf_vada1','Medu vada / garelu, 1','1 (45 g)',110,3,10,7,'v'],
    ['bf_punugulu','Punugulu, 5','5 (50 g)',150,3,18,8,'v'],
    ['bf_bonda1','Aloo bonda / batata vada, 1','1 (60 g)',100,2,12,5,'v'],
    ['bf_upma1','Rava upma, 1 cup','1 cup (150 g)',200,4,30,7,'v'],
    ['bf_poha1','Poha / atukulu upma, 1 cup','1 cup (150 g)',180,3,32,5,'v'],
    ['bf_pongal1','Ven pongal, 1 cup','1 cup (200 g)',260,7,38,8,'v'],
    ['bf_paratha1','Plain paratha, 1 (with ghee)','1 (80 g)',250,5,35,10,'v'],
    ['bf_alooparatha1','Aloo paratha, 1','1 (120 g)',290,6,40,11,'v'],
    ['bf_puri1','Puri, 1','1 (30 g)',150,3,16,9,'v'],
    ['bf_cereal1','Breakfast cereal, dry, 1 cup (add milk separately)','1 cup (30 g)',110,2,25,1,'v'],
    ['bf_pancake1','Pancake, 1 medium, plain','1 (40 g)',90,2,15,2,'v'],
    ['bf_waffle1','Waffle, 1, plain','1 (75 g)',220,6,25,11,'v'],
    ['bf_oatsplain','Oats cooked in water','40 g dry',150,5,27,3,'v'],
    ['bf_chai1','Tea with milk, 1 cup, 1 tsp sugar','1 cup (200 ml)',60,2,8,2,'v'],
    ['bf_coffeemilk1','Coffee with milk, 1 cup, 1 tsp sugar','1 cup (200 ml)',60,2,7,2,'v'],
    ['bf_filtercoffee','Filter coffee, 1 small cup','1 (120 ml)',70,2,9,3,'v'],
  ],
  side2:[
    ['sd_peanutch1','Peanut chutney, 1 tbsp','1 tbsp (15 g)',35,2,2,3,'v'],
    ['sd_coconutch1','Coconut chutney, 1 tbsp','1 tbsp (15 g)',30,1,2,3,'v'],
    ['sd_gingerch1','Ginger (allam) chutney, 1 tbsp','1 tbsp (15 g)',35,0,6,1,'v'],
    ['sd_tomatoch1','Tomato chutney, 1 tbsp','1 tbsp (15 g)',20,1,3,1,'v'],
    ['sd_idlipodi','Idli podi with 1 tsp oil, 1 tbsp','1 tbsp + 1 tsp oil',75,2,5,5,'v'],
    ['sd_sambarhalf','Sambar, half cup','100 ml',60,3,8,2,'v'],
    ['sd_jam1','Jam, 1 tbsp','1 tbsp (20 g)',50,0,13,0,'v'],
    ['sd_maple1','Maple syrup, 1 tbsp','1 tbsp (20 g)',52,0,13,0,'v'],
    ['sd_nutella1','Nutella, 1 tbsp','1 tbsp (19 g)',100,1,11,6,'v'],
    ['sd_soy1','Soy sauce, 1 tbsp','1 tbsp (16 g)',10,1,1,0,'v'],
    ['sd_hummus2','Hummus, 2 tbsp','2 tbsp (30 g)',70,2,4,5,'v'],
    ['sd_salsa2','Salsa, 2 tbsp','2 tbsp (30 g)',10,0,2,0,'v'],
    ['sd_guac2','Guacamole, 2 tbsp','2 tbsp (30 g)',50,1,3,4,'v'],
    ['sd_guacveg','Guacamole with onion and bell pepper','100 g',130,2,8,10,'v'],
    ['sd_sourcream1','Sour cream, 1 tbsp','1 tbsp (15 g)',25,0,1,2,'v'],
    ['sd_creamcheese1','Cream cheese, 1 tbsp','1 tbsp (15 g)',50,1,1,5,'v'],
    ['sd_onionraw','Raw onion, 1/4 cup','40 g',15,0,4,0,'v'],
  ],
  snack2:[
    ['sn_popair','Popcorn, air-popped or Kirkland light, 3 cups','3 cups (24 g)',95,3,19,1,'v'],
    ['sn_popmw','Microwave butter popcorn, whole bag','1 bag (85 g)',400,6,45,24,'v'],
    ['sn_popskinny','SkinnyPop popcorn','1 cup (8 g)',40,1,4,3,'v'],
    ['sn_popmovie','Movie theatre popcorn, small, with butter','1 small',480,6,45,32,'v'],
    ['sn_chips','Potato chips (Lay\'s), small bag or a handful','28 g',160,2,15,10,'v'],
    ['sn_doritos','Doritos / Cheetos','28 g',150,2,18,8,'v'],
    ['sn_tortilla','Tortilla chips, plain','28 g (12 chips)',140,2,19,7,'v'],
    ['sn_pringles','Pringles','15 chips (28 g)',150,1,16,9,'v'],
    ['sn_veggiestraw','Veggie straws','28 g (38 straws)',130,0,17,7,'v'],
    ['sn_pretzel','Pretzels','30 g',110,3,23,1,'v'],
    ['sn_protchips','Quest protein chips, 1 bag','1 bag (32 g)',140,19,5,5,'v'],
    ['sn_mixture','Mixture / chivda / boondi','30 g',150,4,15,9,'v'],
    ['sn_bananachips','Banana chips','30 g',150,1,17,10,'v'],
    ['sn_khakra','Khakra, 1','1 (12 g)',50,2,8,2,'v'],
    ['sn_samosa','Samosa, 1 medium','1 (100 g)',260,5,30,14,'v'],
    ['sn_pakora','Onion pakora / bajji, 4 pieces','4 (80 g)',220,5,22,13,'v'],
    ['sn_bhel','Bhel puri','1 cup',200,5,35,5,'v'],
    ['sn_panipuri','Pani puri, 6','6',180,3,30,6,'v'],
    ['sn_chikki','Peanut chikki, 1 piece','1 (25 g)',120,3,15,6,'v'],
    ['sn_laddu','Besan or rava laddu, 1','1 (40 g)',170,3,22,8,'v'],
    ['sn_mysorepak','Mysore pak, 1 piece','1 (40 g)',190,2,22,11,'v'],
    ['sn_gulab','Gulab jamun, 1','1 (40 g)',150,2,25,5,'v'],
    ['sn_kulfi','Kulfi, 1','1 (80 g)',150,4,16,8,'v'],
    ['sn_icecream','Ice cream, 1/2 cup','1/2 cup (70 g)',140,2,17,7,'v'],
    ['sn_parleg','Parle-G biscuits, 4','4 (19 g)',85,2,15,2,'v'],
    ['sn_marie','Marie biscuits, 2','2 (12 g)',55,1,9,1,'v'],
    ['sn_digestive','Digestive biscuit, 1','1 (14 g)',70,1,9,3,'v'],
    ['sn_oreo','Oreo cookies, 3','3 (34 g)',160,1,25,7,'v'],
    ['sn_cookie','Chocolate chip cookie, 1','1 (30 g)',140,2,19,7,'v'],
    ['sn_ricecake','Rice cake, 1','1 (9 g)',35,1,7,0,'v'],
    ['sn_granola','Granola bar (Nature Valley), 2-bar pack','1 pack (42 g)',190,3,29,7,'v'],
    ['sn_kind','KIND nut bar, 1','1 (40 g)',180,6,16,12,'v'],
    ['sn_trail','Trail mix','30 g',140,4,13,9,'v'],
    ['sn_seaweed','Seaweed snack, 1 pack','1 pack (5 g)',25,1,1,2,'v'],
    ['sn_nachos','Nachos with cheese, small plate','1 plate',320,9,30,18,'v'],
    ['sn_hummuscr','Hummus 2 tbsp + 10 crackers','1 serving',170,5,20,8,'v'],
  ],
  bf3:[
    ['bs_idli1','Idli, 1','1 (40 g)',40,1,8,0,'v'],
    ['bs_pesarattu1','Pesarattu, 1 medium (1 tsp oil)','1 (80 g)',130,6,18,4,'v'],
    ['bs_setdosa1','Set dosa, 1','1 (60 g)',100,2,18,2,'v'],
    ['bs_uttapam1','Onion uttapam, 1','1 (120 g)',190,5,30,5,'v'],
    ['bs_vada1','Medu vada / garelu, 1','1 (50 g)',130,4,13,7,'v'],
    ['bs_upma1','Rava upma, 1 cup cooked','1 cup (150 g)',210,5,32,7,'v'],
    ['bs_pongal1','Ven pongal, 1 cup','1 cup (200 g)',260,8,40,8,'v'],
    ['bs_poha1','Poha, 1 cup cooked','1 cup (150 g)',180,4,30,5,'v'],
    ['bs_puri1','Puri, 1','1 (30 g)',120,2,15,6,'v'],
    ['bs_paratha1','Plain paratha, 1','1 (70 g)',200,5,30,7,'v'],
    ['bs_alooparatha1','Aloo paratha, 1','1 (100 g)',250,6,36,9,'v'],
    ['bs_chilla1','Besan chilla, 1','1 (60 g)',110,5,12,4,'v'],
    ['bs_cornflakes','Cornflakes, dry','30 g (1 cup)',110,2,25,0,'v'],
    ['bs_oats40','Oats, dry','40 g',150,5,27,3,'v'],
  ],
  side3:[
    ['sd_tomatochutney','Tomato chutney','2 tbsp (30 g)',45,1,5,3,'v'],
    ['sd_mintchutney','Mint coriander chutney','2 tbsp (30 g)',20,1,3,0,'v'],
    ['sd_sambar1','Sambar, 1 cup','1 cup (200 g)',150,7,22,4,'v'],
    ['sd_rasam1','Rasam, 1 cup','1 cup (200 g)',60,2,8,2,'v'],
    ['sd_ghee1','Ghee, 1 tsp','1 tsp (5 g)',45,0,0,5,'v'],
    ['sd_oil1','Cooking oil, 1 tsp','1 tsp (5 g)',40,0,0,5,'v'],
    ['sd_butter1','Butter, 1 tsp','1 tsp (5 g)',35,0,0,4,'v'],
    ['sd_pb1','Peanut butter, 1 tbsp','1 tbsp (16 g)',95,4,3,8,'v'],
    ['sd_mayo1','Mayonnaise, 1 tbsp','1 tbsp (15 g)',90,0,0,10,'v'],
    ['sd_ketchup1','Ketchup, 1 tbsp','1 tbsp (17 g)',20,0,5,0,'v'],
    ['sd_pickle1','Avakaya / pickle, 1 tsp','1 tsp (8 g)',20,0,1,2,'v'],
    ['sd_podi1','Karam / kandi podi, dry, 1 tsp','1 tsp (5 g)',20,1,2,1,'v'],
    ['sd_sugar1','Sugar, 1 tsp','1 tsp (4 g)',16,0,4,0,'v'],
    ['sd_jaggery1','Jaggery, 1 tbsp','1 tbsp (15 g)',55,0,14,0,'v'],
    ['sd_honey1','Honey, 1 tsp','1 tsp (7 g)',20,0,6,0,'v'],
  ],
  carb2:[
    ['cs_rice1cup','Rice, cooked, 1 cup','1 cup (160 g)',210,4,45,0,'v'],
    ['cs_rice05cup','Rice, cooked, 1/2 cup','1/2 cup (80 g)',105,2,23,0,'v'],
    ['cs_chapati1','Chapati, 1, no ghee','1 (35 g)',80,3,16,1,'v'],
  ],
  snack3:[
    ['sn_pop1cup','Popcorn, air-popped, 1 cup','1 cup (8 g)',30,1,6,0,'v'],
    ['sn_popbutter1cup','Microwave butter popcorn, 1 cup','1 cup (10 g)',50,1,5,3,'v'],
    ['sn_peanuts1tbsp','Peanuts, roasted, 1 tbsp','1 tbsp (10 g)',58,3,2,5,'v'],
  ],
  hyd_prot2:[
    ['h_eggbhurji','Egg bhurji (2 whole eggs, onion, tomato, 1 tsp oil)','2 eggs',210,13,4,15,'e'],
    ['h_paneerbhurji','Paneer bhurji (100 g paneer, onion, tomato, 1 tsp oil)','150 g',300,18,8,21,'v'],
    ['h_tofu','Tofu, pan-fried plain (1 tsp oil)','150 g',210,20,4,13,'v'],
    ['h_tofucurry','Tofu curry with tadka gravy','200 g',250,20,10,15,'v'],
  ],
  hyd_prot3:[
    ['c_tandoori','Tandoori chicken, home or restaurant, skin off','2 pieces (200 g)',300,42,4,13,'n'],
    ['c_grillbreast','Grilled chicken breast, plain','150 g',245,46,0,6,'n'],
    ['c_breastcurry','Chicken breast curry, home (kodi kura)','150 g',240,38,5,8,'n'],
    ['c_thighcurry','Chicken thigh (boneless) curry, home','150 g',290,30,5,17,'n'],
    ['c_legs2','Chicken legs / drumsticks, skinless, 2 pieces','2 (about 180 g with bone)',230,30,2,11,'n'],
    ['c_wings6','Chicken wings, baked or air-fried, 6 pieces','6 wings (about 200 g)',430,36,2,30,'n'],
    ['c_wingsfried','Chicken wings, restaurant fried, 6 pieces','6 wings',600,34,18,42,'tn'],
    ['c_chk65','Chicken 65 / chicken pakoda, restaurant','150 g',380,28,16,23,'tn'],
    ['c_keema','Chicken keema with peas','150 g',250,28,6,12,'n'],
    ['c_thighair1','Chicken thigh, air fryer, skinless, boneless','1 (110 g)',190,27,0,9,'n'],
    ['c_thighairskin1','Chicken thigh, air fryer, skin on','1 (120 g)',250,26,0,16,'n'],
    ['c_thighgrill','Chicken thigh, grilled or tandoori, boneless','100 g',175,24,1,8,'n'],
    ['c_kebab1','Chicken seekh kebab, 1 skewer','1 (60 g)',110,13,2,6,'n'],
    ['c_tikka','Chicken tikka pieces, grilled','100 g',165,26,2,6,'n'],
    ['c_wing1','Chicken wing, baked or air-fried','1 (35 g)',72,6,0,5,'n'],
    ['c_drum1','Chicken drumstick with bone, skinless, baked or air-fried','1 (90 g)',115,15,1,5,'n'],
    ['c_shawarma','Chicken shawarma meat, no bread','100 g',180,22,3,9,'n'],
    ['c_strips','Grilled chicken strips, plain (salad or crackers)','100 g',165,30,0,4,'n'],
    ['c_popcornchk','Popcorn chicken / nuggets, air fryer','100 g',260,17,16,14,'tn'],
    ['c_legq1','Chicken leg quarter, air fryer, bone in with skin','1 (250 g)',300,36,0,17,'n'],
    ['c_legqskinless','Chicken leg quarter, air fryer, skin removed','1 (250 g)',230,35,0,10,'n'],
    ['p_soyasnack','Soya chunks snack, air fryer with masala','30 g dry',115,15,9,2,'v'],
    ['c_pesarapappudal','Pesara pappu (moong dal) plain, no tadka','150 g',150,10,24,2,'v'],
    ['c_pesarapappufry','Pesara pappu podi / dry moong dal fry','100 g',170,11,22,5,'v'],
  ],
  ca_bf:[
    ['ca_eggs2toast','2 scrambled eggs on whole wheat toast','2 eggs + 1 slice',260,17,16,14,'e'],
    ['ca_omelette3','3-egg omelette with cheese and vegetables','1 (about 220 g)',390,27,6,28,'e'],
    ['ca_eggwhites','Egg whites, scrambled','150 g (5 whites)',80,17,1,0,'e'],
    ['ca_oatmeal','Oatmeal cooked in milk','1 bowl (250 g)',230,10,36,6,'v'],
    ['ca_overnight','Overnight oats with chia and berries','1 jar (300 g)',340,14,48,10,'v'],
    ['ca_gyparfait','Greek yogurt parfait with granola and berries','1 (250 g)',290,18,36,8,'v'],
    ['ca_cottage','Cottage cheese 2% with fruit','1 cup (225 g)',220,24,16,6,'v'],
    ['ca_proteinpancake','Protein pancakes with maple syrup','3 pancakes',420,28,52,10,'e'],
    ['ca_pancakes','Pancakes with butter and maple syrup','2 pancakes',380,8,58,12,'e'],
    ['ca_bagel','Bagel with cream cheese','1 (110 g)',380,12,56,12,'v'],
    ['ca_pbtoast','Peanut butter and banana toast','1 slice + 1 tbsp + 1/2 banana',260,8,34,11,'v'],
    ['ca_avotoast','Avocado toast with egg','1 slice + 1/2 avocado + 1 egg',320,12,26,20,'e'],
    ['ca_cereal','Cereal with 2% milk','1 bowl (40 g + 200 ml)',260,9,46,5,'v'],
    ['ca_bfsandwich','Breakfast sandwich: egg, cheese, English muffin','1',340,18,30,16,'e'],
    ['ca_timsbfsand','Tim Hortons breakfast sandwich, egg and cheese','1',340,17,31,16,'e'],
    ['ca_timsbagel','Tim Hortons everything bagel with cream cheese','1',430,14,60,15,'v'],
    ['ca_protsmoothie','Protein smoothie: whey, banana, berries, milk','1 (450 ml)',350,30,42,6,'v'],
    ['ca_breakfastburrito','Breakfast burrito: eggs, cheese, beans, salsa','1 (250 g)',480,24,46,22,'e'],
  ],
  ca_main:[
    ['ca_chkbreast','Grilled chicken breast','150 g',245,46,0,5,'n'],
    ['ca_chkthighroast','Roast chicken thigh, skin on','1 (120 g)',250,26,0,16,'n'],
    ['ca_rotisserie','Costco rotisserie chicken, skinless','150 g',250,40,0,9,'n'],
    ['ca_rotisserieskin','Costco rotisserie chicken, with skin','150 g',330,38,0,19,'n'],
    ['ca_turkeybreast','Turkey breast, roasted or deli','100 g',135,28,2,2,'n'],
    ['ca_salmon','Baked salmon fillet','150 g',310,34,0,19,'n'],
    ['ca_tilapia','Baked white fish (tilapia, cod)','150 g',165,35,0,2,'n'],
    ['ca_shrimp','Shrimp, grilled or sauteed','150 g',170,34,1,3,'n'],
    ['ca_chickenburger','Grilled chicken burger with bun','1',480,36,42,18,'n'],
    ['ca_turkeyburger','Turkey burger with bun','1',460,32,40,18,'n'],
    ['ca_veggieburger','Veggie burger with bun','1',420,18,52,14,'v'],
    ['ca_chkwrap','Grilled chicken wrap with vegetables','1 (280 g)',480,34,46,16,'n'],
    ['ca_subway6','Subway 6 inch turkey or chicken sub','1',360,24,46,8,'n'],
    ['ca_subway12','Subway footlong chicken sub','1',700,48,92,14,'n'],
    ['ca_chksalad','Chicken Caesar salad','1 bowl (350 g)',520,38,14,34,'n'],
    ['ca_cobbsalad','Cobb salad with egg and chicken','1 bowl (350 g)',480,36,10,32,'n'],
    ['ca_gardensalad','Garden salad with vinaigrette','1 bowl (250 g)',150,3,12,10,'v'],
    ['ca_sweetkale','Sweet Kale salad kit with dressing','1 serving (100 g)',150,3,12,10,'v'],
    ['ca_quinoabowl','Quinoa bowl with roasted vegetables and chickpeas','1 bowl (400 g)',520,18,72,18,'v'],
    ['ca_burritobowl','Burrito bowl: rice, beans, chicken, salsa, cheese','1 (500 g)',680,42,72,24,'n'],
    ['ca_burritobowlveg','Burrito bowl: rice, beans, fajita veg, guacamole','1 (500 g)',620,20,86,22,'v'],
    ['ca_pastachk','Pasta with grilled chicken and tomato sauce','1 plate (350 g)',560,40,62,14,'n'],
    ['ca_macncheese','Mac and cheese','1 bowl (300 g)',540,20,58,24,'v'],
    ['ca_pizza2','Pizza, 2 slices (large, cheese or veg)','2 slices',560,24,64,22,'v'],
    ['ca_pizzachk2','Pizza, 2 slices (chicken or pepperoni-free meat)','2 slices',620,32,62,26,'n'],
    ['ca_stirfry','Chicken stir-fry with vegetables and rice','1 plate (400 g)',560,36,62,16,'n'],
    ['ca_tofustirfry','Tofu stir-fry with vegetables and rice','1 plate (400 g)',480,24,64,14,'v'],
    ['ca_sheetpan','Sheet-pan chicken with potatoes and broccoli','1 plate (400 g)',520,42,38,20,'n'],
    ['ca_chili','Chicken or turkey chili with beans','1 bowl (350 g)',380,34,36,10,'n'],
    ['ca_vegchili','Three-bean vegetarian chili','1 bowl (350 g)',320,16,52,6,'v'],
    ['ca_lentilsoup','Lentil soup','1 bowl (350 g)',260,16,40,4,'v'],
    ['ca_chksoup','Chicken noodle soup','1 bowl (350 g)',220,16,24,6,'n'],
    ['ca_fishtacos','Fish tacos, 2','2 tacos',460,28,46,18,'n'],
    ['ca_chktacos','Chicken tacos, 2 (soft)','2 tacos',440,30,42,16,'n'],
    ['ca_poutine','Poutine, small','1 small (300 g)',620,16,66,34,'v'],
    ['ca_grilledcheese','Grilled cheese sandwich','1',420,16,36,24,'v'],
    ['ca_tunasandwich','Tuna salad sandwich, whole wheat','1',420,28,38,16,'n'],
    ['ca_eggsandwich','Egg salad sandwich, whole wheat','1',400,18,36,20,'e'],
    ['ca_pbj','Peanut butter and jam sandwich','1',380,12,46,16,'v'],
  ],
  ca_side:[
    ['ca_bakedpotato','Baked potato, plain','1 medium (175 g)',160,4,36,0,'v'],
    ['ca_sweetpotatofries','Sweet potato fries, air fryer','150 g',260,3,42,9,'v'],
    ['ca_fries','French fries, restaurant','1 medium (120 g)',380,4,50,18,'v'],
    ['ca_mashed','Mashed potatoes with butter','1 cup (210 g)',240,4,36,9,'v'],
    ['ca_brownrice','Brown rice, cooked','1 cup (195 g)',215,5,45,2,'v'],
    ['ca_quinoa','Quinoa, cooked','1 cup (185 g)',220,8,39,4,'v'],
    ['ca_roastveg','Roasted vegetables with olive oil','200 g',180,4,20,10,'v'],
    ['ca_steamedbroccoli','Steamed broccoli','150 g',50,4,8,0,'v'],
    ['ca_cornonthecob','Corn on the cob with butter','1',150,4,24,6,'v'],
    ['ca_coleslaw','Coleslaw','1 cup (120 g)',160,1,14,12,'v'],
    ['ca_garlicbread','Garlic bread','2 slices',280,6,34,13,'v'],
    ['ca_dinnerroll','Dinner roll with butter','1',140,4,20,5,'v'],
  ],
  ca_snack:[
    ['ca_applepb','Apple slices with peanut butter','1 apple + 1 tbsp',190,4,28,8,'v'],
    ['ca_carrotshummus','Carrots and cucumber with hummus','150 g + 3 tbsp',160,5,18,8,'v'],
    ['ca_cheesecrackers','Cheese and crackers','30 g + 6 crackers',250,9,18,16,'v'],
    ['ca_trailmix','Trail mix','1/4 cup (40 g)',200,6,16,14,'v'],
    ['ca_beefjerky','Turkey or chicken jerky','30 g',100,14,4,2,'n'],
    ['ca_hardboiled2','2 hard-boiled eggs','2',140,12,1,10,'e'],
    ['ca_proteinshake','Premier Protein or Fairlife shake','1 bottle (325 ml)',160,30,4,3,'v'],
    ['ca_gy0','Greek yogurt 0%, plain','175 g',100,18,6,0,'v'],
    ['ca_skyr','Skyr, plain','175 g',110,19,7,0,'v'],
    ['ca_stringcheese','String cheese','1 (24 g)',80,6,1,6,'v'],
    ['ca_babybel','Babybel, light','1',50,6,0,3,'v'],
    ['ca_popcornbag','Microwave popcorn, light','1 bag (80 g popped)',330,9,52,10,'v'],
    ['ca_pretzels','Pretzels','30 g',110,3,23,1,'v'],
    ['ca_granolabar','Granola bar','1 (35 g)',150,3,24,5,'v'],
    ['ca_ricecakes','Rice cakes with peanut butter','2 + 1 tbsp',170,5,20,9,'v'],
    ['ca_edamame','Edamame, steamed','1 cup (155 g)',190,18,14,8,'v'],
    ['ca_roastedchickpeas','Roasted chickpeas','40 g',160,7,22,5,'v'],
    ['ca_bananamuffin','Muffin, bakery (banana, blueberry)','1 (110 g)',420,6,58,18,'v'],
    ['ca_timbits','Timbits','5',350,5,45,17,'v'],
    ['ca_timsdd','Tim Hortons double double','1 medium',140,2,22,5,'v'],
    ['ca_latte','Latte with 2% milk','1 medium (350 ml)',150,10,14,6,'v'],
    ['ca_coffeeblack','Coffee, black or with a splash of milk','1 cup',10,0,1,0,'v'],
    ['ca_icedcapp','Tim Hortons iced capp','1 small',250,3,38,10,'v'],
    ['ca_orangejuice','Orange juice','250 ml',110,2,26,0,'v'],
    ['ca_beer','Beer, regular','1 can (355 ml)',150,1,13,0,'v'],
    ['ca_wine','Wine','1 glass (150 ml)',125,0,4,0,'v'],
  ],
  ni_main:[
    ['ni_butterchk','Butter chicken','1 bowl (200 g)',390,28,10,26,'n'],
    ['ni_chktikkamasala','Chicken tikka masala','1 bowl (200 g)',340,30,10,20,'n'],
    ['ni_tandoorihalf','Tandoori chicken, half','about 300 g with bone',420,58,4,18,'n'],
    ['ni_seekh2','Seekh kebab, chicken, 2','2 (120 g)',220,26,4,12,'n'],
    ['ni_chkcurry','Home-style chicken curry, North Indian','1 bowl (200 g)',300,28,8,17,'n'],
    ['ni_keemamatar','Keema matar (chicken keema with peas)','1 bowl (200 g)',320,30,10,18,'n'],
    ['ni_eggbhurji','Egg bhurji, 2 eggs','1 bowl (150 g)',230,14,6,17,'e'],
    ['ni_paneerbm','Paneer butter masala','1 bowl (200 g)',380,16,14,30,'v'],
    ['ni_palakpaneer','Palak paneer','1 bowl (200 g)',300,16,10,22,'v'],
    ['ni_shahipaneer','Shahi paneer','1 bowl (200 g)',400,15,14,32,'v'],
    ['ni_paneertikka','Paneer tikka, grilled','6 cubes (150 g)',330,22,8,24,'v'],
    ['ni_daltadka','Dal tadka (yellow dal)','1 bowl (200 g)',200,10,26,6,'v'],
    ['ni_dalmakhani','Dal makhani','1 bowl (200 g)',290,12,30,14,'v'],
    ['ni_rajma','Rajma masala','1 bowl (200 g)',240,11,36,6,'v'],
    ['ni_cholemasala','Chole masala','1 bowl (200 g)',260,11,36,8,'v'],
    ['ni_aloogobi','Aloo gobi','1 bowl (200 g)',210,5,26,10,'v'],
    ['ni_bhindimasala','Bhindi masala','1 bowl (150 g)',150,3,12,10,'v'],
    ['ni_baingan','Baingan bharta','1 bowl (150 g)',160,3,14,10,'v'],
    ['ni_mixveg','Mixed vegetable curry','1 bowl (200 g)',190,5,22,9,'v'],
    ['ni_kadhi','Kadhi pakora','1 bowl (200 g)',260,8,22,15,'v'],
    ['ni_sarson','Sarson ka saag with makki roti','1 bowl + 1 roti',380,10,44,18,'v'],
  ],
  ni_bread:[
    ['ni_naan','Naan, plain','1 (90 g)',260,8,46,5,'v'],
    ['ni_butternaan','Butter naan','1 (95 g)',310,8,46,10,'v'],
    ['ni_garlicnaan','Garlic naan','1 (95 g)',300,8,47,8,'v'],
    ['ni_tandooriroti','Tandoori roti','1 (60 g)',150,5,30,1,'v'],
    ['ni_paratha','Plain paratha','1 (80 g)',260,5,34,12,'v'],
    ['ni_alooparatha','Aloo paratha with butter','1 (130 g)',330,7,46,13,'v'],
    ['ni_paneerparatha','Paneer paratha','1 (130 g)',360,13,42,15,'v'],
    ['ni_bhatura','Bhatura','1 (90 g)',300,6,38,14,'v'],
    ['ni_kulcha','Kulcha, plain','1 (80 g)',240,7,42,4,'v'],
    ['ni_jeerarice','Jeera rice','1 bowl (200 g)',300,5,54,7,'v'],
    ['ni_vegpulao','Veg pulao','1 bowl (250 g)',350,7,58,10,'v'],
    ['ni_chkbiryani','Chicken biryani, North Indian style','1 plate (350 g)',560,30,70,18,'n'],
    ['ni_raita','Raita (cucumber, boondi)','1 bowl (120 g)',80,4,8,3,'v'],
  ],
  ni_snack:[
    ['ni_samosa','Samosa','1 (100 g)',260,5,30,14,'v'],
    ['ni_pakora','Vegetable pakora','4 (100 g)',280,6,24,18,'v'],
    ['ni_chaat','Papdi or bhel chaat','1 plate (150 g)',300,7,42,12,'v'],
    ['ni_dahibhalla','Dahi bhalla','2 (180 g)',260,9,30,12,'v'],
    ['ni_cholebhature','Chole bhature','2 bhature + chole',760,18,96,34,'v'],
    ['ni_lassi','Lassi, sweet','1 glass (250 ml)',220,7,36,5,'v'],
    ['ni_chai','Masala chai with milk and sugar','1 cup (150 ml)',80,2,12,3,'v'],
  ],
  // v17.1 eating out and treats people actually have: Tim Hortons, McDonald's, Subway, Osmow's, pizza, wraps, waffles, chocolate, candy, cake. Chain figures are from the chains' own Canadian nutrition sheets, rounded; generic items are typical servings.
  eo_treat:[
    ['eo_timbit','Tim Hortons Timbit','1 (18 g)',70,1,9,3,'v'],
    ['eo_timbits10','Tim Hortons Timbits, 10 pack','10',700,8,90,32,'v'],
    ['eo_honeycruller','Tim Hortons honey cruller','1',290,3,37,15,'v'],
    ['eo_bostoncream','Tim Hortons Boston cream donut','1',250,4,35,10,'v'],
    ['eo_chocdip','Tim Hortons chocolate dip donut','1',210,4,33,7,'v'],
    ['eo_timmuffin','Tim Hortons muffin (blueberry, chocolate chip)','1',400,6,60,15,'v'],
    ['eo_timhash','Tim Hortons hash brown','1',130,1,15,8,'v'],
    ['eo_farmerswrap','Tim Hortons Farmer\'s breakfast wrap','1',470,22,44,23,'n'],
    ['eo_timsausmuffin','Tim Hortons sausage, egg and cheese English muffin','1',390,19,30,22,'n'],
    ['eo_timchkwrap','Tim Hortons crispy chicken wrap','1',400,17,42,18,'n'],
    ['eo_timchili','Tim Hortons chili','1 bowl',300,20,28,12,'n'],
    ['eo_bigmac','McDonald\'s Big Mac','1',580,25,45,33,'n'],
    ['eo_mcdouble','McDonald\'s McDouble','1',390,22,32,19,'n'],
    ['eo_qpc','McDonald\'s Quarter Pounder with cheese','1',530,30,41,28,'n'],
    ['eo_mcchicken','McDonald\'s McChicken','1',470,17,50,22,'n'],
    ['eo_jrchicken','McDonald\'s Junior Chicken','1',390,14,38,20,'n'],
    ['eo_nuggets6','McDonald\'s McNuggets, 6','6',270,15,16,17,'n'],
    ['eo_friess','McDonald\'s fries, small','1 small',230,3,30,11,'v'],
    ['eo_friesm','McDonald\'s fries, medium','1 medium',340,4,44,16,'v'],
    ['eo_eggmcmuffin','McDonald\'s Egg McMuffin','1',290,17,28,12,'n'],
    ['eo_sausmcmuffinegg','McDonald\'s Sausage McMuffin with egg','1',450,21,30,28,'n'],
    ['eo_mchash','McDonald\'s hash brown','1',150,1,16,9,'v'],
    ['eo_mcflurry','McDonald\'s McFlurry, Oreo, regular','1',510,12,76,17,'v'],
    ['eo_sub_turkey6','Subway 6" turkey breast','6 inch',280,18,40,4,'n'],
    ['eo_sub_teriyaki6','Subway 6" sweet onion chicken teriyaki','6 inch',370,25,55,5,'n'],
    ['eo_sub_tuna6','Subway 6" tuna','6 inch',480,20,40,25,'n'],
    ['eo_sub_veggie6','Subway 6" Veggie Delite','6 inch',230,8,42,3,'v'],
    ['eo_sub_meatball6','Subway 6" meatball marinara','6 inch',480,20,56,18,'n'],
    ['eo_sub_steak6','Subway 6" steak and cheese','6 inch',380,26,42,11,'n'],
    ['eo_sub_chkwrap','Subway rotisserie chicken wrap','1 wrap',540,36,55,18,'n'],
    ['eo_sub_cookie','Subway chocolate chip cookie','1',210,2,30,10,'v'],
    ['eo_osm_chkwrap','Osmow\'s chicken shawarma wrap, regular','1 wrap',730,40,60,36,'n'],
    ['eo_osm_rocks','Osmow\'s chicken on the rocks (rice, salad, sauces)','1 regular',950,45,95,40,'n'],
    ['eo_osm_salad','Osmow\'s chicken shawarma on salad','1 regular',480,40,20,26,'n'],
    ['eo_osm_falafelwrap','Osmow\'s falafel wrap','1 wrap',650,18,75,30,'v'],
    ['eo_shawarma_home','Chicken shawarma wrap, shop or home (pita, 120 g chicken, garlic sauce)','1 wrap (280 g)',520,35,48,20,'n'],
    ['eo_pizza_pep','Pizza, pepperoni, large chain slice','1 slice',300,13,35,12,'n'],
    ['eo_pizza_cheese','Pizza, cheese, large chain slice','1 slice',270,12,34,10,'v'],
    ['eo_pizza_veg','Pizza, veggie, large chain slice','1 slice',250,11,34,8,'v'],
    ['eo_pizza_pan','Pizza Hut pan pizza slice, pepperoni, large','1 slice',330,14,33,16,'n'],
    ['eo_pizza_personal','Personal pizza, 10 inch, pepperoni, whole','1 pizza',1100,45,120,45,'n'],
    ['eo_wrap_caesar','Chicken Caesar wrap','1 wrap',550,30,45,26,'n'],
    ['eo_wrap_grilled','Grilled chicken wrap, home (tortilla, 120 g chicken, veg, 1 tbsp sauce)','1 wrap',430,36,38,14,'n'],
    ['eo_wrap_hummus','Veggie hummus wrap','1 wrap',420,12,55,16,'v'],
    ['eo_wrap_paneerroll','Paneer kathi roll','1 roll',450,18,45,22,'v'],
    ['eo_wrap_chkroll','Chicken kathi roll','1 roll',420,25,40,16,'n'],
    ['eo_wrap_eggroll','Egg roll, Kolkata style','1 roll',350,14,38,15,'e'],
    ['eo_wrap_burrito','Breakfast burrito (egg, cheese, potato)','1',550,25,48,28,'e'],
    ['eo_waffle_syrup','Waffle with syrup and whipped cream','1',480,7,70,19,'e'],
    ['eo_gd_eggwrap','Grill Daddy (Milton) egg wrap with veggies and cheese','1 wrap',520,24,42,28,'e'],
    ['eo_eggwrap','Egg wrap, home (tortilla, 2 eggs, veg)','1 wrap',380,20,32,18,'e'],
    ['eo_vegwrap','Veggie wrap (tortilla, grilled veg, cheese or sauce)','1 wrap',400,12,50,17,'v'],
    ['eo_eggsandwich','Egg sandwich (2 slices, 2 eggs)','1',340,18,30,16,'e'],
    ['eo_eggsandwichcafe','Egg and cheese sandwich, café or diner','1',440,20,34,24,'e'],
    ['eo_chksandwich','Grilled chicken sandwich (bun, lettuce, mayo)','1',450,32,40,16,'n'],
    ['eo_homefries','Home fries (diner potatoes)','150 g',260,3,36,12,'v'],
    ['eo_waffle_nutella','Waffle with Nutella and strawberries','1',520,8,65,25,'e'],
    ['eo_waffle_eggo','Frozen toaster waffle (Eggo)','1',95,2,15,3,'v'],
    ['eo_pancake_syrup','Pancakes, 3, with syrup and butter','3',600,10,90,22,'e'],
    ['eo_croissant','Croissant, butter','1',270,5,31,14,'v'],
    ['eo_cookie_lg','Chocolate chip cookie, bakery size','1 (55 g)',250,3,34,12,'v'],
    ['eo_brownie','Brownie','1 (60 g)',250,3,35,12,'v'],
    ['eo_cupcake','Cupcake with frosting','1',320,3,45,14,'v'],
    ['eo_cake_choc','Chocolate cake, frosted','1 slice (100 g)',400,5,52,20,'v'],
    ['eo_cheesecake','Cheesecake','1 slice (100 g)',400,7,32,28,'v'],
    ['eo_icecream','Ice cream, 2 scoops','2 scoops (130 g)',270,4,32,14,'v'],
  ],
  eo_sweet:[
    ['eo_kitkat','KitKat, 4 finger','1 bar (45 g)',230,3,28,12,'v'],
    ['eo_snickers','Snickers','1 bar (48 g)',250,4,33,12,'v'],
    ['eo_mars','Mars bar','1 bar (51 g)',230,2,36,9,'v'],
    ['eo_dairymilk','Cadbury Dairy Milk','1 bar (42 g)',230,3,25,13,'v'],
    ['eo_ferrero','Ferrero Rocher','1 (12 g)',75,1,6,5,'v'],
    ['eo_milkchoc4','Milk chocolate, 4 squares','4 squares (25 g)',135,2,15,8,'v'],
    ['eo_skittles','Skittles, fun size','1 pack (18 g)',70,0,16,1,'v'],
    ['eo_toffee','Toffee or caramel','2 (20 g)',85,0,15,3,'v'],
    ['eo_mm','M&M\'s, fun size','1 pack (18 g)',90,1,13,4,'v'],
    ['eo_reeses','Reese\'s peanut butter cup','1 cup (21 g)',110,2,12,6,'v'],
  ],
  sweet:[
    ['sw_gulab1','Gulab jamun','1 piece with syrup (40 g)',150,2,25,5,'v'],
    ['sw_rasmalai1','Rasmalai','1 piece with milk (60 g)',140,5,18,6,'v'],
    ['sw_kheer','Kheer / payasam (rice or semiya)','1 small bowl (150 g)',240,6,38,7,'v'],
    ['sw_jalebi','Jalebi','2 pieces (50 g)',200,1,36,6,'v'],
    ['sw_mysorepak','Mysore pak','1 piece (40 g)',200,2,22,12,'v'],
    ['sw_dkm','Double ka meetha','1 small bowl (120 g)',330,6,45,14,'v'],
    ['sw_halwa','Carrot or sooji halwa','1 small bowl (100 g)',260,4,36,11,'v'],
    ['sw_bobbatlu','Bobbatlu / puran poli','1 piece (80 g)',260,6,44,7,'v'],
    ['sw_laddu_h','Laddu (motichoor, besan or rava)','1 piece (35 g)',150,3,20,7,'v'],
    ['sw_barfi','Barfi (milk, kaju or pista)','1 piece (30 g)',120,3,15,5,'v'],
    ['sw_choc_bar','Chocolate bar, regular','1 bar (45 g)',230,3,28,13,'v'],
    ['sw_choc_fun','Chocolate, fun size (Halloween)','1 piece (17 g)',85,1,11,4,'v'],
    ['sw_candy_hard','Hard candy / toffee','1 piece',20,0,5,0,'v'],
    ['sw_candy_gummy','Gummy candy','5 pieces (20 g)',70,1,16,0,'v'],
    ['sw_cookie','Cookie, bakery','1 (30 g)',140,2,19,6,'v'],
    ['sw_cake','Cake slice with frosting','1 slice (80 g)',300,3,42,13,'v'],
    ['sw_donut','Donut, glazed','1',250,3,30,13,'v'],
    ['sw_icecream','Ice cream','1 scoop (70 g)',150,2,18,8,'v'],
  ],
  hyd_snack2:[
    ['n_brazil','Brazil nuts (2 a day max, selenium)','2 nuts (10 g)',66,1.5,1,7,'v'],
    ['n_chia','Chia seeds, dry','10 g',49,2,4,3,'v'],
    ['n_sunflower','Sunflower seeds','20 g',116,4,4,10,'v'],
    ['n_pumpkin','Pumpkin seeds','20 g',112,6,2,10,'v'],
    ['n_flax','Flax seeds, ground','10 g',53,2,3,4,'v'],
    ['n_sesame','Sesame seeds / til','10 g',57,2,2,5,'v'],
    ['n_anjeer','Anjeer (dried fig)','2 figs (about 20 g)',50,1,13,0,'v'],
    ['n_dates2','Dates / khajur','2 (about 15 g)',45,0,12,0,'v'],
    ['n_raisins','Raisins / kismis','20 g',60,1,16,0,'v'],
    ['n_almonds10','Almonds','10 (12 g)',70,3,2,6,'v'],
    ['n_mixseeds','Mixed seeds (chia, pumpkin, sunflower, flax)','20 g',110,5,4,9,'v'],
    ['n_trail30','Trail mix: almonds, cashews, raisins, pumpkin seeds','30 g',150,4,13,10,'v'],
  ],
};
const GROUPCAT16={ca_bf:'bf',ca_main:'prot',ca_side:'carb',ca_snack:'snack',ni_main:'prot',ni_bread:'carb',ni_snack:'snack',eo_treat:'treat',eo_sweet:'sweet'};
for(const c0 in EXTRA){ const c=GROUPCAT16[c0]||(c0==='pieces'?'snack':c0.replace('hyd_','').replace(/\d$/,'')); EXTRA[c0].forEach(r=>{ F[r[0]]={id:r[0],n:r[1],g:r[2],k:r[3],p:r[4],c:r[5],f:r[6],t:r[7],cat:c}; CAT_OF[r[0]]=c; if(RAW[c]) RAW[c].push(r); }); }
// v15.7: duplicate library rows collapse into one visible entry. The hidden ids stay in F so old logs still compute,
// and suggestions/templates are redirected to the visible row with the portion scaled (REDIR[id] = [visible id, q factor]).
const REDIR={ b_eggs2:['k_eggs2',1], ca_hardboiled2:['k_eggs2',1], b_toast:['c_bread',1], t_puripotato:['b_puri',1], ca_timsdd:['eo_dd_med',1],
 // v18.0.2: size variants of the same dish fold into one row; portion chips cover the sizes. Logged history keeps its calories through the q factor.
 bf_oatsplain:['b_oats',1],b_granolasmall:['b_granola',0.6],b_bhurji:['p_eggbhurji',1],f_berries:['b_berries',1],t_sambarrice_h:['t_sambarrice',1.167],c_rice100:['c_rice150',0.667],cs_rice1cup:['c_rice150',1.067],cs_rice05cup:['c_rice150',0.533],ca_brownrice:['c_brown',1.3],c_millet100:['c_millet150',0.667],c_quinoa100:['c_quinoa150',0.667],ca_quinoa:['c_quinoa150',1.233],t_upmafull:['c_upma',2],p_fish120:['p_fish150',0.8],p_paneer80:['p_paneer100',0.8],ni_paneertikka:['p_ptikka',1.5],p_chana100:['p_chana200',0.5],s_pappu:['p_pappu',0.75],k_cottage:['p_cottage',0.667],p_mushpaneer:['p_mushpan',1.667],ca_skyr:['p_skyr',1.029],ca_edamame:['p_edamame',1.033],h_chickenfry:['p_chkfry',0.8],ni_palakpaneer:['p_palakpaneer2',1.333],v_beerakayacurry:['v_beerakaya',1],h_potatofry:['v_potatofry',0.667],h_dosakayapappu:['v_dosakayapappu',0.75],ni_aloogobi:['v_aloogobi',1.333],ni_rajma:['v_rajmamasala',1.333],sd_sambarhalf:['s_sambar',0.5],ni_raita:['s_raita',1.2],sd_ghee1:['s_ghee',1],ni_chkbiryani:['t_chkbir',0.933],t_vegbir200:['t_vegbir',0.571],sn_samosa:['t_samosa',1],ni_samosa:['t_samosa',1],k_peanut30:['k_peanuts',1],sn_peanuts1tbsp:['k_peanuts',0.333],sd_peanutch1:['h_peanutchutney',0.5],sd_coconutch1:['h_coconutchutney',0.5],ni_jeerarice:['h_jeerarice',1.333],bs_setdosa1:['bf_setdosa1',1],bs_vada1:['bf_vada1',1.111],bs_upma1:['bf_upma1',1],bf_paratha1:['ni_paratha',1],bs_paratha1:['ni_paratha',0.875],bs_alooparatha1:['bf_alooparatha1',0.833],sd_tomatoch1:['sd_tomatochutney',0.5],ca_pretzels:['sn_pretzel',1],ca_granolabar:['sn_granola',0.833],ca_trailmix:['sn_trail',1.333],ni_eggbhurji:['h_eggbhurji',1],ca_chkbreast:['c_grillbreast',1],t_chkbir200:['t_chkbir',0.571],p_vegbirleft:['t_vegbir',0.286],h_mandihalf:['h_mandi',0.5],p_chkveg120:['p_chkveg',0.9],p_fishveg120:['p_fishveg',0.9],
 k_gy:['p_gy170',1], k_gyberries:['b_gyberries',0.75], k_whey:['p_whey',1], s_curd100:['p_curd200',0.5], s_curd150:['p_curd200',0.75], d_curdbed:['p_curd200',0.5],
  p_milk300:['d_milk',1.5], c_roti2:['c_roti1',2], pc_roti1:['c_roti1',1], c_mroti2:['c_mroti1',2], p_eggc3:['p_eggc2',1.5], f_hbanana:['f_banana',0.5], n_almonds10:['k_almonds',0.67], pc_almond10:['k_almonds',0.67],
  v_sorakaya:['h_sorakaya',1], v_carrotfry:['h_carrotfry',1.5], v_beansfry:['h_beansfry',1.5], s_avakaya:['h_avakaya',1], s_podi:['h_podi',1],
  sn_laddu:['sw_laddu_h',1], sn_mysorepak:['sw_mysorepak',1], sn_gulab:['sw_gulab1',1],
  // v19.9: one row per dish. Duplicates fold into the home-style row; their logged history still counts exactly as logged.
  v_bhendi:['h_bhendifry',1.5], v_bhendifry:['h_bhendifry',1.5], v_bhendi40:['h_bhendifry',1], v_dondakaya:['h_dondafry',1.5], v_dondafry:['h_dondafry',1.5],
  ca_steamedbroccoli:['v_broccoli',1], p_chk150:['c_breastcurry',1], p_chk120:['c_breastcurry',0.8], p_chkthigh:['c_thighcurry',1],
  t_curdrice:['h_curdrice',1.5], pc_choc70:['k_choc',0.5], pc_choc80:['k_choc80',0.5], p_eggc2:['h_eggcurry',1], v_egg_fry:['h_eggfry',1],
  d_gybed:['ca_gy0',0.571], sn_icecream:['sw_icecream',1], c_idli2:['bf_idli1',2], bs_idli1:['bf_idli1',1], ca_latte:['eo_latte',1], ni_chai:['k_chai',1],
  b_oatsmilksmall:['b_oatsmilk',0.75], pc_om3:['pc_om2',1.5], p_paneerbm:['ni_paneerbm',0.75], bf_pesarattu1:['bs_pesarattu1',1],
  c_dosa1:['bf_dosa1',1], b_dosa2:['b_dosa1',2], b_poha:['h_pohaplain',1], s_pulusu:['h_pulusu',1], c_puri2:['bf_puri1',2], bs_puri1:['bf_puri1',1],
  bf_upma1:['b_upma',1], h_roti2:['c_roti1',2], cs_chapati1:['c_roti1',1], s_sambar:['h_sambar',1], sd_sambar1:['h_sambar',1],
  t_pongal:['bf_pongal1',1.25], bs_pongal1:['bf_pongal1',1], s_tomatochutney:['sd_tomatochutney',1], v_tomato:['h_tomatocurry',0.667], v_tomcurry:['h_tomatocurry',0.667],
  sn_trail:['n_trail30',1], t_vada:['bf_vada1',2], sn_pop1cup:['sn_popair',0.333], sn_popbutter1cup:['sn_popmw',0.125], k_cheesestick2:['k_cheesestick',2],
  p_tofu:['h_tofucurry',0.75], v_cabbagefry:['h_cabbagefry',1.5] };
// a redirect may point at a row that later folded too: follow it to the end so every hidden row lands on a visible one
for(const id in REDIR){ let [t,q]=REDIR[id], n=0; while(REDIR[t]&&n++<5){ q*=REDIR[t][1]; t=REDIR[t][0]; } REDIR[id]=[t,+q.toFixed(3)]; }
for(const id in REDIR){ if(F[id]) F[id].hidden=true; }
// v19.3: bowls, plates and glasses are not measures. Show the weight; where none is listed, it is one serving.
Object.values(F).forEach(it=>{ const m=(it.g||'').match(/^(\d+(?:\.\d+)?)\s*(?:small\s+|large\s+)?(?:bowls?|plates?|glass(?:es)?)\b\s*(?:\((.*)\))?\s*$/i); if(!m) return; const w=(m[2]||'').match(/^\s*(?:about\s*)?(\d+(?:\.\d+)?)\s*(g|ml)\s*$/i); it.g=w?w[1]+' '+w[2]:(+m[1]===1?'1 serving':m[1]+' servings'); });
function canon(x){ const r=REDIR[x.id]; return r&&F[r[0]] ? {id:r[0],q:+((x.q||1)*r[1]).toFixed(3)} : x; }
// v16.1: cuisines. Every row carries cu: a set of 'in' (Indian) and/or 'ca' (Canadian and American). Rows added for one cuisine get
// that tag; the older library is Indian home food, with the generic and western items (eggs, oats, salads, grilled chicken, snacks,
// chain items) tagged for both so a Canadian/American eater sees them too. Search always covers everything.
const CA_RX=/\b(egg|eggs|omelet|oat|oats|granola|bread|toast|sandwich|wrap|pasta|pizza|burger|salad|chicken breast|grilled|air fry|air-fry|whey|protein bar|cheese|yogurt|yoghurt|cracker|smoothie|cereal|pancake|bagel|wings|shawarma|falafel|hummus|tofu|salmon|tuna|fish|shrimp|milk|nuts|almond|walnut|cashew|pistachio|peanut|avocado|banana|apple|berries|orange|clementine|grapes|melon|watermelon|pear|kiwi|mango|popcorn|chips|cookie|cake|donut|ice cream|chocolate|candy|coffee|tea|water|quinoa|sweet potato|potato|broccoli|cauliflower|carrot|cucumber|spinach|mushroom|chickpea|lentil|soup|steak|turkey|costco|tim hortons|subway|rice cake|trail mix|edamame|skyr|cottage|cream|butter|jam|honey|maple|juice|beer|wine|soda|gym|tablet|lime)\b/i;
Object.values(F).forEach(it=>{ if(it.id.startsWith('ca_')) it.cu=/tim hortons|timbits|subway|pizza|wrap|burger|fries|shawarma|iced capp/i.test(it.n)?'in ca':'ca'; else if(it.id.startsWith('ni_')) it.cu='in'; else if(it.id.startsWith('eo_')) it.cu='in ca'; else it.cu = CA_RX.test(it.n) ? 'in ca' : 'in'; });
function cuOk(it){ const cs=P().cuisines||['in','ca']; if(cs.length>=2||!it.cu) return true; return it.cu.split(' ').includes(cs[0]); }
const CA_MEALS=[
  { name:'Breakfast', time:'8:00 am', nv:['ca_eggs2toast','ca_coffeeblack'], v:['ca_overnight','ca_coffeeblack'], vNoEgg:['ca_overnight','ca_coffeeblack'] },
  { name:'Mid-morning', time:'10:30 am', nv:['ca_gy0','f_apple'], v:['ca_gy0','f_apple'] },
  { name:'Lunch', time:'12:30 pm', nv:['ca_chkbreast','ca_quinoa','ca_gardensalad'], v:['ca_quinoabowl'] },
  { name:'Afternoon', time:'3:30 pm', nv:['ca_applepb'], v:['ca_applepb'] },
  { name:'Gym', time:'5:00 to 6:00 pm', nv:['g_gym'], v:['g_gym'] },
  { name:'Dinner', time:'7:00 pm', nv:['ca_sheetpan'], v:['ca_tofustirfry'] },
];
// Every dish in the library is also searchable as an ingredient in the custom builder, converted to per 100 g (or per piece)
(function(){ const have=new Set(ING.map(x=>x[0].toLowerCase()));
  Object.values(F).forEach(it=>{ if(it.cat==='gym'||it.cat==='drink'&&it.k===0) return; const b=(function(){ if(!it.g) return null; let m=it.g.match(/^(\d+(?:\.\d+)?)[^(\d]*\((\d+(?:\.\d+)?)\s*g\)/); if(m) return {n:+m[2],unit:'g',pc:+m[2]/+m[1]}; m=it.g.match(/(\d+(?:\.\d+)?)\s*(g|ml)\b/); if(m) return {n:+m[1],unit:m[2]}; m=it.g.match(/^(\d+(?:\.\d+)?)\b/); if(m) return {n:+m[1],unit:'pcs'}; return null; })(); if(!b||!b.n) return;
    const name=it.n.replace(/\s*\(.*?\)/g,'').trim(); if(have.has(name.toLowerCase())) return; have.add(name.toLowerCase());
    if(b.unit==='pcs'){ const gm=(it.g.match(/about (\d+) g/)||[])[1]; const pc=gm?+gm/b.n:100; const per=100/pc; ING.push([name,Math.round(it.k/b.n*per),+(it.p/b.n*per).toFixed(1),+(it.c/b.n*per).toFixed(1),+(it.f/b.n*per).toFixed(1),pc,(ALIAS[it.id]||'')+' dish']); }
    else { const f=100/b.n; ING.push([name,Math.round(it.k*f),+(it.p*f).toFixed(1),+(it.c*f).toFixed(1),+(it.f*f).toFixed(1),b.pc?+b.pc.toFixed(2):null,(ALIAS[it.id]||'')+' dish']); } }); })();



// ================= PEOPLE & TEMPLATES =================
// template meal: {name,time,nv:[ids],v:[ids]}
// v16: people are the members of the signed-in household (api ping/login → members). Each one is built from these
// defaults plus their server profile. Before sign-in there is a single guest so the screens can render.
const BASE_MEALS=[

      {name:'On waking', time:'7:00 am', nv:['d_limewater'], v:['d_limewater']},
      {name:'Breakfast', time:'8:00 am', nv:['b_eggs2','b_oatsmilkchia'], v:['b_eggs2','b_oatswheychia'], vNoEgg:['b_oatswheychia']},
      {name:'Mid-morning', time:'11:00 am', nv:['k_gychia'], v:['k_gychia']},
      {name:'Lunch', time:'1:00 pm', nv:['c_rice150','p_chkveg'], v:['c_rice100',['p_soyaveg',1.5]]},
      {name:'Pre-gym', time:'4:00 pm', nv:['k_whey','f_banana'], v:['k_whey','f_banana']},
      {name:'Gym', time:'5:00 to 6:00 pm', nv:['g_gym'], v:['g_gym']},
      {name:'Dinner (post-gym)', time:'7:00 pm', nv:['c_rice100','p_chkmush'], v:['c_rice100',['p_tofuveg',1.5]]},
    ];
// v19.2: every day has three meals. Any other slot (on waking, mid-morning, pre-gym, gym, custom ones) folds into the nearest of the three:
// before noon into Breakfast, noon to 4 pm into Lunch, 4 pm onward into Dinner. Logged items are kept, only their heading changes.
const THREE=['Breakfast','Lunch','Dinner'];
function slotHour(m){ const t=String((m&&m.time)||''); const x=t.match(/(\d{1,2})/); if(!x) return null; const ap=(t.match(/am|pm/i)||[''])[0].toLowerCase(); let h=+x[1]%12; if(ap==='pm') h+=12; return h; }
function slotOf(m){ const n=String((m&&m.name)||'').toLowerCase(); if(/breakfast/.test(n)) return 0; if(/lunch/.test(n)) return 1; if(/dinner|supper/.test(n)) return 2;
  const h=slotHour(m); if(h!==null) return h<12?0:h<16?1:2; return /wak|morning/.test(n)?0:/afternoon|noon/.test(n)?1:2; }
function threeSlots(meals){ const src=Array.isArray(meals)?meals:[]; const rx=[/breakfast/i,/lunch/i,/dinner|supper/i], tm=['8:00 am','1:00 pm','7:00 pm'];
  return THREE.map((name,i)=>{ const m=src.find(x=>rx[i].test(x.name))||BASE_MEALS.find(x=>rx[i].test(x.name)); return {name, time:(m&&m.time)||tm[i], nv:(m&&m.nv)||[], v:(m&&m.v)||[], vNoEgg:(m&&m.vNoEgg&&m.vNoEgg.length)?m.vNoEgg:undefined}; }); }
function isThree(plan){ return Array.isArray(plan)&&plan.length===3&&plan.every((m,i)=>m&&m.name===THREE[i]); }
function toThree(plan,meals){ const out=THREE.map((name,i)=>({name, time:(meals&&meals[i]&&meals[i].time)||['8:00 am','1:00 pm','7:00 pm'][i], items:[]})); (plan||[]).forEach(m=>{ if(m&&Array.isArray(m.items)&&m.items.length) out[slotOf(m)].items.push(...m.items); }); return out; }
const THREED=new WeakSet();
function threeDays(ps,who){ if(!ps||!ps.days||THREED.has(ps.days)) return; THREED.add(ps.days); let ch=false; const meals=(PEOPLE[who]||P()).meals;
  Object.keys(ps.days).forEach(k=>{ if(Array.isArray(ps.days[k])&&!isThree(ps.days[k])){ ps.days[k]=toThree(ps.days[k],meals); ch=true; } });
  (ps.templates||[]).forEach(t=>{ if(t&&typeof t.meal==='string'&&!THREE.some(x=>x.toLowerCase()===t.meal.toLowerCase())){ t.meal=THREE[slotOf({name:t.meal})].toLowerCase(); ch=true; } });
  if(ch&&!DEMOMODE&&canWriteWho(who)){ saveLocal(); schedulePush(who,1500); } }
function defaultPerson(){ return { name:'Guest', sex:'x', goal:75, steps:8000, target:{k:1900,p:150}, floor:1700, fatMax:75, carbMax:230, maint:2500, pMin:130, restCut:100, eggsVegDefault:false, kg:80, meals:threeSlots(BASE_MEALS).map(m=>Object.assign({},m)), notes:null, role:'member', id:'guest' }; }
const PEOPLE = { guest: defaultPerson() };
// v16.1: targets from body stats. Mifflin-St Jeor for resting energy, an activity factor for maintenance, a deficit or surplus from the
// chosen pace (7700 kcal per kg), protein by body weight, fat at 25 percent of calories, carbs from what is left. All editable afterwards.
const ACT={desk:1.2,light:1.375,active:1.55,athlete:1.725};
function bmrOf(p){ const w=+p.kg||80, h=+p.height||170, a=+p.age||35, sex=p.sex||'x'; return sex==='m' ? 10*w+6.25*h-5*a+5 : sex==='f' ? 10*w+6.25*h-5*a-161 : 10*w+6.25*h-5*a-78; }
function maxPace(p,hard){ const bmr=bmrOf(p), maint=bmr*(ACT[p.activity]||1.375); const minK=(p.sex||'x')==='f'?1200:1500; const room=maint-Math.max(bmr,minK,maint*(hard?0.7:0.8)); return room*7/7700; }   // kg per week: usual cap 20 percent of maintenance; hard cap 30 percent, never below the resting rate or 1200/1500
function computeTargets(p){ const w=+p.kg||80, sex=p.sex||'x'; const bmr=bmrOf(p);
  const maint=Math.round(bmr*(ACT[p.activity]||1.375)/10)*10; const pace=+p.pace||0.5; const minK= sex==='f'?1200:1500;
  // Deficit is capped at 20 percent of maintenance and never goes below the resting rate; surplus is small so the gain is mostly muscle.
  const delta=Math.round(pace*7700/7); const usual=Math.round(maint-Math.max(bmr,minK,maint*0.8)); const maxCut=Math.round(maint-Math.max(bmr,minK,maint*0.7)); const cut=Math.min(delta,Math.max(0,maxCut)); const aggressive=p.goalType==='lose'&&cut>usual+5;
  let kcal= p.goalType==='gain' ? maint+Math.min(delta,300) : p.goalType==='maintain' ? maint : maint-cut;
  kcal=Math.max(minK,Math.round(kcal/10)*10);
  // Protein per kg of a sensible reference weight (goal weight plus 10 kg, never above current), capped at 2 g per kg and 200 g.
  const ref=Math.min(w, Math.max(+p.goal||w, 40)+10); const gpk= p.goalType==='lose' ? 1.8 : 1.6; const protein=Math.round(Math.min(200,Math.max(60,ref*gpk))/5)*5;
  const low=Array.isArray(p.rules)&&(p.rules.includes('lowcarb')||p.rules.includes('diabetic')); let fatMax=Math.round(kcal*(low?0.38:0.28)/9/5)*5; let carbMax=Math.max(60,Math.round((kcal-protein*4-fatMax*9)/4/5)*5); if(low&&carbMax>Math.round(kcal*0.3/4)){ carbMax=Math.max(60,Math.round(kcal*0.3/4/5)*5); fatMax=Math.max(fatMax,Math.round((kcal-protein*4-carbMax*4)/9/5)*5); }
  return {maint, bmr:Math.round(bmr), kcal, aggressive, cutCapped: p.goalType==='lose'&&cut<delta, weekly: p.goalType==='lose'?Math.round(cut*7/7700*100)/100:0, floor:Math.max(minK,kcal-200), protein, pMin:Math.round(protein*0.8/5)*5, fatMax, carbMax, restCut:p.goalType==='gain'?0:100, steps: p.wkType==='walk'?10000:p.activity==='desk'?7000:p.activity==='light'?8000:10000}; }
function esc(t){ return String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
// v16.5: default meal slots follow the lead cuisine, the workout answers and how many meals a day the person wants. Custom slots (Profiles) are never touched.
function shapeSlots(P){ const lead=(P.cuisines&&P.cuisines[0])==='ca'?CA_MEALS:BASE_MEALS; let m=lead.map(x=>Object.assign({},x));
  const isGym=(x)=>/^gym$/i.test(x.name), isPre=(x)=>/^pre-gym$/i.test(x.name); const noWk=P.wkType==='none'||P.wkDays===0;
  if(noWk){ m=m.filter(x=>!isGym(x)&&!isPre(x)); m.forEach(x=>{ x.name=x.name.replace(/\s*\(post-gym\)/i,''); }); }
  else if(P.wkTime==='am'){ const g=m.find(isGym); m=m.filter(x=>!isGym(x)&&!isPre(x)); m.forEach(x=>{ x.name=x.name.replace(/\s*\(post-gym\)/i,''); }); if(g){ const w=Object.assign({},g,{name:P.wkType==='walk'?'Walk':P.wkType==='yoga'?'Yoga':'Workout',time:'6:30 to 7:15 am'}); const bi=m.findIndex(x=>/breakfast/i.test(x.name)); m.splice(bi<0?0:bi,0,w); } }
  else if(P.wkType&&P.wkType!=='gym'){ m.forEach(x=>{ if(isGym(x)) x.name=P.wkType==='walk'?'Walk':P.wkType==='yoga'?'Yoga':P.wkType==='sport'?'Sport':'Workout'; }); }
  const n=P.mealsPerDay||0; if(n){ const snacks=['mid-morning','afternoon','pre-gym','evening','bedtime','mid-afternoon']; const count=()=>m.filter(x=>!isGym(x)&&!/^(on waking|walk|yoga|workout|sport)$/i.test(x.name)&&!/^on waking/i.test(x.name)).length;
    for(const sn of snacks){ if(count()<=n) break; const i=m.findIndex(x=>x.name.toLowerCase().startsWith(sn)); if(i>=0) m.splice(i,1); } }
  return m; }
function buildPerson(pr){ const P=defaultPerson(); P.id=String(pr.id); P.role=pr.role||'member'; P.email=pr.email||''; P.verified=!!pr.verified; P.hasPassword=pr.hasPassword!==false; P.photo=+pr.photo||0; if(pr.name) P.name=pr.name; if(pr.sex) P.sex=pr.sex;
  ['goal','steps','kg','floor','fatMax','carbMax','maint','pMin','restCut','age','height','pace','onboarded'].forEach(f=>{ if(pr[f]!=null) P[f]=+pr[f]; });
  ['activity','goalType','diet','why','wkType','wkTime','level','equip'].forEach(f=>{ if(pr[f]) P[f]=pr[f]; }); ['mealsPerDay','wkDays'].forEach(f=>{ if(pr[f]!=null) P[f]=+pr[f]; }); P.cuisines=Array.isArray(pr.cuisines)&&pr.cuisines.length?pr.cuisines.slice():['in','ca']; P.avoid=Array.isArray(pr.avoid)?pr.avoid.slice():[]; P.rules=Array.isArray(pr.rules)?pr.rules.slice():[]; P.fastDays=Array.isArray(pr.fastDays)?pr.fastDays.slice():[];
  if(!(Array.isArray(pr.meals)&&pr.meals.length)) P.meals=shapeSlots(P); if(pr.kcal) P.target.k=+pr.kcal; if(pr.protein) P.target.p=+pr.protein; if(Array.isArray(pr.vegDays)) P.vegDays=pr.vegDays.slice();
  if(Array.isArray(pr.meals)&&pr.meals.length) P.meals=pr.meals.map(m=>({name:m.name,time:m.time,nv:m.nv||[],v:m.v||[],vNoEgg:(m.vNoEgg&&m.vNoEgg.length)?m.vNoEgg:undefined}));
  P.meals=threeSlots(P.meals);
  P.kit=Array.isArray(pr.kit)?pr.kit.slice():[]; P.wkOn=Array.isArray(pr.wkOn)?pr.wkOn.filter(d=>d>=0&&d<=6):[]; P.routine=(pr.routine&&Array.isArray(pr.routine.days)&&pr.routine.days.length)?pr.routine:null; P.notesTitle=pr.notesTitle||''; P.notesList=Array.isArray(pr.notes)?pr.notes.slice():[]; P.notes=P.notesList.length?`<h3>${esc(pr.notesTitle||pr.name)}</h3><ul>${P.notesList.map(n=>'<li>'+esc(n)+'</li>').join('')}</ul>`:null; return P; }
function memberIds(){ return Object.keys(PEOPLE).filter(k=>k!=='guest'); }
function setMembers(list){ memberIds().forEach(k=>delete PEOPLE[k]); (list||[]).forEach(pr=>{ PEOPLE[String(pr.id)]=buildPerson(pr); }); if(memberIds().length&&(S.who==='guest'||!PEOPLE[S.who])) S.who=(CLOUD.me&&PEOPLE[String(CLOUD.me.id)])?String(CLOUD.me.id):memberIds()[0]; if(!DEMOMODE){ try{ localStorage.setItem('kl-members',JSON.stringify(list||[])); }catch(e){} } renderNames(); }
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], FULL=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const VEG_DAYS=new Set([1,4,5]); // Tue, Fri, Sat

// ================= MUSCLE MAP =================
// Simplified front + back figure. Each region is a path with an id; highlighted via class.
const BODY = `<svg viewBox="0 0 120 150" class="bodymap" aria-hidden="true">
<g class="fig front" transform="translate(4,2)">
 <circle cx="26" cy="12" r="8" class="skin"/>
 <path d="M14 24h24v30H14z" class="m" data-m="chest"/>
 <path d="M6 24h8v18H6zM38 24h8v18h-8z" class="m" data-m="shoulders"/>
 <path d="M6 42h6v18H6zM40 42h6v18h-6z" class="m" data-m="biceps"/>
 <path d="M14 54h24v22H14z" class="m" data-m="abs"/>
 <path d="M11 54h3v22h-3zM38 54h3v22h-3z" class="m" data-m="obliques"/>
 <path d="M5 60h7v16H5zM40 60h7v16h-7z" class="m" data-m="forearms"/>
 <path d="M14 78h11v34H14zM27 78h11v34H27z" class="m" data-m="quads"/>
 <path d="M14 114h11v24H14zM27 114h11v24H27z" class="m" data-m="shins"/>
</g>
<g class="fig back" transform="translate(66,2)">
 <circle cx="26" cy="12" r="8" class="skin"/>
 <path d="M14 22h24v8H14z" class="m" data-m="traps"/>
 <path d="M6 24h8v18H6zM38 24h8v18h-8z" class="m" data-m="shoulders"/>
 <path d="M14 30h24v26H14z" class="m" data-m="back"/>
 <path d="M6 42h6v18H6zM40 42h6v18h-6z" class="m" data-m="triceps"/>
 <path d="M14 56h24v10H14z" class="m" data-m="lowerback"/>
 <path d="M14 66h24v14H14z" class="m" data-m="glutes"/>
 <path d="M14 80h11v30H14zM27 80h11v30H27z" class="m" data-m="hamstrings"/>
 <path d="M14 112h11v26H14zM27 112h11v26H27z" class="m" data-m="calves"/>
</g></svg>`;
function muscleMap(list){ const set=new Set(list); return BODY.replace(/data-m="([a-z]+)"/g,(m,k)=>set.has(k)?`data-m="${k}" class="m on"`:m).replace(/class="m" data-m="([a-z]+)" class="m on"/g,'class="m on" data-m="$1"'); }
const MUSCLES = {
 'Barbell or dumbbell bench press':['chest','triceps','shoulders'],'Incline dumbbell press':['chest','shoulders','triceps'],'Chest-supported machine fly or cable fly':['chest'],'Push-ups ({p2}: incline on a bench)':['chest','triceps','abs'],'Rope triceps pushdown':['triceps'],
 'Lat pulldown (wide grip)':['back','biceps'],'Seated cable row':['back','traps','biceps'],'One-arm dumbbell row':['back','biceps','obliques'],'Face pulls':['shoulders','traps','back'],'Dumbbell bicep curl':['biceps'],'Hammer curl':['biceps','forearms'],
 'Barbell back squat or leg press':['quads','glutes','hamstrings','abs'],'Walking lunges':['quads','glutes','hamstrings'],'Leg extension':['quads'],'Standing calf raise':['calves'],
 'Seated dumbbell shoulder press':['shoulders','triceps'],'Dumbbell lateral raise':['shoulders'],'Rear delt fly (machine or bent over)':['shoulders','back'],'EZ bar or dumbbell curl':['biceps'],'Overhead triceps extension':['triceps'],'Cable or dumbbell shrug':['traps'],
 'Romanian deadlift (barbell or dumbbell)':['hamstrings','glutes','lowerback'],'Hip thrust or glute bridge':['glutes','hamstrings'],'Lying or seated leg curl':['hamstrings'],'Bulgarian split squat':['quads','glutes'],
 'Plank':['abs','obliques','lowerback'],'Side plank (obliques, love handles)':['obliques','abs'],'Cable woodchop or band chop':['obliques','abs'],'Dead bug':['abs'],'Hanging knee raise or lying leg raise':['abs'],'Russian twist (obliques)':['obliques','abs'],'Bicycle crunch':['abs','obliques'],'Suitcase carry (obliques, anti-lean)':['obliques','forearms','traps'],
 'Brisk walk or hike':['quads','calves','glutes'],'Walk + stretching':['quads','calves','hamstrings'],
};
// Form guides: every exercise maps to a verified Fitbod page (video + step-by-step + common mistakes)
const DEMO = {
  'Barbell or dumbbell bench press':['barbell-bench-press','Barbell bench press'],
  'Incline dumbbell press':['dumbbell-incline-bench-press','Dumbbell incline bench press'],
  'Chest-supported machine fly or cable fly':['machine-fly','Machine fly'],
  'Push-ups ({p2}: incline on a bench)':['push-up','Push up'],
  'Rope triceps pushdown':['cable-rope-tricep-extension','Cable rope tricep extension'],
  'Lat pulldown (wide grip)':['lat-pulldown','Lat pulldown'],
  'Seated cable row':['cable-row','Cable row'],
  'One-arm dumbbell row':['dumbbell-row','Dumbbell row'],
  'Face pulls':['cable-face-pull','Cable face pull'],
  'Dumbbell bicep curl':['dumbbell-bicep-curl','Dumbbell bicep curl'],
  'Hammer curl':['hammer-curls','Hammer curls'],
  'Barbell back squat or leg press':['back-squat','Back squat'],
  'Walking lunges':['walking-lunge','Walking lunge'],
  'Leg extension':['leg-extension','Leg extension'],
  'Standing calf raise':['calf-raise','Calf raise'],
  'Seated dumbbell shoulder press':['dumbbell-shoulder-press','Dumbbell shoulder press'],
  'Dumbbell lateral raise':['dumbbell-lateral-raise','Dumbbell lateral raise'],
  'Rear delt fly (machine or bent over)':['machine-reverse-fly','Machine reverse fly'],
  'EZ bar or dumbbell curl':['ez-bar-curl','EZ-bar curl'],
  'Overhead triceps extension':['seated-tricep-press','Seated tricep press (dumbbell)'],
  'Cable or dumbbell shrug':['dumbbell-shrug','Dumbbell shrug'],
  'Romanian deadlift (barbell or dumbbell)':['romanian-deadlift','Romanian deadlift'],
  'Hip thrust or glute bridge':['barbell-hip-thrust','Barbell hip thrust'],
  'Lying or seated leg curl':['seated-leg-curl','Seated leg curl'],
  'Bulgarian split squat':['bulgarian-split-squat','Bulgarian split squat'],
  'Plank':['plank','Plank'],
  'Side plank (obliques, love handles)':['side-bridge','Side bridge (side plank)'],
  'Cable woodchop or band chop':['cable-wood-chop','Cable wood chop'],
  'Dead bug':['dead-bug','Dead bug'],
  'Hanging knee raise or lying leg raise':['hanging-knee-raise','Hanging knee raise'],
  'Russian twist (obliques)':['russian-twist','Russian twist'],
  'Bicycle crunch':['bicycle-crunch','Bicycle crunch'],
  'Suitcase carry (obliques, anti-lean)':['single-arm-farmer-walk','Single arm farmer walk'],
};
// Alternates shown as a second link where the main lift has an "or"
const DEMO2 = {
  'Barbell or dumbbell bench press':['dumbbell-bench-press','Dumbbell version'],
  'Chest-supported machine fly or cable fly':['cable-crossover','Cable fly'],
  'Barbell back squat or leg press':['leg-press','Leg press'],
  'Rear delt fly (machine or bent over)':['dumbbell-rear-delt-raise','Bent-over dumbbell'],
  'Overhead triceps extension':['ez-bar-overhead-tricep-extension','EZ-bar version'],
  'Hanging knee raise or lying leg raise':['leg-raise','Lying leg raise'],
};
const FITBOD='https://fitbod.me/exercises/';
// v18.2.1: exercises without a Fitbod page get a YouTube search for the move (always returns videos, never a dead link). Walks and "your sport" get none.
// v18.3: every form guide is a Fitbod page (each slug checked against fitbod.me). Moves Fitbod does not cover get a drawn picture instead.
Object.assign(DEMO,{
 'Goblet squat':['dumbbell-goblet-squat','Dumbbell goblet squat'], 'Dumbbell floor press':['dumbbell-floor-press','Floor press'], 'Dumbbell row (bent over)':['dumbbell-row','Dumbbell row'],
 'Dumbbell Romanian deadlift':['dumbbell-romanian-deadlift','Dumbbell Romanian deadlift'], 'Dumbbell stiff-legged deadlift':['dumbbell-stiff-legged-deadlift','Stiff-legged deadlift'],
 'Arnold press':['arnold-dumbbell-press','Arnold press'], 'Reverse lunge (dumbbells)':['reverse-lunge','Reverse lunge, hold the dumbbells at your sides'], 'Renegade row':['renegade-row','Renegade row'],
 'Dumbbell thruster':['dumbbell-thruster','Thruster'], 'Dumbbell pullover':['dumbbell-pull-over','Pullover'], 'Dumbbell kickback':['dumbbell-kickbacks','Kickback'],
 'Dumbbell sumo squat':['dumbbell-sumo-squat','Sumo squat'], 'Dumbbell step-up':['dumbbell-step-up','Step-up'], 'Bent-over rear delt fly':['dumbbell-rear-delt-raise','Rear delt raise'],
 'Seated overhead triceps extension':['seated-tricep-press','Seated triceps press'], 'Decline push-up (feet on a chair)':['decline-push-up','Decline push-up'],
 'Downward dog push-up':['downward-dog-push-up','Downward dog push-up'], 'Pike push-up':['pike-push-up','Pike push-up'], 'Diamond push-up':['diamond-push-up','Diamond push-up'],
 'Kettlebell goblet squat':['goblet-squat','Kettlebell goblet squat'], 'Kettlebell swing':['kettlebell-swing','Kettlebell swing'], 'Kettlebell row':['kettlebell-row','Kettlebell row'],
 'Single-arm kettlebell press':['single-arm-kettlebell-shoulder-press','Single-arm kettlebell press'], 'Single-leg kettlebell deadlift':['single-leg-kettlebell-deadlift','Single-leg kettlebell deadlift'],
 'Kettlebell sumo squat':['kettlebell-sumo-squat','Kettlebell sumo squat'], 'Kettlebell halo':['kettlebell-halo','Kettlebell halo'], 'Reverse lunge (kettlebell at the chest)':['reverse-lunge','Reverse lunge, hold the bell at your chest'],
 'Band squat':['handle-band-squat','Band squat'], 'Band chest press':['loop-band-standing-chest-press','Standing band chest press'], 'Band row':['loop-band-seated-row','Seated band row'],
 'Band Romanian deadlift':['loop-band-romanian-deadlift','Band Romanian deadlift'], 'Band lateral raise':['handle-band-lateral-raise','Band lateral raise'], 'Band good morning':['loop-band-good-morning','Band good morning'],
 'Band shoulder press':['handle-band-shoulder-press','Band shoulder press'], 'Band lat pulldown':['handle-band-lat-pulldown','Band lat pulldown'], 'Band curl':['handle-band-bicep-curl','Band curl'],
 'Band glute bridge':['mini-loop-band-glute-bridge','Band glute bridge'], 'Band fly':['handle-band-pec-fly','Band chest fly'], 'Band face pull':['loop-band-face-pull','Band face pull'],
 'Band hammer curl':['loop-band-hammer-curl','Band hammer curl'], 'Band straight-arm pulldown':['handle-band-straight-arm-pulldown','Band straight-arm pulldown'], 'Band overhead triceps extension':['handle-band-tricep-extension','Band triceps extension'],
 'Side-lying leg raise (ankle weights)':['side-leg-raises','Side leg raise'], 'Fire hydrant (ankle weights)':['fire-hydrant-circle','Fire hydrant circle'],
 'Bodyweight squat':['air-squats','Air squat'], 'Reverse lunge':['reverse-lunge','Reverse lunge'], 'Step-up (stairs)':['step-up','Step-up'], 'Single-leg Romanian deadlift (bodyweight)':['single-leg-romanian-deadlift','Single-leg RDL'],
 'Jump squat':['jump-squat','Jump squat'], 'Jumping lunge':['alternating-lunge-jumps','Alternating lunge jumps'], 'Superman hold':['superman','Superman'], 'Superman with scaption':['superman-with-scaption','Superman with scaption'],
 'Alternating superman':['alternating-superman','Alternating superman'], 'Single-leg glute bridge':['single-leg-glute-bridge','Single-leg glute bridge'], 'Chair dip':['bench-dip','Bench dip, done on a chair'],
 'Side plank':['side-bridge','Side plank'], 'Bird dog':['bird-dog','Bird dog'], 'Mountain climber':['mountain-climber','Mountain climber'], 'Lying leg raise':['leg-raise','Leg raise'],
 'Child pose':['child-s-pose',"Child's pose"], 'Cat cow':['cat-cow','Cat cow'], 'Downward dog':['downward-dog','Downward dog'], 'Pigeon pose':['pigeon-pose','Pigeon pose'],
 'Seated forward fold':['seated-forward-bend','Seated forward bend'], 'Boat pose':['v-sit','V-sit, the boat pose']
});
// Drawn pictures for moves Fitbod does not cover. Joints: h head, n shoulders, p hips, k/f knee and foot, e/w elbow and wrist (1 near side, 2 far side).
const PIC_STAND={h:[50,10],n:[50,17],p:[50,36],k1:[51,49],f1:[52,62],k2:[49,49],f2:[48,62],e1:[51,27],w1:[52,36],e2:[49,27],w2:[48,36]};
const PIC_STANDF={h:[50,10],n:[50,17],p:[50,36],k1:[52,49],f1:[53,62],k2:[48,49],f2:[47,62],e1:[54,27],w1:[55,36],e2:[46,27],w2:[45,36],front:1};
const PIC_TABLE={h:[28,37],n:[35,40],p:[62,40],k1:[62,62],f1:[78,62],k2:[60,62],f2:[76,62],e1:[35,51],w1:[35,62],e2:[37,51],w2:[37,62]};
const PIC_BRIDGE_DOWN={h:[18,57],n:[25,58],p:[48,58],k1:[60,45],f1:[66,62],k2:[59,46],f2:[65,62],e1:[34,61],w1:[42,61],e2:[33,61],w2:[41,61],mat:1};
const PIC_BRIDGE_UP={h:[20,57],n:[27,57],p:[48,42],k1:[60,40],f1:[66,62],k2:[59,41],f2:[65,62],e1:[35,61],w1:[43,61],e2:[34,61],w2:[42,61],mat:1};
const PICS={
 'Sun salutations':{cap:'Arms up, fold forward, step back to downward dog, flow back up',f:[
   {h:[50,11],n:[50,18],p:[50,36],k1:[50,49],f1:[51,62],k2:[50,49],f2:[49,62],e1:[52,9],w1:[54,1],e2:[48,9],w2:[46,1]},
   {h:[59,56],n:[58,49],p:[48,34],k1:[49,48],f1:[50,62],k2:[48,48],f2:[49,62],e1:[59,56],w1:[58,62],e2:[57,56],w2:[56,62]},
   {h:[66,53],n:[63,47],p:[48,28],k1:[40,45],f1:[32,62],k2:[41,45],f2:[34,62],e1:[66,54],w1:[70,62],e2:[65,54],w2:[68,62],mat:1}]},
 'Warrior 1 and 2':{cap:'Warrior 2 (arms wide, front knee over the ankle), then Warrior 1 (hips forward, arms up)',f:[
   {h:[50,10],n:[50,17],p:[50,36],k1:[62,46],f1:[66,62],k2:[40,49],f2:[32,62],e1:[61,17],w1:[73,17],e2:[39,17],w2:[27,17],front:1,mat:1},
   {h:[48,10],n:[48,17],p:[48,37],k1:[60,47],f1:[62,62],k2:[38,49],f2:[28,62],e1:[49,8],w1:[50,0],e2:[47,8],w2:[46,0],mat:1}]},
 'Chair pose':{cap:'Sit back as if into a chair, weight in the heels, arms up',f:[PIC_STAND,
   {h:[50,17],n:[47,24],p:[38,44],k1:[56,46],f1:[55,62],k2:[55,47],f2:[54,62],e1:[51,15],w1:[55,6],e2:[50,16],w2:[54,7]}]},
 'Tree pose':{cap:'Foot on the inner calf or thigh, never on the knee; hands at the chest, then overhead',f:[
   {h:[50,10],n:[50,17],p:[50,36],k2:[50,49],f2:[50,62],k1:[63,44],f1:[52,46],e1:[56,25],w1:[51,22],e2:[44,25],w2:[49,22],front:1},
   {h:[50,10],n:[50,17],p:[50,36],k2:[50,49],f2:[50,62],k1:[63,44],f1:[52,46],e1:[54,8],w1:[51,0],e2:[46,8],w2:[49,0],front:1}]},
 'Low lunge with twist':{cap:'Back knee on the mat (a yoga block under the hand helps), then open the chest and reach up',f:[
   {h:[68,27],n:[64,32],p:[52,49],k1:[68,46],f1:[70,62],k2:[38,61],f2:[24,62],e1:[63,47],w1:[62,62],e2:[65,47],w2:[64,62],mat:1,block:[60,58]},
   {h:[64,29],n:[60,34],p:[52,49],k1:[68,46],f1:[70,62],k2:[38,61],f2:[24,62],e2:[62,48],w2:[62,58],e1:[60,22],w1:[60,10],mat:1,block:[60,58]}]},
 'Happy baby':{cap:'On your back, hold the outside of the feet, knees towards the armpits',f:[
   {h:[20,57],n:[27,58],p:[50,58],k1:[52,42],f1:[60,30],k2:[47,42],f2:[54,30],e1:[40,48],w1:[58,32],e2:[37,49],w2:[53,32],mat:1}]},
 'Bridge pose':{cap:'Feet hip width, press the hips up, hold',f:[PIC_BRIDGE_DOWN,PIC_BRIDGE_UP]},
 'Glute bridge':{cap:'Drive through the heels, squeeze at the top for 2 seconds',f:[PIC_BRIDGE_DOWN,PIC_BRIDGE_UP]},
 'Glute bridge (dumbbell on hips)':{cap:'Dumbbell across the hips, drive through the heels, squeeze 2 seconds',f:[Object.assign({db:1},PIC_BRIDGE_DOWN),Object.assign({db:1},PIC_BRIDGE_UP)]},
 'Legs up the wall':{cap:'Hips close to the wall, legs resting up it, arms relaxed',f:[
   {h:[18,57],n:[25,58],p:[66,58],k1:[68,42],f1:[69,24],k2:[67,42],f2:[68,24],e1:[33,61],w1:[42,61],e2:[32,61],w2:[40,61],mat:1,wall:72}]},
 'Thread the needle':{cap:'From hands and knees, slide one arm under the other and rest the shoulder down',f:[PIC_TABLE,
   {h:[33,58],n:[40,56],p:[62,40],k1:[62,62],f1:[78,62],k2:[60,62],f2:[76,62],e1:[48,59],w1:[56,61],e2:[44,50],w2:[44,62],mat:1}]},
 'Cobra':{cap:'Hips stay down, elbows bent and close, lift the chest',f:[
   {h:[20,56],n:[27,58],p:[52,59],k1:[68,60],f1:[84,61],k2:[68,61],f2:[84,62],e1:[36,60],w1:[29,61],e2:[35,61],w2:[28,62],mat:1},
   {h:[26,40],n:[32,46],p:[52,59],k1:[68,60],f1:[84,61],k2:[68,61],f2:[84,62],e1:[38,54],w1:[33,61],e2:[37,55],w2:[32,62],mat:1}]},
 'Donkey kick (ankle weights)':{cap:'Ankle weight on, hands under shoulders, knee bent, push the foot to the ceiling',f:[
   Object.assign({cuff:1,mat:1},PIC_TABLE),
   Object.assign({cuff:1,mat:1},PIC_TABLE,{k1:[80,40],f1:[80,22]})]},
 'Jumping jacks':{cap:'Jump the feet wide as the arms go up, land soft',f:[PIC_STANDF,
   {h:[50,10],n:[50,17],p:[50,36],k1:[58,49],f1:[64,62],k2:[42,49],f2:[36,62],e1:[58,9],w1:[60,1],e2:[42,9],w2:[40,1],front:1}]}
};
function picSVG(name){ const d=PICS[name]; if(!d) return ''; const W=d.f.length*100;
  const pt=(q)=>q.join(','), L=(...a)=>`<polyline points="${a.filter(Boolean).map(pt).join(' ')}"/>`;
  let g='';
  d.f.forEach((f,i)=>{ const x=i*100; let fr='';
    if(f.mat) fr+=`<rect class="mat" x="8" y="62.6" width="84" height="2.4" rx="1"/>`;
    if(f.wall) fr+=`<line class="wall" x1="${f.wall}" y1="12" x2="${f.wall}" y2="63"/>`;
    if(f.block) fr+=`<rect class="prop" x="${f.block[0]-4}" y="${f.block[1]}" width="8" height="5" rx="1"/>`;
    fr+=`<g class="pf${f.front?'':' far'}">${L(f.p,f.k2,f.f2)}${L(f.n,f.e2,f.w2)}</g><g class="pf">${L(f.n,f.p)}${L(f.p,f.k1,f.f1)}${L(f.n,f.e1,f.w1)}<circle cx="${f.h[0]}" cy="${f.h[1]}" r="4.6"/></g>`;
    if(f.db) fr+=`<g class="prop"><rect x="${f.p[0]-9}" y="${f.p[1]-5}" width="18" height="3" rx="1"/><rect x="${f.p[0]-11}" y="${f.p[1]-7.5}" width="4" height="8" rx="1"/><rect x="${f.p[0]+7}" y="${f.p[1]-7.5}" width="4" height="8" rx="1"/></g>`;
    if(f.cuff) fr+=`<rect class="cuff" x="${f.f1[0]-3.5}" y="${f.f1[1]-(f.f1[1]<60?1:5)}" width="7" height="4" rx="1.5"/>`;
    g+=`<g transform="translate(${x},0)">${fr}</g>`;
    if(i<d.f.length-1) g+=`<polyline class="arr" points="${x+95},26 ${x+100},31 ${x+95},36"/>`; });
  return `<svg class="expic${d.f.length===1?' one':''}" viewBox="0 -4 ${W} 70" role="img" aria-label="${name}: ${d.cap}"><line class="floor" x1="0" y1="62.9" x2="${W}" y2="62.9"/>${g}</svg>`; }
const VIDEO_SKIP=/walk|hike|your sport/i;
const demoLink=(href,txt,alt)=>`<a class="demo${alt?' alt':''}" href="${href}" target="_blank" rel="noopener">${txt}</a>`;
const demoHtml=(name)=>{
  const d=DEMO[name];
  if(d){ const a=DEMO2[name]; return `<div class="demos">${demoLink(FITBOD+d[0],'▶ Form guide')}${a?demoLink(FITBOD+a[0],a[1],1):''}<small class="dsrc">Fitbod · ${d[1]}</small></div>`; }
  if(PICS[name]) return `<div class="demos pic">${picSVG(name)}<small class="dsrc">${PICS[name].cap}</small></div>`;
  return '';
};

// ================= WORKOUTS =================
// [exercise, cue, person 1 sets x reps, person 2 sets x reps]
const WORKOUTS = [
 {day:0, name:'Chest', sub:'+ 10 min incline walk', ex:[
   ['Barbell or dumbbell bench press','Shoulder blades pinched, bar to lower chest, 2 sec down','4 x 6-8','3 x 10-12'],
   ['Incline dumbbell press','30 degree bench, upper chest, stop 1 inch above chest','3 x 8-10','3 x 10-12'],
   ['Chest-supported machine fly or cable fly','Squeeze 1 sec at the middle, do not bang the handles','3 x 12-15','3 x 12-15'],
   ['Push-ups ({p2}: incline on a bench)','Body straight, to failure on last set','2 x max','2 x max'],
   ['Rope triceps pushdown','Elbows pinned, full lockout','3 x 12','3 x 12'],
 ], foot:'Rest 90 sec between sets on press, 60 sec on the rest. Add 2.5 kg when you hit the top of the rep range on every set.'},
 {day:1, name:'Back', sub:'+ biceps', ex:[
   ['Lat pulldown (wide grip)','Pull to upper chest, elbows down and back, no leaning','4 x 8-10','3 x 10-12'],
   ['Seated cable row','Chest up, squeeze shoulder blades, 2 sec back','3 x 8-10','3 x 10-12'],
   ['One-arm dumbbell row','Knee on bench, pull to hip not shoulder','3 x 10 each','3 x 10 each'],
   ['Face pulls','Rope to forehead, thumbs back. Fixes posture from desk sitting','3 x 15','3 x 15'],
   ['Dumbbell bicep curl','No swinging, 2 sec down','3 x 10-12','3 x 12'],
   ['Hammer curl','Neutral grip, forearms and biceps','2 x 12','2 x 12'],
 ], foot:'Back is the muscle group that makes you look V-shaped and fixes the love-handle look. Do not skip rows for curls.'},
 {day:2, name:'Legs (quads)', sub:'', ex:[
   ['Barbell back squat or leg press','Below parallel if knees allow, drive through heels','4 x 6-8','3 x 10-12'],
   ['Walking lunges','Long step, back knee to 2 inches off the floor','3 x 10 each','3 x 10 each'],
   ['Leg extension','Pause 1 sec at the top','3 x 12-15','3 x 12-15'],
   ['Standing calf raise','Full stretch at the bottom, 2 sec hold at top','3 x 15','3 x 15'],
 ], foot:'Biggest calorie burn of the week. Eat your full dinner tonight. Legs are what drive the "lean fast" part.'},
 {day:3, name:'Shoulders and arms', sub:'', ex:[
   ['Seated dumbbell shoulder press','Elbows slightly forward, do not arch','4 x 8-10','3 x 10-12'],
   ['Dumbbell lateral raise','Lead with elbows, stop at shoulder height, light weight','4 x 12-15','3 x 12-15'],
   ['Rear delt fly (machine or bent over)','Small weight, squeeze the back of the shoulders','3 x 15','3 x 15'],
   ['EZ bar or dumbbell curl','Strict','3 x 10','3 x 12'],
   ['Overhead triceps extension','Elbows close to head, full stretch','3 x 12','3 x 12'],
   ['Cable or dumbbell shrug','Hold 1 sec at the top','2 x 15','2 x 15'],
 ], foot:'Lateral raises are what make the waist look smaller by comparison. Light weight, perfect form, every rep.'},
 {day:4, name:'Lower (hamstrings, glutes)', sub:'+ 10 min incline walk', ex:[
   ['Romanian deadlift (barbell or dumbbell)','Hips back, bar brushes the thighs, flat back, feel the hamstrings','4 x 8','3 x 10-12'],
   ['Hip thrust or glute bridge','Chin tucked, squeeze 2 sec at the top','3 x 10-12','4 x 12 ({p2} priority)'],
   ['Lying or seated leg curl','2 sec down','3 x 12','3 x 12-15'],
   ['Bulgarian split squat','Rear foot on bench, torso slightly forward','3 x 8 each','2 x 10 each'],
 ], foot:'Posterior chain day. This plus Tuesday back is what fixes the back-fat and love-handle area, together with the deficit.'},
 {day:5, name:'Active rest', sub:'', ex:[['Brisk walk or hike','45 to 60 min, or 8,000+ steps across the day','','']], foot:'Non-gym day. Steps still count.'},
 {day:6, name:'Rest', sub:'', ex:[['Walk + stretching','30 min walk, 10 min stretch: hips, chest, hamstrings','','']], foot:'Sunday prep day for food. Weigh in Monday morning.'},
];
const CORE = {
  A:{name:'Core finisher A (Mon, Wed, Fri)', ex:[
    ['Plank','Glutes squeezed, ribs down, breathe','3 x 45 sec','3 x 30 sec'],
    ['Side plank (obliques, love handles)','Hips high, stack feet, hold each side','3 x 30 sec each','3 x 20 sec each'],
    ['Cable woodchop or band chop','High to low, rotate from the ribs, arms straight','3 x 12 each','3 x 12 each'],
    ['Dead bug','Lower back glued to the floor, slow','3 x 10 each','3 x 10 each'],
  ]},
  B:{name:'Core finisher B (Tue, Thu)', ex:[
    ['Hanging knee raise or lying leg raise','Slow down, no swinging','3 x 12','3 x 10'],
    ['Russian twist (obliques)','Feet down for {p2}, feet up for {p1}, touch the floor each side','3 x 15 each','3 x 12 each'],
    ['Bicycle crunch','Elbow to opposite knee, slow, exhale on the twist','3 x 15 each','3 x 12 each'],
    ['Suitcase carry (obliques, anti-lean)','Heavy dumbbell in one hand, walk tall 20 m, switch','3 x 20 m each','3 x 20 m each'],
  ]},
};

// ---- Workout log: weight x reps x sets per exercise, keyed by date ----
function wlogPrev(name){ const ps=PS(); const today=ymd(new Date()); const keys=Object.keys(ps.wlog||{}).filter(k=>k<today&&ps.wlog[k][name]).sort(); if(!keys.length) return null; const k=keys[keys.length-1]; return Object.assign({d:k},ps.wlog[k][name]); }
// v19.7 built-in coach: works out the next step for a lift from your own log (same weight until you reach the top of the rep range,
// then add 2.5 kg for upper body or 5 kg for legs and start again at the bottom). It runs in the app; nothing is sent anywhere.
function repRange(reps){ const t=String(reps||''); const m=t.match(/(\d+)\s*(?:-|–|to)\s*(\d+)/); if(m) return [+m[1],+m[2]]; const o=t.match(/^\s*(\d+)\b(?!\s*(?:s\b|sec|min))/); return o?[+o[1],+o[1]]:null; }
function liftStep(name){ return (MUSCLES[name]||[]).some(x=>/quads|glutes|hamstrings|calves/.test(x))?5:2.5; }
function wlogBest(name){ const ps=PS(); const today=ymd(new Date()); let b=0; Object.keys(ps.wlog||{}).forEach(k=>{ if(k<today&&ps.wlog[k][name]) b=Math.max(b,+ps.wlog[k][name].w||0); }); return b; }
function coachNext(e){ const prev=wlogPrev(e.n); if(!prev||!prev.r) return null; const rg=repRange(e.reps); if(!rg) return null; const lo=rg[0], hi=rg[1]; const st=liftStep(e.n);
  if(!prev.w) return prev.r>=hi?{w:0,r:prev.r+1,why:'you are past the top of the range, so add a rep or slow the lowering'}:{w:0,r:prev.r+1,why:'one more rep than last time'};
  if(prev.r>=hi) return {w:+(prev.w+st).toFixed(1),r:lo,why:`you reached ${hi} reps, so add ${st} kg`};
  if(prev.r<lo) return {w:prev.w,r:lo,why:`stay at this weight until you reach ${lo} reps`};
  return {w:prev.w,r:prev.r+1,why:'same weight, one more rep'}; }
function coachText(nx){ return nx.w?`${nx.w} kg × ${nx.r}`:`${nx.r} reps`; }
function wlogHtml(name,e){ const ps=PS(); const cur=((ps.wlog||{})[ymd(new Date())]||{})[name]||{}; const prev=wlogPrev(name); const nx=e?coachNext(e):null; const best=wlogBest(name);
  const hint=prev?`Last ${new Date(prev.d+'T12:00').toLocaleDateString(undefined,{day:'numeric',month:'short'})}: <b>${prev.w} kg × ${prev.r}</b>${prev.s?' × '+prev.s:''}${best&&cur.w&&cur.w>best?' · <em class="up">New best</em>':prev.w&&cur.w&&cur.w>prev.w?' · <em class="up">+'+(cur.w-prev.w).toFixed(1)+' kg</em>':''}${nx?`<span class="lnext">Coach: try <b>${coachText(nx)}</b> (${nx.why}). <button type="button" class="lfill" data-w="${nx.w}" data-r="${nx.r}" data-s="${(e&&e.sets)||''}">Use</button></span>`:''}`:'First time: pick a weight you can do for the top of the range with 2 reps left';
  return `<div class="wlog" data-ex="${name.replace(/"/g,'&quot;')}"><div class="wlin"><label><span>kg</span><input class="lw" type="number" inputmode="decimal" step="0.5" min="0" value="${cur.w||''}" placeholder="0" autocomplete="off" name="log-kg"></label><label><span>reps</span><input class="lr" type="number" inputmode="numeric" min="0" value="${cur.r||''}" placeholder="0" autocomplete="off" name="log-reps"></label><label><span>sets</span><input class="ls" type="number" inputmode="numeric" min="0" value="${cur.s||''}" placeholder="0" autocomplete="off" name="log-sets"></label><span class="ldone${cur.w&&cur.r?' on':''}" aria-hidden="true">✓</span></div><div class="wlhint">${hint}</div></div>`; }
function wlogLast(name){ const prev=wlogPrev(name); return prev?`<div class="wlhint">Last: <b>${prev.w} kg × ${prev.r}</b>${prev.s?' × '+prev.s:''} on ${new Date(prev.d+'T12:00').toLocaleDateString(undefined,{day:'numeric',month:'short'})}</div>`:''; }
const nm=(t)=>{ const ids=memberIds(); const n=(i)=>PEOPLE[ids[i]]?PEOPLE[ids[i]].name:('Person '+(i+1)); return String(t).replace(/\{p1\}/g,n(0)).replace(/\{p2\}/g,n(1)); };

// ================= v18: PLAN FROM THE PROFILE =================
// Workout type, days a week, goal, experience level and equipment come from onboarding (Profiles can change them).
// The plan is rebuilt from those each time; the log (weights, reps, sets per exercise) is what persists.
const SCHEME={ lose:{cs:3,cr:'10-12',is:3,ir:'12-15',rest:[60,45],note:'Lose fat: moderate weights, 10 to 15 reps, short rests, a core finisher. The deficit does the fat loss; the lifting keeps the muscle.'},
  gain:{cs:4,cr:'6-8',is:3,ir:'10-12',rest:[120,75],note:'Build muscle: heavier, 6 to 10 reps on the big lifts, longer rests. Add weight when you hit the top of the range on every set.'},
  maintain:{cs:3,cr:'8-12',is:3,ir:'10-15',rest:[90,60],note:'Stay strong: 8 to 12 reps, steady weights, progress when it feels easy.'} };
const LEVELS={new:'First weeks: learn each movement with a light weight you could do 5 more reps with. One set fewer than listed. Form before load.', some:'You know the lifts: use the listed sets, keep 1 or 2 reps in reserve, add weight when every set hits the top of the range.', regular:'Push the top set close to failure, log everything, add 2.5 kg (upper) or 5 kg (lower) the week after you hit the top of the range.'};
// swaps when there is no gym: dumbbells at home, bands, or just the body
const SWAP={
 'Barbell or dumbbell bench press':{db:'Dumbbell floor press',kb:'Push-up',bw:'Push-up',bands:'Band chest press'},
 'Incline dumbbell press':{db:'Push-up',kb:'Push-up',bw:'Pike push-up',bands:'Band fly'},
 'Chest-supported machine fly or cable fly':{db:'Downward dog push-up',kb:'Downward dog push-up',bw:'Downward dog push-up',bands:'Band fly'},
 'Push-ups ({p2}: incline on a bench)':{db:'Push-up',kb:'Push-up',bw:'Push-up',bands:'Push-up'},
 'Rope triceps pushdown':{db:'Dumbbell kickback',kb:'Chair dip',bw:'Chair dip',bands:'Band overhead triceps extension'},
 'Lat pulldown (wide grip)':{db:'Dumbbell row (bent over)',kb:'Kettlebell row',bw:'Superman with scaption',bands:'Band lat pulldown'},
 'Seated cable row':{db:'Dumbbell row (bent over)',kb:'Kettlebell row',bw:'Superman hold',bands:'Band row'},
 'One-arm dumbbell row':{db:'One-arm dumbbell row',kb:'Kettlebell row',bw:'Superman hold',bands:'Band row'},
 'Face pulls':{db:'Bent-over rear delt fly',kb:'Band face pull',bw:'Superman with scaption',bands:'Band face pull'},
 'Dumbbell bicep curl':{db:'Dumbbell bicep curl',kb:'Band curl',bw:'Alternating superman',bands:'Band curl'},
 'Hammer curl':{db:'Hammer curl',kb:'Band hammer curl',bw:'Alternating superman',bands:'Band hammer curl'},
 'EZ bar or dumbbell curl':{db:'Dumbbell bicep curl',kb:'Band curl',bw:'Alternating superman',bands:'Band curl'},
 'Barbell back squat or leg press':{db:'Goblet squat',kb:'Kettlebell goblet squat',bw:'Bodyweight squat',bands:'Band squat'},
 'Walking lunges':{db:'Reverse lunge (dumbbells)',kb:'Reverse lunge (kettlebell at the chest)',bw:'Reverse lunge',bands:'Reverse lunge'},
 'Leg extension':{db:'Goblet squat',kb:'Kettlebell goblet squat',bw:'Jump squat',bands:'Band squat'},
 'Standing calf raise':{db:'Standing calf raise',kb:'Standing calf raise',bw:'Standing calf raise',bands:'Standing calf raise'},
 'Seated dumbbell shoulder press':{db:'Seated dumbbell shoulder press',kb:'Single-arm kettlebell press',bw:'Pike push-up',bands:'Band shoulder press'},
 'Dumbbell lateral raise':{db:'Dumbbell lateral raise',kb:'Kettlebell halo',bw:'Downward dog push-up',bands:'Band lateral raise'},
 'Rear delt fly (machine or bent over)':{db:'Bent-over rear delt fly',kb:'Band face pull',bw:'Superman with scaption',bands:'Band face pull'},
 'Overhead triceps extension':{db:'Seated overhead triceps extension',kb:'Chair dip',bw:'Chair dip',bands:'Band overhead triceps extension'},
 'Cable or dumbbell shrug':{db:'Cable or dumbbell shrug',kb:'Kettlebell halo',bw:'Superman hold',bands:'Band face pull'},
 'Romanian deadlift (barbell or dumbbell)':{db:'Dumbbell Romanian deadlift',kb:'Single-leg kettlebell deadlift',bw:'Single-leg Romanian deadlift (bodyweight)',bands:'Band Romanian deadlift'},
 'Hip thrust or glute bridge':{db:'Glute bridge (dumbbell on hips)',kb:'Kettlebell swing',bw:'Glute bridge',bands:'Band glute bridge'},
 'Lying or seated leg curl':{db:'Single-leg glute bridge',kb:'Single-leg glute bridge',bw:'Single-leg glute bridge',bands:'Donkey kick (ankle weights)'},
 'Bulgarian split squat':{db:'Bulgarian split squat',kb:'Bulgarian split squat',bw:'Bulgarian split squat',bands:'Bulgarian split squat'},
};
// cues and muscles for the swap exercises (gym ones are in MUSCLES already)
const SWAPINFO={
 'Dumbbell floor press':['Lie on the floor, elbows touch the floor each rep, press up and in',['chest','triceps','shoulders']],
 'Push-up':['Body straight, chest to a fist from the floor; knees down or hands on a counter if needed',['chest','triceps','abs']],
 'Pike push-up':['Hips high, head towards the floor between the hands, shoulders do the work',['shoulders','triceps']],
 'Wide push-up':['Hands wider than shoulders, slow 2 sec down',['chest','shoulders']],
 'Dumbbell floor fly':['Slight bend in the elbows, squeeze the chest at the top',['chest']],
 'Chair dip':['Chair against the wall, hands on the edge behind you, elbows straight back, go to 90 degrees',['triceps','chest']],
 'Dumbbell row (bent over)':['Hinge to 45 degrees (or one hand on a chair seat), flat back, pull to the hips, squeeze 1 sec',['back','biceps']],
 'Inverted row (table or bar)':['Under a sturdy table or bar, body straight, chest to the edge',['back','biceps']],
 'Towel row (door)':['Towel around a door handle, lean back, row chest to hands',['back','biceps']],
 'Towel curl (door)':['Towel around the handle, lean back, curl with the elbows pinned',['biceps']],
 'Prone Y-T raise':['Face down, arms out in a Y then a T, thumbs up, small lift and squeeze',['shoulders','back','traps']],
 'Goblet squat':['Dumbbell at the chest, elbows inside the knees at the bottom, chest up',['quads','glutes','abs']],
 'Goblet squat, slow 3 sec down':['Count three down, drive up fast',['quads','glutes']],
 'Bodyweight squat':['Feet shoulder width, sit between the heels, pause at the bottom',['quads','glutes']],
 'Wall sit':['Back flat on the wall, thighs parallel, hold',['quads']],
 'Reverse lunge (dumbbells)':['Step back, back knee to 2 inches off the floor, push through the front heel',['quads','glutes','hamstrings']],
 'Reverse lunge':['Step back, back knee to 2 inches off the floor, push through the front heel',['quads','glutes','hamstrings']],
 'Dumbbell Romanian deadlift':['Hips back, dumbbells brush the thighs, flat back, feel the hamstrings',['hamstrings','glutes','lowerback']],
 'Single-leg Romanian deadlift (bodyweight)':['Hinge on one leg, other leg back, touch the floor and stand tall',['hamstrings','glutes','abs']],
 'Glute bridge (dumbbell on hips)':['Dumbbell on the hips, drive through the heels, squeeze 2 sec',['glutes','hamstrings']],
 'Glute bridge':['Drive through the heels, squeeze 2 sec at the top',['glutes','hamstrings']],
 'Single-leg glute bridge':['One foot on the floor, other leg straight, slow',['glutes','hamstrings']],
 'Superman hold':['Face down, lift arms and legs, hold 3 sec, lower slowly',['lowerback','glutes']],
 'Band chest press':['Band behind the back, press forward and in',['chest','triceps']],
 'Band fly':['Band behind the back, arms wide to together',['chest']],
 'Band pushdown':['Band on a door anchor above head, elbows pinned',['triceps']],
 'Band lat pulldown':['Kneel tall, band overhead with hands wide, pull it apart and down until it touches the upper chest',['back','biceps']],
 'Band row':['Sit on the mat, band around the feet, pull to the stomach, squeeze',['back','biceps']],
 'Band pull-apart':['Arms straight, pull the band apart to the chest',['shoulders','traps','back']],
 'Band curl':['Stand on the band, strict curl',['biceps']],
 'Band hammer curl':['Stand on the band, thumbs up',['biceps','forearms']],
 'Band squat':['Band under the feet and over the shoulders',['quads','glutes']],
 'Band leg extension':['Band anchored low behind you, extend the knee',['quads']],
 'Band shoulder press':['Stand on the band, press overhead',['shoulders','triceps']],
 'Band lateral raise':['Stand on the band, lead with the elbows to shoulder height',['shoulders']],
 'Band shrug':['Stand on the band, shrug and hold 1 sec',['traps']],
 'Band Romanian deadlift':['Stand on the band, hips back, flat back',['hamstrings','glutes']],
 'Band glute bridge':['Band over the hips, drive up and squeeze',['glutes']],
 'Band leg curl':['Band anchored low, curl the heel to the glute',['hamstrings']],
 'Standing calf raise':['Full stretch at the bottom, 2 sec hold at top',['calves']],
 'Brisk walk':['Pace where talking is possible but singing is not',['quads','calves','glutes']],
 'Interval walk':['3 min brisk, 2 min easy, repeat. Arms swinging, tall posture',['quads','calves','glutes']],
 'Long walk':['Steady pace, hills if you have them',['quads','calves','glutes','hamstrings']],
 'Easy walk and stretch':['Easy pace, then hips, hamstrings and chest stretches 10 min',['quads','calves','hamstrings']],
 'Sun salutations':['6 rounds, breathe with the movement, slow on the way down',['shoulders','hamstrings','abs']],
 'Warrior 1 and 2':['Front knee over the ankle, back foot flat, 5 breaths each side',['quads','glutes']],
 'Chair pose':['Weight in the heels, arms up, 5 breaths',['quads','glutes']],
 'Low lunge with twist':['Back knee down, twist towards the front leg, 5 breaths each side',['quads','obliques']],
 'Pigeon pose':['Hips square, fold forward, 8 breaths each side',['glutes']],
 'Seated forward fold':['Long spine first, then fold, 8 breaths',['hamstrings','lowerback']],
 'Bridge pose':['Feet hip width, press up, 5 breaths, 3 rounds',['glutes','lowerback']],
 'Boat pose':['Chest up, shins parallel to the floor, 5 breaths, 3 rounds',['abs']],
 'Plank to downward dog':['Flow between the two, 10 slow reps',['abs','shoulders']],
 'Tree pose':['Foot above or below the knee, never on it, 8 breaths each side',['glutes','calves']],
 'Cat cow':['Slow, 10 rounds, move one vertebra at a time',['lowerback','abs']],
 'Thread the needle':['On all fours, reach under and rest the shoulder, 6 breaths each side',['back','shoulders']],
 'Cobra':['Elbows bent, chest forward, 5 breaths, 3 rounds',['lowerback']],
 'Child pose':['Knees wide, arms long, 10 breaths',['back']],
 'Legs up the wall':['5 min, eyes closed',['hamstrings']],
 'Happy baby':['Hold the feet, knees to the armpits, 8 breaths',['glutes']],
 'Plank':['Glutes squeezed, ribs down, breathe',['abs','obliques','lowerback']],
 'Your sport':['Warm up 5 min, play, 5 min stretch after',['quads','calves','glutes']],
 'Dumbbell thruster':['Front squat into a press in one move, exhale on the press',['quads','glutes','shoulders','triceps']],
 'Renegade row':['Push-up position on the dumbbells, row one, keep the hips square',['back','abs','biceps']],
 'Dumbbell deadlift':['Dumbbells outside the feet, hips back, stand tall and squeeze',['hamstrings','glutes','lowerback','quads']],
 'Arnold press':['Start palms facing you, rotate out as you press',['shoulders','triceps']],
 'Dumbbell pullover':['Lie on the mat, arms slightly bent, pull from behind the head to above the chest',['back','chest']],
 'Dumbbell kickback':['Hinge, elbow pinned high, straighten the arm and squeeze',['triceps']],
 'Dumbbell step-up':['Full foot on the chair or step, drive through the heel, slow down',['quads','glutes']],
 'Dumbbell sumo squat':['Wide stance, toes out, dumbbell hanging between the legs',['glutes','quads','hamstrings']],
 'Diamond push-up':['Hands together under the chest, elbows back',['triceps','chest']],
 'Decline push-up (feet on a chair)':['Feet up, body straight, chest to the floor',['chest','shoulders','triceps']],
 'Jump squat':['Land soft, sink, jump again. 10 to 12',['quads','glutes','calves']],
 'Jumping lunge':['Switch legs in the air, land soft',['quads','glutes','calves']],
 'Dead bug':['Lower back pressed to the floor, opposite arm and leg, slow',['abs']],
 'Bird dog':['Opposite arm and leg, hold 2 sec, no twisting',['lowerback','abs','glutes']],
 'Side plank':['Elbow under the shoulder, hips high, 30 sec each side',['obliques','abs']],
 'Hollow hold':['Lower back down, arms and legs long, 20 to 30 sec',['abs']],
 'Band face pull':['Band at face height, pull to the ears, elbows high',['shoulders','traps','back']],
 'Band good morning':['Band under the feet and behind the neck, hips back',['hamstrings','glutes','lowerback']],
 'Band overhead triceps extension':['Band anchored low behind you, extend overhead',['triceps']],
 'Towel hamstring curl (slider)':['Heels on a towel on a smooth floor, bridge up, slide out and in',['hamstrings','glutes']],
 'Step-up (stairs)':['Full foot on the step, drive through the heel, slow down',['quads','glutes']],
 'Mountain climbers':['Hips low, knees drive fast, 30 sec',['abs','quads','shoulders']],
 'Jumping jacks':['30 sec, land soft',['calves','shoulders']],
};
Object.assign(SWAPINFO,{
 'Dumbbell stiff-legged deadlift':['Legs nearly straight, hips back, dumbbells close to the legs, flat back',['hamstrings','glutes','lowerback']],
 'Bulgarian split squat':['Back foot on a chair behind you, drop the back knee straight down, front heel stays down',['quads','glutes']],
 'Downward dog push-up':['From downward dog, swoop the chest down between the hands and push back up',['shoulders','chest','triceps']],
 'Bent-over rear delt fly':['Hinge forward, slight bend in the elbows, lift out to the sides, squeeze the upper back',['shoulders','back']],
 'Seated overhead triceps extension':['Sit tall on a chair, one dumbbell in both hands behind the head, straighten the arms',['triceps']],
 'Dumbbell step-up':['Full foot on the bottom stair or a sturdy chair against the wall, drive through the heel',['quads','glutes']],
 'Kettlebell goblet squat':['Hold the bell by the horns at the chest, sit between the heels, chest up',['quads','glutes','abs']],
 'Kettlebell swing':['Hinge, hike the bell back, snap the hips to float it to chest height. Hips do the work, not the arms',['glutes','hamstrings','lowerback','shoulders']],
 'Kettlebell row':['One hand on a chair seat, flat back, pull the bell to the hip',['back','biceps']],
 'Single-arm kettlebell press':['Bell resting on the forearm at the shoulder, press straight up, ribs down. Sit on a chair if the ceiling is low',['shoulders','triceps']],
 'Single-leg kettlebell deadlift':['Bell in the opposite hand, hinge on one leg, back leg long, stand tall',['hamstrings','glutes','abs']],
 'Kettlebell sumo squat':['Wide stance, toes out, bell hanging between the legs, sit straight down',['glutes','quads','hamstrings']],
 'Kettlebell halo':['Circle the bell around the head slowly, elbows close, ribs down. Both directions',['shoulders','abs']],
 'Reverse lunge (kettlebell at the chest)':['Bell at the chest, step back, back knee to 2 inches off the floor',['quads','glutes','hamstrings']],
 'Band straight-arm pulldown':['Band anchored high (closed door anchor), arms straight, sweep the hands to the thighs',['back']],
 'Band overhead triceps extension':['Stand on the band, hands behind the head, straighten the arms overhead',['triceps']],
 'Side-lying leg raise (ankle weights)':['Ankle weight on, lie on your side, lift the top leg slowly, toes forward',['glutes']],
 'Fire hydrant (ankle weights)':['Ankle weight on, on hands and knees, lift the bent knee out to the side, small circles',['glutes']],
 'Donkey kick (ankle weights)':['Ankle weight on, on hands and knees, keep the knee bent and push the foot to the ceiling',['glutes','hamstrings']],
 'Superman with scaption':['Face down, arms in a Y, lift the chest and arms, squeeze the shoulder blades',['back','shoulders','lowerback']],
 'Alternating superman':['Face down, lift the opposite arm and leg, switch, slow',['lowerback','glutes','back']],
 'Lying leg raise':['Hands under the hips, legs straight, lower slowly without arching',['abs']],
 'Mountain climber':['Hips low, knees drive fast, 30 sec',['abs','quads','shoulders']],
 'Downward dog':['Hips high, heels reaching down, long spine, 5 breaths',['hamstrings','shoulders','calves']],
});
Object.keys(SWAPINFO).forEach(k=>{ if(!MUSCLES[k]) MUSCLES[k]=SWAPINFO[k][1]; });
Object.assign(DEMO,{ 'Push-up':['push-up','Push up'], 'Dumbbell row (bent over)':['dumbbell-row','Dumbbell row'], 'Dumbbell Romanian deadlift':['romanian-deadlift','Romanian deadlift'], 'Glute bridge (dumbbell on hips)':['barbell-hip-thrust','Hip thrust'], 'Glute bridge':['barbell-hip-thrust','Hip thrust'], 'Standing calf raise':['calf-raise','Calf raise'] });
const DAYSETS={1:[0],2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],6:[0,1,2,3,4,5],7:[0,1,2,3,4,5,6]};
const GYMDAYS={
 fullA:{name:'Full body A',ex:[['Barbell or dumbbell bench press','c'],['Lat pulldown (wide grip)','c'],['Barbell back squat or leg press','c'],['Seated cable row','c'],['Dumbbell lateral raise','i'],['Rope triceps pushdown','i']]},
 fullB:{name:'Full body B',ex:[['Romanian deadlift (barbell or dumbbell)','c'],['Seated dumbbell shoulder press','c'],['Walking lunges','c'],['One-arm dumbbell row','c'],['Dumbbell bicep curl','i'],['Standing calf raise','i']]},
 fullC:{name:'Full body C',ex:[['Incline dumbbell press','c'],['Seated cable row','c'],['Bulgarian split squat','c'],['Hip thrust or glute bridge','c'],['Face pulls','i'],['Lying or seated leg curl','i']]},
 upperA:{name:'Upper A',ex:[['Barbell or dumbbell bench press','c'],['Lat pulldown (wide grip)','c'],['Seated dumbbell shoulder press','c'],['Seated cable row','c'],['Dumbbell lateral raise','i'],['Rope triceps pushdown','i'],['Dumbbell bicep curl','i']]},
 lowerA:{name:'Lower A',ex:[['Barbell back squat or leg press','c'],['Romanian deadlift (barbell or dumbbell)','c'],['Walking lunges','c'],['Lying or seated leg curl','i'],['Standing calf raise','i']]},
 upperB:{name:'Upper B',ex:[['Incline dumbbell press','c'],['One-arm dumbbell row','c'],['Chest-supported machine fly or cable fly','i'],['Face pulls','i'],['Rear delt fly (machine or bent over)','i'],['Hammer curl','i'],['Overhead triceps extension','i']]},
 lowerB:{name:'Lower B',ex:[['Hip thrust or glute bridge','c'],['Bulgarian split squat','c'],['Leg extension','i'],['Lying or seated leg curl','i'],['Standing calf raise','i']]},
 push:{name:'Push',ex:[['Barbell or dumbbell bench press','c'],['Incline dumbbell press','c'],['Seated dumbbell shoulder press','c'],['Dumbbell lateral raise','i'],['Rope triceps pushdown','i']]},
 pull:{name:'Pull',ex:[['Lat pulldown (wide grip)','c'],['Seated cable row','c'],['One-arm dumbbell row','c'],['Face pulls','i'],['Dumbbell bicep curl','i'],['Hammer curl','i']]},
 legs:{name:'Legs',ex:[['Barbell back squat or leg press','c'],['Romanian deadlift (barbell or dumbbell)','c'],['Walking lunges','c'],['Lying or seated leg curl','i'],['Standing calf raise','i']]},
};
// v18.3: home weeks for a home with chairs, a mat and yoga blocks: no bench, bar, door anchor or table needed.
// Dumbbell names are the base; HOMEALT gives the kettlebell (kb), bands with ankle weights (bands) and bodyweight (bw) version.
const HOMEDAYS={
 fullA:{name:'Full body A',ex:[['Goblet squat','c'],['Dumbbell floor press','c'],['Dumbbell row (bent over)','c'],['Dumbbell Romanian deadlift','c'],['Dumbbell lateral raise','i'],['Dead bug','i']]},
 fullB:{name:'Full body B',ex:[['Dumbbell stiff-legged deadlift','c'],['Arnold press','c'],['Reverse lunge (dumbbells)','c'],['Renegade row','c'],['Dumbbell bicep curl','i'],['Standing calf raise','i']]},
 fullC:{name:'Full body C',ex:[['Dumbbell thruster','c'],['Push-up','c'],['Bulgarian split squat','c'],['Dumbbell pullover','c'],['Glute bridge (dumbbell on hips)','i'],['Side plank','i']]},
 upperA:{name:'Upper A',ex:[['Dumbbell floor press','c'],['Dumbbell row (bent over)','c'],['Arnold press','c'],['Dumbbell pullover','c'],['Dumbbell lateral raise','i'],['Dumbbell kickback','i'],['Dumbbell bicep curl','i']]},
 lowerA:{name:'Lower A',ex:[['Goblet squat','c'],['Dumbbell Romanian deadlift','c'],['Reverse lunge (dumbbells)','c'],['Single-leg glute bridge','i'],['Standing calf raise','i']]},
 upperB:{name:'Upper B',ex:[['Push-up','c'],['Renegade row','c'],['Downward dog push-up','i'],['Bent-over rear delt fly','i'],['Hammer curl','i'],['Seated overhead triceps extension','i']]},
 lowerB:{name:'Lower B',ex:[['Dumbbell stiff-legged deadlift','c'],['Bulgarian split squat','c'],['Dumbbell sumo squat','c'],['Glute bridge (dumbbell on hips)','i'],['Dumbbell step-up','i']]},
 push:{name:'Push',ex:[['Dumbbell floor press','c'],['Arnold press','c'],['Decline push-up (feet on a chair)','c'],['Dumbbell lateral raise','i'],['Dumbbell kickback','i']]},
 pull:{name:'Pull',ex:[['Dumbbell row (bent over)','c'],['Renegade row','c'],['Dumbbell pullover','c'],['Bent-over rear delt fly','i'],['Dumbbell bicep curl','i'],['Hammer curl','i']]},
 legs:{name:'Legs',ex:[['Goblet squat','c'],['Dumbbell Romanian deadlift','c'],['Reverse lunge (dumbbells)','c'],['Single-leg glute bridge','i'],['Standing calf raise','i']]},
};
const HOMEALT={
 'Goblet squat':{kb:'Kettlebell goblet squat',bands:'Band squat',bw:'Bodyweight squat'},
 'Dumbbell floor press':{kb:'Push-up',bands:'Band chest press',bw:'Push-up'},
 'Dumbbell row (bent over)':{kb:'Kettlebell row',bands:'Band row',bw:'Superman with scaption'},
 'Dumbbell Romanian deadlift':{kb:'Single-leg kettlebell deadlift',bands:'Band Romanian deadlift',bw:'Single-leg Romanian deadlift (bodyweight)'},
 'Dumbbell lateral raise':{kb:'Kettlebell halo',bands:'Band lateral raise',bw:'Downward dog push-up'},
 'Dead bug':{},
 'Dumbbell stiff-legged deadlift':{kb:'Kettlebell swing',bands:'Band good morning',bw:'Glute bridge'},
 'Arnold press':{kb:'Single-arm kettlebell press',bands:'Band shoulder press',bw:'Pike push-up'},
 'Reverse lunge (dumbbells)':{kb:'Reverse lunge (kettlebell at the chest)',bands:'Reverse lunge',bw:'Reverse lunge'},
 'Renegade row':{kb:'Kettlebell row',bands:'Band lat pulldown',bw:'Superman hold'},
 'Dumbbell bicep curl':{kb:'Band curl',bands:'Band curl',bw:'Alternating superman'},
 'Standing calf raise':{},
 'Dumbbell thruster':{kb:'Kettlebell sumo squat',bands:'Band squat',bw:'Jump squat'},
 'Push-up':{},
 'Bulgarian split squat':{},
 'Dumbbell pullover':{kb:'Kettlebell halo',bands:'Superman with scaption',bw:'Bird dog'},
 'Glute bridge (dumbbell on hips)':{kb:'Kettlebell swing',bands:'Band glute bridge',bw:'Single-leg glute bridge'},
 'Side plank':{},
 'Dumbbell kickback':{kb:'Diamond push-up',bands:'Band overhead triceps extension',bw:'Diamond push-up'},
 'Single-leg glute bridge':{kb:'Single-leg glute bridge',bands:'Donkey kick (ankle weights)',bw:'Single-leg glute bridge'},
 'Downward dog push-up':{},
 'Bent-over rear delt fly':{kb:'Band face pull',bands:'Band face pull',bw:'Superman with scaption'},
 'Hammer curl':{kb:'Band hammer curl',bands:'Band hammer curl',bw:'Alternating superman'},
 'Seated overhead triceps extension':{kb:'Chair dip',bands:'Band overhead triceps extension',bw:'Chair dip'},
 'Dumbbell sumo squat':{kb:'Kettlebell sumo squat',bands:'Side-lying leg raise (ankle weights)',bw:'Jumping lunge'},
 'Dumbbell step-up':{kb:'Step-up (stairs)',bands:'Fire hydrant (ankle weights)',bw:'Step-up (stairs)'},
 'Decline push-up (feet on a chair)':{},
};
// Core finisher at home: floor only
const HOMECORE={
  A:{name:'Core finisher A (Mon, Wed, Fri)', ex:[['Plank','Glutes squeezed, ribs down, breathe','3 x 45 sec','3 x 30 sec'],['Side plank','Elbow under the shoulder, hips high','3 x 30 sec each','3 x 20 sec each'],['Dead bug','Lower back glued to the mat, slow','3 x 10 each','3 x 10 each'],['Bird dog','Opposite arm and leg, hold 2 sec, no twisting','3 x 10 each','3 x 10 each']]},
  B:{name:'Core finisher B (Tue, Thu)', ex:[['Lying leg raise','Lower back pressed down, slow on the way down','3 x 12','3 x 10'],['Russian twist (obliques)','Feet down for {p2}, feet up for {p1}, touch the floor each side','3 x 15 each','3 x 12 each'],['Bicycle crunch','Elbow to opposite knee, slow, exhale on the twist','3 x 15 each','3 x 12 each'],['Mountain climber','Hips low, knees drive, 30 sec','3 x 30 sec','3 x 30 sec']]},
};
const SPLITS={1:['fullA'],2:['fullA','fullB'],3:['fullA','fullB','fullC'],4:['upperA','lowerA','upperB','lowerB'],5:null,6:['push','pull','legs','push','pull','legs'],7:['push','pull','legs','push','pull','legs']};
const HOMESPLIT5=['upperA','lowerA','push','pull','legs'];
const YOGADAYS=[{name:'Flow and standing',ex:['Sun salutations','Warrior 1 and 2','Chair pose','Tree pose','Child pose']},{name:'Hips and hamstrings',ex:['Cat cow','Low lunge with twist','Pigeon pose','Seated forward fold','Happy baby']},{name:'Core and balance',ex:['Downward dog','Boat pose','Bridge pose','Tree pose','Legs up the wall']},{name:'Back and shoulders',ex:['Cat cow','Thread the needle','Cobra','Bridge pose','Child pose']},{name:'Restorative',ex:['Cat cow','Seated forward fold','Pigeon pose','Legs up the wall','Child pose']}];
const WALKDAYS=[{name:'Interval walk',ex:['Interval walk'],sub:'30 min'},{name:'Long walk',ex:['Long walk'],sub:'45 to 60 min'},{name:'Easy walk and strength',ex:['Easy walk and stretch','Bodyweight squat','Push-up','Glute bridge','Plank'],sub:'30 min walk, 10 min strength'},{name:'Hill or brisk walk',ex:['Brisk walk'],sub:'35 min'}];
const STARTER={name:'10-minute starter',ex:['Bodyweight squat','Push-up','Glute bridge','Reverse lunge','Plank','Jumping jacks'],sub:'2 rounds, easy pace'};
function swapFor(name, equip){ if(!equip||equip==='gym') return name; const key=equip==='dumbbells'?'db':equip==='kettlebell'?'kb':equip==='bands'?'bands':'bw'; const h=HOMEALT[name]; if(h){ return (key==='db'?name:h[key])||name; } const s=SWAP[name]; if(!s) return name; return s[key]||name; }
// Build the week for a person from their profile
// v18.1: Gym / Home switch on the Workout tab. The profile sets the default; the switch is remembered per person on this device.
// iOS-style segmented control: a track with a sliding white pill. ioseg(items,[{k,l,ic}], selected key, data attribute name, size)
function ioseg(items,sel,attr,size){ return `<div class="ioseg${size?' '+size:''}" role="tablist"><span class="ioseg-ind" aria-hidden="true"></span>${items.map(it=>`<button type="button" role="tab" aria-selected="${it.k===sel}" class="${it.k===sel?'on':''}" data-${attr}="${it.k}">${it.ic?`<span class="ic">${it.ic}</span>`:''}<span>${it.l}</span></button>`).join('')}</div>`; }
function iosegPlace(seg){ const on=seg.querySelector('button.on'); const ind=seg.querySelector('.ioseg-ind'); if(!on||!ind) return; const fresh=!seg.classList.contains('ready'); if(fresh) ind.style.transition='none';   // a freshly drawn switch shows its thumb in place; only a tap slides it
  ind.style.width=on.offsetWidth+'px'; ind.style.transform=`translateX(${on.offsetLeft-ind.offsetLeft}px)`; seg.classList.add('ready'); if(fresh){ void ind.offsetWidth; setTimeout(()=>{ ind.style.transition=''; },60); } }
function iosegMove(btn){ const seg=btn.closest('.ioseg'); seg.querySelectorAll('button').forEach(b=>{ b.classList.toggle('on',b===btn); b.setAttribute('aria-selected',b===btn); }); iosegPlace(seg); }
// ================= MY ROUTINE (v18.4) =================
// A member's own gym routine: pasted as text or typed, saved on the server with routine_put, shown as the "My routine" plan.
const RT_NAME_MAX=48;   // exercise names become log keys; keep them short
// Fitbod pages for common gym moves (each slug checked against fitbod.me). First match wins, so specific patterns come first.
const RT_MATCH=[
 [/incline.*(dumbbell|db).*(press|bench)|incline.*press/i,'dumbbell-incline-bench-press','Dumbbell incline bench press',['chest','shoulders','triceps']],
 [/incline.*curl/i,'incline-dumbbell-curl','Incline dumbbell curl',['biceps']],
 [/close.?grip.*(bench|press)/i,'close-grip-bench-press','Close-grip bench press',['triceps','chest','shoulders']],
 [/(dumbbell|db).*(bench|chest press|floor press)|flat.*dumbbell/i,'dumbbell-bench-press','Dumbbell bench press',['chest','shoulders','triceps']],
 [/bench press|chest press/i,'barbell-bench-press','Barbell bench press',['chest','shoulders','triceps']],
 [/arnold/i,'arnold-dumbbell-press','Arnold press',['shoulders','triceps']],
 [/shoulder press|overhead press|military press|(overhead|seated).*(dumbbell|db).*press/i,'dumbbell-shoulder-press','Dumbbell shoulder press',['shoulders','triceps']],
 [/cable.*lateral/i,'cable-lateral-raise','Cable lateral raise',['shoulders']],
 [/lateral raise|side raise/i,'dumbbell-lateral-raise','Dumbbell lateral raise',['shoulders']],
 [/rear.?delt|reverse fly|reverse pec/i,'dumbbell-rear-delt-raise','Rear delt raise',['shoulders','back']],
 [/face.?pull/i,'cable-face-pull','Cable face pull',['shoulders','back','traps']],
 [/(rope|tricep|triceps).*push.?down|push.?down/i,'cable-rope-tricep-extension','Cable rope tricep extension',['triceps']],
 [/(cable|rope).*overhead|overhead.*(cable|rope)/i,'tricep-overhead-extension-with-rope','Tricep overhead extension with rope',['triceps']],
 [/overhead.*(tricep|triceps|extension)|tricep.*overhead|french press/i,'seated-tricep-press','Seated tricep press (dumbbell)',['triceps']],
 [/(tricep|triceps|dumbbell).*kickback/i,'dumbbell-kickbacks','Dumbbell kickback',['triceps']],
 [/\bdips?\b/i,'dip','Dip',['triceps','chest','shoulders']],
 [/push.?up/i,'push-up','Push up',['chest','triceps','shoulders']],
 [/fly|flye|pec deck|crossover/i,'machine-fly','Machine fly',['chest']],
 [/pull.?down/i,'lat-pulldown','Lat pulldown',['back','biceps']],
 [/pull.?up|chin.?up/i,'pull-up','Pull up',['back','biceps']],
 [/t.?bar/i,'t-bar-row','T-bar row',['back','biceps','traps']],
 [/(cable|seated).*row/i,'cable-row','Cable row',['back','biceps']],
 [/(dumbbell|db|one.?arm|single.?arm).*row/i,'dumbbell-row','Dumbbell row',['back','biceps']],
 [/pull.?over/i,'dumbbell-pull-over','Dumbbell pullover',['back','chest']],
 [/hyper.?extension|back extension/i,'back-extensions','Back extensions',['lowerback','glutes','hamstrings']],
 [/shrug/i,'dumbbell-shrug','Dumbbell shrug',['traps']],
 [/hammer/i,'hammer-curls','Hammer curls',['biceps','forearms']],
 [/barbell.*curl/i,'barbell-curl','Barbell curl',['biceps']],
 [/ez.?bar.*curl/i,'ez-bar-curl','EZ-bar curl',['biceps']],
 [/hack squat/i,'hack-squat','Hack squat',['quads','glutes']],
 [/goblet/i,'dumbbell-goblet-squat','Dumbbell goblet squat',['quads','glutes']],
 [/bulgarian|split squat/i,'bulgarian-split-squat','Bulgarian split squat',['quads','glutes']],
 [/front squat|back squat|barbell squat|^squat/i,'back-squat','Back squat',['quads','glutes','lowerback']],
 [/leg press/i,'leg-press','Leg press',['quads','glutes']],
 [/leg extension/i,'leg-extension','Leg extension',['quads']],
 [/(dumbbell|db).*(romanian|\brdl\b)/i,'dumbbell-romanian-deadlift','Dumbbell Romanian deadlift',['hamstrings','glutes','lowerback']],
 [/romanian|\brdl\b|stiff.?leg/i,'romanian-deadlift','Romanian deadlift',['hamstrings','glutes','lowerback']],
 [/lying.*(leg|hamstring).*curl/i,'lying-hamstrings-curl','Lying hamstrings curl',['hamstrings']],
 [/leg curl|hamstring curl/i,'seated-leg-curl','Seated leg curl',['hamstrings']],
 [/curl/i,'dumbbell-bicep-curl','Dumbbell bicep curl',['biceps']],
 [/hip thrust|glute bridge/i,'barbell-hip-thrust','Barbell hip thrust',['glutes','hamstrings']],
 [/pull.?through/i,'cable-pull-through','Cable pull through',['glutes','hamstrings','lowerback']],
 [/seated calf/i,'barbell-seated-calf-raise','Seated calf raise',['calves']],
 [/calf/i,'calf-raise','Calf raise',['calves']],
 [/lunge/i,'walking-lunge','Walking lunge',['quads','glutes','hamstrings']],
 [/step.?up/i,'step-up','Step-up',['quads','glutes']],
 [/hanging.*(knee|leg)|knee raise|leg raise/i,'hanging-knee-raise','Hanging knee raise',['abs']],
 [/ab wheel|roll.?out/i,'ab-rollout','Ab rollout',['abs','shoulders']],
 [/wood.?chop/i,'cable-wood-chop','Cable wood chop',['obliques','abs']],
 [/side plank/i,'side-bridge','Side plank',['obliques','abs']],
 [/plank/i,'plank','Plank',['abs','obliques','lowerback']],
 [/russian twist/i,'russian-twist','Russian twist',['obliques','abs']],
 [/bicycle/i,'bicycle-crunch','Bicycle crunch',['abs','obliques']],
 [/dead.?bug/i,'dead-bug','Dead bug',['abs']],
];
function rtMatch1(n){ for(const [re,slug,label,mus] of RT_MATCH){ if(re.test(n)) return [slug,label,mus]; } return null; }
function rtMatch(name){ const n=String(name||'').trim(); const parts=n.split(/\s+or\s+|\s*\/\s*/i).map(x=>x.trim()).filter(Boolean);
  if(parts.length>1){ const last=parts[parts.length-1].split(/\s+/); for(const p of parts){ const m=rtMatch1(p)||((p.split(/\s+/).length===1&&last.length>1)?rtMatch1(p+' '+last.slice(1).join(' ')):null); if(m) return m; } }
  return rtMatch1(n); }
function rtRegister(n){ const x=(typeof RT_BY!=='undefined')&&RT_BY[n]; const m=x?[x[1],x[0],x[3]]:rtMatch(n); if(!m) return; if(!DEMO[n]) DEMO[n]=[m[0],m[1]]; if(!MUSCLES[n]) MUSCLES[n]=m[2]; }
function rtTitle(n){ n=String(n||'').trim(); return n&&n===n.toUpperCase()?n.toLowerCase().replace(/(^|[\s&/-])([a-z])/g,(m,a,b)=>a+b.toUpperCase()):n; }
function hasRoutine(P0){ return !!(P0&&P0.routine&&P0.routine.days&&P0.routine.days.length); }
function buildMine(P0){ const R=P0.routine, st=+R.start||0, week=[];
  R.days.slice(0,7).forEach((d,i)=>{ const wd=(st+i)%7;
    if(d.rest){ week.push({day:wd,kind:'rest',name:d.n,sub:'Recovery day',ex:(d.ex&&d.ex.length?d.ex.map(e=>({n:e.n,cue:e.t||'',sets:0,reps:'',rest:0,u:1})):[{n:'Walk + stretching',cue:'30 min walk, 10 min stretch: hips, chest, hamstrings',sets:1,reps:'',rest:0}]),core:false}); return; }
    const sc=SCHEME[P0.goalType]||SCHEME.maintain; week.push({day:wd,kind:'lift',name:d.n,ex:(d.ex||[]).map((e,j)=>{ rtRegister(e.n); return {n:e.n,cue:e.t||'',sets:e.s||3,reps:e.r||'8-10',rest:(typeof rtKind==='function'&&rtKind(e.n)==='i')?sc.rest[1]:sc.rest[0],u:1}; }),core:false}); });
  for(let d=0;d<7;d++){ if(!week.some(w=>w.day===d)) week.push({day:d,kind:'rest',name:'Rest',sub:'',ex:[{n:'Walk + stretching',cue:'30 min walk, 10 min stretch: hips, chest, hamstrings',sets:1,reps:'',rest:0}],core:false,foot:'Steps still count.'}); }
  week.sort((a,b)=>a.day-b.day); const n=R.days.filter(d=>!d.rest).length;
  return {name:'My routine · '+n+' training day'+(n===1?'':'s'),sub:'Your own routine, in your order. Log each set as usual.',days:week,level:LEVELS[P0.level||'some']||'',scheme:'',equip:'gym',mine:1}; }
function woMode(){ const k='kl-womode-'+S.who; let m=null; try{ m=localStorage.getItem(k); }catch(e){} const P0=P(); const t=P0.wkType||'gym'; const own=hasRoutine(P0); if(m&&(['gym','home','plan'].includes(m)||(m==='mine'&&own))) return m; if(own) return 'mine'; return t==='home'?'home':t==='gym'?'gym':'plan'; }
function woSetMode(m){ try{ localStorage.setItem('kl-womode-'+S.who,m); }catch(e){} renderWorkout(); }
function woEquip(){ const k='kl-woequip-'+S.who; let e=null; try{ e=localStorage.getItem(k); }catch(e2){} return ['dumbbells','kettlebell','bands','body'].includes(e)?e:(P().equip&&P().equip!=='gym'?P().equip:'dumbbells'); }
function woSetEquip(e){ try{ localStorage.setItem('kl-woequip-'+S.who,e); }catch(e2){} renderWorkout(); }
function planFor(P0){ const m=woMode(); if(m==='mine'&&hasRoutine(P0)) return buildMine(P0); if(m==='gym') return buildPlan(Object.assign({},P0,{wkType:'gym',wkDays:P0.wkDays||3})); if(m==='home') return buildPlan(Object.assign({},P0,{wkType:'home',equip:woEquip(),wkDays:P0.wkDays||3})); return buildPlan(P0); }
function buildPlan(P){ const type=P.wkType||'gym'; const days=Math.max(0,Math.min(7,P.wkDays!=null?+P.wkDays:3)); const goal=P.goalType||'lose'; const sc=SCHEME[goal]||SCHEME.maintain; const level=P.level||'some'; const equip=type==='gym'?'gym':(P.equip||(type==='home'?'dumbbells':'body'));
  const sets=(n)=>level==='new'?Math.max(2,n-1):n; const lift=(tpl)=>{ const seen=new Set(); return {kind:'lift',name:tpl.name,ex:tpl.ex.map(([n,t])=>{ let nn=swapFor(n,equip); if(seen.has(nn)){ const alt=HOMEALT[n]||SWAP[n]||{}; const ek=equip==='kettlebell'?'kb':equip==='bands'?'bands':equip==='body'?'bw':'db'; nn=[alt[ek],alt.bw,alt.kb,alt.bands,alt.db,n].find(x=>x&&!seen.has(x)&&(equip!=='body'||!/band|dumbbell|kettlebell/i.test(x))&&(equip!=='bands'||!/dumbbell|kettlebell/i.test(x)))||nn; } seen.add(nn); const info=SWAPINFO[nn]; const base=WORKOUTS.flatMap(d=>d.ex).find(e=>e[0]===n); return {n:nn,cue:info?info[0]:(base?base[1]:''),sets:sets(t==='c'?sc.cs:sc.is),reps:/push-up|dip|row \(table|towel|wall sit|hold/i.test(nn)?'to 2 shy of failure':(t==='c'?sc.cr:sc.ir),rest:t==='c'?sc.rest[0]:sc.rest[1]}; }),core:true}; };
  const week=[]; const on=(Array.isArray(P.wkOn)&&P.wkOn.length===days&&days>0)?P.wkOn.slice().sort((a,b)=>a-b):(DAYSETS[days]||[]);   // the weekdays you picked, else the default spread
  const plan={name:'',sub:'',days:week,level:LEVELS[level],scheme:sc.note,equip};
  if(type==='none'||days===0){ plan.name='Steps and a starter'; plan.sub='No workout picked yet: daily steps plus a 10-minute routine three mornings a week. Pick a workout type in Profiles whenever you are ready.'; [0,2,4].forEach(d=>week.push({day:d,kind:'lift',name:STARTER.name,sub:STARTER.sub,ex:STARTER.ex.map(n=>({n,cue:SWAPINFO[n]?SWAPINFO[n][0]:'',sets:2,reps:/plank/i.test(n)?'30 sec':/jack/i.test(n)?'30 sec':'10-12',rest:30})),core:false})); }
  else if(type==='gym'||type==='home'){ plan.name=(type==='gym'?'Gym':equip==='dumbbells'?'Home, dumbbells':equip==='kettlebell'?'Home, kettlebell':equip==='bands'?'Home, bands and ankle weights':'Home, bodyweight')+' · '+days+' days'; plan.sub=sc.note;
    const split=(type==='home'&&days===5)?HOMESPLIT5:SPLITS[days]; if(split===null){ WORKOUTS.slice(0,5).forEach((d,i)=>{ week.push(Object.assign(lift({name:d.name,ex:d.ex.map(e=>[e[0],/raise|curl|fly|extension|pushdown|shrug|calf|face|push-up/i.test(e[0])?'i':'c'])}),{day:on[i],sub:d.sub,foot:d.foot})); }); }
    else on.forEach((d,i)=>{ const key=split[i%split.length]; week.push(Object.assign(lift((type==='home'?HOMEDAYS:GYMDAYS)[key]),{day:d})); }); }
  else if(type==='walk'){ plan.name='Walking plan · '+days+' days'; plan.sub='Walking is the workout: intervals, one long walk, and a short strength circuit so muscle stays while weight comes off. Steps target '+(P.steps||10000)+' a day.'; on.forEach((d,i)=>{ const w=WALKDAYS[i%WALKDAYS.length]; week.push({day:d,kind:'cardio',name:w.name,sub:w.sub,ex:w.ex.map(n=>({n,cue:SWAPINFO[n]?SWAPINFO[n][0]:'',sets:/walk/i.test(n)?1:2,reps:/walk/i.test(n)?w.sub:/plank/i.test(n)?'30 sec':'12',rest:30})),core:false}); }); }
  else if(type==='yoga'){ plan.name='Yoga · '+days+' days'; plan.sub='Mobility, balance and core. 20 to 30 minutes, breathe through the nose, never force a stretch.'; on.forEach((d,i)=>{ const y=YOGADAYS[i%YOGADAYS.length]; week.push({day:d,kind:'yoga',name:y.name,sub:'25 min',ex:y.ex.map(n=>({n,cue:SWAPINFO[n]?SWAPINFO[n][0]:'',sets:1,reps:'',rest:0})),core:false}); }); }
  else if(type==='sport'){ plan.name='Sport · '+days+' days'; plan.sub='Your sport on its days, plus two short strength sessions so you get faster and injury-proof. '+sc.note; const strength=on.length>=3?on.slice(-2):[]; on.forEach((d,i)=>{ if(strength.includes(d)){ const key=i%2?'fullB':'fullA'; week.push(Object.assign(lift(GYMDAYS[key]),{day:d,name:'Strength · '+GYMDAYS[key].name})); } else week.push({day:d,kind:'cardio',name:'Sport day',sub:'60 min',ex:[{n:'Your sport',cue:'Warm up 5 min, play, 5 min stretch after',sets:1,reps:'60 min',rest:0}],core:false}); }); }
  for(let d=0;d<7;d++){ if(!week.some(w=>w.day===d)) week.push({day:d,kind:'rest',name:d===6?'Rest':'Active rest',sub:'',ex:[{n:d===6?'Walk + stretching':'Brisk walk or hike',cue:d===6?'30 min walk, 10 min stretch: hips, chest, hamstrings':'45 to 60 min, or '+(P.steps||8000)+'+ steps across the day',sets:1,reps:'',rest:0}],core:false,foot:d===6?'Weigh in tomorrow morning.':'Steps still count.'}); }
  week.sort((a,b)=>a.day-b.day); return plan; }
// Sessions: one record per day when Finish is tapped. Kept separate from the per-exercise log.
function sessOf(date){ const ps=PS(); return (ps.wsess||{})[date]||null; }
function sessDone(date, rec){ const ps=PS(); ps.wsess=ps.wsess||{}; ps.wsess[date]=rec; save(); }
// Rest timer
const REST={t:null,end:0,el:null};
function restStart(sec){ restStop(); REST.end=Date.now()+sec*1000; const tick=()=>{ const left=Math.max(0,Math.round((REST.end-Date.now())/1000)); const el=document.getElementById('restBar'); if(!el){ restStop(); return; } el.classList.add('on'); el.querySelector('.rt').textContent=left?`Rest ${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`:'Go'; if(!left){ restStop(); try{ navigator.vibrate&&navigator.vibrate([200,100,200]); }catch(e){} setTimeout(()=>{ const e2=document.getElementById('restBar'); if(e2){ e2.classList.remove('on'); e2.querySelector('.rt').textContent='Rest'; } },1500); } }; tick(); REST.t=setInterval(tick,250); }
function restStop(){ if(REST.t){ clearInterval(REST.t); REST.t=null; } }
function renderWorkout(){
  const P0=P(); const plan=planFor(P0); const todayIdx=(new Date().getDay()+6)%7; const mode=woMode(); const own=P0.wkType||'gym'; const ownLabel=own==='walk'?'Walking':own==='yoga'?'Yoga':own==='sport'?'Sport':own==='none'?'Starter':'';
  const mw=document.getElementById('woMode'); const modes=(hasRoutine(P0)?[['mine','My routine','']]:[]).concat(ownLabel?[['plan',ownLabel,'']]:[]).concat([['gym','Gym',''],['home','Home','']]);
  mw.innerHTML=`<div class="wocard"><div class="wocard-t">Where are you training?</div>${ioseg(modes.map(([k,l,ic])=>({k,l,ic})),mode,'m')}${mode!=='mine'&&own!=='none'&&canEdit(S.who)?`<div class="wocard-t">Your training days</div><div class="wodays">${DAYS.map((n,i)=>`<button type="button" data-wd="${i}" class="${plan.days.some(d=>d.day===i&&d.kind!=='rest')?'on':''}" aria-pressed="${plan.days.some(d=>d.day===i&&d.kind!=='rest')}">${n}</button>`).join('')}</div>`:''}${mode==='home'?`<div class="wocard-t">What you have</div>`+ioseg([{k:'dumbbells',l:'Dumbbells'},{k:'kettlebell',l:'Kettlebell'},{k:'bands',l:'Bands'},{k:'body',l:'Body'}],woEquip(),'e','small'):''}</div>`;
  mw.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{ iosegMove(b); setTimeout(()=>woSetMode(b.dataset.m),270); }); mw.querySelectorAll('[data-wd]').forEach(b=>b.onclick=async()=>{ if(!canWriteWho(S.who)){ toast('View only'); return; } const on=[...mw.querySelectorAll('[data-wd].on')].map(x=>+x.dataset.wd); const i=+b.dataset.wd; const k=on.indexOf(i); if(k>=0){ if(on.length===1){ toast('Keep at least one training day'); return; } on.splice(k,1); } else on.push(i); b.classList.toggle('on'); try{ applyMe(await api('wkdays_put',S.who,{days:on.sort((a,b)=>a-b)})); render(); toast(on.length+(on.length===1?' training day':' training days')+' a week'); }catch(e){ b.classList.toggle('on'); toast(e.msg||'Could not save. Try again.'); } }); mw.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{ iosegMove(b); setTimeout(()=>woSetEquip(b.dataset.e),270); });
  mw.querySelectorAll('.ioseg').forEach(iosegPlace); requestAnimationFrame(()=>mw.querySelectorAll('.ioseg').forEach(iosegPlace)); const today=ymd(new Date()); const viewingToday=S.week===0&&S.day===todayIdx;
  document.getElementById('woTitle').textContent=P0.name+' · '+plan.name;
  document.getElementById('woSub').textContent=plan.sub+' '+plan.level;
  const w=document.getElementById('woDays'); w.innerHTML='';
  const exRow=(e, logIt)=>`<div class="ex">${muscleMap(MUSCLES[e.n]||[])}<div class="exbody"><div class="nm">${e.u?esc(e.n):nm(e.n)}</div><div class="cue">${e.u?esc(e.cue||''):nm(e.cue||'')}</div>${demoHtml(e.n)}${logIt?wlogHtml(e.n,e):wlogLast(e.n)}</div>${e.sets?`<div class="sr">${e.sets>1?e.sets+' × ':''}${e.u?esc(e.reps||''):(e.reps||'')}${e.rest?`<small>rest ${e.rest} s</small>`:''}</div>`:''}</div>`;
  // Today's session card
  const td=plan.days.find(d=>d.day===todayIdx); const sess=sessOf(today);
  if(td){ const card=document.createElement('div'); card.className='wo today sess'+(sess?' done':''); const doable=td.kind!=='rest';
    const ps=PS(); const logged=(ps.wlog||{})[today]||{}; const n=td.ex.length; const doneN=td.ex.filter(e=>logged[e.n]&&(logged[e.n].w||logged[e.n].r)).length;
    card.innerHTML=`<div class="sesshd"><div class="sesstop"><small>TODAY · ${FULL[todayIdx].toUpperCase()}</small><span>${td.kind==='lift'?`${n} move${n===1?'':'s'}${td.core?' + core':''}`:''}</span></div><div><div class="sesst">${esc(td.name)}</div><div class="sesss">${td.sub||(td.kind==='lift'?'Log each lift as you go.':td.kind==='rest'?'No session, keep the steps up':'')}${sess?` · done ${sess.t?sess.t+' min':''}`:''}</div></div>${doable&&!sess?`<button type="button" class="twgo" id="sessFinish">Finish workout</button>`:sess?`<span class="sessok">Done</span>`:''}</div>
      ${doable&&td.kind==='lift'?`<div class="restbar" id="restBar"><span class="rt">Rest</span>${[45,60,90,120].map(x=>`<button type="button" class="btn q" data-rest="${x}">${x} s</button>`).join('')}</div>`:''}
      ${td.ex.map(e=>exRow(e, doable&&!sess)).join('')}
      ${td.core&&td.kind==='lift'?(()=>{ const CC=plan.equip&&plan.equip!=='gym'?HOMECORE:CORE; const c=(todayIdx===1||todayIdx===3)?CC.B:CC.A; return `<div class="corehd">${c.name} · 8 min</div>`+c.ex.map(e=>`<div class="ex">${muscleMap(MUSCLES[e[0]]||[])}<div class="exbody"><div class="nm">${nm(e[0])}</div><div class="cue">${nm(e[1])}</div>${demoHtml(e[0])}</div><div class="sr">${nm(P0.sex==='f'?e[3]:e[2])}</div></div>`).join(''); })():''}
      ${td.foot?`<div class="foot">${td.foot}</div>`:''}
      ${doable&&!sess?`<div class="sessfoot">${doneN} of ${n} logged</div>`:''}`;
    card.querySelectorAll('[data-rest]').forEach(b=>b.onclick=()=>restStart(+b.dataset.rest));
    const fin=card.querySelector('#sessFinish'); if(fin) fin.onclick=()=>{ if(!canWriteWho(S.who)){ toast('View only'); return; } const ps2=PS(); const lg=(ps2.wlog||{})[today]||{}; const k=td.ex.filter(e=>lg[e.n]&&(lg[e.n].w||lg[e.n].r)).length; if(td.kind==='lift'&&k===0&&!confirm('Nothing logged yet. Finish anyway?')) return; sessDone(today,{n:td.name,k:td.kind,x:k,t:0}); restStop(); renderWorkout(); toast('Session done. '+(k?k+' exercises logged.':'')); };
    w.appendChild(card); }
  const lg=document.createElement('div'); lg.className='legend'; lg.innerHTML=`<span class="lgsw"></span> Muscles worked. "Form guide" opens the Fitbod video for that move; moves Fitbod does not have show a picture. ${plan.scheme}`; w.appendChild(lg);
  S.woOpen=S.woOpen||{}; if(S.woOpen._init!==1){ S.woOpen={_init:1}; }
  { const now=new Date(); const dateOf=(i)=>{ const x=new Date(now); x.setDate(now.getDate()-todayIdx+i); return ymd(x); }; const lifts=plan.days.filter(d=>d.kind!=='rest'); const doneN=lifts.filter(d=>(PS().wsess||{})[dateOf(d.day)]).length; const lb=document.createElement('div'); lb.className='wowk'; lb.innerHTML=`<span>THIS WEEK</span><span>${doneN} of ${lifts.length} done</span>`; w.appendChild(lb); S._woDate=dateOf; }
  plan.days.forEach(d=>{ if(d.day===todayIdx) return; const open=!!S.woOpen[d.day]; const dn=!!(PS().wsess||{})[S._woDate(d.day)]; const isRest=d.kind==='rest'; const box=document.createElement('div'); box.className='wo'+(open?' open':' closed')+(isRest?' rest':'');
    let h=`<button type="button" class="hd wohd" aria-expanded="${open}"><span class="wochip" aria-hidden="true">${DAYS[d.day]}</span><span class="wol"><b>${esc(d.name)}</b><span>${d.sub||(d.kind==='lift'?d.ex.length+' exercises'+(d.core?' + core':''):'')}</span></span>${dn?'<span class="wotick" aria-label="Done"></span>':''}<span class="chev" aria-hidden="true"></span></button><div class="wobody">`;
    h+=d.ex.map(e=>exRow(e,false)).join('');
    if(d.core&&d.kind==='lift'){ const CC=plan.equip&&plan.equip!=='gym'?HOMECORE:CORE; const c=(d.day===1||d.day===3)?CC.B:CC.A; h+=`<div class="corehd">${c.name} · 8 min</div>`; c.ex.forEach(e=>{ h+=`<div class="ex">${muscleMap(MUSCLES[e[0]]||[])}<div class="exbody"><div class="nm">${nm(e[0])}</div><div class="cue">${nm(e[1])}</div>${demoHtml(e[0])}</div><div class="sr">${nm(P0.sex==='f'?e[3]:e[2])}</div></div>`; }); }
    if(d.foot) h+=`<div class="foot">${d.foot}</div>`; h+='</div>'; box.innerHTML=h; box.querySelector('.wohd').onclick=()=>{ S.woOpen[d.day]=!S.woOpen[d.day]; renderWorkout(); };
    w.appendChild(box); });
  if(canEdit(S.who)){ const c=document.createElement('div'); c.className='rtcta'; c.innerHTML=`<div><b>${hasRoutine(P0)?'Your own gym routine':'Have your own gym routine?'}</b><span>${hasRoutine(P0)?'Change the exercises for each day.':'Pick your exercises for each day.'}</span></div><button type="button" class="rtbtn" id="rtOpenWo">${hasRoutine(P0)?'Edit':'Set it up'}</button>`; w.appendChild(c); c.querySelector('#rtOpenWo').onclick=()=>rtOpen(S.who); }
  w.querySelectorAll('.wlog').forEach(row=>{ const name=row.dataset.ex; const inW=row.querySelector('.lw'), inR=row.querySelector('.lr'), inS=row.querySelector('.ls'); const upd=()=>{ if(!canWriteWho(S.who)) return; const ps=PS(); ps.wlog=ps.wlog||{}; const key=ymd(new Date()); ps.wlog[key]=ps.wlog[key]||{}; const v={w:+inW.value||0,r:+inR.value||0,s:+inS.value||0}; if(!v.w&&!v.r&&!v.s) delete ps.wlog[key][name]; else ps.wlog[key][name]=v; save(); row.querySelector('.ldone').classList.toggle('on',!!(v.w&&v.r)); const sf=document.querySelector('.sessfoot'); if(sf){ const lg2=ps.wlog[key]; const td2=planFor(P()).days.find(d=>d.day===todayIdx); if(td2) sf.textContent=`${td2.ex.filter(e=>lg2[e.n]&&(lg2[e.n].w||lg2[e.n].r)).length} of ${td2.ex.length} logged`; } }; [inW,inR,inS].forEach(i=>i.onchange=upd); const fb=row.querySelector('.lfill'); if(fb) fb.onclick=()=>{ if(!canWriteWho(S.who)){ toast('View only'); return; } if(+fb.dataset.w) inW.value=fb.dataset.w; inR.value=fb.dataset.r; if(!inS.value&&fb.dataset.s) inS.value=fb.dataset.s; upd(); }; });
  const gen=document.createElement('div'); gen.className='rules'; gen.innerHTML=`<h3>How to train</h3><ul>
    <li><b>Warm up 5 min</b> on the bike or a brisk walk, then 2 light sets of the first exercise before your working sets.</li>
    <li><b>Progress by writing it down.</b> When you hit the top of the rep range on every set, add 2.5 kg (upper body) or 5 kg (lower) next time. That is the whole method.</li>
    <li><b>Last rep hard, form clean.</b> Keep 1 or 2 reps in the tank on most sets; go to failure only on the last set of a small exercise.</li>
    <li><b>Rest</b> as shown next to each exercise. Tap a rest button and the timer buzzes when it is time.</li>
    <li><b>Core finisher</b> on lifting days, 8 min. The deficit removes the fat on top; the core work builds what is underneath.</li>
    <li><b>Steps every day</b>, long cardio sessions not needed; they eat recovery.</li>
    <li><b>Every 6th week, half the sets.</b> You come back stronger.</li>
    <li>Missed a day? Do it next; never double up two body parts.</li></ul>`;
  w.appendChild(gen);
}

// ---- My routine editor: pick exercises for each weekday from a list; every move has its Fitbod video ----
// [name, Fitbod slug, group, muscles, default sets, default reps]. Every slug was checked against fitbod.me.
const RT_LIB=[
 ['Barbell bench press','barbell-bench-press','Chest',['chest','shoulders','triceps'],3,'8-10'],
 ['Dumbbell bench press','dumbbell-bench-press','Chest',['chest','shoulders','triceps'],3,'8-10'],
 ['Incline dumbbell press','dumbbell-incline-bench-press','Chest',['chest','shoulders','triceps'],3,'8-10'],
 ['Machine fly','machine-fly','Chest',['chest'],3,'12-15'],
 ['Cable fly','cable-crossover','Chest',['chest'],3,'12-15'],
 ['Dumbbell floor press','dumbbell-floor-press','Chest',['chest','triceps'],3,'8-10'],
 ['Push-up','push-up','Chest',['chest','triceps','shoulders'],3,'to 2 shy of failure'],
 ['Decline push-up','decline-push-up','Chest',['chest','shoulders','triceps'],3,'to 2 shy of failure'],
 ['Dip','dip','Chest',['triceps','chest','shoulders'],3,'8-10'],
 ['Lat pulldown','lat-pulldown','Back',['back','biceps'],3,'8-10'],
 ['Pull-up','pull-up','Back',['back','biceps'],3,'6-10'],
 ['T-bar row','t-bar-row','Back',['back','biceps','traps'],3,'10-12'],
 ['Seated cable row','cable-row','Back',['back','biceps'],3,'10-12'],
 ['Dumbbell row','dumbbell-row','Back',['back','biceps'],3,'10-12'],
 ['Kettlebell row','kettlebell-row','Back',['back','biceps'],3,'10-12'],
 ['Renegade row','renegade-row','Back',['back','abs','shoulders'],3,'8-10'],
 ['Dumbbell pullover','dumbbell-pull-over','Back',['back','chest'],3,'12-15'],
 ['Back extension','back-extensions','Back',['lowerback','glutes','hamstrings'],3,'12-15'],
 ['Band row','loop-band-seated-row','Back',['back','biceps'],3,'12-15'],
 ['Band lat pulldown','handle-band-lat-pulldown','Back',['back','biceps'],3,'12-15'],
 ['Superman hold','superman','Back',['lowerback','glutes','back'],3,'30 sec'],
 ['Dumbbell shoulder press','dumbbell-shoulder-press','Shoulders',['shoulders','triceps'],3,'8-10'],
 ['Arnold press','arnold-dumbbell-press','Shoulders',['shoulders','triceps'],3,'8-10'],
 ['Kettlebell press','single-arm-kettlebell-shoulder-press','Shoulders',['shoulders','triceps'],3,'8-10'],
 ['Pike push-up','pike-push-up','Shoulders',['shoulders','triceps'],3,'to 2 shy of failure'],
 ['Dumbbell lateral raise','dumbbell-lateral-raise','Shoulders',['shoulders'],3,'12-15'],
 ['Cable lateral raise','cable-lateral-raise','Shoulders',['shoulders'],3,'12-15'],
 ['Band lateral raise','handle-band-lateral-raise','Shoulders',['shoulders'],3,'15-20'],
 ['Rear delt raise','dumbbell-rear-delt-raise','Shoulders',['shoulders','back'],3,'12-15'],
 ['Machine reverse fly','machine-reverse-fly','Shoulders',['shoulders','back'],3,'12-15'],
 ['Face pull','cable-face-pull','Shoulders',['shoulders','back','traps'],3,'15'],
 ['Dumbbell shrug','dumbbell-shrug','Shoulders',['traps'],3,'12-15'],
 ['Barbell curl','barbell-curl','Biceps',['biceps'],3,'8-10'],
 ['EZ-bar curl','ez-bar-curl','Biceps',['biceps'],3,'8-10'],
 ['Dumbbell bicep curl','dumbbell-bicep-curl','Biceps',['biceps'],3,'10-12'],
 ['Incline dumbbell curl','incline-dumbbell-curl','Biceps',['biceps'],3,'8-10'],
 ['Hammer curl','hammer-curls','Biceps',['biceps','forearms'],3,'10-12'],
 ['Band curl','handle-band-bicep-curl','Biceps',['biceps'],3,'15-20'],
 ['Rope pushdown','cable-rope-tricep-extension','Triceps',['triceps'],3,'12-15'],
 ['Overhead rope extension','tricep-overhead-extension-with-rope','Triceps',['triceps'],3,'10-12'],
 ['Seated dumbbell triceps press','seated-tricep-press','Triceps',['triceps'],3,'10-12'],
 ['EZ-bar overhead extension','ez-bar-overhead-tricep-extension','Triceps',['triceps'],3,'10-12'],
 ['Close-grip bench press','close-grip-bench-press','Triceps',['triceps','chest','shoulders'],3,'8-10'],
 ['Dumbbell kickback','dumbbell-kickbacks','Triceps',['triceps'],3,'12-15'],
 ['Diamond push-up','diamond-push-up','Triceps',['triceps','chest'],3,'to 2 shy of failure'],
 ['Chair or bench dip','bench-dip','Triceps',['triceps','chest'],3,'10-15'],
 ['Back squat','back-squat','Legs',['quads','glutes','lowerback'],3,'6-8'],
 ['Hack squat','hack-squat','Legs',['quads','glutes'],3,'8-10'],
 ['Leg press','leg-press','Legs',['quads','glutes'],3,'10-12'],
 ['Goblet squat','dumbbell-goblet-squat','Legs',['quads','glutes'],3,'10-12'],
 ['Kettlebell goblet squat','goblet-squat','Legs',['quads','glutes'],3,'10-12'],
 ['Bulgarian split squat','bulgarian-split-squat','Legs',['quads','glutes'],3,'8-10 each'],
 ['Walking lunge','walking-lunge','Legs',['quads','glutes','hamstrings'],3,'12 each'],
 ['Reverse lunge','reverse-lunge','Legs',['quads','glutes'],3,'10 each'],
 ['Step-up','step-up','Legs',['quads','glutes'],3,'10 each'],
 ['Jump squat','jump-squat','Legs',['quads','glutes','calves'],3,'10-12'],
 ['Leg extension','leg-extension','Legs',['quads'],3,'12-15'],
 ['Romanian deadlift','romanian-deadlift','Legs',['hamstrings','glutes','lowerback'],3,'8-10'],
 ['Dumbbell Romanian deadlift','dumbbell-romanian-deadlift','Legs',['hamstrings','glutes','lowerback'],3,'10-12'],
 ['Lying leg curl','lying-hamstrings-curl','Legs',['hamstrings'],3,'10-12'],
 ['Seated leg curl','seated-leg-curl','Legs',['hamstrings'],3,'10-12'],
 ['Hip thrust','barbell-hip-thrust','Legs',['glutes','hamstrings'],3,'8-10'],
 ['Cable pull-through','cable-pull-through','Legs',['glutes','hamstrings','lowerback'],3,'12'],
 ['Kettlebell swing','kettlebell-swing','Legs',['glutes','hamstrings','lowerback'],3,'15'],
 ['Calf raise','calf-raise','Legs',['calves'],4,'12-15'],
 ['Seated calf raise','barbell-seated-calf-raise','Legs',['calves'],4,'15'],
 ['Plank','plank','Core',['abs','obliques','lowerback'],3,'45 sec'],
 ['Side plank','side-bridge','Core',['obliques','abs'],3,'30 sec each'],
 ['Hanging knee raise','hanging-knee-raise','Core',['abs'],3,'12-15'],
 ['Lying leg raise','leg-raise','Core',['abs'],3,'12-15'],
 ['Ab rollout','ab-rollout','Core',['abs','shoulders'],3,'10-12'],
 ['Cable wood chop','cable-wood-chop','Core',['obliques','abs'],3,'12 each'],
 ['Russian twist','russian-twist','Core',['obliques','abs'],3,'15 each'],
 ['Bicycle crunch','bicycle-crunch','Core',['abs','obliques'],3,'15 each'],
 ['Dead bug','dead-bug','Core',['abs'],3,'10 each'],
 ['Mountain climber','mountain-climber','Core',['abs','quads','shoulders'],3,'30 sec'],
 ['Bird dog','bird-dog','Core',['lowerback','glutes','abs'],3,'10 each'],
];
const RT_BY={}; RT_LIB.forEach(x=>{ RT_BY[x[0]]=x; });
// v18.4.2 goal-based recommendations: big lifts and small moves get the sets, reps and rest of the person's goal
const RT_ISO=/fly|raise|curl|pushdown|extension|kickback|shrug|face pull|reverse fly|pullover|pull-through|calf|leg curl|triceps press/i;
const rtKind=(name)=>{ const x=RT_BY[name]; if(!x) return 'c'; if(x[2]==='Core'||/sec|failure/.test(x[5])) return 'fixed'; return RT_ISO.test(name)?'i':'c'; };
function rtGoal(P0){ P0=P0||PEOPLE[RT.who]||P(); const g=SCHEME[P0.goalType]?P0.goalType:'maintain'; const sc=SCHEME[g]; const lvl=P0.level||'some'; const days=Math.max(1,Math.min(7,+P0.wkDays||3));
  const label=g==='lose'?'Lose fat':g==='gain'?'Build muscle':'Stay strong and fit';
  const tpl=days<=3?'fb':days===4?'ul':'ppl';
  const fix=(n)=>lvl==='new'?Math.max(2,n-1):n;
  return {g,sc,lvl,days,label,tpl,cs:fix(sc.cs),is:fix(sc.is)}; }
function rtSetsReps(name,G){ G=G||rtGoal(); const k=rtKind(name), x=RT_BY[name];
  if(k==='fixed') return [x?x[4]:3,x?x[5]:'8-10'];
  const each=x&&/each/.test(x[5])?' each':'';
  return k==='i'?[G.is,G.sc.ir+each]:[G.cs,G.sc.cr+each]; }
// moves that suit each kind of day, big lifts first
function rtForDay(dayName){ const n=String(dayName||'').toLowerCase(); let groups;
  if(/push/.test(n)) groups=['Chest','Shoulders','Triceps']; else if(/pull/.test(n)) groups=['Back','Biceps','Shoulders']; else if(/leg|lower/.test(n)) groups=['Legs','Core']; else if(/upper/.test(n)) groups=['Chest','Back','Shoulders','Biceps','Triceps']; else groups=['Legs','Chest','Back','Shoulders','Core'];
  let list=RT_LIB.filter(x=>groups.includes(x[2]));
  if(/push/.test(n)) list=list.filter(x=>!/rear delt|reverse fly|face pull|shrug/i.test(x[0]));
  if(/pull/.test(n)) list=list.filter(x=>x[2]!=='Shoulders'||/rear delt|reverse fly|face pull|shrug/i.test(x[0]));
  const rank=(x)=>rtKind(x[0])==='c'?0:rtKind(x[0])==='i'?1:2;
  return list.slice().sort((a,b)=>rank(a)-rank(b)); }
function rtDayHint(day,G){ const n=day.ex.length, big=day.ex.filter(e=>rtKind(e.n)==='c').length;
  if(n===0) return 'Tap + Add exercises. "For this day" shows the moves that fit.';
  if(n<4) return `Add ${4-n} or more: aim for 5 to 7 moves, big lifts first.`;
  if(n>8) return 'That is a long session. 5 to 7 moves is plenty; quality beats quantity.';
  if(big===0) return 'Start with one or two big lifts (squat, press, row, deadlift) before the small moves.';
  return `Good session: ${big} big lift${big===1?'':'s'}, ${n-big} smaller move${n-big===1?'':'s'}.`; }
const RT_GROUPS=['For this day','All','Chest','Back','Shoulders','Biceps','Triceps','Legs','Core'];
const RT_DAYNAMES=['Push','Pull','Legs','Upper','Lower','Full body','Rest'];
const RT_TPL={
 ppl:{label:'Push, pull, legs',week:[['Push',[['Incline dumbbell press'],['Barbell bench press',3,'10-12'],['Dumbbell shoulder press'],['Dumbbell lateral raise'],['Overhead rope extension'],['Rope pushdown']]],['Pull',[['Lat pulldown'],['T-bar row'],['Dumbbell pullover',2],['Face pull'],['Incline dumbbell curl'],['Hammer curl']]],['Legs',[['Back squat'],['Leg extension'],['Romanian deadlift'],['Lying leg curl'],['Hip thrust'],['Calf raise']]],null,['Upper',[['Pull-up'],['Dumbbell bench press',4],['Dumbbell shoulder press'],['Cable lateral raise'],['Barbell curl'],['Dip'],['Ab rollout']]],['Lower',[['Leg press'],['Bulgarian split squat'],['Lying leg curl'],['Dumbbell Romanian deadlift'],['Cable pull-through'],['Walking lunge'],['Seated calf raise']]],null]},
 ul:{label:'Upper, lower',week:[['Upper',[['Dumbbell bench press'],['Seated cable row'],['Dumbbell shoulder press'],['Lat pulldown'],['Dumbbell lateral raise'],['Hammer curl'],['Rope pushdown']]],['Lower',[['Back squat'],['Romanian deadlift'],['Leg press'],['Lying leg curl'],['Calf raise'],['Hanging knee raise']]],null,['Upper',[['Incline dumbbell press'],['T-bar row'],['Arnold press'],['Pull-up'],['Face pull'],['Barbell curl'],['Overhead rope extension']]],['Lower',[['Hack squat'],['Hip thrust'],['Bulgarian split squat'],['Seated leg curl'],['Seated calf raise'],['Plank']]],null,null]},
 fb:{label:'Full body, 3 days',week:[['Full body',[['Back squat'],['Dumbbell bench press'],['Seated cable row'],['Dumbbell shoulder press'],['Romanian deadlift'],['Plank']]],null,['Full body',[['Leg press'],['Incline dumbbell press'],['Lat pulldown'],['Dumbbell lateral raise'],['Lying leg curl'],['Hanging knee raise']]],null,['Full body',[['Goblet squat'],['Barbell bench press'],['Dumbbell row'],['Arnold press'],['Hip thrust'],['Side plank']]],null,null]},
};
const RT={who:null,week:null,pick:null,q:'',g:'For this day',firstRun:false};
const rtExOf=(name)=>{ const [s,r]=rtSetsReps(name); return {n:name,s,r}; };
// any saved routine becomes 7 weekday slots, Monday first
function rtWeek(R){ const w=DAYS.map(()=>({n:'Rest',rest:1,ex:[]})); if(R&&R.days) R.days.slice(0,7).forEach((d,i)=>{ w[((+R.start||0)+i)%7]={n:d.n,rest:d.rest?1:0,ex:(d.ex||[]).map(e=>({n:e.n,s:e.s||3,r:e.r||'8-10'}))}; }); return w; }
function rtVideo(name){ const x=RT_BY[name]; const slug=x?x[1]:(rtMatch(name)||[])[0]; return slug?`<a class="demo rtvid" href="${FITBOD+slug}" target="_blank" rel="noopener">▶ Video</a>`:''; }
const rtMus=(name)=>{ const x=RT_BY[name]; const m=x?x[3]:(rtMatch(name)||[,,[]])[2]; return (m||[]).map(k=>k==='lowerback'?'lower back':k).join(', '); };
function rtOpen(who,firstRun){ if(!canEdit(who)){ toast('View only'); return; } RT.who=String(who); RT.firstRun=!!firstRun; RT.pick=null; RT.q=''; RT.g='For this day'; RT.week=rtWeek(PEOPLE[who]&&PEOPLE[who].routine);
  document.getElementById('rtCancel').textContent=firstRun?'Later':'Cancel'; rtRender(); document.getElementById('ovRoutine').classList.add('show'); }
function rtSync(){ const b=document.getElementById('rtBody'); if(!b||RT.pick!=null) return;
  b.querySelectorAll('.rtday').forEach(c=>{ const day=RT.week[+c.dataset.d]; const ni=c.querySelector('.rtdn'); if(ni) day.n=ni.value.slice(0,40);
    c.querySelectorAll('.rtex').forEach((r,j)=>{ const e=day.ex[j]; if(!e) return; e.s=Math.max(1,Math.min(10,parseInt(r.querySelector('.rtes').value,10)||e.s||3)); e.r=r.querySelector('.rter').value.trim().slice(0,24)||e.r; }); }); }
function rtRender(){ const b=document.getElementById('rtBody'); document.getElementById('rtMsg').textContent='';
  document.getElementById('rtSave').hidden=RT.pick!=null;
  if(RT.pick!=null) return rtRenderPick(b);
  const has=hasRoutine(PEOPLE[RT.who]); const empty=RT.week.every(d=>d.rest);
  document.getElementById('rtIntro').textContent=(RT.firstRun?'Set up your week now, or tap Later and do it from Profiles. ':'')+'Pick the exercises for each day. Tap ▶ Video to see how each one is done.';
  const G=rtGoal(); const rec=RT_TPL[G.tpl];
  b.innerHTML=`<div class="pfcard rtrec"><h4>Recommended for you</h4><div class="rtrecg"><b>${G.label}</b> · ${G.days} day${G.days===1?'':'s'} a week · ${G.lvl==='new'?'new to lifting':G.lvl==='regular'?'experienced':'some experience'}</div><ul class="rtrecl"><li>Big lifts: <b>${G.cs} × ${esc(G.sc.cr)}</b>, rest ${G.sc.rest[0]} s</li><li>Smaller moves: <b>${G.is} × ${esc(G.sc.ir)}</b>, rest ${G.sc.rest[1]} s</li><li>${esc((t=>t.charAt(0).toUpperCase()+t.slice(1))(G.sc.note.replace(/^[^:]+:\s*/,'')))}</li></ul>${empty?`<button type="button" class="btn primary rtuse" data-tpl="${G.tpl}">Use ${rec.label}</button><div class="gf">Best fit for ${G.days} days a week. Or start from:</div><div class="rtchips">${Object.entries(RT_TPL).filter(([k])=>k!==G.tpl).map(([k,t])=>`<button type="button" class="chip" data-tpl="${k}">${t.label}</button>`).join('')}</div>`:`<button type="button" class="btn q rtuse2" id="rtApply">Set all sets and reps for my goal</button>`}<div class="gf">Based on your goal and days in Profiles. Run setup again there to change them.</div></div>
   ${RT.week.map((day,i)=>`<div class="pfcard rtday${day.rest?' rest':''}" data-d="${i}"><div class="rtdh"><span class="rtwd">${DAYS[i]}</span>${day.rest?`<span class="rtrestl">Rest day</span>`:`<input type="text" class="rtdn" maxlength="40" value="${esc(day.n)}" aria-label="${DAYS[i]} name">`}</div>
     <div class="rtchips">${RT_DAYNAMES.map(n=>`<button type="button" class="chip${(n==='Rest'?day.rest:(!day.rest&&day.n===n))?' on':''}" data-dn="${n}">${n}</button>`).join('')}</div>
     ${day.rest?'':day.ex.map((e,j)=>`<div class="rtex"><div class="rtexh"><b>${esc(e.n)}</b><button type="button" class="btn q" data-mv="${i}:${j}" aria-label="Move up"${j===0?' disabled':''}>↑</button><button type="button" class="btn q" data-xd="${i}:${j}" aria-label="Remove ${esc(e.n)}">✕</button></div><div class="rtexr">${rtVideo(e.n)}<label class="rtnum"><input type="number" class="rtes" inputmode="numeric" min="1" max="10" value="${e.s}" aria-label="Sets"><span>sets</span></label><label class="rtnum wide"><input type="text" class="rter" maxlength="24" value="${esc(e.r)}" aria-label="Reps"><span>reps</span></label></div><small class="rtm">${esc(rtMus(e.n))}</small></div>`).join('')}
     ${day.rest?'':`<div class="rthint">${esc(rtDayHint(day,G))}</div><button type="button" class="btn q rtadd" data-pick="${i}">+ Add exercises</button>`}</div>`).join('')}
   ${has?`<button type="button" class="btn q danger" id="rtRemove">Remove my routine</button>`:''}`;
  b.querySelectorAll('[data-tpl]').forEach(x=>x.onclick=()=>{ const t=RT_TPL[x.dataset.tpl]; RT.week=t.week.map(d=>d?{n:d[0],rest:0,ex:d[1].map(e=>rtExOf(e[0]))}:{n:'Rest',rest:1,ex:[]}); rtRender(); toast(t.label+' added, set for your goal. Change anything you like.'); });
  const ap=b.querySelector('#rtApply'); if(ap) ap.onclick=()=>{ rtSync(); RT.week.forEach(d=>d.ex.forEach(e=>{ const [s2,r2]=rtSetsReps(e.n,G); e.s=s2; e.r=r2; })); rtRender(); toast('Sets and reps set for '+G.label.toLowerCase()); };
  b.querySelectorAll('[data-dn]').forEach(x=>x.onclick=()=>{ rtSync(); const day=RT.week[+x.closest('.rtday').dataset.d]; const n=x.dataset.dn; if(n==='Rest'){ if(day.ex.length&&!confirm('Make this a rest day? Its exercises are removed.')) return; day.rest=1; day.n='Rest'; day.ex=[]; } else { day.rest=0; day.n=n; } rtRender(); });
  b.querySelectorAll('[data-mv]').forEach(x=>x.onclick=()=>{ rtSync(); const [i,j]=x.dataset.mv.split(':').map(Number); const a=RT.week[i].ex; [a[j-1],a[j]]=[a[j],a[j-1]]; rtRender(); });
  b.querySelectorAll('[data-xd]').forEach(x=>x.onclick=()=>{ rtSync(); const [i,j]=x.dataset.xd.split(':').map(Number); RT.week[i].ex.splice(j,1); rtRender(); });
  b.querySelectorAll('[data-pick]').forEach(x=>x.onclick=()=>{ rtSync(); RT.pick=+x.dataset.pick; RT.q=''; RT.g='For this day'; rtRender(); document.querySelector('#ovRoutine .sheet').scrollTop=0; });
  const rm=b.querySelector('#rtRemove'); if(rm) rm.onclick=async()=>{ if(!confirm('Remove your routine? The app goes back to building a plan for you. Your logged weights stay.')) return; try{ applyMe(await api('routine_put',RT.who,{routine:null})); try{ localStorage.removeItem('kl-womode-'+RT.who); }catch(e){} document.getElementById('ovRoutine').classList.remove('show'); render(); toast('Routine removed'); }catch(e){ document.getElementById('rtMsg').textContent=e.msg||'Could not reach the server.'; } }; }
function rtRenderPick(b){ const i=RT.pick, day=RT.week[i];
  document.getElementById('rtIntro').textContent=`Adding to ${DAYS[i]} · ${day.n}. "For this day" lists the moves that fit, big lifts first, with sets and reps for your goal. Tap to add, tap again to remove.`;
  b.innerHTML=`<div class="rtpickh"><button type="button" class="btn q" id="rtBack">‹ Done</button><input type="search" id="rtQ" placeholder="Search exercises" value="${esc(RT.q)}" aria-label="Search exercises" autocomplete="off"></div>
   <div class="rtchips">${RT_GROUPS.map(g=>`<button type="button" class="chip${RT.g===g?' on':''}" data-g="${g}">${g}</button>`).join('')}</div><div id="rtList"></div>`;
  b.querySelector('#rtBack').onclick=()=>{ RT.pick=null; rtRender(); };
  b.querySelector('#rtQ').oninput=(ev)=>{ RT.q=ev.target.value; rtList(); };
  b.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{ RT.g=x.dataset.g; b.querySelectorAll('[data-g]').forEach(y=>y.classList.toggle('on',y===x)); rtList(); });
  rtList(); }
function rtList(){ const day=RT.week[RT.pick]; const el=document.getElementById('rtList'); if(!el) return; const q=RT.q.trim().toLowerCase();
  const G=rtGoal(); const base=RT.g==='For this day'?rtForDay(day.n):RT_LIB.filter(x=>RT.g==='All'||x[2]===RT.g);
  const items=base.filter(x=>!q||x[0].toLowerCase().includes(q)||x[3].join(' ').includes(q)||x[2].toLowerCase().includes(q));
  el.innerHTML=items.length?items.map(x=>{ const on=day.ex.some(e=>e.n===x[0]); return `<div class="rtpick${on?' on':''}"><button type="button" class="rtpickb" data-add="${esc(x[0])}" aria-pressed="${on}"><b>${esc(x[0])}</b><small>${rtKind(x[0])==='c'?'<span class="rtbig">Big lift</span> · ':''}${esc(rtMus(x[0]))} · ${(sr=>sr[0]+' × '+esc(sr[1]))(rtSetsReps(x[0],G))}</small></button>${rtVideo(x[0])}<span class="rtck" aria-hidden="true">${on?'✓':'+'}</span></div>`; }).join(''):'<div class="gf">No exercise matches. Try another word.</div>';
  el.querySelectorAll('[data-add]').forEach(x=>x.onclick=()=>{ const n=x.dataset.add; const k=day.ex.findIndex(e=>e.n===n); if(k>=0) day.ex.splice(k,1); else { if(day.ex.length>=15){ toast('15 exercises a day at most'); return; } day.ex.push(rtExOf(n)); } rtList(); }); }
async function rtSave(){ rtSync(); const msg=document.getElementById('rtMsg'); const w=RT.week;
  if(w.every(d=>d.rest)){ msg.textContent='Pick at least one training day, or tap a template.'; return; }
  const bad=w.findIndex(d=>!d.rest&&!d.ex.length); if(bad>=0){ msg.textContent=`${DAYS[bad]} has no exercises. Add some or make it a rest day.`; return; }
  const noname=w.findIndex(d=>!d.rest&&!d.n.trim()); if(noname>=0){ msg.textContent=`Give ${DAYS[noname]} a name.`; return; }
  const days=w.map(d=>({n:(d.rest?'Rest':d.n.trim()),rest:d.rest?1:0,ex:d.rest?[]:d.ex.map(e=>({n:e.n,s:e.s,r:e.r}))}));
  msg.textContent='Saving…';
  try{ const j=await api('routine_put',RT.who,{routine:{start:0,days}}); applyMe(j); try{ localStorage.setItem('kl-womode-'+RT.who,'mine'); }catch(e){} document.getElementById('ovRoutine').classList.remove('show'); render(); toast('Routine saved'); }
  catch(e){ msg.textContent=e.msg||(e.message==='auth'?'Sign in again.':'Could not reach the server.'); } }
document.getElementById('rtSave').onclick=rtSave;
document.getElementById('rtCancel').onclick=()=>document.getElementById('ovRoutine').classList.remove('show');

// ================= STATE =================
let S={who:'guest', day:(new Date().getDay()+6)%7, view:'plan', people:{}};
try{ const o=JSON.parse(localStorage.getItem('kl-meal-v2')||'null'); if(o&&o.people&&o.v16){ S.people=o.people; S.who=o.who||'guest'; } }catch(e){}   // v16: cache is keyed by member id; older caches are ignored (the server has the data)
try{ const m=JSON.parse(localStorage.getItem('kl-members')||'null'); if(Array.isArray(m)&&m.length){ m.forEach(pr=>{ PEOPLE[String(pr.id)]=buildPerson(pr); }); if(!PEOPLE[S.who]) S.who=String(m[0].id); } }catch(e){}
loadAllCustoms();
let storeOK=true;
// ---------- CLOUD SYNC (api.php on your own hosting) ----------
let DEMOMODE=false;
const CLOUD={on:false, key:'', me:null, household:null, canSignup:false, status:'local', rev:{}, timer:{}, busy:{}, dirty:{}};
function setStatus(t,c){ CLOUD.status=t; const el=document.getElementById('sync'); if(el){ el.textContent=t; el.className='sync '+(c||''); }
  const bar=document.getElementById('savebar'); if(bar){ const bad=/^Not saved|^Offline/.test(t); bar.classList.toggle('show',bad); if(bad) bar.querySelector('span').textContent=t.replace('Offline, will retry','Offline. Your entries are kept on this phone and will be saved when it reconnects.').replace('Not saved: server rejected the data','Not saved: the server refused this change. Tap Retry; if it keeps failing, check the Activity log in Settings.'); }
  if(c==='ok'&&t==='Synced'&&CLOUD.pendingToast){ CLOUD.pendingToast=false; toast('Saved '+new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})); } }
let _toastT=null; function toast(msg){ let el=document.getElementById('toast'); if(!el){ el=document.createElement('div'); el.id='toast'; document.body.appendChild(el); } el.textContent=msg; el.classList.add('show'); clearTimeout(_toastT); _toastT=setTimeout(()=>el.classList.remove('show'),1600); }
function apiUrl(){ return 'api.php'; }
// v15.8 (fix 10): CLOUD.key holds a session token, not the password. The password is sent once, to a=login, and never stored.
// v16: accounts. The session token is the only credential kept on the device. Errors carry the server's message where there is one.
async function api(a,who,body){ const r=await fetch(apiUrl()+'?a='+a+(who?'&who='+who:''),{method:body?'POST':'GET',headers:{'X-App-Token':CLOUD.key,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,cache:'no-store'});
  if(r.status===401){ let j={}; try{ j=await r.json(); }catch(e){} if(!['login','account_delete','email_change','password_change','member_remove'].includes(a)) forgetKey(); const e=new Error('auth'); e.msg=j.error||''; throw e; }
  if(r.status===429){ CLOUD.lockedUntil=Date.now()+15*60*1000; throw new Error('locked'); }
  if(r.status===422||r.status===403||r.status===409||r.status===400){ let j={}; try{ j=await r.json(); }catch(e){} const e=new Error('rejected: '+(j.error||'')); e.msg=j.error||''; throw e; }
  if(!r.ok) throw new Error('http '+r.status); return r.json(); }
function forgetKey(){ CLOUD.key=''; CLOUD.me=null; try{ localStorage.removeItem('kl-token'); localStorage.removeItem('kl-key'); }catch(e){} }
let PENDJOIN='';
// v16.5: accept an invitation to join another household (link from the e-mail). Runs once signed in; the token never reaches the server unless the person says yes.
async function tryJoin(){ const t=PENDJOIN; if(!t||!CLOUD.me) return; PENDJOIN=''; let info; try{ info=await api('join_info',null,{token:t}); }catch(e){ alert(e.msg||'This invitation is no longer valid.'); return; }
  if(info.same){ toast('You are already in '+info.household); return; }
  if(!confirm(`${info.by} invited you to join the household "${info.household}". Your account moves there with all your logs, weights, targets and photo, and ${info.by} can see and edit them as the owner. Join?`)) return;
  try{ const j=await api('join_accept',null,{token:t}); applyMe(j); render(); toast('Joined '+info.household); }catch(e){ alert(e.msg||'Could not join.'); } }
function applyMe(j){ if(!j||!j.user) return; CLOUD.me=j.user; CLOUD.household=j.household||null; setMembers(j.members||[]); const me=PEOPLE[String(CLOUD.me.id)]; if(me&&!me.onboarded&&!ONB.shown&&!document.getElementById('ovKey').classList.contains('show')){ ONB.shown=true; setTimeout(()=>onbOpen(CLOUD.me.id),300); } }
async function signIn(email,password){ const j=await api('login',null,{email,password}); CLOUD.key=j.token; try{ localStorage.setItem('kl-token',j.token); }catch(e){} applyMe(j); return j; }
function isLocked(){ return (CLOUD.lockedUntil||0)>Date.now(); }
async function cloudInit(){
  if(!/^https?:/.test(location.protocol)) return;
  try{ CLOUD.key=localStorage.getItem('kl-token')||''; localStorage.removeItem('kl-key'); localStorage.removeItem('kl-user'); }catch(e){}
  // Links from e-mails carry their token after # (never sent to the server, never logged, does not look like a tracking link)
  const qs=new URLSearchParams(location.search); const hs=new URLSearchParams((location.hash||'').replace(/^#/,''));
  const get=(k)=>hs.get(k)||qs.get(k);
  const joinCode=get('join'); PENDJOIN=get('joinhh')||''; if(get('verified')||get('verify')||get('reset')||get('invite')||joinCode||PENDJOIN||get('demo')) history.replaceState(null,'',location.pathname);
  if(get('demo')){ startDemo(); return; }
  if(get('verified')){ setTimeout(()=>toast('E-mail confirmed'),800); }
  const linkTok=get('reset')||get('invite'); if(linkTok){ CLOUD.on=true; openReset(linkTok,!!get('invite')); return; }
  const vt=get('verify'); if(vt){ try{ const j=await api('verify',null,{token:vt}); if(j.user) applyMe(j); setTimeout(()=>toast('E-mail confirmed'),800); }catch(e){ setTimeout(()=>toast(e.msg||'Confirmation link no longer valid'),800); } }
  let ping; try{ ping=await api('ping'); }catch(e){ if(!/^auth$|^locked$|^http 503$/.test(e.message)){ const sk=document.getElementById('keySkip'); if(sk) sk.hidden=false; }   // no api.php here: allow a local-only mode
    if(e.message==='http 503'){ CLOUD.on=false; setStatus('Not set up','warn'); document.getElementById('subtitle').textContent='The server has no config yet. Open setup.php on this site once to create it.'; return; } if(e.message==='auth'){ CLOUD.on=true; askKey('Password changed. Sign in again.'); } else if(e.message==='locked'){ CLOUD.on=true; askKey('Too many wrong attempts. Wait 15 minutes, then sign in.'); } return; }   // other errors: no api.php here -> stay local
  CLOUD.on=true; CLOUD.canSignup=!!ping.signup;
  if(!ping.auth){ forgetKey(); if(joinCode){ openJoin(joinCode); return; } showLanding(true); return; }
  showLanding(false); applyMe(ping); tryJoin();
  await cloudPull();
}

// Profiles: every member's name, targets and notes. The owner edits anyone; a member edits only themselves.
const PF_FIELDS=[['name','Name','text'],['kcal','Calories a day','number'],['protein','Protein g a day','number'],['floor','Calorie floor','number'],['maint','Maintenance kcal','number'],['pMin','Protein minimum g','number'],['carbMax','Carbs max g','number'],['fatMax','Fat max g','number'],['kg','Current kg','number'],['goal','Goal kg','number'],['steps','Steps goal','number'],['restCut','Rest-day cut kcal','number']];
function profOf(k){ const P=PEOPLE[k]; return {name:P.name,kcal:P.target.k,protein:P.target.p,floor:P.floor,maint:P.maint,pMin:P.pMin,carbMax:P.carbMax,fatMax:P.fatMax,kg:P.kg,goal:P.goal,steps:P.steps,restCut:P.restCut,sex:P.sex||'x',notesTitle:P.notesTitle||'',notes:P.notesList||[]}; }
function canEdit(k){ return !!CLOUD.me&&(CLOUD.me.role==='owner'||String(CLOUD.me.id)===String(k)); }
function renderProf(){ const w=document.getElementById('pfForm'); const ids=memberIds().filter(canEdit); w.innerHTML=ids.map(k=>{ const p=profOf(k); const P=PEOPLE[k]; return `<div class="pfcard" data-k="${k}"><h4>${esc(P.name)}${P.role==='owner'?' · owner':''}</h4><div class="pfgrid">${PF_FIELDS.map(([f,l,t])=>`<label class="pff${f==='name'?' wide':''}"><span>${l}</span><input type="${t}" ${t==='number'?'inputmode="numeric" step="1" min="0"':'maxlength="40"'} data-f="${f}" value="${String(p[f]??'').replace(/"/g,'&quot;')}"></label>`).join('')}<label class="pff"><span>Workout plan</span><select data-f="sex"><option value="m"${p.sex==='m'?' selected':''}>Build muscle</option><option value="f"${p.sex==='f'?' selected':''}>Strong and toned</option><option value="x"${p.sex==='x'?' selected':''}>Default</option></select></label></div><label class="pff wide"><span>Notes title</span><input type="text" maxlength="60" data-f="notesTitle" value="${p.notesTitle.replace(/"/g,'&quot;')}" placeholder="Notes for ${esc(p.name)}"></label><label class="pff wide"><span>Notes, one per line (shown on the Plan tab)</span><textarea data-f="notes" rows="4" placeholder="Walk 10 minutes after dinner.">${p.notes.join('\n').replace(/</g,'&lt;')}</textarea></label></div>`; }).join('')||'<div class="gf">Sign in to edit profiles.</div>'; document.getElementById('pfMsg').textContent='';
  w.querySelectorAll('.pfcard').forEach(c=>{ const k=c.dataset.k; const R=PEOPLE[k]&&PEOPLE[k].routine; const row=document.createElement('div'); row.className='rtline'; row.innerHTML=`<span><b>My gym routine</b>${R?esc(R.days.map(x=>x.n).join(', ')):'Not set. The app builds a plan for you.'}</span><button type="button" class="btn q">${R?'Edit':'Set up'}</button>`; row.querySelector('button').onclick=()=>rtOpen(k); c.appendChild(row); }); }
function readProf(){ const out={}; document.querySelectorAll('#pfForm .pfcard').forEach(c=>{ const k=c.dataset.k; const o={}; c.querySelectorAll('[data-f]').forEach(i=>{ const f=i.dataset.f; if(f==='notes'){ o.notes=i.value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,12); } else if(f==='name'||f==='notesTitle'||f==='sex'){ o[f]=i.value.trim(); } else if(i.value!==''){ o[f]=+i.value; } }); if(!o.notesTitle) delete o.notesTitle; out[k]=o; }); return out; }
document.getElementById('openProf').onclick=()=>{ if(!CLOUD.key){ askKey('Sign in first; profiles are stored on the server.'); return; } renderProf(); document.getElementById('ovSet').classList.remove('show'); document.getElementById('ovProf').classList.add('show'); };
document.getElementById('pfCancel').onclick=()=>document.getElementById('ovProf').classList.remove('show');
document.getElementById('pfSave').onclick=async()=>{ const msg=document.getElementById('pfMsg'); const p=readProf(); for(const k in p){ if(!p[k].name){ msg.textContent='Every name is required.'; return; } if(!(p[k].kcal>=800&&p[k].protein>=30)){ msg.textContent='Calories (800+) and protein (30+) are required.'; return; } }
  msg.textContent='Saving…'; try{ let last=null; for(const k in p){ const cur=PEOPLE[k]; const body=Object.assign({},p[k]); if(cur){ if(Array.isArray(cur.vegDays)) body.vegDays=cur.vegDays; if(cur.meals&&cur.mealsCustom) body.meals=cur.meals; ['age','height','activity','goalType','pace','diet','onboarded','why','wkType','wkTime','mealsPerDay','wkDays','level','equip'].forEach(f=>{ if(cur[f]!=null&&cur[f]!==''&&!(f==='mealsPerDay'&&!(cur[f]>=3))) body[f]=cur[f]; }); body.cuisines=cur.cuisines; body.avoid=cur.avoid; body.rules=cur.rules||[]; body.fastDays=cur.fastDays||[]; } last=await api('profile_put',k,{profile:body}); } if(last) applyMe(last); save(); document.getElementById('ovProf').classList.remove('show'); render(); }catch(e){ msg.textContent= e.msg||(e.message==='auth'?'Sign in again.':'Could not reach the server.'); } };
const PHOTOS={};   // member id -> {v, url}: photos come through the API with the session token, so they are fetched and kept as object URLs
function photoUrl(k){ const P=PEOPLE[k]; if(!P||!P.photo||!CLOUD.key||DEMOMODE) return ''; const c=PHOTOS[k]; if(c&&c.v===P.photo) return c.url; if(!c||c.v!==P.photo){ PHOTOS[k]={v:P.photo,url:''}; fetch(apiUrl()+'?a=photo&who='+k,{headers:{'X-App-Token':CLOUD.key},cache:'no-store'}).then(r=>r.ok?r.blob():null).then(b=>{ if(!b) return; const rd=new FileReader(); rd.onload=()=>{ PHOTOS[k]={v:P.photo,url:rd.result}; renderNames(); acctCard(); if(document.getElementById('ovAcct').classList.contains('show')&&CLOUD.me&&String(CLOUD.me.id)===k){ const av=document.getElementById('acAv2'); av.textContent=''; av.style.backgroundImage=`url('${rd.result}')`; } if(document.getElementById('ovHh').classList.contains('show')) hhRender(); }; rd.readAsDataURL(b); }).catch(()=>{}); } return ''; }   // data: URLs, because the site's CSP allows img-src 'self' data: and not blob:
function avStyle(k){ return ''; }   // photos are applied through the CSSOM after rendering (inline style attributes are blocked by the site's CSP)
function applyAvatars(root){ root.querySelectorAll('[data-av]').forEach(el=>{ const u=photoUrl(el.dataset.av); if(u){ el.style.backgroundImage=`url('${u}')`; el.style.backgroundSize='cover'; el.style.backgroundPosition='center'; el.style.backgroundColor='transparent'; el.classList.add('img'); } }); }
function renderNames(){ const seg=document.querySelector('.seg'); if(!seg) return; const ids=memberIds(); const list=ids.length?ids:['guest']; seg.innerHTML=list.map(k=>{ const P=PEOPLE[k]; const u=photoUrl(k); return `<button class="who${k===S.who?' on':''}" data-who="${k}"><span class="av${u?' img':''}" data-av="${k}">${esc(P.name.slice(0,1).toUpperCase())}</span><span class="nm">${esc(P.name)}</span></button>`; }).join(''); applyAvatars(seg); seg.classList.toggle('many',list.length>2); seg.querySelectorAll('.who').forEach(b=>b.onclick=()=>{ S.who=b.dataset.who; save(); render(); });
  document.title=(CLOUD.household&&CLOUD.household.name&&CLOUD.household.name!=='Home'?CLOUD.household.name+' ':'')+'Fitbitly'; }
function askKey(msg){ bootDone(); const ov=document.getElementById('ovKey'); ov.classList.add('show'); authMode('login'); document.getElementById('keyMsg').textContent=msg||''; setStatus('Not signed in','warn'); }
let PULLING=null, PULLED_AT=0;
async function cloudPull(){ if(PULLING) return PULLING; PULLING=cloudPullRun().finally(()=>{ PULLING=null; PULLED_AT=Date.now(); }); return PULLING; }   // v16.5.6: one pull at a time; callers share it
// Cheap refresh for 'app came back': only pulls when the server revision moved, and never within 15 s of the last pull.
async function cloudRefresh(){ if(PULLING||Date.now()-PULLED_AT<15000) return; try{ for(const who of memberIds()){ const rv=await api('rev',who); if(rv.rev!==(CLOUD.rev[who]||0)){ await cloudPull(); return; } } setStatus('Synced','ok'); }catch(e){ if(e.message==='auth') askKey('Session ended. Sign in again.'); } }
async function cloudPullRun(){
  setStatus('Syncing…');
  try{
    for(const who of memberIds()){ const r=await api('get',who); if(r.data){ fixMaps(r.data); CLOUD.rev[who]=r.rev; if(!CLOUD.dirty[who]||(r.data.gen||0)>((S.people[who]||{}).gen||0)){ S.people[who]=r.data; CLOUD.dirty[who]=false; } } else if(S.people[who]){ CLOUD.dirty[who]=true; schedulePush(who,0); } }
    loadAllCustoms(); saveLocal(); render(); setStatus('Synced','ok');
  }catch(e){ if(e.message==='auth'){ askKey('Wrong password. Try again.'); } else if(e.message==='locked'){ askKey('Too many wrong attempts. Wait 15 minutes.'); } else setStatus('Offline, saved on this device','warn'); }
}
function schedulePush(who,delay=700){ if(!CLOUD.on||!CLOUD.key||isLocked()) return; CLOUD.dirty[who]=true; clearTimeout(CLOUD.timer[who]); CLOUD.timer[who]=setTimeout(()=>cloudPush(who),delay); }
// Merge a server copy into the local one. Local wins on the same key; everything else is kept from both sides.
// A map that arrived as a list (empty object round-tripped through the server) would silently drop every key on save; repair it.
function fixMaps(d){ if(!d) return d; ['days','log','wlog','manual','wci'].forEach(k=>{ if(Array.isArray(d[k])) d[k]=Object.assign({},d[k]); }); return d; }
function mergeDoc(local,server){ fixMaps(local); fixMaps(server); if(!server) return local; if((server.gen||0)>(local.gen||0)) return server;   // a server-side restore (higher generation) replaces the local copy outright
  const out=Object.assign({},server,local);
  ['days','log','wlog','manual'].forEach(k=>{ out[k]=Object.assign({},server[k]||{},local[k]||{}); }); if(server.wci||local.wci) out.wci=Object.assign({},server.wci||{},local.wci||{});
  const byD={}; (server.weights||[]).forEach(w=>byD[w.d]=w); (local.weights||[]).forEach(w=>byD[w.d]=w); out.weights=Object.values(byD).sort((a,b)=>a.d<b.d?-1:1);
  const byId={}; (server.customs||[]).forEach(c=>byId[c.id]=c); (local.customs||[]).forEach(c=>byId[c.id]=c); out.customs=Object.values(byId);
  const byT={}; (server.templates||[]).forEach(t=>byT[t.id]=t); (local.templates||[]).forEach(t=>byT[t.id]=t); out.templates=Object.values(byT);
  return out; }
async function cloudPush(who){ if(CLOUD.busy[who]){ schedulePush(who,500); return; } CLOUD.busy[who]=true; setStatus('Saving…');
  try{ const rv=await api('rev',who); if(rv.rev!==(CLOUD.rev[who]||0)){ const r=await api('get',who); if(r.data){ S.people[who]=mergeDoc(S.people[who],r.data); loadAllCustoms(); saveLocal(); render(); } }
    fixMaps(S.people[who]); const r=await api('put',who,{data:S.people[who]}); CLOUD.rev[who]=r.rev; CLOUD.dirty[who]=false; setStatus('Synced','ok'); }
  catch(e){ if(e.message==='auth') askKey('Wrong password. Try again.'); else if(e.message==='locked') askKey('Too many wrong attempts. Wait 15 minutes.'); else if(/^rejected/.test(e.message)){ setStatus('Not saved: server rejected the data','warn'); console.warn(e.message); } else { setStatus('Offline, will retry','warn'); setTimeout(()=>schedulePush(who,0),15000); } }
  finally{ CLOUD.busy[who]=false; } }
// refresh from the server when the app comes back to the foreground (other phone may have changed things)
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&CLOUD.on&&CLOUD.key&&!isLocked()&&!Object.values(CLOUD.dirty).some(Boolean)) cloudRefresh(); });
window.addEventListener('focus',()=>{ if(CLOUD.on&&CLOUD.key&&!isLocked()&&!Object.values(CLOUD.dirty).some(Boolean)) cloudRefresh(); });
// Live: every 20 s while the page is visible, ask the server for the revision numbers and pull only if the other phone changed something
setInterval(async()=>{ if(document.visibilityState!=='visible'||!CLOUD.on||!CLOUD.key||isLocked()||Object.values(CLOUD.dirty).some(Boolean)||Object.values(CLOUD.busy).some(Boolean)) return;
  try{ for(const who of memberIds()){ const rv=await api('rev',who); if(rv.rev!==(CLOUD.rev[who]||0)){ await cloudPull(); break; } } }catch(e){ if(e.message==='auth') askKey('Password changed. Sign in again.'); else if(e.message==='locked') askKey('Too many wrong attempts. Wait 15 minutes, then sign in.'); } },20000);
function saveLocal(){ if(DEMOMODE) return; try{ localStorage.setItem('kl-meal-v2',JSON.stringify({v16:1,people:S.people,who:S.who,savedAt:new Date().toISOString()})); storeOK=true; }catch(e){ storeOK=false; } }
function save(){ if(DEMOMODE){ CLOUD.pendingToast=false; render(); return; } if(!canWriteWho(S.who)){ toast('View only: '+P().name+'\'s log'); CLOUD.dirty[S.who]=false; return; } saveLocal(); CLOUD.pendingToast=true; schedulePush(S.who); if(!CLOUD.on||!CLOUD.key) toast('Saved on this phone only'); }
try{ if(navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{}); }catch(e){}
function P(){ return PEOPLE[S.who]||PEOPLE[memberIds()[0]]||PEOPLE.guest; }
function PS(){ if(!S.people[S.who]) S.people[S.who]={eggsVeg:P().eggsVegDefault, allVeg:false, days:{}, weights:[]}; const ps=S.people[S.who]; if(!ps.vegDays) ps.vegDays=(P().vegDays||[]).slice(); if(!ps.m2){ ps.eggsVeg=false; ps.m2=1; } fixMaps(ps); threeDays(ps,S.who); if(!ps.days) ps.days={}; if(!Array.isArray(ps.weights)) ps.weights=[]; if(!ps.log) ps.log={}; if(!ps.m7) mergeDays(ps); if(!TIDIED.has(S.who)){ TIDIED.add(S.who); tidy(ps); } if(!ps.customs) ps.customs=[]; if(!ps.templates) ps.templates=[]; ps.customs.forEach(c=>{ if(!F[c.id]) F[c.id]=c; }); return ps; }
function loadAllCustoms(){ Object.values(S.people).forEach(ps=>(ps.customs||[]).forEach(c=>{ if(!F[c.id]) F[c.id]=c; })); }
function isVeg(d=S.day){ const ps=PS(); return ps.allVeg || (!ps.allNonVeg && ps.vegDays.includes(d)); }
function toggleVegDay(d){ const ps=PS(); if(ps.allVeg){ ps.allVeg=false; ps.vegDays=Array.isArray(ps.vegPrev)?ps.vegPrev.slice():[]; delete ps.vegPrev; } if(ps.allNonVeg){ ps.allNonVeg=false; ps.vegDays=[]; } const i=ps.vegDays.indexOf(d); if(i>=0) ps.vegDays.splice(i,1); else ps.vegDays.push(d); save(); render(); }
const SEA=/fish|prawn|shrimp|basa|sardine|seafood/i;
function allowed(it, d=S.day){ if(SEA.test(it.n)&&!PS().seafood) return false; if(!isVeg(d)) return true; const t=it.t; if(t==='n'||t==='tn') return false; if(t==='e'||t==='te') return PS().eggsVeg; return true; }
function template(d){ const veg=isVeg(d); return P().meals.map(m=>{ let ids = veg ? ((!PS().eggsVeg && m.vNoEgg) ? m.vNoEgg : m.v) : m.nv; return {name:m.name,time:m.time,items:ids.map(x=>canon(Array.isArray(x)?{id:x[0],q:x[1]}:{id:x,q:1}))}; }); }
// A day starts empty (it is a log). Today starts from the plan template so there is something to follow.
function fresh(d){ return P().meals.map(m=>({name:m.name,time:m.time,items:[]})); }   // v15.4: nothing is logged by default; suggestions are shown, never stored
function fillTemplate(d=S.day){ const ps=PS(); const plan=dayPlan(d); const t=template(d); plan.forEach((m,i)=>{ if(t[i]) m.items=t[i].items; }); save(); render(); }
function dayKeyFor(d){ return ymd(weekDate(d)); }
// v15.3: a day is stored under its date only. Veg / non-veg is a view on the day, not part of its identity,
// so switching a day between veg and non-veg never loses what was logged. Older keys (date + 'v'/'n' + 'e'/'x') are merged once.
function mergeDays(ps){ if(ps.m7) return; const days=ps.days||{}; const manual=ps.manual||{};
  Object.keys(days).sort().forEach(k=>{ const m=k.match(/^(\d{4}-\d\d-\d\d)[vn][ex]$/); if(!m) return; const date=m[1]; const src=days[k];
    if(!days[date]){ days[date]=src; } else { const dst=days[date]; (src||[]).forEach(sm=>{ if(!sm.items||!sm.items.length) return; let dm=dst.find(x=>x.name===sm.name); if(!dm){ dst.push(sm); return; } if(!dm.items.length){ dm.items=sm.items; return; } sm.items.forEach(it=>{ if(!dm.items.some(x=>x.id===it.id&&x.q===it.q)) dm.items.push(it); }); }); }
    delete days[k]; });
  Object.keys(manual).forEach(k=>{ const m=k.match(/^(\d{4}-\d\d-\d\d)[vn][ex]$/); if(m){ manual[m[1]]=1; delete manual[k]; } });
  ps.m7=1; }
function isFuture(d=S.day){ return ymd(weekDate(d))>ymd(new Date()); }
function yesterdayPos(){ const t=new Date(); const dow=(t.getDay()+6)%7; return dow===0?{week:-1,day:6}:{week:0,day:dow-1}; }
function itemsOn(week,day){ const sw=S.week; S.week=week; const ps=PS(); const k=dayKeyFor(day); const plan=ps.days[k]; S.week=sw; const items=[]; (plan||[]).forEach(m=>items.push(...m.items)); return items; }
function sameAsTemplate(plan,d){ const t=template(d); return JSON.stringify(plan.map(m=>m.items))===JSON.stringify(t.map(m=>m.items)); }
// v15: one-time migrations (m3 to m6) retired. tidy() only drops empty future placeholders.
const TIDIED=new Set();
function tidy(ps){ const today=ymd(new Date()); Object.keys(ps.days).forEach(k=>{ const date=k.slice(0,10); if(date>today && (ps.days[k]||[]).every(m=>!m.items||!m.items.length)) delete ps.days[k]; }); }
function dayPlan(d=S.day){ const ps=PS(); const key=dayKeyFor(d); if(!ps.days[key]) ps.days[key]=fresh(d); const plan=ps.days[key];
  // every day carries the person's full meal list, in order; logged meals keep their items
  if(!isThree(plan)){ const fixed=toThree(plan,P().meals); ps.days[key]=fixed; return fixed; }
  return plan; }
const MEAL_SHARE=[['breakfast',.28],['lunch',.37],['dinner',.35]];
function mealShare(name){ const n=name.toLowerCase(); const f=MEAL_SHARE.find(x=>n.includes(x[0])); return f?f[1]:0; }
function tot(items){ const t={k:0,p:0,c:0,f:0}; items.forEach(x=>{ const it=F[x.id]; if(!it) return; t.k+=it.k*x.q; t.p+=it.p*x.q; t.c+=it.c*x.q; t.f+=it.f*x.q; }); for(const k in t) t[k]=Math.round(t[k]); return t; }
function tagHtml(t){ return t==='v'?'<em>veg</em>':t==='e'?'<em class="e">egg</em>':t==='n'?'<em class="n">non-veg</em>':t==='t'?'<em data-s="s14">treat</em>':t==='tn'?'<em class="n">treat, non-veg</em>':'<em class="e">treat, egg</em>'; }
function pill(t){ return t==='v'?'v':t==='e'||t==='te'?'e':t==='n'||t==='tn'?'n':'t'; }
const MEASURE=/^(\d+(?:\.\d+)?|half|½)\s*(cups?|tbsp|tsp|scoops?|glass(?:es)?|bowls?|handfuls?|slices?|squares?|packs?|bags?|plates?|servings?|cans?|pieces?|pcs)\b/i;
// v19.3: one standard for portions. Every food is measured in g, ml, a count (pcs), tsp/tbsp/cup, or servings (mixed plates and anything with a "+").
function baseOf(it){ if(!it.g) return null; let m;
  if(/\+/.test(it.g)) return {n:1,unit:'serving',step:0.5};   // "2 eggs + 1 slice": the whole thing is one serving
  m=it.g.match(/^(\d+(?:\.\d+)?)\s*\((\d+(?:\.\d+)?)\s*(g|ml)\)\s*$/); if(m) return {n:+m[1],unit:'pcs',step:+m[1]>=4?1:0.5,gper:+m[2]/+m[1]};   // "1 (40 g)": count first, grams behind
  m=it.g.match(MEASURE); if(m){ const n=/^half|½/i.test(m[1])?0.5:+m[1]; let u=m[2].toLowerCase(); u=/^glass/.test(u)?'glass':u.replace(/s$/,''); if(/^(pc|piece|slice|square|pack|bag|can|scoop)$/.test(u)) u='pcs'; const gm=it.g.match(/\((\d+(?:\.\d+)?)\s*(g|ml)\)/); return {n,unit:u,step:u==='tbsp'||u==='tsp'?1:(u==='pcs'&&n>=4?1:0.5),gper:gm?+gm[1]/n:null}; }
  m=it.g.match(/^(\d+(?:\.\d+)?)\s+[a-z][a-z -]*?\s*\((?:about\s*)?(\d+(?:\.\d+)?)\s*(g|ml)\)\s*$/i); if(m) return {n:+m[1],unit:'pcs',step:+m[1]>=4?1:0.5,gper:+m[2]/+m[1]};   // "2 eggs (100 g)": count leads, grams behind
  m=it.g.match(/(\d+(?:\.\d+)?)\s*(g|ml)\b/); if(m) return {n:+m[1],unit:m[2],step:m[2]==='ml'?50:10};
  m=it.g.match(/^(\d+(?:\.\d+)?)\b/); if(m) return {n:+m[1],unit:'pcs',step:1};
  if(/^half\b/i.test(it.g)) return {n:0.5,unit:'pcs',step:0.5}; return null; }
function unitLabel(b,q){ const c=b.n*q; return b.unit==='pcs'?(c===1?'pc':'pcs'):b.unit==='serving'?'serv':b.unit; }
const SING={eggs:'egg',whites:'white',slices:'slice',squares:'square',pieces:'piece',sticks:'stick',pancakes:'pancake',almonds:'almond',clementines:'clementine',servings:'serving',cups:'cup',crackers:'cracker',bars:'bar',wraps:'wrap',rolls:'roll',wings:'wing',tacos:'taco',scoops:'scoop',figs:'fig',cubes:'cube',samosas:'samosa',packs:'pack',bags:'bag',cans:'can',jars:'jar',bottles:'bottle'};
function fracN(c){ return c===0.5?'½':c===1.5?'1½':c===2.5?'2½':String(c); }
function plural(text,cnt){ return text.replace(/^(\s*)([a-z]+)\b/i,(m,sp,w)=>{ const l=w.toLowerCase(); if(cnt<=1) return sp+(SING[l]||w); const pl=Object.keys(SING).find(k=>SING[k]===l); return sp+(pl||w); }); }
function fmtG(it,q){ if(!it.g) return q===1?'':q+' x'; if(q===1) return it.g; const bs=baseOf(it); if(bs&&bs.unit==='serving') return /^1 serving$/i.test(it.g)?fracN(q)+(q>1?' servings':' serving'):fracN(q)+' × ('+it.g+')'; const pm=it.g.match(/^(\d+(?:\.\d+)?)(\s.*)?\((\d+(?:\.\d+)?)\s*(g|ml)\)\s*$/); if(pm){ const cnt=+(+pm[1]*q).toFixed(1); let mid=pm[2]||' '; mid=mid.replace(/^(\s*)(.*?)(\s*)$/,(m,a,w,z)=>a+plural(w,cnt)+z); if(cnt>1) mid=mid.replace(/\b(cup|bowl|glass|scoop|slice|square|pack|bag|plate|serving|piece)\b(?!s)/i,(m)=>m+(m.toLowerCase()==='glass'?'es':'s')); return (cnt===0.5?'½':cnt===1.5?'1½':String(cnt))+mid+'('+Math.round(+pm[3]*q)+' '+pm[4]+')'; } const b0=baseOf(it); if(b0&&b0.unit==='pcs'&&/^\d/.test(it.g)) return it.g.replace(/^(\d+(?:\.\d+)?)\b(\s*)([a-z]+)?/i,(m,a,sp,w)=>{ const c=+(b0.n*q).toFixed(1); return fracN(c)+(w?sp+plural(w,c):sp); }).replace(/\((\d+(?:\.\d+)?)\s*(g|ml)\)/,(m,a,u)=>'('+Math.round(+a*q)+' '+u+')'); if(/\d+\s*(g|ml)\b/.test(it.g)) return it.g.replace(/(\d+(?:\.\d+)?)\s*(g|ml)\b/g,(m,a,u)=>Math.round(+a*q)+' '+u); const b=baseOf(it); if(b&&b.unit==='pcs') return it.g.replace(/^(\d+(?:\.\d+)?|half)\b/i,()=>String(+(b.n*q).toFixed(1))); return q+' x '+it.g; }

// ================= RENDER =================
let _lastView=null,_lastDay=null;
// Date of weekday i (0=Mon) in the current week
// Local calendar date as YYYY-MM-DD (never UTC: evenings in Eastern time are already tomorrow in UTC)
function ymd(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
S.week=S.week||0; // 0 = this week, -1 = last week, +1 = next week
function weekDate(i){ const t=new Date(); const dow=(t.getDay()+6)%7; const d=new Date(t); d.setDate(t.getDate()-dow+i+7*S.week); return d; }
function renderWeekNav(){ const a=weekDate(0), b=weekDate(6); const f=(d,o)=>d.toLocaleDateString(undefined,o); const same=a.getMonth()===b.getMonth();
  const lbl=document.getElementById('wkLbl'); lbl.textContent=(S.week===0?'This week · ':S.week===-1?'Last week · ':S.week===1?'Next week · ':'')+f(a,{day:'numeric',month:'short'})+' – '+f(b,same?{day:'numeric'}:{day:'numeric',month:'short'});
  document.getElementById('wkPrev').onclick=()=>{ S.week--; render(); }; document.getElementById('wkNext').onclick=()=>{ S.week++; render(); }; lbl.onclick=()=>{ S.week=0; S.day=(new Date().getDay()+6)%7; render(); }; }
// Weekly sanity check: average rate of loss over the last 3 weeks of weigh-ins, flagged when it exceeds 1 percent of body weight a week.
function lossTrend(){ const ws=(PS().weights||[]).filter(x=>x&&x.d&&x.w).slice().sort((a,b)=>a.d<b.d?-1:1); if(ws.length<3) return null; const last=ws[ws.length-1]; const cutoff=new Date(last.d); cutoff.setDate(cutoff.getDate()-21); const recent=ws.filter(x=>new Date(x.d)>=cutoff); if(recent.length<3) return null;
  const first=recent[0]; const days=(new Date(last.d)-new Date(first.d))/86400000; if(days<7) return null; const perWeek=Math.round((first.w-last.w)/days*7*100)/100; const pct=Math.round(perWeek/last.w*1000)/10; return {perWeek, pct, tooFast: perWeek>0 && perWeek>last.w*0.01}; }
function canWriteWho(k){ return !CLOUD.me || CLOUD.me.role==='owner' || String(CLOUD.me.id)===String(k); }
const BOOT_T0=Date.now(); let BOOT_DONE=false;
function bootDone(){ if(BOOT_DONE) return; BOOT_DONE=true; const el=document.getElementById('boot'); if(!el) return; const wait=Math.max(0,550-(Date.now()-BOOT_T0)); setTimeout(()=>{ el.classList.add('out'); setTimeout(()=>el.remove(),400); },wait); }
setTimeout(bootDone,3000);
// v19.5 Home: four rings (food, training, water, weight) and the day's workout card.
function ringSvg(f,cls){ const r=26, C=2*Math.PI*r, x=Math.min(1,Math.max(0,f||0)); return `<svg class="rgs ${cls||''}" viewBox="0 0 64 64" aria-hidden="true"><circle class="rgt" cx="32" cy="32" r="${r}"/>${x>0?`<circle class="rgf" cx="32" cy="32" r="${r}" stroke-dasharray="${(C*x).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 32 32)"/>`:''}${x>=1?'<path class="rgk" d="M24 33l6 6 11-13"/>':''}</svg>`; }
function dayWorkout(){ const plan=planFor(P()); const td=plan.days.find(d=>d.day===S.day)||null; const date=ymd(weekDate(S.day)); return {td, date, sess:sessOf(date), rest:!td||td.kind==='rest'}; }
function ringsHtml(k,tk,fut){ const ps=PS(); const date=ymd(weekDate(S.day)); const L=(ps.log||{})[dkey()]||{}; const cups=10; const w=(ps.weights||[]).find(x=>x.d===date); const wo=dayWorkout(); const n=(x)=>Number(x).toLocaleString('en-CA');
  const cell=(id,f,cls,label,val,go)=>`<button type="button" class="rg" id="${id}" data-go="${go}">${ringSvg(f,cls)}<b>${label}</b><span>${val}</span></button>`;
  return cell('rgFood',tk?k/tk:0,k>tk?'over':'','Food',`${n(k)} / ${n(tk)}`,'food')
    + cell('rgTrain',wo.rest?0:wo.sess?1:0,wo.rest?'off':'','Training',wo.rest?'Rest day':wo.sess?'Done':'0 / 1','workout')
    + cell('rgWater',(L.water||0)/cups,'','Water',fut?'On the day':`${L.water||0} / ${cups} cups`,'water')
    + cell('rgWeight',w?1:0,'','Weight',w?`${w.kg!=null?w.kg:w.w!=null?w.w:''} kg`.replace(/^ kg$/,'Logged'):'Not yet','weight'); }
function ringsWire(){ document.querySelectorAll('#rings .rg').forEach(b=>b.onclick=()=>{ const go=b.dataset.go; if(go==='workout'||go==='weight'){ S.view=go; render(); return; } const el=document.getElementById(go==='water'?'checkin':'meals'); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); });
  const sw=document.getElementById('twStart'); if(sw) sw.onclick=()=>{ S.view='workout'; render(); window.scrollTo(0,0); }; }
// v19.8: a rest day in the workout plan lowers that day's calorie target by the rest-day cut, never below the floor. No switch to remember.
function restDayCut(){ const p=P(); if(!p.restCut||(p.wkType||'gym')==='none'||+p.wkDays===0) return 0; const td=planFor(p).days.find(d=>d.day===S.day); if(!td||td.kind!=='rest') return 0; return Math.max(0,Math.min(p.restCut,p.target.k-p.floor)); }
function ringsRefresh(){ const el=document.getElementById('rings'); if(!el||S.view!=='plan') return; const all=dayPlan().flatMap(m=>m.items); el.innerHTML=ringsHtml(tot(all).k,P().target.k-restDayCut(),isFuture()); ringsWire(); }
// v20.0 weekly check-in: on Sunday (shown until Tuesday if not answered) compare this week's average weight with last week's and
// with the plan, and suggest a small calorie step (100 kcal) that the person accepts or skips. Built in, no outside service.
// A cut is only suggested when enough food was logged to tell "eating over target" from "target too high", and never below a safe floor.
function wciSunday(now){ const d=new Date(now||Date.now()); const back=d.getDay(); d.setDate(d.getDate()-back); return d; }   // the most recent Sunday (today if Sunday)
function wciSafeMin(p){ const minK=(p.sex||'x')==='f'?1200:1500; const bmr=(p.age&&p.height)?bmrOf(p):0; return Math.ceil(Math.max(minK,bmr,(+p.maint||0)*0.7)/10)*10; }
function wciCompute(p,ps,now){ const sun=wciSunday(now); const key=ymd(sun); const ago=(n)=>{ const x=new Date(sun); x.setDate(x.getDate()-n); return ymd(x); };
  const ws=(ps.weights||[]).filter(x=>x&&x.d&&+x.w>0); const inW=(a,b)=>ws.filter(x=>x.d>=a&&x.d<=b).map(x=>+x.w); const avg=(a)=>a.reduce((s,x)=>s+x,0)/a.length;
  const cur=inW(ago(6),key), prev=inW(ago(13),ago(7)); const tk=+p.target.k, maint=+p.maint||0, goal=p.goalType||'lose';
  let kSum=0, kDays=0; for(let i=0;i<7;i++){ const items=[]; (ps.days[ago(i)]||[]).forEach(m=>items.push(...(m.items||[]))); if(items.length){ kSum+=tot(items).k; kDays++; } }
  const eat=kDays?Math.round(kSum/kDays):0; const planWk=goal==='maintain'?0:Math.round((tk-maint)*7/7700*10)/10;   // kg a week the target should give
  const r={key, cur:cur.length, prev:prev.length, eat, kDays, tk, planWk, safe:wciSafeMin(p), act:'none'};
  if(cur.length<2||prev.length<1){ r.kind='nodata'; r.msg=`Weigh in 2 or 3 times this week, same time each morning, and next Sunday's check-in will compare the weeks.`; return r; }
  const a=Math.round(avg(cur)*10)/10, b=Math.round(avg(prev)*10)/10, chg=Math.round((a-b)*10)/10; Object.assign(r,{a,b,chg});
  const sg2=(v)=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1); const mv=Math.abs(chg)<0.05?'held steady':`barely moved (${sg2(chg)} kg)`; const fast=chg<0&&-chg>a*0.01; const logged=kDays>=3; const over=logged&&eat>tk+150; const step=(n)=>{ r.act=n>0?'up':'down'; r.to=tk+n; };
  if(goal==='lose'){
    if(fast){ if(tk+100<=maint){ step(100); r.kind='fast'; r.msg=`You lost ${(-chg).toFixed(1)} kg, more than 1 percent of your weight in a week. Faster than that costs muscle, so eat a little more.`; } else { r.kind='fast'; r.msg=`You lost ${(-chg).toFixed(1)} kg this week, quicker than planned. Your target is already at maintenance, so keep it and check next week.`; } }
    else if(chg>-0.2){ if(!logged){ r.kind='log'; r.msg=`Your weight ${mv}, but only ${kDays} day${kDays===1?' was':'s were'} logged. Log food at least 4 days this week so the check-in can tell what to change.`; }
      else if(over){ r.kind='over'; r.msg=`Your weight ${mv}. You averaged ${eat.toLocaleString('en-CA')} kcal on ${kDays} logged days, ${(eat-tk).toLocaleString('en-CA')} over target. Keep the target and aim to hit it this week.`; }
      else if(tk-100>=r.safe){ step(-100); r.kind='stall'; r.msg=`Your weight ${mv} while you stayed near target. A 100 kcal step down should get it moving again.`; }
      else { r.kind='floor'; r.msg=`Your weight ${mv}, and your target is already at the safe minimum. Keep it, and add about 2,000 steps a day instead.`; } }
    else { r.kind='ok'; r.msg=`Down ${(-chg).toFixed(1)} kg on a ${(-r.planWk).toFixed(1)} kg plan. Good, steady progress, so keep the same target.`; } }
  else if(goal==='gain'){
    if(chg<0.1){ if(!logged){ r.kind='log'; r.msg=`No gain this week, but only ${kDays} day${kDays===1?' was':'s were'} logged. Log food at least 4 days this week so the check-in can tell what to change.`; } else if(eat<tk-150){ r.kind='under'; r.msg=`No gain this week. You averaged ${eat.toLocaleString('en-CA')} kcal, under your target. Aim to hit the target first.`; } else if(tk+100<=maint+500){ step(100); r.kind='stall'; r.msg=`No gain while you ate near target. A 100 kcal step up should help.`; } else { r.kind='ok'; r.msg=`No gain this week. Your target is already high, so keep it and check next week.`; } }
    else if(chg>0.5&&tk-100>=maint){ step(-100); r.kind='fast'; r.msg=`Up ${chg.toFixed(1)} kg in a week, faster than muscle can build. A 100 kcal step down keeps the gain lean.`; }
    else { r.kind='ok'; r.msg=`Up ${chg.toFixed(1)} kg. A steady pace, so keep the same target.`; } }
  else { if(chg>0.3&&tk-100>=r.safe&&!over){ step(-100); r.kind='drift'; r.msg=`Up ${chg.toFixed(1)} kg this week. A 100 kcal step down holds your weight.`; }
    else if(chg<-0.3){ step(100); r.kind='drift'; r.msg=`Down ${(-chg).toFixed(1)} kg this week. A 100 kcal step up holds your weight.`; }
    else { r.kind='ok'; r.msg=`Within ${Math.max(0.1,Math.abs(chg)).toFixed(1)} kg of last week. Keep the same target.`; } }
  return r; }
function wciDue(){ if(S.view!=='plan'||S.week!==0||S.day!==(new Date().getDay()+6)%7) return null; if(!canWriteWho(S.who)) return null; const p=P(); if(!p.onboarded&&!p.goalType) return null;
  const dow=new Date().getDay(); if(dow>2) return null;   // Sunday, Monday, Tuesday
  const ps=PS(); const r=wciCompute(p,ps); if((ps.wci||{})[r.key]) return null; if(r.kind==='nodata'&&dow!==0) return null; return r; }
function wciHtml(){ const r=wciDue(); if(!r) return ''; const n=(v)=>Number(v).toLocaleString('en-CA'); const dt=new Date(r.key+'T12:00').toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});
  const sg=(v)=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1);
  const stats=r.kind==='nodata'?'':`<div class="wcist"><div><small>This week</small><b>${r.a.toFixed(1)}<em> kg</em></b></div><div><small>Last week</small><b>${r.b.toFixed(1)}<em> kg</em></b></div><div><small>Change</small><b>${sg(r.chg)}<em> kg</em></b></div><div><small>Plan</small><b>${sg(r.planWk)}<em> kg</em></b></div></div>`;
  const btns=r.act==='none'?`<div class="wcibtn one"><button type="button" class="wciok" data-wci="seen">Got it</button></div>`:`<div class="wcibtn"><button type="button" class="wciok" data-wci="accept" data-to="${r.to}">Use ${n(r.to)} kcal</button><button type="button" class="wcisk" data-wci="skip">Keep ${n(r.tk)}</button></div>`;
  return `<div class="wci" id="wci"><div class="wcihd"><b>Weekly check-in</b><span>${dt}</span></div>${stats}<p>${esc(r.msg)}</p>${r.act==='none'?'':`<p class="wcisub">Your daily target goes from ${n(r.tk)} to ${n(r.to)} kcal. You can change it back in Settings, Profiles.</p>`}${btns}</div>`; }
function wciWire(){ const el=document.getElementById('wci'); if(!el) return; el.querySelectorAll('[data-wci]').forEach(b=>b.onclick=async()=>{ const r=wciDue(); if(!r) return; const ps=PS(); const rec={a:b.dataset.wci,k:r.kind,from:r.tk,cur:r.a||null,prev:r.b||null};
    if(b.dataset.wci==='accept'){ b.disabled=true; try{ applyMe(await api('target_step',S.who,{kcal:+b.dataset.to,from:r.tk})); rec.to=+b.dataset.to; }catch(e){ b.disabled=false; toast(e.msg||'Could not save. Try again.'); return; } }
    ps.wci=ps.wci||{}; ps.wci[r.key]=rec; save(); render(); toast(rec.a==='accept'?`Target is now ${Number(rec.to).toLocaleString('en-CA')} kcal`:rec.a==='skip'?'Target unchanged':'See you next Sunday'); }); }
function wciLast(ps){ const m=ps.wci||{}; const ks=Object.keys(m).sort(); if(!ks.length) return ''; const k=ks[ks.length-1], x=m[k]; const dt=new Date(k+'T12:00').toLocaleDateString(undefined,{day:'numeric',month:'short'}); const n=(v)=>Number(v).toLocaleString('en-CA');
  return `<div class="wcilast">Last check-in ${dt}: ${x.a==='accept'?`target ${n(x.from)} to ${n(x.to)} kcal`:x.a==='skip'?`kept ${n(x.from)} kcal`:'no change needed'}</div>`; }
function todayWoHtml(){ const wo=dayWorkout(); const todayIdx=(new Date().getDay()+6)%7; const isToday=S.week===0&&S.day===todayIdx; const head=(isToday?"Today's":FULL[S.day]+"'s")+' workout';
  if(!wo.td) return '';
  const td=wo.td; const names=(td.ex||[]).map(e=>e.u?esc(e.n):nm(e.n)); const nEx=names.length;
  const sub=wo.rest?'No session. Keep the steps up and stretch for ten minutes.':(names.slice(0,3).join(', ')+(nEx>3?` and ${nEx-3} more`:'')+'.');
  const meta=wo.rest?'':wo.sess?`Done${wo.sess.t?' · '+wo.sess.t+' min':''}`:(nEx?`${nEx} move${nEx===1?'':'s'}${td.core?' + core':''}`:'');
  return `<div class="twcard${wo.sess?' done':''}"><div class="twtop"><small>${esc(head.toUpperCase())}</small><span>${meta}</span></div><h3>${esc(wo.rest?'Rest day':td.name)}</h3><p>${sub}</p>${(()=>{ if(wo.rest||wo.sess) return ''; for(const e of (td.ex||[])){ const nx=coachNext(e); if(nx){ const pv=wlogPrev(e.n); return `<p class="twlast">Last time: ${e.u?esc(e.n):nm(e.n)}, ${pv.w?pv.w+' kg × '+pv.r:pv.r+' reps'}. Try ${coachText(nx)}.</p>`; } } return ''; })()}${wo.rest?'':`<button type="button" class="twgo" id="twStart">${wo.sess?'Open workout':isToday?'Start workout':'See workout'}</button>`}</div>`; }
function render(){ bootDone(); document.body.dataset.view=S.view;
  document.body.classList.toggle('ro',!canWriteWho(S.who));
  // Tabs remember their own scroll position (like iOS). Re-render in place keeps it; switching restores the tab's last spot.
  S.scroll=S.scroll||{}; if(_lastView) S.scroll[_lastView+(_lastView==='plan'?S.day:'')]=window.scrollY;
  const same=(_lastView===S.view&&_lastDay===S.day); const _sy=same?window.scrollY:(S.scroll[S.view+(S.view==='plan'?S.day:'')]||0); _lastView=S.view; _lastDay=S.day;
  const ps=PS();
  document.querySelectorAll('.who').forEach(b=>b.classList.toggle('on',b.dataset.who===S.who));
  document.getElementById('whoName').textContent=P().name;
  const hh=new Date().getHours(); const greet=hh<12?'Good morning':hh<17?'Good afternoon':'Good evening';
  const gEl=document.getElementById('greet'); if(gEl){ gEl.textContent=(window.innerWidth<560?greet.replace('Good ','').replace(/^./,c=>c.toUpperCase()):greet)+', '+P().name; }
  const dEl=document.getElementById('today'); if(dEl){ dEl.textContent=new Date().toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'}); }
  if(window.innerWidth<900&&S.view!=='plan'&&gEl&&dEl){ gEl.textContent={week:'Week',workout:'Workout',weight:'Weight'}[S.view]||gEl.textContent; dEl.textContent=S.view==='workout'?P().name+' · '+planFor(P()).name:S.view==='week'?P().name+(S.week===0?' · this week':S.week<0?' · '+Math.abs(S.week)+' week'+(S.week<-1?'s':'')+' ago':' · next week'):S.view==='weight'?'Your weight trend':dEl.textContent; }
  document.getElementById('allVeg').checked=ps.allVeg; document.getElementById('allNonVeg').checked=!!ps.allNonVeg; document.getElementById('eggsVeg').checked=ps.eggsVeg; document.getElementById('seafood').checked=!!ps.seafood;
  const vd=document.getElementById('vegDays'); vd.innerHTML=''; DAYS.forEach((n,i)=>{ const b=document.createElement('button'); const v=isVeg(i); b.className='vd'+(v?' veg':'')+((ps.allVeg||ps.allNonVeg)?' ovr':''); b.innerHTML=`${n}<small>${v?'VEG':'NON'}</small>`; b.onclick=()=>toggleVegDay(i); vd.appendChild(b); });
  renderWeekNav(); const d=document.getElementById('days'); d.innerHTML='';
  DAYS.forEach((n,i)=>{ const b=document.createElement('div'); const todayIdx=(new Date().getDay()+6)%7; b.className='dayc'+(i===S.day?' on':'')+((S.week<0||(S.week===0&&i<todayIdx))?' past':'')+((S.week===0&&i===todayIdx)?' today':''); const v=isVeg(i);
    const dt=weekDate(i); b.innerHTML=`<small>${n}</small><b>${dt.getDate()}</b><i class="${v?'veg':''}" title="${v?'Veg day':'Non-veg day'}"></i>`; b.onclick=()=>{S.day=i;S.view='plan';render();}; d.appendChild(b); });
  document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('on',b.dataset.view===S.view));
  document.getElementById('vPlan').hidden=S.view!=='plan';
  document.getElementById('vWeek').hidden=S.view!=='week';
  document.getElementById('vWeight').hidden=S.view!=='weight';
  document.getElementById('vWorkout').hidden=S.view!=='workout';
  if(S.view==='plan') renderPlan(); else if(S.view==='week') renderWeek(); else if(S.view==='workout') renderWorkout(); else renderWeight();
  requestAnimationFrame(()=>window.scrollTo(0,_sy));
}
// v15.7: meal cards fold. Session memory only (never stored). Default open = the meal whose start time is the latest one already passed today.
const OPENM={};
function mealMin(t){ const m=(t||'').match(/(\d{1,2})(?::(\d\d))?\s*(am|pm)/i); if(!m) return null; let h=+m[1]%12; if(/pm/i.test(m[3])) h+=12; return h*60+(+(m[2]||0)); }
function defaultOpen(meals){ const now=new Date(); const cur=now.getHours()*60+now.getMinutes(); let best=0; meals.forEach((m,i)=>{ const t=mealMin(m.time); if(t!==null&&t<=cur) best=i; }); return best; }
function openSet(){ const k=S.who+'|'+dayKeyFor(S.day); if(!OPENM[k]) OPENM[k]=new Set([defaultOpen(P().meals)]); return OPENM[k]; }
function renderPlan(){
  const ps=PS(); const plan=isFuture()?P().meals.map(m=>({name:m.name,time:m.time,items:[]})):dayPlan();   // future days: empty meals with suggestions, never stored
  document.getElementById('title').textContent=FULL[S.day]+', '+weekDate(S.day).toLocaleDateString(undefined,{day:'numeric',month:'short'});   // v15.7: the person is already shown in the header
  const ids=memberIds(); const other=ids.length>1?ids[(ids.indexOf(S.who)+1)%ids.length]:null; const cb=document.getElementById('copyDay'); cb.textContent='Copy'; cb.hidden=!other; cb.title=other?'Give '+PEOPLE[other].name+' the same meals, scaled to their portions':'';
  cb.onclick=()=>{ if(!confirm(`Replace ${PEOPLE[other].name}'s ${FULL[S.day]} with what ${P().name} ate, portions scaled to ${PEOPLE[other].name}'s target? Non-veg and eggs are dropped on ${PEOPLE[other].name}'s veg days.`)) return; const n=copyDayTo(other); schedulePush(other); alert(`${n} items copied to ${PEOPLE[other].name}. Tap ${PEOPLE[other].name} at the top to review.`); };
  const sw=document.getElementById('daySwitch'); sw.className='daysw'+(isVeg()?' veg':''); sw.textContent = isVeg() ? 'Veg' : 'Non-veg'; sw.title=isVeg()?'Veg day, tap for non-veg':'Non-veg day, tap for veg'; sw.setAttribute('aria-label',sw.title); sw.onclick=()=>toggleVegDay(S.day);
  document.getElementById('subtitle').textContent=(P().fastDays||[]).includes(S.day)?'Fasting day: log what you do have, water counts.':'';
  const n=document.getElementById('pnotes'); n.innerHTML=P().notes||''; n.style.display=P().notes?'block':'none';
  const wrap=document.getElementById('meals'); wrap.innerHTML=''; const all=[]; const fut=isFuture(); const todayIdx=(new Date().getDay()+6)%7; const isToday=S.week===0&&S.day===todayIdx;
  cb.style.display=fut?'none':'';
  if(isToday){ const tr=lossTrend(); if(tr&&tr.tooFast){ wrap.innerHTML+=`<div class="ynote warnnote"><span>Weight is dropping about ${tr.perWeek} kg a week (${tr.pct}% of body weight), faster than the 1% that keeps muscle. Consider adding 150 to 200 kcal a day, mostly protein and carbs.</span></div>`; }
    const y=yesterdayPos(); const yItems=itemsOn(y.week,y.day); const dis=localStorage.getItem('kl-ydis')===ymd(new Date()); if(!yItems.length&&!dis){ const yd=new Date(); yd.setDate(yd.getDate()-1); wrap.innerHTML+=`<div class="ynote"><span>Yesterday (${yd.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})}) has nothing logged.</span><button class="btn q" id="goY">Log yesterday</button><button class="btn q dim" id="disY" aria-label="Dismiss">×</button></div>`; }
    if(todayIdx===0){ const rv=reviewHtml(-1,'Last week in review'); if(rv) wrap.innerHTML+=rv; } }
  const dayP=plan.reduce((n,m)=>n+tot(m.items).p,0); const dayOK=dayP>=P().target.p-10;
  plan.forEach((m,mi)=>{
    const mt=tot(m.items); all.push(...m.items);
    const box=document.createElement('div'); const opn=openSet().has(mi); box.className='meal'+(/^gym$/i.test(m.name.trim())?' gym':'')+(opn?'':' closed');
    const tshort=m.time.replace(' to ','–').replace(/:00/g,'').replace(/ (am|pm)/g,'$1');
    const wo=WORKOUTS.find(x=>x.day===S.day); const mname=/^gym$/i.test(m.name.trim())&&wo?`Gym · ${wo.name}`:m.name;
    const share=mealShare(m.name); const ptgt=share?Math.round(P().target.p*share):0; const pc = !ptgt?'var(--muted)':(dayOK||mt.p>=ptgt-3)?'var(--mint)':mt.p>=ptgt*0.7?'var(--amber)':'var(--rose)';
    const mcat=/gym/i.test(m.name)?'gym':/breakfast/i.test(m.name)?'bf':/waking/i.test(m.name)?'drink':/lunch|dinner/i.test(m.name)?'prot':'snack';
    let html=`<div class="hd" role="button" tabindex="0" aria-expanded="${opn}" data-fold="${mi}"><span class="ico ${mcat} tile">${ICON[mcat]||ICON.mine}</span><div class="hdt"><b>${mname}</b><span><em>${tshort}</em> · ${m.items.length?`${m.items.length} item${m.items.length>1?'s':''} · `:''}${mt.k} kcal${ptgt?` · <b class="pcol" data-c="${pc}">${mt.p} / ${ptgt} g protein</b>`:''}</span></div>${fut?'':`<button class="btn addr" data-a="add" data-mi="${mi}" title="Add food" aria-label="Add food to ${m.name}">+</button>`}<span class="fchev" aria-hidden="true"></span></div><div class="mbody">`;
    m.items.forEach((x,ii)=>{ const it=F[x.id]; if(!it) return;
      html+=`<div class="item" data-cat="${it.cat}">${ic(it.cat)}<div><div class="n">${it.n}</div><div class="eat">Eat <b>${fmtG(it,x.q)||'as listed'}</b> · ${Math.round(it.k*x.q)} kcal</div><div class="chips"><span class="chip p">Protein ${Math.round(it.p*x.q)} g</span><span class="chip c">Carbs ${Math.round(it.c*x.q)} g</span><span class="chip f">Fat ${Math.round(it.f*x.q)} g</span>${tagHtml(it.t)}</div></div>
        ${fut?'':`<div class="ctl">${(it.cat==='gym'||it.cat==='drink')?'':(()=>{ const b=baseOf(it); return b ? `<button class="btn q" data-a="dec" data-mi="${mi}" data-ii="${ii}">−</button><input class="amt" type="number" inputmode="decimal" step="${b.step}" min="0" value="${(b.unit==='g'||b.unit==='ml')?Math.round(b.n*x.q):+(b.n*x.q).toFixed(1)}" data-mi="${mi}" data-ii="${ii}"><span class="unit">${unitLabel(b,x.q)}</span><button class="btn q" data-a="inc" data-mi="${mi}" data-ii="${ii}">+</button>` : `<button class="btn q" data-a="dec" data-mi="${mi}" data-ii="${ii}">−</button><span class="qty">${x.q}x</span><button class="btn q" data-a="inc" data-mi="${mi}" data-ii="${ii}">+</button>`; })()}<button class="btn sw" data-a="swap" data-mi="${mi}" data-ii="${ii}">Swap</button><select class="mvsel" data-mi="${mi}" data-ii="${ii}" aria-label="Move to another meal"><option value="">Move…</option>${plan.map((mm,j)=>j===mi||/^gym$/i.test(mm.name.trim())?'':`<option value="${j}">${esc(mm.name.replace(/ \(.*\)/,''))}</option>`).join('')}</select><button class="btn x" data-a="del" data-mi="${mi}" data-ii="${ii}">×</button></div>`}</div>`; });
    if(!m.items.length){ const sg=(template(S.day)[mi]||{}).items||[]; if(sg.length&&!/^gym$/i.test(m.name.trim())){ const st=tot(sg); html+=`<div class="sugg"><div class="sgh"><span>Suggested for ${isVeg()?'a veg':'a non-veg'} day · <b class="nw">${st.k} kcal</b> · <b class="nw">${st.p} g protein</b></span>${fut?'':`<button class="btn q sgall" data-a="suggall" data-mi="${mi}">Add all</button>`}</div>${sg.map((x,si)=>{ const it=F[x.id]; if(!it) return ''; return `<div class="sgi"><span>${ic(it.cat)}</span><span class="sgn">${it.n}${fmtG(it,x.q)?' · '+fmtG(it,x.q):''}<small>${Math.round(it.k*x.q)} kcal · ${Math.round(it.p*x.q)} g protein</small></span>${fut?'':`<button class="btn q sgadd" data-a="sugg" data-mi="${mi}" data-ii="${si}" aria-label="Add ${it.n}">+</button>`}</div>`; }).join('')}</div>`; } else if(fut) html+=`<div class="addrow dim"><span class="note">Nothing suggested</span></div>`; }
    if(fut){}
    else if(!m.items.length){
      const lm=lastMeal(mi); const tp=(ps.templates||[]).filter(t=>t.meal.toLowerCase()===m.name.toLowerCase()); html+=`<div class="addrow"><button class="btn add" data-a="add" data-mi="${mi}">+ Add food</button><button class="btn add ty" data-a="type" data-mi="${mi}" title="Type what you ate">✎ Type it</button>${lm?`<button class="btn add yd" data-a="yday" data-mi="${mi}" title="${lm.items.map(x=>F[x.id]?F[x.id].n:'').join(', ')}">↺ Same as ${lm.label}</button>`:''}${tp.length?`<button class="btn add yd" data-a="usual" data-mi="${mi}" title="${tp[0].name}">☆ ${tp.length===1?tp[0].name:'My usual'}</button>`:''}</div>`; }
    else if(!/^gym$/i.test(m.name.trim())&&!/waking/i.test(m.name)){ const others=memberIds().filter(k=>k!==S.who&&canWriteWho(k)); html+=`<div class="tplrow"><button class="btn q" data-a="savetpl" data-mi="${mi}">☆ Save as my usual ${m.name.replace(/ \(.*\)/,'').toLowerCase()}</button>${fut||!others.length?'':`<button class="btn q" data-a="copyto" data-mi="${mi}">⇢ Copy to ${others.length===1?esc(PEOPLE[others[0]].name):'…'}</button>`}</div>`; }
    box.innerHTML=html+'</div>'; wrap.appendChild(box);
  });
  wrap.querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>action(b.dataset.a,+b.dataset.mi,+b.dataset.ii));
  wrap.querySelectorAll('.hd[data-fold]').forEach(h=>{ const go=(e)=>{ if(e.target.closest('button')) return; const mi=+h.dataset.fold; const o=openSet(); if(o.has(mi)) o.delete(mi); else o.add(mi); const box=h.parentElement; box.classList.toggle('closed',!o.has(mi)); h.setAttribute('aria-expanded',o.has(mi)); }; h.onclick=go; h.onkeydown=(e)=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(e); } }; });
  const gy=document.getElementById('goY'); if(gy) gy.onclick=()=>{ const y=yesterdayPos(); S.week=y.week; S.day=y.day; render(); window.scrollTo(0,0); };
  const dy=document.getElementById('disY'); if(dy) dy.onclick=()=>{ localStorage.setItem('kl-ydis',ymd(new Date())); render(); };
  wrap.querySelectorAll('select.mvsel').forEach(sel=>{ sel.onclick=(e)=>e.stopPropagation(); sel.onchange=()=>{ if(sel.value==='') return; if(!canWriteWho(S.who)){ toast('View only'); sel.value=''; return; } moveItem(+sel.dataset.mi,+sel.dataset.ii,+sel.value); }; });
  wrap.querySelectorAll('input.amt').forEach(inp=>{ inp.onchange=()=>{ const mi=+inp.dataset.mi, ii=+inp.dataset.ii; const x=plan[mi].items[ii]; const b=baseOf(F[x.id]); const v=parseFloat(inp.value); if(b&&v>0){ x.q=+(v/b.n).toFixed(3); save(); render(); } else render(); }; });
  wrap.querySelectorAll('.pcol').forEach(el=>{ el.style.color=el.dataset.c; });
  const T=fut?tot(template(S.day).flatMap(m=>m.items)):tot(all); const restCutNow=restDayCut(); const tk=P().target.k-restCutNow; const tp=P().target.p; const maint=P().maint;
  const pct=(a,b)=>Math.min(100,Math.round(a/b*100));
  const kcls=!all.length?'empty':T.k>tk?'over':T.k<tk-250?'low':'ok', pcls=T.p<P().pMin?'low':'ok';
  const ring=(val,tgt,color,size)=>{ const r=(size/2)-6, C=2*Math.PI*r, f=Math.min(1,Math.max(0,val/tgt)); return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle class="bgc" cx="${size/2}" cy="${size/2}" r="${r}"/><circle class="fg" cx="${size/2}" cy="${size/2}" r="${r}" stroke="${color}" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}"/></svg>`; };
  const left=tk-T.k; const pLeft=Math.max(0,tp-T.p); const cMax=P().carbMax, fMax=P().fatMax;
  const kcol = kcls==='over'?'var(--rose)':kcls==='low'?'var(--amber)':'var(--ink)';
  const status = kcls==='empty' ? 'Nothing logged yet' : kcls==='over' ? `${Math.abs(left)} kcal over target${Math.abs(left)<=100?', close, stop here':''}` : kcls==='low' ? `${left} kcal under, eat a little more` : left>=0 ? `${left} kcal left to eat` : `${Math.abs(left)} kcal over target`;
  const gauge=(val,tgt,color)=>{ const size=180, r=74, cx=90, cy=92; const a0=135, sweep=270; const f=Math.min(1,Math.max(0,val/tgt));
    const pt=(a)=>{ const t=(a)*Math.PI/180; return [cx+r*Math.cos(t), cy+r*Math.sin(t)]; };
    const arc=(a1,a2)=>{ const [x1,y1]=pt(a1),[x2,y2]=pt(a2); const big=(a2-a1)>180?1:0; return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${big} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`; };
    const a2=a0+Math.max(0.01,sweep*f);
    const G={ok:['#30d158','#8ee6a4'],low:['#ff9500','#ffd60a'],over:['#ff2d55','#ff8a65'],empty:['#c7c7cc','#c7c7cc']}[kcls]||['#30d158','#8ee6a4'];
    return `<svg class="gauge" viewBox="0 0 ${size} ${size}"><defs><linearGradient id="gg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${G[0]}"/><stop offset="1" stop-color="${G[1]}"/></linearGradient></defs><path class="gbg" d="${arc(a0,a0+sweep)}"/><path class="gfg" d="${arc(a0,a2)}" stroke="url(#gg)"/><circle class="gdot" cx="${pt(a2)[0].toFixed(1)}" cy="${pt(a2)[1].toFixed(1)}" r="5"/></svg>`; };
  const gcol = kcls==='over'?'var(--red)':kcls==='low'?'var(--orange)':'var(--green)';
  const glabel = fut ? 'Planned' : kcls==='empty' ? 'Budget for the day' : left>=0 ? 'Still can eat' : 'Over target by';
  const mini=(val,tgt,cls)=>{ const r=15,C=2*Math.PI*r,f=Math.min(1,Math.max(0,val/tgt)); return `<svg class="mini ${cls}" viewBox="0 0 40 40"><circle class="mbg" cx="20" cy="20" r="${r}"/><circle class="mfg" cx="20" cy="20" r="${r}" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}"/></svg>`; };
  const bar=(cls,label,val,tgt,ic,over)=>{ const pc=Math.min(100,Math.round(val/tgt*100)); return `<div class="bar ${cls}${over?' over':''}"><span class="mwrap">${mini(val,tgt,cls)}<span class="ico ${ic} tile">${ICON[ic]}</span></span><div class="bart"><div class="barl"><b>${label}</b><span>${val} / ${tgt} g</span></div><div class="bartrack"><i data-w="${pc}"></i></div></div></div>`; };
  document.getElementById('totals').innerHTML = `
    <div class="rings" id="rings">${ringsHtml(T.k,tk,fut)}</div>
    ${wciHtml()}
    ${todayWoHtml()}
    <div class="hero">
      <div class="bars">
        ${bar('p','Protein',T.p,tp,'prot',false)}
        ${bar('c','Carbs',T.c,cMax,'carb',T.c>cMax)}
        ${bar('f','Fat',T.f,fMax,'fat',T.f>fMax)}
      </div>
      <div class="pace">${fut?`Suggested plan: ${T.k} kcal, ${T.p} g protein. Adjust it on the day.`:`${status}. ${maint-T.k>0?'−':'+'}${Math.abs(maint-T.k)} kcal vs maintenance, about ${Math.abs((maint-T.k)*7/7700).toFixed(1)} kg a week at this pace.`}${restCutNow?` Rest day: the target is ${restCutNow} kcal lower.`:''}</div>
    </div>`;
  ringsWire(); wciWire();
  document.querySelectorAll('.bartrack i').forEach(i=>{ i.style.width=i.dataset.w+'%'; });
  renderWarnings(plan,T,tk,tp);
  renderCheckin();
}

// ---- Daily check-in: water, steps, sleep. Keyed by real date, per person ----
function dkey(){ return ymd(weekDate(S.day)); }
function dlog(){ const ps=PS(); if(!ps.log) ps.log={}; const k=dkey(); if(!ps.log[k]) ps.log[k]={water:0,steps:'',bed:'',wake:''}; return ps.log[k]; }
function toMin(t){ if(!t) return null; const [h,m]=t.split(':').map(Number); return h*60+m; }
function fmtT(min){ min=((min%1440)+1440)%1440; const h=Math.floor(min/60), m=min%60; const ap=h>=12?'pm':'am'; const hh=h%12||12; return `${hh}:${String(m).padStart(2,'0')} ${ap}`; }

// Apple-style time cell: value row + inline hour / minute / AM-PM wheels (native selects, so iOS shows its own picker wheel)
function timeCell(id,label,val){ const has=!!val; const mins=has?toMin(val):null; const h24=has?Math.floor(mins/60):(/Wake/i.test(id)?6:22), m=has?mins%60:30; const ap=h24>=12?'PM':'AM'; const h12=(h24%12)||12;
  const opt=(arr,cur,fmt)=>arr.map(v=>`<option value="${v}"${v===cur?' selected':''}>${fmt?fmt(v):v}</option>`).join('');
  return `<button type="button" class="cell" id="${id}Cell" aria-expanded="false" aria-controls="${id}"><span class="cl">${label}</span><span class="cv"><b class="tv${has?'':' dim'}">${has?fmtT(mins):'Set'}</b></span></button>
  <div class="timepick" id="${id}" hidden><label><span>Hour</span><select class="th" aria-label="${label} hour">${opt([12,1,2,3,4,5,6,7,8,9,10,11],h12)}</select></label><label><span>Min</span><select class="tm" aria-label="${label} minutes">${opt([0,5,10,15,20,25,30,35,40,45,50,55],m,v=>String(v).padStart(2,'0'))}</select></label><label><span>&nbsp;</span><select class="tap" aria-label="${label} AM or PM">${opt(['AM','PM'],ap)}</select></label><button type="button" class="btn pri tdone">Done</button></div>`; }
function renderCheckin(){
  const el=document.getElementById('checkin'); if(!el) return; if(isFuture()){ el.innerHTML='<div class="note futck">Water, steps and sleep check-in opens on the day itself.</div>'; return; } const L=dlog(); const cups=10;
  const stepsT=P().steps||8000; const st=parseInt(L.steps)||0; const sPc=Math.min(100,Math.round(st/stepsT*100));
  let slp=null, bedSug='';
  const wake=toMin(L.wake||'06:30'); if(L.bed&&L.wake){ const b=toMin(L.bed); slp=((wake-b)+1440)%1440/60; }
  bedSug=fmtT(wake-7.5*60);
  const sleepTxt = slp===null ? `Aim 7 to 8 h. For a ${fmtT(wake)} wake-up, lights out by <b>${bedSug}</b>.` : slp<6.5 ? `Last night <b>${slp.toFixed(1)} h</b>, short. Under 7 h the body drops muscle, not fat, on the same food. Tonight: bed by <b>${bedSug}</b>.` : slp>9 ? `Last night <b>${slp.toFixed(1)} h</b>, more than needed. Keep wake-up fixed at ${fmtT(wake)}.` : `Last night <b>${slp.toFixed(1)} h</b>, on target. Keep it.`;
  const fmtClock=(v)=>v?fmtT(toMin(v)):'Set';
  el.innerHTML=`<div class="ck">
    <div class="ckhd"><b>Day check-in</b><span>${weekDate(S.day).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})} · ${P().name}</span></div>
    <div class="ckrow"><div class="ckl"><span class="ico drink tile">${ICON.drink}</span><div><b>Water</b><span>${L.water*250>=1000?(L.water*0.25).toFixed(2).replace(/\.?0+$/,'')+' L':L.water*250+' ml'} of 2.5 L · tap a cup</span></div></div>
      <div class="cups">${Array.from({length:cups},(_,i)=>`<button class="cup${i<L.water?' on':''}" data-cup="${i+1}" aria-label="${(i+1)*250} ml"></button>`).join('')}</div></div>
    <div class="ckrow"><div class="ckl"><span class="ico gym tile">${ICON.steps}</span><div><b>Steps</b><span>${st?st.toLocaleString()+' of '+stepsT.toLocaleString()+(st>=stepsT?' · done':''):'Target '+stepsT.toLocaleString()}</span></div></div>
      <div class="cv"><input type="number" inputmode="numeric" pattern="[0-9]*" autocomplete="off" name="steps-count" id="ckSteps" placeholder="0" value="${L.steps||''}" aria-label="Steps today"><em>steps</em></div></div>
    <div class="ckbar"><div class="bartrack"><i data-w="${sPc}"></i></div></div>
    <div class="ckrow"><div class="ckl"><span class="ico snack tile">${ICON.sleep}</span><div><b>Sleep</b><span>${sleepTxt}</span></div></div></div>
    <div class="cells">
      ${timeCell('ckBed','Bedtime (last night)',L.bed)}
      ${timeCell('ckWake','Wake up (this morning)',L.wake)}
    </div>
    <div class="cknote">Evening routine: gym 5 to 6, dinner by 7:30, 10 min walk, screens off 30 min before bed. Weigh in the morning after the bathroom, before water.</div>
  </div>`;
  el.querySelectorAll('.cup').forEach(b=>b.onclick=()=>{ const n=+b.dataset.cup; L.water = (L.water===n)? n-1 : n; save(); renderCheckin(); ringsRefresh(); });
  el.querySelector('#ckSteps').onchange=e=>{ L.steps=e.target.value; save(); renderCheckin(); };
  [['ckBed','bed'],['ckWake','wake']].forEach(([id,k])=>{ const row=el.querySelector('#'+id); const cell=el.querySelector('#'+id+'Cell'); const tv=cell.querySelector('.tv');
    const commit=()=>{ const h=+row.querySelector('.th').value, m=+row.querySelector('.tm').value, ap=row.querySelector('.tap').value; const H=(h%12)+(ap==='PM'?12:0); L[k]=String(H).padStart(2,'0')+':'+String(m).padStart(2,'0'); tv.textContent=fmtT(toMin(L[k])); tv.classList.remove('dim'); save(); };
    cell.onclick=()=>{ const open=row.hidden; el.querySelectorAll('.timepick').forEach(r=>r.hidden=true); el.querySelectorAll('.cell[aria-expanded]').forEach(c=>c.setAttribute('aria-expanded','false')); row.hidden=!open; cell.setAttribute('aria-expanded',String(open)); };
    row.querySelectorAll('select').forEach(sel=>sel.onchange=commit);
    row.querySelector('.tdone').onclick=()=>{ commit(); renderCheckin(); }; });
  el.querySelectorAll('.bartrack i').forEach(i=>{ i.style.width=i.dataset.w+'%'; });
}

// Copy today's food to the other person, portions scaled to their calorie target (same dishes, their size)
function copyDayTo(other){
  const me=S.who; const src=dayPlan(); const ratio=PEOPLE[other].target.k/P().target.k;
  const items=src.map(m=>({name:m.name,items:m.items.map(x=>({id:x.id,q:Math.max(0.25,Math.round(x.q*ratio*4)/4)}))}));
  const customs=PS().customs;
  S.who=other; const ps=PS(); customs.forEach(c=>{ if(!ps.customs.find(k=>k.id===c.id)) ps.customs.push(c); F[c.id]=c; });
  const dst=dayPlan(); let n=0;
  items.forEach((m,i)=>{ const key=m.name.replace(/ \(.*\)/,'').toLowerCase(); let t=dst[i]&&dst[i].name.replace(/ \(.*\)/,'').toLowerCase()===key?dst[i]:dst.find(d=>d.name.replace(/ \(.*\)/,'').toLowerCase()===key); if(!t) t=dst[Math.min(i,dst.length-1)]; if(!t) return;
    const allowedHere=(id)=>{ const it=F[id]; if(!it) return false; if(isVeg()&&(it.t==='n'||it.t==='tn')) return false; if(isVeg()&&!ps.eggsVeg&&(it.t==='e'||it.t==='te')) return false; return true; };
    t.items=m.items.filter(x=>allowedHere(x.id)); n+=t.items.length; });
  save(); S.who=me; return n;
}

// Yesterday's items for the same meal slot (by date, for this person)
function yesterdayMeal(mi){ const ps=PS(); const d=weekDate(S.day); d.setDate(d.getDate()-1); const key=ymd(d); const k=Object.keys(ps.days).find(x=>x.startsWith(key)); if(!k) return null; const plan=ps.days[k]; const name=dayPlan()[mi].name; const m=plan.find(mm=>mm.name===name)||plan[mi]; return m&&m.items.length?m.items.filter(x=>F[x.id]):null; }

// Food family for variety (soya, paneer, chicken, dal, eggs, whey, yogurt, fish, prawn, tofu, chana...)
function family(n){ n=n.toLowerCase(); const fams=['soya','paneer','chicken','tofu','whey','yogurt','skyr','curd','egg','fish','prawn','shrimp','chana','rajma','dal','pappu','sprout','cottage','cheese','peanut','nuts','bar','milk','mutton','tuna','salmon','moong','lentil','quinoa']; return fams.find(f=>n.includes(f))||n.split(/[ ,(]/)[0]; }
function hashStr(t){ let h=0; for(let i=0;i<t.length;i++) h=(h*31+t.charCodeAt(i))>>>0; return h; }
// What this person ate recently: families from yesterday, families in the last 7 days (count), and every item id ever logged
function recentFamilies(){ const ps=PS(); const y=new Set(), w=new Map(), ever=new Set(); const today=ymd(weekDate(S.day)); const yd=new Date(weekDate(S.day)); yd.setDate(yd.getDate()-1); const ydk=ymd(yd); const wk=new Date(weekDate(S.day)); wk.setDate(wk.getDate()-7); const wkk=ymd(wk);
  Object.keys(ps.days).forEach(k=>{ const d=k.slice(0,10); if(!/^\d{4}/.test(d)||d>=today) return; ps.days[k].forEach(m=>m.items.forEach(x=>{ const it=F[x.id]; if(!it) return; ever.add(x.id); const f=family(it.n); if(d===ydk) y.add(f); if(d>=wkk) w.set(f,(w.get(f)||0)+1); })); });
  return {y,w,ever}; }

// Top picks for a meal slot given what is still missing today (protein gap first, then calories), varied by history
function suggestFor(mi){ const plan=isFuture()?P().meals.map(m=>({name:m.name,time:m.time,items:[]})):dayPlan(); const p=P(); const all=[]; plan.forEach(m=>all.push(...m.items)); const T=tot(all); const pGap=p.target.p-T.p, kGap=p.target.k-T.k; const used=new Set(all.map(x=>x.id)); const recent=recentFamilies(); const name=plan[mi].name.toLowerCase();
  const snackSlot=/mid-morning|pre-gym|evening|snack|waking/.test(name);
  const cands=Object.values(F).filter(it=>!it.hidden&&cuOk(it)&&allowed(it)&&!used.has(it.id)&&it.cat!=='gym'&&(snackSlot?['snack','fruit','prot','drink','bf'].includes(it.cat):['prot','carb','veg','side','bf'].includes(it.cat)))
    .map(it=>{ const fam=family(it.n); let sc=0; if(pGap>10) sc+=Math.abs(Math.min(it.p,pGap)-Math.min(35,pGap))*1.2 - (it.p>=15?8:0); else sc+=it.p*0.3; if(kGap<300) sc+=it.k/40; else sc+=Math.abs(it.k-Math.min(kGap,450))/60; sc+=(COST[it.id]||2)*3; if(recent.y.has(fam)) sc+=8; sc+=Math.min(8,(recent.w.get(fam)||0)*3); if(recent.ever.has(it.id)) sc-=5; if(REC.has(it.id)) sc-=3; sc+=hashStr(it.id+ymd(weekDate(S.day)))%5; return {it,fam,sc}; })
    .sort((a,b)=>a.sc-b.sc).filter((c,i,arr)=>arr.findIndex(o=>o.fam===c.fam)===i).slice(0,4);
  return new Set(cands.map(c=>c.it.id)); }
function treatCount(items){ return items.filter(x=>F[x.id]&&F[x.id].cat==='treat').length; }
const WARN_OPEN=new Set();
function renderWarnings(plan,T,tk,tp){
  const p=P(); const out=[]; const left=tk-T.k; const red=(t)=>out.push({l:'red',t}), amb=(t)=>out.push({l:'amb',t});
  if(T.k<p.floor) red(`Eating too little: ${T.k} kcal is under your ${p.floor} floor. Below this you lose muscle and your metabolism slows, which is the opposite of lean. Add protein, not carbs.`);
  else if(T.k<tk-150) amb(`Under target by ${tk-T.k} kcal. Once in a while is fine, every day is a shortcut that costs muscle.`);
  if(T.k>tk+300) red(`Over by ${T.k-tk} kcal. At this level there is no deficit left. Cut the carb portion with −, swap the treat, or drop a snack.`);
  else if(T.k>tk+100) amb(`Over target by ${T.k-tk} kcal. Trim one portion with − and you're back on track.`);
  if(T.p<p.pMin) red(`Protein ${T.p} g is too low (target ${tp} g). This is the number that keeps muscle while fat drops. Add whey, Greek yogurt or egg whites now.`);
  else if(T.p<tp-10) amb(`Protein ${T.p} g, a little under the ${tp} g target. One more protein snack fixes it.`);
  if(T.f>p.fatMax) amb(`Fat ${T.f} g is above ${p.fatMax} g. Check oil in curries, nuts, cheese, chicken thigh, puri.`);
  if(T.c>p.carbMax) amb(`Carbs ${T.c} g is above ${p.carbMax} g for a cutting day. Shrink rice, roti or granola with −.`);
  plan.forEach(m=>{ if(/lunch|dinner/i.test(m.name)){ const mt=tot(m.items); if(mt.p<20) amb(`${m.name.replace(/ \(.*\)/,'')} has only ${mt.p} g protein. Every main meal needs a protein dish: chicken, fish, prawns, paneer, tofu, soya, pappu or eggs.`); } });
  const vegDishes=plan.reduce((n,m)=>n+m.items.filter(x=>F[x.id]&&((F[x.id].cat==='veg'&&!/salad/i.test(F[x.id].n))||/and veg|with veg|veg curry|veg stir|palak|bhendi|sorakaya|kale|spinach|mushroom|methi|gobi|cabbage/i.test(F[x.id].n))).length,0);
  if(vegDishes<2) amb(`Only ${vegDishes} vegetable dish today. Aim for 2 or more, they fill you up for almost no calories.`);
  const allItems=[]; plan.forEach(m=>allItems.push(...m.items)); const tToday=treatCount(allItems);
  let tWeek=0; for(let i=0;i<7;i++){ const it=[]; (PS().days[dayKeyFor(i)]||[]).forEach(m=>it.push(...m.items)); tWeek+=treatCount(it); }
  if(tToday>1) red(`${tToday} treat meals today. One treat meal a week is the plan, not two in a day.`);
  else if(tWeek>1) amb(`${tWeek} treat meals this week across your 7 days. The plan allows one. Fast fat loss means the other ${tWeek-1} go back to normal meals.`);
  const hasWhey=allItems.some(x=>/whey|casein/i.test(F[x.id]&&F[x.id].n||''));
  if(!hasWhey && T.p<tp) amb(`No whey today. It's the easiest 24 g of protein you'll get, keep the 4 pm one.`);
  // ---- suggestions ----
  const fixes=[];
  const mainsShort=plan.map((m,mi)=>({m,mi,p:tot(m.items).p})).filter(x=>/lunch|dinner/i.test(x.m.name)&&x.p<20);
  if(T.p<tp-10||T.p<p.pMin||mainsShort.length||T.k<p.floor){ const gap=Math.max(tp-T.p, mainsShort.length?25:0, T.k<p.floor?20:0); const used=new Set(allItems.map(x=>x.id)); const usedNames=new Set(allItems.map(x=>F[x.id]&&F[x.id].n.toLowerCase().split(',')[0]));
    const mealIdx=(re)=>plan.findIndex(m=>re.test(m.name));
    const cands=Object.values(F).filter(it=>!it.hidden&&cuOk(it)&&(it.cat==='prot'||it.cat==='snack')&&it.p>=10&&allowed(it)&&!used.has(it.id)&&!usedNames.has(it.n.toLowerCase().split(',')[0]))
      .map(it=>{ const snacky=/whey|yogurt|skyr|curd|milk|cottage|cheese|chana|peanut|nuts|bar|sprout|whites|eggs/i.test(it.n); let target;
        if(mainsShort.length&&!snacky) target=mainsShort[0].mi; else if(snacky) target=(gap>25?mealIdx(/mid-morning/i):mealIdx(/pre-gym|evening/i)); else target=mealIdx(/dinner/i); if(target<0) target=mealIdx(/lunch/i);
        const fit=Math.abs(it.p-gap); const fam=family(it.n); const recent=recentFamilies(); const yday=recent.y.has(fam), week=recent.w.get(fam)||0, ever=recent.ever.has(it.id);
        // cheapest first, then protein fit and efficiency; then variety: not what you ate yesterday, not the same family 3 days running; small bonus for foods you have logged before (you actually cook them); daily rotation so the list changes every day
        // what you actually cook and eat comes first (logged before: big bonus), then cost, then protein fit; variety: not yesterday's family, not the same family 3 days running; daily rotation
        const score=(COST[it.id]||2)*6 + fit*0.6 + (it.k/it.p)*1.5 + (mainsShort.length&&snacky?15:0) + (yday?10:0) + Math.min(10,week*4) - (ever?18:0) + ((hashStr(it.id+ymd(weekDate(S.day)))%7)); return {it,target,score,fam}; })
      .sort((a,b)=>a.score-b.score).filter((c,i,arr)=>arr.findIndex(o=>o.fam===c.fam)===i).slice(0,4);
    // yesterday's main protein, if it is not on today's plate yet (same food two days running is fine, it is what you have in the fridge)
    (()=>{ const ps=PS(); const yd=new Date(weekDate(S.day)); yd.setDate(yd.getDate()-1); const k=Object.keys(ps.days).find(x=>x.startsWith(ymd(yd))); if(!k) return; let best=null,bestMi=-1; ps.days[k].forEach((m,mi)=>m.items.forEach(x=>{ const it=F[x.id]; if(it&&it.cat==='prot'&&it.p>=15&&!used.has(it.id)&&allowed(it)&&(!best||it.p>best.p)){ best=it; bestMi=plan.findIndex(pm=>pm.name===m.name); } })); if(!best) return; if(bestMi<0) bestMi=mealIdx(/dinner/i); fixes.unshift({t:`Yesterday's ${best.n} <span data-s="s15">(+${best.p} g protein, ${best.k} kcal, leftover?)</span>`, label:'Add to '+plan[bestMi].name.replace(/ \(.*\)/,''), run:()=>{ plan[bestMi].items.push({id:best.id,q:1}); save(); render(); }}); })();
    cands.forEach(c=>fixes.push({t:`${c.it.n} <span data-s="s15">(+${c.it.p} g protein, ${c.it.k} kcal${costTxt(c.it.id)?', '+costTxt(c.it.id):''})</span>`, label:'Add to '+plan[c.target].name.replace(/ \(.*\)/,''), run:()=>{ plan[c.target].items.push({id:c.it.id,q:1}); save(); render(); }}));
  }
  if(T.p<tp-10||T.p<p.pMin){ let weak=null; plan.forEach((m,mi)=>{ const sh=mealShare(m.name); if(!sh) return; const mt=tot(m.items); const def=Math.round(tp*sh)-mt.p; if(def>5){ let best=null; m.items.forEach((x,ii)=>{ const it=F[x.id]; if(it&&it.p>=12&&x.q<3&&(!best||it.p>F[best.id].p)) best={...x,ii}; }); if(best&&(!weak||def>weak.def)) weak={mi,ii:best.ii,def,it:F[best.id],q:best.q}; } });
    if(weak) fixes.unshift({t:`${weak.it.n} → ${weak.q+0.5}x <span data-s="s15">(+${Math.round(weak.it.p*0.5)} g protein, +${Math.round(weak.it.k*0.5)} kcal, ${plan[weak.mi].name.replace(/ \(.*\)/,'')} is ${weak.def} g short)</span>`, label:'Bigger portion', run:()=>{ plan[weak.mi].items[weak.ii].q+=0.5; save(); render(); }}); }
  if(T.c>p.carbMax||T.k>tk+100){ let big=null; plan.forEach((m,mi)=>m.items.forEach((x,ii)=>{ const it=F[x.id]; if(it&&(it.cat==='carb'||it.cat==='treat'||/rice|roti|granola|oats|pasta|puri|idli|dosa|pancake|toast/i.test(it.n))&&x.q>0.5){ const cv=it.c*x.q; if(!big||cv>big.cv) big={mi,ii,cv,it,x}; } }));
    if(big) fixes.push({t:`Shrink ${big.it.n} to ${big.x.q-0.5}x <span data-s="s15">(−${Math.round(big.it.c*0.5)} g carbs, −${Math.round(big.it.k*0.5)} kcal)</span>`, label:'Shrink', run:()=>{ plan[big.mi].items[big.ii].q-=0.5; save(); render(); }}); }
  if(T.f>p.fatMax){ let fat=null; plan.forEach((m,mi)=>m.items.forEach((x,ii)=>{ const it=F[x.id]; if(it&&it.f*x.q>=10&&it.cat!=='gym'){ const fv=it.f*x.q; if(!fat||fv>fat.fv) fat={mi,ii,fv,it}; } }));
    if(fat) fixes.push({t:`Biggest fat source is ${fat.it.n} <span data-s="s15">(${Math.round(fat.fv)} g fat). Swap it for a leaner option.</span>`, label:'Swap', run:()=>openSheet(fat.mi,fat.ii)}); }
  const w=document.getElementById('warn');
  const logged=plan.reduce((n,m)=>n+m.items.length,0);
  if(isFuture()){ w.style.display='block'; w.className='warn empty'; const dt=weekDate(S.day).toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'short'}); w.innerHTML=`<div class="emp"><b>${FULL[S.day]} is ahead. Planned, not eaten.</b><span>This is the suggested day so you can shop and prep. Logging, check-in and weigh-in open on ${dt}.</span></div>`; return; }
  if(!logged){ w.style.display='block'; w.className='warn empty'; w.innerHTML=`<div class="emp"><b>Nothing logged for ${FULL[S.day]} yet.</b><span>Add what you eat with the + on each meal, or start from the plan and adjust.</span><button class="btn q" id="fillPlan">Start from the plan</button></div>`; w.querySelector('#fillPlan').onclick=()=>fillTemplate(S.day); return; }
  if(!out.length){ w.style.display='block'; w.className='warn ok'; w.innerHTML=`<b>On target.</b> ${T.k} kcal, ${T.p} g protein, ${maintDeficit(T.k)} kcal deficit. This is the day that gets you lean. Repeat it.`; return; }
  const hrNow=new Date().getHours(); if(T.k<tk-250&&hrNow>=15&&S.day===((new Date().getDay()+6)%7)) out.push({l:'amb',t:`It is after 3 pm and you are ${tk-T.k} kcal short. Put the gap into dinner or the evening snack: protein first (whey, Greek yogurt, paneer, soya, chicken), then a fist of rice. Do not skip it, under-eating today costs muscle, not fat.`});
  const brief=[]; if(T.p<tp) brief.push(`Protein ${tp-T.p} g short`); if(left<-100) brief.push(`${-left} kcal over`); else if(left>0) brief.push(`${left} kcal left`); if(T.c>p.carbMax) brief.push('carbs high'); if(T.f>p.fatMax) brief.push('fat high'); if(!brief.length) brief.push(out[0].t.split('.')[0]);
  const hasRed=out.some(o=>o.l==='red'); const wopen=WARN_OPEN.has(dayKeyFor(S.day));
  w.style.display='block'; w.className='warn fold'+(wopen?' open':''); w.innerHTML=`<button class="wsum" aria-expanded="${wopen}"><span class="dot ${hasRed?'red':'amb'}" aria-hidden="true">${hasRed?'!':'•'}</span><span class="wt">${brief.join(' · ')}</span><span class="fchev" aria-hidden="true"></span></button><div class="wbody">`+out.map(o=>`<div class="wi ${o.l}"><span class="dot" aria-hidden="true">${o.l==="red"?"!":"•"}</span><span class="wt">${o.t}</span></div>`).join('')
    + (()=>{ const more=[],less=[]; fixes.forEach((f,i)=>{ (/^(Shrink|Swap)/.test(f.label)||/^Biggest fat/.test(f.t)?less:more).push(i); });
        const grp=(hd,ids)=>ids.length?`<div class="fixhd">${hd}</div>`+ids.map(i=>`<div class="fix"><span>${fixes[i].t}</span><button class="btn sw" data-fix="${i}">${fixes[i].label}</button></div>`).join(''):'';
        return grp('Eat more of this',more)+grp('Eat less of this',less); })()+'</div>';
  w.querySelector('.wsum').onclick=()=>{ const k=dayKeyFor(S.day); if(WARN_OPEN.has(k)) WARN_OPEN.delete(k); else WARN_OPEN.add(k); w.classList.toggle('open'); w.querySelector('.wsum').setAttribute('aria-expanded',w.classList.contains('open')); };
  w.querySelectorAll('button[data-fix]').forEach(b=>b.onclick=()=>fixes[+b.dataset.fix].run());
}
function maintDeficit(k){ return P().maint-k; }
function scoreData(){
  const ps=PS(); const p=P(); const todayIdx=(new Date().getDay()+6)%7;
  const days=[]; for(let i=0;i<7;i++){ if(S.week===0&&i>todayIdx) break; const k=dayKeyFor(i); const plan=ps.days[k]; if(!plan) continue; const items=[]; plan.forEach(m=>items.push(...m.items)); if(!items.length) continue; const t=tot(items); days.push({i,t,ok:t.k>=p.floor&&t.k<=p.target.k+100,pok:t.p>=p.pMin}); }
  const logs=[]; for(let i=0;i<7;i++){ const L=(ps.log||{})[ymd(weekDate(i))]; if(L) logs.push(L); }
  const n=days.length; const onT=days.filter(d=>d.ok).length; const pOK=days.filter(d=>d.pok).length; const avgP=n?Math.round(days.reduce((a,d)=>a+d.t.p,0)/n):0; const avgK=n?Math.round(days.reduce((a,d)=>a+d.t.k,0)/n):0;
  const steps=logs.reduce((a,L)=>a+(parseInt(L.steps)||0),0); const water=logs.reduce((a,L)=>a+(L.water||0),0)*250;
  const sl=logs.filter(L=>L.bed&&L.wake).map(L=>(((toMin(L.wake)-toMin(L.bed))+1440)%1440)/60); const avgS=sl.length?(sl.reduce((a,b)=>a+b,0)/sl.length):null;
  const ws=[...ps.weights].sort((a,b)=>a.d<b.d?-1:1); const wkStart=ymd(weekDate(0)); const before=ws.filter(x=>x.d<wkStart), during=ws.filter(x=>x.d>=wkStart); const wchg=(before.length&&during.length)?during[during.length-1].w-before[before.length-1].w:null;
  const maint=p.maint||2300; const deficit=n?Math.round((maint-avgK)*n):0;
  const catK={}; days.forEach(d=>{ const k=dayKeyFor(d.i); (ps.days[k]||[]).forEach(m=>m.items.forEach(x=>{ const it=F[x.id]; if(!it) return; catK[it.cat]=(catK[it.cat]||0)+it.k*x.q; })); });
  const snackAvg=n?Math.round(((catK.snack||0)+(catK.treat||0))/n):0; const stepsAvg=logs.length?Math.round(steps/logs.length):0; const stepsT=p.steps||8000;
  const tips=[];
  if(n<3) tips.push(n?`${n} day${n===1?'':'s'} logged so far. Three or more give a useful review.`:'Nothing logged this week yet.');
  else {
    if(pOK/n<0.7) tips.push(`Protein landed on ${pOK} of ${n} days (avg ${avgP} g). Two eggs or a whey at breakfast is 25 g before lunch even starts.`);
    if(avgK>p.target.k+100) tips.push(`Calories averaged ${avgK}, about ${avgK-p.target.k} over target. ${snackAvg>300?`Snacks and treats ran ${snackAvg} kcal a day; swap the second snack for fruit or curd.`:'Lunch and dinner portions are the lever; take a third off the rice.'}`);
    else if(avgK<p.floor) tips.push(`Calories averaged ${avgK}, under the ${p.floor} floor. Too low and the body holds fat and drops muscle; add a carb at lunch.`);
    if(avgS!==null&&avgS<7) tips.push(`Sleep averaged ${avgS.toFixed(1)} h. Under 7 h hunger hormones rise; bed 30 minutes earlier this week.`);
    if(logs.length>=3&&stepsAvg<stepsT*0.8) tips.push(`Steps averaged ${stepsAvg.toLocaleString()} against ${stepsT.toLocaleString()}; a 15 minute walk after dinner closes most of that.`);
    if(!tips.length) tips.push(wchg!==null&&wchg<0?`On track: ${Math.abs(wchg).toFixed(1)} kg down with calories and protein in range. Repeat this week.`:'On track: calories and protein in range. Repeat this week and weigh in to confirm.');
  }
  return {n,onT,pOK,avgP,avgK,steps,water,avgS,wchg,deficit,logs,tips:tips.slice(0,2)};
}
function reviewHtml(week,title){ const sw=S.week; S.week=week; const d=scoreData(); S.week=sw; if(!d.n) return ''; return `<div class="review"><div class="rvhd"><b>${title}</b><span>${d.onT}/${d.n} days on target · avg ${d.avgP} g protein${d.avgS!==null?` · ${d.avgS.toFixed(1)} h sleep`:''}${d.wchg!==null?` · ${d.wchg<=0?'':'+'}${d.wchg.toFixed(1)} kg`:''}</span></div><div class="rvtip">${d.tips.join(' ')}</div></div>`; }
function renderScore(){
  const el=document.getElementById('score'); if(!el) return; const p=P();
  const {n,onT,pOK,avgP,avgK,steps,water,avgS,wchg,deficit,logs,tips}=scoreData();
  const tile=(k,v,t,cls='')=>`<div class="st ${cls}"><div class="k">${k}</div><div class="v">${v}</div><div class="t">${t}</div></div>`;
  const grade = !n?'':(onT/n>=0.8&&pOK/n>=0.8)?'On track':(onT/n>=0.5)?'Getting there':'Off plan';
  el.innerHTML=`<div class="scard"><div class="schd"><b>${S.week===0?'This week so far':'Week summary'}</b><span class="grade ${grade.replace(/ .*/,'').toLowerCase()}">${grade}</span></div>
    <div class="stiles">
      ${tile('Protein hit',n?`${pOK}<small>/${n}</small>`:'–',n?`avg ${avgP} g`:'',pOK===n&&n?'good':'')}
      ${tile('Deficit',n?`${deficit>0?'−':'+'}${Math.abs(deficit).toLocaleString()}`:'–',n?`about ${(deficit/7700).toFixed(2)} kg`:'',deficit>0?'good':'')}
      ${(()=>{ const pl=planFor(p); const lifts=pl.days.filter(d=>d.kind!=='rest'); const dn=lifts.filter(d=>(PS().wsess||{})[ymd(weekDate(d.day))]).length; return tile('Workouts',lifts.length?`${dn}<small>/${lifts.length}</small>`:'–',lifts.length?(dn>=lifts.length?'all done':(lifts.length-dn)+' to go'):'',dn>=lifts.length&&lifts.length?'good':''); })()}
      ${tile('Steps',steps?steps.toLocaleString():'–',logs.length?`avg ${Math.round(steps/Math.max(1,logs.length)).toLocaleString()} a day`:'')}
      ${tile('Sleep',avgS!==null?avgS.toFixed(1)+'<small> h</small>':'–',avgS!==null?(avgS>=7?'on target':'under 7 h'):'',avgS!==null&&avgS>=7?'good':'')}
      ${tile('Water',water?(water/1000).toFixed(1)+'<small> L</small>':'–',logs.length?'total this week':'')}
      ${tile('Weight',wchg!==null?`${wchg<=0?'':'+'}${wchg.toFixed(1)}<small> kg</small>`:'–',wchg!==null?'vs last weigh-in before this week':'weigh in to compare',wchg!==null&&wchg<0?'good':'')}
    </div><div class="rvtip">${tips.join(' ')}</div></div>`;
}
// v19.6: calories by day, against the target line
function renderWeekChart(){ const el=document.getElementById('wkChart'); if(!el) return; const ps=PS(), p=P(); const todayIdx=(new Date().getDay()+6)%7; const tk=p.target.k;
  const rows=DAYS.map((n,i)=>{ const items=[]; (ps.days[dayKeyFor(i)]||[]).forEach(m=>items.push(...m.items)); const k=items.length?tot(items).k:0; const cls=!items.length?'none':(k<p.floor||k>tk+300)?'bad':(k<tk-150||k>tk)?'mid':'ok'; return {n,i,k,cls}; });
  const max=Math.max(tk*1.2,...rows.map(r=>r.k)); const logged=rows.filter(r=>r.k>0); const onT=logged.filter(r=>r.cls==='ok').length;
  el.innerHTML=`<div class="wkch"><b>Calories by day</b>${logged.length?`<span>${onT} of ${logged.length} on target</span>`:''}</div><div class="wkbars"><i class="wkline" aria-hidden="true"></i><em class="wklab">${Number(tk).toLocaleString('en-CA')} target</em>${rows.map(r=>`<button type="button" class="wkb ${r.cls}${S.week===0&&r.i===todayIdx?' today':''}" data-i="${r.i}" aria-label="${FULL[r.i]}: ${r.k?r.k+' kcal':'not logged'}"><span class="wkcol"><i></i></span><small>${r.n[0]}</small></button>`).join('')}</div>`;
  const H=96; el.querySelector('.wkline').style.top=Math.round(H-(tk/max)*H)+'px'; el.querySelector('.wklab').style.top=Math.max(0,Math.round(H-(tk/max)*H)-16)+'px';
  el.querySelectorAll('.wkb').forEach(b=>{ const r=rows[+b.dataset.i]; b.querySelector('.wkcol i').style.height=(r.k?Math.max(6,Math.round(r.k/max*H)):4)+'px'; b.onclick=()=>{ S.day=r.i; S.view='plan'; render(); }; }); }
function renderWeek(){
  renderScore();
  document.getElementById('wkTitle').textContent=P().name+(S.week===0?' · this week':S.week<0?' · '+Math.abs(S.week)+' week'+(S.week<-1?'s':'')+' ago':' · next week');
  const b=document.getElementById('wkBody'); b.innerHTML='';
  let sk=0,sp=0,nd=0; const ps=PS(); const todayIdx=(new Date().getDay()+6)%7;
  DAYS.forEach((n,i)=>{ const key=dayKeyFor(i); const plan=ps.days[key]; const items=[]; (plan||[]).forEach(m=>items.push(...m.items)); const logged=items.length>0; const t=tot(items); if(logged){ sk+=t.k; sp+=t.p; nd++; }
    const tr=document.createElement('tr'); tr.style.cursor='pointer'; tr.onclick=()=>{S.day=i;S.view='plan';render();};
    const p=P(); const kc = t.k<p.floor||t.k>p.target.k+300?'var(--red)':(t.k<p.target.k-150||t.k>p.target.k)?'var(--orange)':'var(--green)'; const pc = t.p<p.pMin?'var(--red)':t.p<p.target.p-10?'var(--orange)':'var(--green)';
    const isT=S.week===0&&i===todayIdx; const fut=S.week>0||(S.week===0&&i>todayIdx);
    tr.innerHTML=`<td><b>${DAYS[i]}${isT?' <span class="tdot" aria-label="today"></span>':''}</b></td><td><span class="pill ${isVeg(i)?'v':'n'}">${isVeg(i)?'Veg':'Non-veg'}</span></td>`+(logged?`<td class="wk" data-c="${kc}">${t.k}</td><td class="wk" data-c="${pc}">${t.p} g</td><td class="hide-m">${t.c} g</td><td class="hide-m">${t.f} g</td>`:`<td class="dimtd" colspan="4">${fut?'Not yet':'Not logged'}</td>`); b.appendChild(tr); tr.querySelectorAll('.wk').forEach(el=>{ el.style.color=el.dataset.c; el.style.fontWeight='700'; }); });
  renderWeekChart();
  const tr=document.createElement('tr'); tr.innerHTML=`<td><b>Avg</b></td><td><span class="dimtd">${nd} day${nd===1?'':'s'}</span></td><td><b>${nd?Math.round(sk/nd):'–'}</b></td><td><b>${nd?Math.round(sp/nd)+' g':'–'}</b></td><td class="hide-m"></td><td class="hide-m"></td>`; b.appendChild(tr);
}

function renderWeightChart(ws){
  const el=document.getElementById('wtChart'); if(!el) return;
  if(ws.length<2){ el.innerHTML=`<div class="chhd"><b>Trend</b><span>Add two or more weigh-ins to see the line</span></div><div class="chempty">Weigh in each morning. The 7-day average line is the one to watch, daily numbers bounce 1 kg with water and salt.</div>`; return; }
  const goal=P().goal||80; const days=30; const end=new Date(); const startD=new Date(); startD.setDate(end.getDate()-days+1);
  const pts=ws.filter(x=>new Date(x.d+'T12:00')>=startD); const all=ws;
  const avgAt=(i)=>{ const sl=all.slice(Math.max(0,i-6),i+1); return sl.reduce((a,x)=>a+x.w,0)/sl.length; };
  const avg=all.map((x,i)=>({d:x.d,w:avgAt(i)})).filter(x=>new Date(x.d+'T12:00')>=startD);
  const W=360,H=170,L=34,R=12,T=14,B=26; const xs=(d)=>L+((new Date(d+'T12:00')-startD)/(days-1)/864e5)*(W-L-R);
  const vals=pts.map(x=>x.w).concat(avg.map(x=>x.w)); let lo=Math.min(...vals,goal), hi=Math.max(...vals); const pad=Math.max(0.5,(hi-lo)*0.15); lo=Math.floor((lo-pad)*2)/2; hi=Math.ceil((hi+pad)*2)/2;
  const ys=(w)=>T+(hi-w)/(hi-lo)*(H-T-B);
  const path=(arr)=>arr.map((x,i)=>(i?'L':'M')+xs(x.d).toFixed(1)+' '+ys(x.w).toFixed(1)).join(' ');
  const grid=[]; const step=(hi-lo)>6?2:(hi-lo)>3?1:0.5; for(let v=lo;v<=hi+0.001;v+=step) grid.push(v);
  const first=pts[0], last=pts[pts.length-1]; const change=(last.w-first.w); const avgLast=avg[avg.length-1].w, avgFirst=avg[0].w;
  const wk=(()=>{ const prev=all.filter(x=>new Date(x.d+'T12:00')<=new Date(Date.now()-7*864e5)); if(!prev.length) return null; const pi=all.indexOf(prev[prev.length-1]); return avgAt(all.length-1)-avgAt(pi); })();
  const fmtDay=(d)=>new Date(d+'T12:00').toLocaleDateString(undefined,{day:'numeric',month:'short'});
  el.innerHTML=`<div class="chhd"><b>Last 30 days</b><span>${wk===null?'':(wk<=0?'':'+')+wk.toFixed(1)+' kg this week (7-day avg)'}</span></div>
  <svg class="wchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Weight over the last 30 days">
    ${grid.map(v=>`<line class="g" x1="${L}" x2="${W-R}" y1="${ys(v).toFixed(1)}" y2="${ys(v).toFixed(1)}"/><text class="gl" x="${L-6}" y="${(ys(v)+4).toFixed(1)}" text-anchor="end">${v}</text>`).join('')}
    ${goal>=lo&&goal<=hi?`<line class="goal" x1="${L}" x2="${W-R}" y1="${ys(goal).toFixed(1)}" y2="${ys(goal).toFixed(1)}"/><text class="goaltxt" x="${W-R}" y="${(ys(goal)-4).toFixed(1)}" text-anchor="end">goal ${goal}</text>`:''}
    <path class="raw" d="${path(pts)}"/>
    <path class="avg" d="${path(avg)}"/>
    ${pts.map(x=>`<circle class="dot" cx="${xs(x.d).toFixed(1)}" cy="${ys(x.w).toFixed(1)}" r="3"><title>${x.d}: ${x.w} kg</title></circle>`).join('')}
    <text class="gl" x="${L}" y="${H-8}">${fmtDay(ymd(startD))}</text><text class="gl" x="${W-R}" y="${H-8}" text-anchor="end">Today</text>
  </svg>
  <div class="chleg"><span><i class="raw"></i>Daily</span><span><i class="avg"></i>7-day average</span><span><i class="goal"></i>Goal</span></div>`;
}
function renderWeight(){
  const ps=PS(); document.getElementById('wtTitle').textContent=P().name+' · weight log';
  if(!document.getElementById('wtDate').value) document.getElementById('wtDate').value=ymd(new Date()); document.getElementById('wtDate').max=ymd(new Date());
  const _wd=document.getElementById('wtDate'); const _wl=document.getElementById('wtDateLbl'); const _fmtD=(v)=>{ const d=new Date(v+'T12:00'); const t=new Date(); return v===ymd(t)?'Today':d.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'}); }; _wl.textContent=_fmtD(_wd.value); _wd.oninput=()=>{ _wl.textContent=_fmtD(_wd.value); };
  const ws=[...ps.weights].sort((a,b)=>a.d<b.d?-1:1);
  const avg7=(idx)=>{ const sl=ws.slice(Math.max(0,idx-6),idx+1); return (sl.reduce((s,x)=>s+x.w,0)/sl.length).toFixed(1); };
  const b=document.getElementById('wtBody'); b.innerHTML='';
  ws.slice().reverse().forEach((x,ri)=>{ const idx=ws.length-1-ri; const tr=document.createElement('tr'); tr.innerHTML=`<td>${x.d}</td><td><b>${x.w}</b></td><td>${avg7(idx)}</td><td><button class="btn x" data-d="${x.d}">×</button></td>`; b.appendChild(tr); });
  b.querySelectorAll('button[data-d]').forEach(bt=>bt.onclick=()=>{ ps.weights=ps.weights.filter(x=>x.d!==bt.dataset.d); save(); render(); });
  renderWeightChart(ws);
  const st=document.getElementById('wtStats'); const start=P().kg;
  if(ws.length){ const last=ws[ws.length-1].w; const first=ws[0].w; const av=+avg7(ws.length-1); const goal=+P().goal||0; const chg=last-first; const span=first-goal; const prog=goal&&Math.abs(span)>=0.5?Math.min(1,Math.max(0,(first-av)/span)):null; const left=goal?Math.abs(av-goal):0;
    st.className='wthero'; st.innerHTML=`<div class="wth1"><div><small>7-DAY AVERAGE</small><b>${av.toFixed(1)}<em> kg</em></b></div><div class="wthr">Latest ${last} kg<br><span>${chg>0?'+':chg<0?'−':''}${Math.abs(chg).toFixed(1)} kg since ${new Date(ws[0].d+'T12:00').toLocaleDateString(undefined,{day:'numeric',month:'short'})}</span></div></div>${prog!==null?`<div class="wtbar"><i></i></div><div class="wtends"><span>Start ${first}</span><span>Goal ${goal}${left>=0.1?` · ${left.toFixed(1)} kg to go`:' · reached'}</span></div>`:''}`; st.insertAdjacentHTML('beforeend',wciLast(ps));
    const bi=st.querySelector('.wtbar i'); if(bi) bi.style.width=Math.round(prog*100)+'%'; }
  else { st.className='kpis3'; st.innerHTML=`<div class="kpi"><div class="k">Start</div><div class="v">${start}</div><div class="t">kg at setup</div></div><div class="kpi"><div class="k">Goal</div><div class="v">${P().goal}</div><div class="t">goal</div></div><div class="kpi"><div class="k">Pace</div><div class="v">0.5</div><div class="t">kg per week</div></div>`; }
}

// ================= ACTIONS =================
function action(a,mi,ii){
  if(isFuture()) return;
  if(!canWriteWho(S.who)){ toast('View only: '+P().name+'\'s log'); return; }
  if(mi>=0) openSet().add(mi);
  const plan=dayPlan();
  if(a==='sugg'){ const sg=(template(S.day)[mi]||{}).items||[]; const x=sg[ii]; if(x){ plan[mi].items.push({id:x.id,q:x.q}); save(); render(); } return; }
  if(a==='suggall'){ const sg=(template(S.day)[mi]||{}).items||[]; plan[mi].items.push(...sg.map(x=>({id:x.id,q:x.q}))); save(); render(); return; }
  if(a==='savetpl'){ const m=plan[mi]; if(!m.items.length) return; const ps=PS(); const name=prompt('Name this set of foods',`My usual ${m.name.replace(/ \(.*\)/,'').toLowerCase()}`); if(!name) return; ps.templates.push({id:'t'+Date.now().toString(36),name:name.trim().slice(0,60),meal:m.name.replace(/ \(.*\)/,''),items:m.items.map(x=>({id:x.id,q:x.q}))}); save(); render(); return; }
  if(a==='usual'){ const m=plan[mi]; const tp=PS().templates.filter(t=>t.meal.toLowerCase()===m.name.replace(/ \(.*\)/,'').toLowerCase()); if(tp.length===1){ m.items=tp[0].items.map(x=>({id:x.id,q:x.q})); save(); render(); } else openSheet(mi,null); return; }
  const it=F[plan[mi]?.items[ii]?.id]; const b=it?baseOf(it):null; const stepQ = b ? b.step/b.n : 0.5;
  if(a==='inc'){ plan[mi].items[ii].q=+Math.min(5,plan[mi].items[ii].q+stepQ).toFixed(3); }
  else if(a==='dec'){ plan[mi].items[ii].q=+Math.max(stepQ,plan[mi].items[ii].q-stepQ).toFixed(3); }
  else if(a==='del'){ plan[mi].items.splice(ii,1); }
  else if(a==='swap'){ openSheet(mi,ii); return; }
  else if(a==='add'){ openSheet(mi,null); return; }
  if(a==='yday'){ const y=lastMeal(mi); if(y){ plan[mi].items=y.items.map(x=>({id:x.id,q:x.q})); save(); render(); } return; }
  if(a==='type'){ openSheet(mi,null); sheet.cat='type'; NL.rows=[]; NL.text=''; renderSheet(); return; }
  if(a==='copyto'){ const others=memberIds().filter(k=>k!==S.who&&canWriteWho(k)); if(!others.length) return; const who=others.length===1?others[0]:(()=>{ const pick=prompt('Copy to whom? '+others.map((k,i)=>(i+1)+' = '+PEOPLE[k].name).join(', ')); const n=parseInt(pick,10); return others[n-1]; })(); if(!who) return; copyMealTo(mi,who); toast(`Copied ${plan[mi].name} to ${PEOPLE[who].name}`); return; }
  save(); render();
}
let sheet={mi:0,ii:null,cat:null};
function openSheet(mi,ii){
  if(isFuture()) return;
  const plan=dayPlan(); sheet={mi,ii,cat:null};
  if(ii!==null){ const cur=F[plan[mi].items[ii].id]; sheet.cat=cur.cat; document.getElementById('shTitle').textContent='Swap in '+plan[mi].name; document.getElementById('shSub').textContent='Current: '+cur.n+' ('+cur.p+' g protein). Sorted by closest protein.'; }
  else { sheet.cat='all';
    document.getElementById('shTitle').textContent='Add to '+plan[mi].name; document.getElementById('shSub').textContent='Search any food (rice, carrot fry, curd, mushroom curry...) or pick a group. Set the exact grams, ml or pieces after adding.'; }
  cRows=[]; sheet.cname=''; document.getElementById('search').value=''; renderSheet(); document.getElementById('ov').classList.add('show'); if(ii===null) setTimeout(()=>document.getElementById('search').focus(),50);
}
// v17: one food search for the picker and for typed logging. Scores name and alias word matches; favourites, recommended and shorter names rank first.
function foodSearch(q,typed){ const words=q.toLowerCase().split(/\s+/).filter(Boolean).map(w=>w.length>3&&/s$/.test(w)&&!/ss$/.test(w)?w.replace(/s$/,''):w); if(!words.length) return []; const esc=w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); const favs=new Set((PS().favs||[]));
  return Object.values(F).filter(x=>x.cat!=='gym'&&!x.hidden).map(x=>{ const name=x.n.toLowerCase(), al=(ALIAS[x.id]||'').toLowerCase(); let sc=0; words.forEach((w,wi)=>{ if(sc<0) return; const ww=/^\d/.test(w)?new RegExp('(^|[^0-9a-z/.])'+esc(w)+'([^0-9a-z/.]|$)'):new RegExp('(^|[^a-z])'+esc(w)+'([^a-z]|$)'); if(ww.test(name)){ sc+=8; if(wi===0&&name.startsWith(w)) sc+=3; } else if(name.split(/[\s,/()+·-]+/).some(t=>t.startsWith(w))) sc+=5; else if(ww.test(al)) sc+=4; else if(al.split(/\s+/).some(t=>t.startsWith(w))) sc+=3; else if((name+' '+al).includes(w)) sc+=1; else sc=-1; }); if(sc<0) return null; if(favs.has(x.id)) sc+=3; if(x.custom) sc+=1;
    if(typed){ if(/\+/.test(name)) sc-=2; if(/^(\d+\s*)?[a-z /()-]+$/.test(name)&&name.split(/\s+/).length<=4) sc+=1; }   // typed: plain single foods beat combos unless the words say otherwise
    return {x,sc}; }).filter(Boolean).sort((a,b)=>b.sc-a.sc||(typed?0:(REC.has(b.x.id)?1:0)-(REC.has(a.x.id)?1:0))||a.x.n.length-b.x.n.length).map(o=>o.x); }
function renderSheet(){
  const plan=dayPlan(); const cur = sheet.ii!==null ? F[plan[sheet.mi].items[sheet.ii].id] : null;
  const cats=document.getElementById('cats'); cats.innerHTML='';
  Object.keys(CATS).filter(c=>(c!=='gym'||sheet.cat==='gym')&&(c!=='mine'||PS().customs.length)&&(c!=='type'||sheet.ii===null)).forEach(c=>{ const b=document.createElement('button'); b.className='btn'+(c===sheet.cat?' on':''); b.textContent=CATS[c]; b.onclick=()=>{sheet.cat=c;renderSheet();}; cats.appendChild(b); });
  const q=document.getElementById('search').value.trim().toLowerCase();
  document.getElementById('search').style.display = (sheet.cat==='custom'||sheet.cat==='type') ? 'none' : 'block';
  if(sheet.cat==='custom'){ renderCustomForm(); return; }
  if(sheet.cat==='type'){ nlRender(); if(!NL.text) setTimeout(()=>{ const ta=document.getElementById('nlIn'); if(ta) ta.focus(); },60); return; }
  let list = q ? foodSearch(q) : (sheet.cat==='all' ? Object.values(F).filter(x=>x.cat!=='gym'&&!x.hidden&&cuOk(x)) : sheet.cat==='mine' ? PS().customs.slice().reverse() : RAW[sheet.cat].map(r=>F[r[0]]).filter(x=>!x.hidden&&cuOk(x)));
  const hiddenN=list.filter(it=>!allowed(it)).length; if(!sheet.showAll) list=list.filter(it=>allowed(it));   // v15.7 fix: filter(allowed) passed the array index as the day
  if(cur) list.sort((a,b)=>Math.abs(a.p-cur.p)-Math.abs(b.p-cur.p));
  if(!q) list.sort((a,b)=>(REC.has(b.id)?1:0)-(REC.has(a.id)?1:0));
  const o=document.getElementById('opts'); o.innerHTML='';
  if(!list.length) o.innerHTML='<div class="note">Nothing in this group fits today (veg day). Try Protein or Snacks.</div>';
  if(hiddenN&&!q){ const t=document.createElement('button'); t.type='button'; t.className='btn q hiddenbtn'; t.textContent=sheet.showAll?`Hide the ${hiddenN} non-veg / egg items again`:`${hiddenN} non-veg / egg items hidden on this veg day · show anyway`; t.onclick=()=>{ sheet.showAll=!sheet.showAll; renderSheet(); }; o.appendChild(t); }
  const recentIds=(()=>{ const ps=PS(); const m=new Map(); const cutoff=new Date(); cutoff.setDate(cutoff.getDate()-14); Object.keys(ps.days).sort().reverse().forEach(k=>{ if(!/^\d{4}/.test(k)||new Date(k.slice(0,10)+'T12:00')<cutoff) return; ps.days[k].forEach(mm=>mm.items.forEach(x=>{ if(!m.has(x.id)) m.set(x.id,1); })); }); return m; })();
  const hd=(t)=>{ const h=document.createElement('div'); h.className='chd'; h.textContent=t; o.appendChild(h); };
  if(!q&&!cur&&sheet.cat==='all'){ const qa=document.createElement('button'); qa.type='button'; qa.className='btn q quickbtn'; qa.textContent='Quick add: just calories and protein'; qa.onclick=()=>{ sheet.cat='custom'; renderSheet(); setTimeout(()=>{ const mk=document.getElementById('mk'); if(mk) mk.focus(); },50); }; o.appendChild(qa); }
  const favSet=new Set(favIds());
  if(!q&&!cur&&sheet.cat==='all'){ const mn=plan[sheet.mi].name.replace(/ \(.*\)/,'').toLowerCase(); const tps=PS().templates.filter(t=>t.meal.toLowerCase()===mn); if(tps.length){ hd('My usual'); tps.forEach(t=>{ const tt=tot(t.items); const d=document.createElement('div'); d.className='opt tpl'; d.innerHTML=`<div><div class="n">☆ ${t.name}</div><div class="m">${t.items.map(x=>F[x.id]?F[x.id].n+(x.q!==1?' ×'+x.q:''):'').filter(Boolean).join(', ')} · ${tt.k} kcal · ${tt.p} g protein</div></div><button class="btn x tdel" aria-label="Delete template">×</button>`; d.onclick=()=>{ plan[sheet.mi].items.push(...t.items.map(x=>({id:x.id,q:x.q}))); save(); closeSheet(); render(); }; d.querySelector('.tdel').onclick=(e)=>{ e.stopPropagation(); if(!confirm(`Delete "${t.name}"?`)) return; const ps=PS(); ps.templates=ps.templates.filter(x=>x.id!==t.id); save(); renderSheet(); }; o.appendChild(d); }); } }
  const mealName=plan[sheet.mi].name.toLowerCase(); const fitCats = /breakfast/.test(mealName)?['bf','prot','fruit','side']:/waking/.test(mealName)?['drink','fruit']:/mid-morning|pre-gym|evening|snack/.test(mealName)?['snack','fruit','prot','drink']:['prot','carb','veg','side'];
  const recFor=(it)=>REC.has(it.id)&&fitCats.includes(it.cat);
  const sugg=(!q&&!cur&&sheet.cat==='all')?suggestFor(sheet.mi):new Set();
  let lastGrp=null; const grpOf=(it)=>!q&&!cur&&sheet.cat==='all' ? (favSet.has(it.id)?'Favourites':sugg.has(it.id)?'Suggested now · fills today\'s gap':recFor(it)?'Recommended for '+plan[sheet.mi].name.replace(/ \(.*\)/,'').toLowerCase():recentIds.has(it.id)?'Eaten recently':'All foods') : null;
  if(!q&&!cur&&sheet.cat==='all') list.sort((a,b)=>{ const ga=favSet.has(a.id)?-1:sugg.has(a.id)?0:recFor(a)?1:recentIds.has(a.id)?2:3, gb=favSet.has(b.id)?-1:sugg.has(b.id)?0:recFor(b)?1:recentIds.has(b.id)?2:3; return ga-gb; });
  list.forEach(it=>{ const g=grpOf(it); if(g&&g!==lastGrp){ hd(g); lastGrp=g; } const d=document.createElement('div'); d.className='opt'+(cur&&it.id===cur.id?' cur':'');
    const diff=cur?it.p-cur.p:null; const lbl=cur?(it.id===cur.id?'current':(diff>=0?'+':'')+diff+' g protein'):(it.custom?'my food':it.t==='v'?'veg':it.t==='e'||it.t==='te'?'egg':it.t==='n'||it.t==='tn'?'non-veg':'treat');
    const b00=baseOf(it); const combo=/\+/.test(it.g||'');
    const chip=(qq,lab)=>`<button type="button" data-q="${qq}" class="${qq===1?'on':''}">${lab}</button>`;
    const frac=(n)=>n===0.5?'½':n===1.5?'1½':n===0.25?'¼':String(+n.toFixed(2));
    let chips='';
    if(!cur&&it.cat!=='gym'&&it.cat!=='drink'&&b00&&b00.n>0&&!combo){
      if(b00.unit==='pcs'){ chips=[0.5,1,1.5,2].map(qq=>{ const c=b00.n*qq; return chip(qq,frac(c)+(b00.gper?' · '+Math.round(b00.gper*c)+' g':'')); }).join(''); }
      else if(b00.unit==='g'||b00.unit==='ml'){ const u=b00.unit; { chips=[0.5,1,1.5,2].map(qq=>chip(qq,Math.round(b00.n*qq)+' '+u)).join(''); } }
      else { chips=[0.5,1,1.5,2].map(qq=>{ const c=b00.n*qq; return chip(qq,frac(c)+' '+b00.unit+(c>1&&!/tbsp|tsp/.test(b00.unit)?'s':'')); }).join(''); }
    }
    const pre=chips?`<div class="pre">${chips}</div>`:'';
    const partsBtn=(!cur&&BUNDLES[it.id])?`<button type="button" class="btn q partsbtn">as parts</button>`:'';
    d.innerHTML=`<div class="optmain"><div><div class="n">${REC.has(it.id)?'<span data-s="s16">★</span> ':''}${it.n}${it.g?' · '+it.g:''}</div><div class="m">${it.k} kcal · ${it.p} g protein · ${it.c} c · ${it.f} f${costTxt(it.id)?' · <span data-s="s16">'+costTxt(it.id)+'</span>':''}</div></div><span class="optr"><button type="button" class="favbtn${favSet.has(it.id)?' on':''}" aria-label="${favSet.has(it.id)?'Remove from favourites':'Add to favourites'}">${favSet.has(it.id)?'♥':'♡'}</button><span class="pill ${pill(it.t)}">${lbl}</span></span></div>${pre}${partsBtn}`;
    const addWith=(qq)=>{ if(sheet.ii!==null) plan[sheet.mi].items[sheet.ii]={id:it.id,q:qq}; else plan[sheet.mi].items.push({id:it.id,q:qq}); save(); closeSheet(); render(); };
    d.onclick=()=>addWith(1);
    d.querySelector('.favbtn').onclick=(e)=>{ e.stopPropagation(); toggleFav(it.id); renderSheet(); };
    const pb=d.querySelector('.partsbtn'); if(pb) pb.onclick=(e)=>{ e.stopPropagation(); logParts(sheet.mi,it.id,1); save(); closeSheet(); render(); toast('Logged '+it.n.split(':')[0]+' as '+BUNDLES[it.id].length+' parts'); };
    d.querySelectorAll('.pre button').forEach(b=>b.onclick=(e)=>{ e.stopPropagation(); addWith(+b.dataset.q); });
    o.appendChild(d); });
}
let cRows=[];
function ingByName(n){ n=(n||'').trim().toLowerCase(); let i=ING.findIndex(x=>x[0].toLowerCase()===n); if(i<0) i=ING.findIndex(x=>x[0].toLowerCase().startsWith(n)); if(i<0&&n.length>=3) i=ING.findIndex(x=>x[0].toLowerCase().includes(n)); return i; }
function rowMac(r){ const x=ING[r.ing]; if(!x) return {k:0,p:0,c:0,f:0,g:0}; const g = r.unit==='pcs' ? r.amt*(x[5]||100) : r.amt; return {k:x[1]*g/100,p:x[2]*g/100,c:x[3]*g/100,f:x[4]*g/100,g}; }
function renderCustomForm(){
  const o=document.getElementById('opts'); if(!cRows.length) cRows=[{ing:-1,amt:100,unit:'g',txt:''}];
  o.innerHTML=`<div class="note" data-s="s17">Log exactly what you ate. Type to search an ingredient, enter grams, ml or pieces. Saved under "My foods" to reuse.</div>
    <input class="search" id="cname" type="search" name="dish-title" autocomplete="off" autocorrect="off" enterkeyhint="done" placeholder="Name it, e.g. Granola with 6% milk and blueberries" value="${(sheet.cname||'').replace(/"/g,'&quot;')}">
        <div id="crows"></div>
    <button class="btn add" id="caddrow">+ Add ingredient</button>
    <div class="ctot" id="ctot"></div>
    <details data-s="s18"><summary class="note" data-s="s19">Or type the macros yourself (from a label)</summary><div class="crow4"><input type="number" inputmode="decimal" id="mk" placeholder="kcal"><input type="number" inputmode="decimal" id="mp" placeholder="protein g"><input type="number" inputmode="decimal" id="mc" placeholder="carbs g"><input type="number" inputmode="decimal" id="mf" placeholder="fat g"></div></details>
    <div class="row2"><button class="btn pri" id="csave">Save and add to ${dayPlan()[sheet.mi].name.replace(/ \(.*\)/,'')}</button></div>`;
  const rows=document.getElementById('crows');
  cRows.forEach((r,i)=>rows.appendChild(buildRow(r,i)));
  updTot();
  document.getElementById('cname').oninput=e=>{ sheet.cname=e.target.value; };
  document.getElementById('caddrow').onclick=()=>{ const r={ing:-1,amt:100,unit:'g',txt:''}; cRows.push(r); const el=buildRow(r,cRows.length-1); rows.appendChild(el); el.querySelector('.cing').focus(); updTot(); };
  document.getElementById('csave').onclick=saveCustom;
}
function ingSearch(q){ q=(q||'').trim().toLowerCase(); if(!q) return ING.map((x,i)=>i).slice(0,12); const words=q.split(/\s+/);
  const score=(x)=>{ const n=x[0].toLowerCase(), al=(x[6]||'').toLowerCase(); let sc=0; for(const w of words){ if(n.startsWith(w)) sc+=5; else if(n.split(/[\s,/()]+/).some(t=>t.startsWith(w))) sc+=4; else if(n.includes(w)) sc+=2; else if(al.split(/\s+/).some(t=>t.startsWith(w))) sc+=3; else return -1; } return sc; };
  return ING.map((x,i)=>({i,s:score(x)})).filter(o=>o.s>0).sort((a,b)=>b.s-a.s).slice(0,12).map(o=>o.i); }
function recentIng(){ const ps=PS(); const seen=new Map(); (ps.customs||[]).slice().reverse().forEach(c=>{ (c.g||'').split(' + ').forEach(part=>{ const n=part.replace(/^[\d.]+ (g|pcs) /,'').trim(); const i=ING.findIndex(x=>x[0].replace(/ \(.*\)/,'')===n); if(i>=0&&!seen.has(i)) seen.set(i,1); }); }); return [...seen.keys()].slice(0,8); }
function buildRow(r,i){
  const d=document.createElement('div'); d.className='crow';
  const chosen=r.ing>=0;
  d.innerHTML=`<div class="cingwrap">
      <div class="cfield${chosen?' hid':''}"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input class="cing" type="search" name="food-search" placeholder="Search ingredient or dish (milk, potato fry, curry…)" value="${(r.txt||'').replace(/"/g,'&quot;')}" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" aria-label="Ingredient or dish"></div>
      <div class="cres" hidden></div>
      <div class="cpicked${chosen?'':' hid'}"><span class="ico veg tile">${ICON.veg}</span><div><b class="cpn"></b><small class="cps"></small></div><button type="button" class="btn q cchg">Change</button></div>
    </div>
    <div class="camtrow"><input type="number" inputmode="decimal" class="camt" value="${r.amt}" min="0" step="1" aria-label="Amount"><div class="useg"><button type="button" data-u="g" class="${r.unit==='g'?'on':''}">g / ml</button><button type="button" data-u="pcs" class="${r.unit==='pcs'?'on':''}">pcs</button></div><button class="btn x crm" type="button" aria-label="Remove ingredient">×</button></div>
    <div class="cmac"></div>`;
  const ing=d.querySelector('.cing'), res=d.querySelector('.cres'), amt=d.querySelector('.camt'), mac=d.querySelector('.cmac'), field=d.querySelector('.cfield'), picked=d.querySelector('.cpicked'), pcsBtn=d.querySelector('[data-u=pcs]');
  const upd=()=>{ const x=ING[r.ing]; pcsBtn.disabled=!(x&&x[5]); if(!x){ mac.textContent='Pick an ingredient from the list'; mac.style.color='var(--orange)'; updTot(); return; } if(!x[5]&&r.unit==='pcs'){ r.unit='g'; } d.querySelectorAll('.useg button').forEach(b=>b.classList.toggle('on',b.dataset.u===r.unit)); const m=rowMac(r); mac.style.color=''; mac.textContent=`${Math.round(m.k)} kcal · ${m.p.toFixed(1)} g protein · ${m.c.toFixed(0)} g carbs · ${m.f.toFixed(0)} g fat${r.unit==='pcs'?' · '+r.amt+' × '+x[5]+' g = '+Math.round(m.g)+' g':''}`; updTot(); };
  const showPicked=()=>{ const x=ING[r.ing]; d.querySelector('.cpn').textContent=x[0]; d.querySelector('.cps').textContent=`${x[1]} kcal · ${x[2]} g protein per 100 g${x[5]?' · '+x[5]+' g each':''}`; field.classList.add('hid'); picked.classList.remove('hid'); res.hidden=true; };
  const showRes=()=>{ const q=ing.value.trim(); const ids=q?ingSearch(q):recentIng().concat(ingSearch('')).filter((v,i,a)=>a.indexOf(v)===i).slice(0,10);
    res.hidden=false; if(!ids.length){ res.innerHTML='<div class="cnone">No match. Try one word (mushroom, bhendi, curd) or the Telugu name, or type the macros below.</div>'; return; }
    res.innerHTML=(q?'':'<div class="chd">Recent and common</div>')+ids.map(k=>`<button type="button" class="copt" data-k="${k}"><span>${ING[k][0]}</span><small>${ING[k][1]} kcal · ${ING[k][2]} g protein per 100 g${ING[k][5]?' · '+ING[k][5]+' g each':''}</small></button>`).join('');
    res.querySelectorAll('.copt').forEach(el=>el.onclick=()=>{ r.ing=+el.dataset.k; r.txt=ING[r.ing][0]; ing.value=r.txt; const x=ING[r.ing]; if(x[5]&&/egg|slice|roti|phulka|idli|dosa|piece|square|bar|stick|banana|apple|pear|clementine|orange|puri|falafel|date|fig|scoop|tsp|tbsp|chapati|vada|cutlet|samosa|ladoo|chikki|biscuit|cookie/i.test(x[0])){ r.unit='pcs'; r.amt=1; amt.value=1; } showPicked(); upd(); setTimeout(()=>{ amt.focus(); amt.select(); },50); }); };
  ing.onfocus=()=>{ showRes(); setTimeout(()=>{ try{ d.scrollIntoView({block:'start',behavior:'smooth'}); }catch(e){} },250); };
  ing.oninput=()=>{ r.txt=ing.value; r.ing=-1; showRes(); upd(); };
  d.querySelector('.cchg').onclick=()=>{ picked.classList.add('hid'); field.classList.remove('hid'); r.ing=-1; ing.value=''; ing.focus(); upd(); };
  amt.oninput=()=>{ r.amt=+amt.value||0; upd(); };
  d.querySelectorAll('.useg button').forEach(b=>b.onclick=()=>{ if(b.disabled) return; r.unit=b.dataset.u; upd(); });
  d.querySelector('.crm').onclick=()=>{ const idx=cRows.indexOf(r); if(idx>=0) cRows.splice(idx,1); d.remove(); updTot(); };
  if(chosen) showPicked(); upd(); return d;
}
function updTot(){ const t={k:0,p:0,c:0,f:0}; cRows.forEach(r=>{ const m=rowMac(r); t.k+=m.k;t.p+=m.p;t.c+=m.c;t.f+=m.f; }); const el=document.getElementById('ctot'); if(el) el.innerHTML=`Total: <b>${Math.round(t.k)} kcal · ${Math.round(t.p)} g protein</b> · ${Math.round(t.c)} g carbs · ${Math.round(t.f)} g fat`; return t; }
function saveCustom(){
  const tot=updTot(); const valid=cRows.filter(r=>r.ing>=0); const mk=+document.getElementById('mk').value;
  if(!valid.length&&!mk){ document.getElementById('ctot').innerHTML='<span data-s="s9">Add at least one ingredient from the list, or type the macros.</span>'; return; }
  let k=tot.k,p=tot.p,c=tot.c,f=tot.f; if(mk){ k=mk; p=+document.getElementById('mp').value||0; c=+document.getElementById('mc').value||0; f=+document.getElementById('mf').value||0; }
  const parts=valid.map(r=>{ const x=ING[r.ing]; return (r.unit==='pcs'?r.amt+' pcs ':r.amt+' g ')+x[0].replace(/ \(.*\)/,''); }).join(' + ');
  const name=(sheet.cname||'').trim()||parts||'Custom food';
  const names=valid.map(r=>ING[r.ing][0]); const t = names.some(n=>/chicken|mutton/i.test(n))?'n':names.some(n=>/egg/i.test(n))?'e':'v';
  const item={id:'x_'+Date.now().toString(36),n:name,g:mk&&!parts?'as entered':parts,k:Math.round(k),p:Math.round(p),c:Math.round(c),f:Math.round(f),t,cat:'mine',custom:true};
  PS().customs.push(item); F[item.id]=item; const plan=dayPlan(); if(sheet.ii!==null) plan[sheet.mi].items[sheet.ii]={id:item.id,q:1}; else plan[sheet.mi].items.push({id:item.id,q:1}); cRows=[]; sheet.cname=''; save(); closeSheet(); render();
}
function closeSheet(){ document.getElementById('ov').classList.remove('show'); }

// ================= v17: TYPED LOGGING ("3 eggs, 2 rotis, dal") =================
// Everything here runs on the phone against the person's own food list. Nothing is sent anywhere.
const NL_SYN=[[/\bchapat(?:h)?is?\b|\bphulkas?\b|\bchappathis?\b/g,'roti'],[/\bdahi\b|\byog(?:h)?urt\b|\bperugu\b|\bthayir\b/g,'curd'],[/\bannam\b|\bchawal\b|\bsadam\b/g,'rice'],[/\bpappu\b|\bdaal\b|\bdhal\b/g,'dal'],[/\bguddu\b|\bandaa?\b|\bgudlu\b|\bmutta\b/g,'egg'],[/\bmeal ?maker\b|\bsoya chunk\b/g,'soya chunks'],[/\bkichidi\b|\bkhichadi\b|\bkitchari\b|\bkichdi\b/g,'khichdi'],[/\bpaalu\b|\bdoodh\b|\bpaal\b/g,'milk'],[/\bchai\b|\btee\b/g,'tea'],[/\bkodi\b|\bmurgh\b|\bchiken\b|\bchicke\b/g,'chicken'],[/\bomlet(?:te)?\b|\bomellete\b|\bomelet\b/g,'omelette'],[/\bpeanut butter\b|\bpb\b/g,'peanut butter'],[/\bprotein shake\b|\bprotein powder\b|\bwhey shake\b|\bwhey protein\b/g,'whey'],[/\bveggies?\b|\bvegetables?\b|\bkura\b|\bkoora\b|\bsabji\b|\bsabzi\b/g,'veg'],[/\bbf\b/g,'breakfast'],[/\bcurd rice\b|\bperugannam\b|\bthayir sadam\b/g,'curd rice'],[/\bpesaratt?u\b|\bpesarat\b/g,'pesarattu'],[/\bsambhar\b|\bsaambar\b/g,'sambar'],[/\bcharu\b/g,'rasam'],[/\bbadam\b/g,'almonds'],[/\bkhajoor\b|\bkhajur\b/g,'dates'],[/\bnimbu\b/g,'lemon'],[/\baloo\b|\bbangaladumpa\b/g,'potato'],[/\bgobi\b/g,'cauliflower'],[/\bbhindi\b|\bbendakaya\b/g,'okra'],[/\bpalak\b|\bpalakura\b/g,'spinach'],[/\bchana\b|\bchole\b|\bsenagalu\b/g,'chickpeas'],[/\brajma\b/g,'kidney beans'],[/\bpaneer\b/g,'paneer'],[/\bsenagapindi\b/g,'besan'],[/\bair ?-?fr(?:ied|yed|y|ier)\b|\bairfryer\b/g,'air fried'],[/\bgreek yog\w*\b/g,'greek yogurt'],[/\bboiled eggs?\b|\beggs? boiled\b/g,'boiled egg'],[/\bbrown bread\b/g,'bread']];
const NL_NUM={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,half:0.5,quarter:0.25,'½':0.5,'¼':0.25,'¾':0.75,'1½':1.5,'1/2':0.5,'1/4':0.25,'3/4':0.75,'1 1/2':1.5,'2 1/2':2.5,couple:2,few:3};
const NL_UNIT={g:'g',gm:'g',gms:'g',gram:'g',grams:'g',ml:'ml',cup:'cup',cups:'cup',bowl:'bowl',bowls:'bowl',katori:'bowl',katoris:'bowl',plate:'plate',plates:'plate',scoop:'scoop',scoops:'scoop',tbsp:'tbsp',tablespoon:'tbsp',tablespoons:'tbsp',tsp:'tsp',teaspoon:'tsp',teaspoons:'tsp',glass:'glass',glasses:'glass',slice:'pcs',slices:'pcs',piece:'pcs',pieces:'pcs',pcs:'pcs',pc:'pcs',handful:'handful',handfuls:'handful',serving:'serve',servings:'serve',portion:'serve',portions:'serve',small:'small',large:'large',big:'large'};
const NL_GRAMS={cup:150,bowl:100,plate:200,glass:250,scoop:30,tbsp:15,tsp:5,handful:30};
function nlNorm(t){ t=' '+t.toLowerCase().replace(/[“”"']/g,'').replace(/\s+/g,' ')+' '; t=t.replace(/\ba couple of\b/g,'2').replace(/\ba couple\b/g,'2').replace(/\ba few\b/g,'3').replace(/\ba dozen\b/g,'12').replace(/\ba half\b/g,'half'); NL_SYN.forEach(([rx,to])=>{ t=t.replace(rx,to); }); return t.trim(); }
function nlSplit(text){ return nlNorm(text).split(/\s*(?:,|\n|;|\+|\bthen\b|\band\b|\balso\b|\bplus\b)\s*/).map(x=>x.trim()).filter(x=>x&&!/^(i had|had|ate|i ate|for|at|with)$/.test(x)); }
// "2 rotis", "half plate rice", "100 g chicken", "dal 1 katori", "roti x2", "eggs 3"
function nlPhrase(ph){ ph=ph.replace(/^(?:i had|i ate|had|ate|some|a bit of|a little|for (?:breakfast|lunch|dinner|snack)\s*:?)\s+/,'').trim();
  let n=null, unit=null, size=null; const numRx='(\\d+(?:[.,]\\d+)?(?:\\s+\\d\\/\\d)?|\\d\\/\\d|½|¼|¾|1½|(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|half|quarter|couple|few)(?![a-z]))';
  const unitRx='(g|gm|gms|grams?|ml|cups?|bowls?|katoris?|plates?|scoops?|tbsp|tablespoons?|tsp|teaspoons?|glass(?:es)?|slices?|pieces?|pcs|pc|handfuls?|servings?|portions?)';
  const takeNum=(w)=>{ if(NL_NUM[w]!=null) return NL_NUM[w]; const m=w.match(/^(\d+)\s+(\d)\/(\d)$/); if(m) return +m[1]+(+m[2]/+m[3]); const f=w.match(/^(\d)\/(\d)$/); if(f) return +f[1]/+f[2]; return +w.replace(',','.'); };
  let m=ph.match(new RegExp('^'+numRx+'\\s*(?:x\\s*)?(?:'+unitRx+'\\b\\s*(?:of\\s+)?)?(.+)$'));
  if(m){ n=takeNum(m[1]); unit=m[2]?NL_UNIT[m[2].toLowerCase()]||null:null; ph=m[3]; }
  else { m=ph.match(new RegExp('^(.+?)\\s+(?:x\\s*)?'+numRx+'\\s*(?:'+unitRx+')?$')); if(m){ n=takeNum(m[2]); unit=m[3]?NL_UNIT[m[3].toLowerCase()]||null:null; ph=m[1]; } else { m=ph.match(/^(.+?)\s+x\s*(\d+(?:\.\d+)?)$/); if(m){ n=+m[2]; ph=m[1]; } } }
  const sm=ph.match(/^(small|large)\s+(.+)$/)||ph.match(/^(.+?)\s+(small|large)$/); if(sm){ size=NL_UNIT[/^(small|large)$/.test(sm[1])?sm[1]:sm[2]]; ph=/^(small|large)$/.test(sm[1])?sm[2]:sm[1]; }
  ph=ph.replace(/^(?:of|the)\s+/,'').replace(/^of\s+/,'').replace(/\s+(?:pcs|pieces?|nos?)$/,'').trim();
  return {text:ph, n, unit, size}; }
// turn a typed amount into the item's multiplier q (1 = the listed portion)
function nlQty(it, pr){ const b=baseOf(it); let n=pr.n, unit=pr.unit; let note='';
  if(n==null&&!unit){ return {q:pr.size==='small'?0.75:pr.size==='large'?1.5:1, note:''}; }
  if(n==null) n=1;
  if(!b) return {q:Math.max(0.25,Math.min(5,n)), note:unit?'listed portion ×'+n:''};
  const head=(it.g||'').match(/^(\d+(?:\.\d+)?)\s*[a-z]/i); if((unit==null||unit==='pcs')&&head&&b.unit!=='pcs'&&!/^\d+(?:\.\d+)?\s*(g|ml)\b/i.test(it.g)) return {q:n/+head[1], note:''};   // "2 idli + 150 g sambar": the count leads
  const gramsOf=(grams)=>{ if(b.unit==='g'||b.unit==='ml') return grams/b.n; if(b.gper) return grams/(b.n*b.gper); return null; };
  if(unit==='g'||unit==='ml'){ const q=gramsOf(n); if(q!=null) return {q, note:''}; return {q:1, note:'no gram weight listed; logged as 1 portion'}; }
  if(unit==='serve') return {q:n, note:''};
  if(unit==='pcs'||unit==null){ if(b.unit==='pcs') return {q:n/b.n, note:''}; return {q:n, note:unit==='pcs'?'counted as portions':''}; }
  if(b.unit===unit) return {q:n/b.n, note:''};
  if(NL_GRAMS[unit]){ const q=gramsOf(n*NL_GRAMS[unit]); if(q!=null) return {q, note:`${unit} taken as ${NL_GRAMS[unit]} ${b.unit==='ml'?'ml':'g'}`}; }
  return {q:n, note:'counted as portions'}; }
function nlTemplates(text){ const ps=PS(); const t=text.replace(/^(?:my\s+)?(?:usual|regular|normal)\s+/,'').trim(); return (ps.templates||[]).filter(x=>x.name.toLowerCase()===text||x.meal.toLowerCase()===t||x.name.toLowerCase().includes(text)); }
const NL_PLAIN={egg:'pc_egg1',eggs:'pc_egg1',rice:'c_rice150',dal:'s_pappu',chicken:'p_chk150',whey:'p_whey',coffee:'d_coffee',milk:'d_milk',curd:'s_curd100',roti:'c_roti1',idli:'c_idli2',banana:'f_banana',apple:'f_apple',peanuts:'k_peanuts',almonds:'k_almonds',sambar:'s_sambar',rasam:'s_rasam',khichdi:'p_khichdi',paneer:'p_paneer100',fish:'p_fish150',oats:'b_oats',pizza:'eo_pizza_pep',wrap:'eo_wrap_grilled',waffle:'bf_waffle1',chocolate:'eo_milkchoc4',candy:'sw_candy_gummy',cake:'sw_cake',burger:'eo_mcdouble',fries:'eo_friesm',timbit:'eo_timbit',timbits:'eo_timbit',donut:'eo_bostoncream',shawarma:'eo_shawarma_home',cookie:'eo_cookie_lg',icecream:'eo_icecream',cucumber:'s_cucumber',appadam:'s_papad',papad:'s_papad',uggani:'c_uggani',muffin:'ca_bananamuffin',avocado:'v_avocado',orange:'f_orange',orange:'f_orange',clementine:'f_clementine',berries:'f_berries','egg sandwich':'eo_eggsandwich','white rice':'c_rice150','spinach tomato':'v_palaktomato','palak tomato':'v_palaktomato','air fried chicken':'p_chkbreastair','air fryer chicken':'p_chkbreastair','paneer tikka air fried':'p_ptikka','paneer tikka air fryer':'p_ptikka','air fried paneer':'p_paneerair','paneer air fried tikka':'p_paneerair','paneer air fried':'p_paneerair','paneer tikka air fried':'p_paneerair','paneer tikka air fryer':'p_paneerair','air fryer paneer':'p_ptikka','air fried sweet potato':'c_sweetpotair','air fryer sweet potato':'c_sweetpotair'};   // what a bare word means; typed "3 eggs" is three boiled eggs, not egg curry
function nlResolve(text){ const parts=nlSplit(text); const out=[];
  for(const ph of parts){ const pr=nlPhrase(ph); if(!pr.text) continue;
    const tp=/usual|regular|normal/.test(ph)?nlTemplates(pr.text):[]; if(tp.length){ out.push({ph, kind:'tpl', tpl:tp[0], items:tp[0].items.map(x=>({id:x.id,q:x.q}))}); continue; }
    let cands=foodSearch(pr.text,true); const plain=NL_PLAIN[pr.text]||NL_PLAIN[pr.text.replace(/s$/,'')]; if(plain&&F[plain]&&!F[plain].hidden){ cands=[F[plain]].concat(cands.filter(x=>x.id!==plain)); } if(!cands.length&&pr.text.includes(' ')){ const ws=pr.text.split(' '); cands=foodSearch(ws.slice(-2).join(' '),true)||[]; if(!cands.length) cands=foodSearch(ws[ws.length-1],true); }
    const ok=cands.filter(x=>allowed(x)&&cuOk(x)); const list=(ok.length?ok.concat(cands.filter(x=>!ok.includes(x))):cands).slice(0,6);
    if(!list.length){ out.push({ph, kind:'none', text:pr.text}); continue; }
    const it=list[0]; const {q,note}=nlQty(it,pr); out.push({ph, kind:'food', pr, cands:list, pick:0, q:+Math.max(0.1,Math.min(6,q)).toFixed(3), note}); }
  return out; }
const NL={rows:[], text:''};
function nlRender(){ const o=document.getElementById('opts'); const plan=dayPlan(); const mi=sheet.mi;
  const tgt=`<div class="nlwrap"><textarea id="nlIn" class="nlin" rows="2" placeholder="e.g. 3 eggs, 2 rotis, dal 1 katori, black coffee" autocapitalize="none" autocorrect="off" enterkeyhint="done">${esc(NL.text)}</textarea><div class="nlhint">Separate foods with commas. Amounts work before or after: "100 g chicken", "roti x2", "half plate rice". Say "my usual lunch" for a saved set.</div></div>`;
  const rows=NL.rows; const sum={k:0,p:0};
  const body=rows.map((r,i)=>{ if(r.kind==='none') return `<div class="opt nl none"><div><div class="n">“${esc(r.ph)}”</div><div class="m">No match. <button type="button" class="lnk" data-nl="search" data-i="${i}">search for it</button> or <button type="button" class="lnk" data-nl="quick" data-i="${i}">quick add</button></div></div></div>`;
    if(r.kind==='tpl'){ const tt=tot(r.items); sum.k+=tt.k; sum.p+=tt.p; return `<div class="opt nl"><div><div class="n">☆ ${esc(r.tpl.name)}</div><div class="m">${r.items.map(x=>F[x.id]?F[x.id].n+(x.q!==1?' ×'+x.q:''):'').filter(Boolean).join(', ')} · ${tt.k} kcal · ${tt.p} g protein</div></div><button type="button" class="btn x" data-nl="del" data-i="${i}" aria-label="Remove">×</button></div>`; }
    const it=r.cands[r.pick]; const k=Math.round(it.k*r.q), p=Math.round(it.p*r.q); sum.k+=k; sum.p+=p; const b=baseOf(it);
    return `<div class="opt nl"><div class="optmain"><div><div class="n">${esc(it.n)} <small class="nlph">from “${esc(r.ph)}”</small></div><div class="m">${fmtG(it,r.q)||'as listed'} · ${k} kcal · ${p} g protein${r.note?' · <i>'+esc(r.note)+'</i>':''}</div></div><span class="pill ${pill(it.t)}">${it.custom?'my food':it.t==='v'?'veg':it.t==='e'||it.t==='te'?'egg':it.t==='n'||it.t==='tn'?'non-veg':'treat'}</span></div>
      <div class="nlctl">${b?`<button type="button" class="btn q" data-nl="dec" data-i="${i}">−</button><span class="qty">${fmtG(it,r.q)||r.q+'x'}</span><button type="button" class="btn q" data-nl="inc" data-i="${i}">+</button>`:''}${r.cands.length>1?`<select class="nlsel" data-i="${i}" aria-label="Pick another match">${r.cands.map((c,ci)=>`<option value="${ci}"${ci===r.pick?' selected':''}>${esc(c.n)}${c.g?' · '+esc(c.g):''}</option>`).join('')}</select>`:''}${BUNDLES[it.id]?`<button type="button" class="btn q" data-nl="parts" data-i="${i}">as parts</button>`:''}<button type="button" class="btn x" data-nl="del" data-i="${i}" aria-label="Remove">×</button></div></div>`; }).join('');
  const n=rows.filter(r=>r.kind!=='none').length;
  o.innerHTML=tgt+(rows.length?`<div class="chd">What I understood</div>${body}`:'')+(n?`<div class="nlfoot"><span>${sum.k} kcal · ${sum.p} g protein</span><button type="button" class="btn primary" id="nlLog">Log ${n} ${n===1?'item':'items'} to ${esc(plan[mi].name)}</button></div>`:'');
  const ta=document.getElementById('nlIn'); let t=null; ta.oninput=()=>{ NL.text=ta.value; clearTimeout(t); t=setTimeout(()=>{ NL.rows=nlResolve(NL.text); const pos=ta.selectionStart; nlRender(); const ta2=document.getElementById('nlIn'); ta2.focus(); try{ ta2.setSelectionRange(pos,pos); }catch(e){} },350); };
  ta.onkeydown=(e)=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); clearTimeout(t); NL.rows=nlResolve(ta.value); NL.text=ta.value; nlRender(); } };
  o.querySelectorAll('[data-nl]').forEach(el=>el.onclick=(e)=>{ e.stopPropagation(); const i=+el.dataset.i, r=NL.rows[i]; const a=el.dataset.nl;
    if(a==='del'){ NL.rows.splice(i,1); nlRender(); return; }
    if(a==='search'){ sheet.cat='all'; document.getElementById('search').value=r.text; renderSheet(); return; }
    if(a==='quick'){ sheet.cat='custom'; sheet.cname=r.text; renderSheet(); setTimeout(()=>{ const mk=document.getElementById('mk'); if(mk) mk.focus(); },50); return; }
    if(a==='parts'){ const it=r.cands[r.pick]; const parts=BUNDLES[it.id].map(x=>({id:x.id,q:+(x.q*r.q).toFixed(3)})); NL.rows.splice(i,1,...parts.filter(x=>F[x.id]).map(x=>({ph:r.ph,kind:'food',cands:[F[x.id]],pick:0,q:x.q,note:'part of '+it.n.split(':')[0]}))); nlRender(); return; }
    const it=r.cands[r.pick]; const b=baseOf(it); const step=b?b.step/b.n:0.5; if(a==='inc') r.q=+Math.min(6,r.q+step).toFixed(3); if(a==='dec') r.q=+Math.max(step,r.q-step).toFixed(3); nlRender(); });
  o.querySelectorAll('.nlsel').forEach(sel=>sel.onchange=()=>{ const r=NL.rows[+sel.dataset.i]; r.pick=+sel.value; const {q,note}=nlQty(r.cands[r.pick],r.pr); r.q=+Math.max(0.1,Math.min(6,q)).toFixed(3); r.note=note; nlRender(); });
  const lg=document.getElementById('nlLog'); if(lg) lg.onclick=()=>{ const items=[]; NL.rows.forEach(r=>{ if(r.kind==='tpl') items.push(...r.items); else if(r.kind==='food') items.push({id:r.cands[r.pick].id,q:r.q}); }); if(!items.length) return; plan[mi].items.push(...items); NL.rows=[]; NL.text=''; save(); closeSheet(); render(); toast(`Logged ${items.length} ${items.length===1?'item':'items'} to ${plan[mi].name}`); };
}
// v17: bundles. A thali or combo logs as one line, or "as parts" so one part can be dropped or halved. Parts are approximate and add up to about the listed total.
const BUNDLES={ t_thaliveg:[{id:'c_rice150',q:1},{id:'p_dalveg',q:0.5},{id:'v_mixed',q:1},{id:'v_mixedfry',q:1},{id:'s_curd100',q:1},{id:'s_pickle',q:1},{id:'s_papad',q:1}],
  t_thalichk:[{id:'c_rice150',q:1},{id:'p_chk120',q:1},{id:'p_dalveg',q:0.5},{id:'v_mixed',q:1},{id:'s_curd100',q:1},{id:'s_pickle',q:1},{id:'s_papad',q:1}],
  b_pesarattuwhey:[{id:'b_pesarattu',q:1},{id:'p_whey',q:1}], t_idli4:[{id:'c_idli2',q:2},{id:'s_sambar',q:1}], b_idli2:[{id:'c_idli2',q:1},{id:'s_sambar',q:0.75}], k_wheymilk:[{id:'p_whey',q:1},{id:'d_milk200',q:1}] };
Object.keys(BUNDLES).forEach(k=>{ BUNDLES[k]=BUNDLES[k].filter(x=>F[x.id]); if(BUNDLES[k].length<2) delete BUNDLES[k]; });
function logParts(mi, bundleId, q){ const plan=dayPlan(); plan[mi].items.push(...BUNDLES[bundleId].map(x=>({id:x.id,q:+(x.q*q).toFixed(3)}))); }
// favourites
function favIds(){ const ps=PS(); if(!ps.favs) ps.favs=[]; return ps.favs; }
function toggleFav(id){ const f=favIds(); const i=f.indexOf(id); if(i>=0) f.splice(i,1); else f.unshift(id); if(f.length>40) f.length=40; save(); }
// same meal on the most recent earlier day that has it (up to 14 days back), used when yesterday's slot is empty
function lastMeal(mi){ const ps=PS(); const name=dayPlan()[mi].name; const d=weekDate(S.day); for(let i=1;i<=14;i++){ d.setDate(d.getDate()-1); const key=ymd(d); const k=Object.keys(ps.days).find(x=>x.startsWith(key)); if(!k) continue; const m=ps.days[k].find(mm=>mm.name===name); if(m&&m.items.length) return {items:m.items.filter(x=>F[x.id]), ago:i, label:i===1?'yesterday':'last '+DAYS[(d.getDay()+6)%7]}; } return null; }
function copyMealTo(mi, who){ const src=dayPlan()[mi]; const sw=S.who; S.who=who; const dst=dayPlan(); const tgt=dst.find(m=>m.name===src.name)||dst[mi]||dst[dst.length-1]; tgt.items.push(...src.items.map(x=>({id:x.id,q:x.q}))); save(); S.who=sw; }
function moveItem(mi, ii, toMi){ const plan=dayPlan(); if(toMi===mi||!plan[toMi]) return; const [x]=plan[mi].items.splice(ii,1); plan[toMi].items.push(x); openSet().add(toMi); save(); render(); }
document.getElementById('search').oninput=renderSheet;
document.getElementById('shClose').onclick=closeSheet;
document.getElementById('ov').onclick=e=>{ if(e.target.id==='ov') closeSheet(); };
document.querySelectorAll('.who').forEach(b=>b.onclick=()=>{S.who=b.dataset.who; save(); render();});
document.querySelectorAll('.nav button[data-view]').forEach(b=>b.onclick=()=>{S.view=b.dataset.view; render();});

// ---- Appearance: system / light / dark ----
function applyTheme(t){ const h=document.documentElement; if(t==='light'||t==='dark') h.setAttribute('data-theme',t); else h.removeAttribute('data-theme');
  const dark = t==='dark' || (t!=='light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const mc=document.getElementById('themeColor'); if(mc) mc.content = window.innerWidth<900 ? '#0C0F14' : dark ? '#000000' : '#f2f3f7';
  document.querySelectorAll('#themeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.theme===t)); }
(function(){ let t='system'; try{ t=localStorage.getItem('kl-theme')||'system'; }catch(e){} applyTheme(t);
  document.querySelectorAll('#themeSeg button').forEach(b=>b.onclick=()=>{ try{ localStorage.setItem('kl-theme',b.dataset.theme); }catch(e){} applyTheme(b.dataset.theme); });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{ let t='system'; try{ t=localStorage.getItem('kl-theme')||'system'; }catch(e){} applyTheme(t); }); })();
const _fab=document.getElementById('fab'); if(_fab) _fab.onclick=()=>{ S.view='plan'; render(); const plan=dayPlan(); const h=new Date().getHours(); const order=[[7,/waking/i],[10,/breakfast/i],[12,/mid-morning/i],[15,/lunch/i],[17,/pre-gym/i],[21,/dinner/i],[24,/bed/i]]; let mi=plan.findIndex(m=>/lunch/i.test(m.name)); for(const [lim,re] of order){ if(h<lim){ const i=plan.findIndex(m=>re.test(m.name)); if(i>=0){ mi=i; break; } } } openSheet(mi,null); };
document.getElementById('openSettings').onclick=()=>document.getElementById('ovSet').classList.add('show');
document.getElementById('openGuide').onclick=()=>document.getElementById('ovGuide').classList.add('show');
document.getElementById('guideClose').onclick=()=>document.getElementById('ovGuide').classList.remove('show');
document.getElementById('ovGuide').onclick=e=>{ if(e.target.id==='ovGuide') document.getElementById('ovGuide').classList.remove('show'); };
document.getElementById('setClose2').onclick=()=>document.getElementById('ovSet').classList.remove('show');
document.getElementById('ovSet').onclick=e=>{ if(e.target.id==='ovSet') e.target.classList.remove('show'); };
document.getElementById('allVeg').onchange=e=>{ { const ps=PS(); if(e.target.checked){ ps.vegPrev=ps.vegDays.slice(); ps.allVeg=true; ps.allNonVeg=false; } else { ps.allVeg=false; if(Array.isArray(ps.vegPrev)){ ps.vegDays=ps.vegPrev.slice(); delete ps.vegPrev; } else if(ps.vegDays.length===7){ ps.vegDays=[]; } } } save(); render(); };
document.getElementById('allNonVeg').onchange=e=>{ PS().allNonVeg=e.target.checked; if(e.target.checked) PS().allVeg=false; save(); render(); };
document.getElementById('eggsVeg').onchange=e=>{ PS().eggsVeg=e.target.checked; save(); render(); };
document.getElementById('seafood').onchange=e=>{ PS().seafood=e.target.checked; save(); render(); };
document.getElementById('resetDay').onclick=()=>{ if(!confirm(`Clear everything logged for ${FULL[S.day]}? This cannot be undone.`)) return; const ps=PS(); Object.keys(ps.days).forEach(k=>{ if(k.startsWith(dayKeyFor(S.day))) delete ps.days[k]; }); save(); render(); document.getElementById('ovSet').classList.remove('show'); };
document.getElementById('resetAll').onclick=()=>{ if(!confirm(`Clear every logged day for ${P().name}? Check-ins, weigh-ins and custom foods stay. This cannot be undone.`)) return; PS().days={}; save(); render(); document.getElementById('ovSet').classList.remove('show'); };
function bkString(){ return JSON.stringify({app:'kl-meal-v2',exported:new Date().toISOString(),people:S.people}); }
function bkMsg(t,ok){ const m=document.getElementById('bkMsg'); m.textContent=t?' '+t:''; m.style.color=ok?'var(--green)':'var(--rose)'; }
// ---- Export: minimal XLSX writer (store-only zip, no library) ----
const CRC_T=(()=>{ const t=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=c&1?(0xEDB88320^(c>>>1)):(c>>>1); t[n]=c>>>0; } return t; })();
function crc32(u8){ let c=0xFFFFFFFF; for(let i=0;i<u8.length;i++) c=CRC_T[(c^u8[i])&0xFF]^(c>>>8); return (c^0xFFFFFFFF)>>>0; }
function zipStore(files){ const enc=new TextEncoder(); const parts=[]; const cd=[]; let off=0;
  const le16=(n)=>[n&255,(n>>8)&255], le32=(n)=>[n&255,(n>>8)&255,(n>>16)&255,(n>>>24)&255];
  files.forEach(f=>{ const name=enc.encode(f.name), data=typeof f.data==='string'?enc.encode(f.data):f.data; const crc=crc32(data);
    const loc=new Uint8Array([0x50,0x4b,3,4,20,0,0,0,0,0,0,0,0,0,...le32(crc),...le32(data.length),...le32(data.length),...le16(name.length),0,0,...name]);
    parts.push(loc,data);
    cd.push(new Uint8Array([0x50,0x4b,1,2,20,0,20,0,0,0,0,0,0,0,0,0,...le32(crc),...le32(data.length),...le32(data.length),...le16(name.length),0,0,0,0,0,0,0,0,0,0,0,0,...le32(off),...name]));
    off+=loc.length+data.length; });
  const cdLen=cd.reduce((n,c)=>n+c.length,0);
  const end=new Uint8Array([0x50,0x4b,5,6,0,0,0,0,...le16(files.length),...le16(files.length),...le32(cdLen),...le32(off),0,0]);
  return new Blob([...parts,...cd,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}); }
const xesc=(v)=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function sheetXml(rows){ const col=(i)=>{ let s=''; i++; while(i>0){ const m=(i-1)%26; s=String.fromCharCode(65+m)+s; i=Math.floor((i-1)/26); } return s; };
  const r=rows.map((row,ri)=>'<row r="'+(ri+1)+'">'+row.map((v,ci)=>{ const ref=col(ci)+(ri+1); if(typeof v==='number'&&isFinite(v)) return `<c r="${ref}"><v>${v}</v></c>`; if(v===''||v==null) return ''; return `<c r="${ref}" t="inlineStr"><is><t>${xesc(v)}</t></is></c>`; }).join('')+'</row>').join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${r}</sheetData></worksheet>`; }
function xlsx(sheets){ const files=[];
  files.push({name:'[Content_Types].xml',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheets.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`});
  files.push({name:'_rels/.rels',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`});
  files.push({name:'xl/workbook.xml',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${xesc(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`});
  files.push({name:'xl/_rels/workbook.xml.rels',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}</Relationships>`});
  sheets.forEach((s,i)=>files.push({name:`xl/worksheets/sheet${i+1}.xml`,data:sheetXml(s.rows)}));
  return zipStore(files); }
function exportRows(){ const me=S.who; const food=[['Date','Day','Person','Veg day','Meal','Item','Eat','Qty x','kcal','Protein g','Carbs g','Fat g']];
  const ck=[['Date','Person','Water ml','Steps','Bedtime (night before)','Wake up (that morning)','Sleep h']]; const wt=[['Date','Person','kg']]; const wl=[['Date','Person','Exercise','kg','Reps','Sets']];
  memberIds().forEach(who=>{ S.who=who; const ps=PS(); const name=PEOPLE[who].name;
    tidy(ps); Object.keys(ps.days).sort().forEach(k=>{ const date=k.slice(0,10); if(!/^\d{4}-\d\d-\d\d/.test(date)) return; const dn=new Date(date+'T12:00').toLocaleDateString(undefined,{weekday:'short'}); const di=(new Date(date+'T12:00').getDay()+6)%7; const veg=ps.allVeg||(!ps.allNonVeg&&(ps.vegDays||[]).includes(di));
      ps.days[k].forEach(m=>m.items.forEach(x=>{ const it=F[x.id]; if(!it) return; food.push([date,dn,name,veg?'Veg':'Non-veg',m.name,it.n,fmtG(it,x.q)||it.g,x.q,Math.round(it.k*x.q),Math.round(it.p*x.q),Math.round(it.c*x.q),Math.round(it.f*x.q)]); })); });
    Object.keys(ps.log||{}).sort().forEach(d=>{ const L=ps.log[d]; let h=''; if(L.bed&&L.wake){ h=+((((toMin(L.wake)-toMin(L.bed))+1440)%1440)/60).toFixed(1); } ck.push([d,name,(L.water||0)*250,L.steps?+L.steps:'',L.bed||'',L.wake||'',h]); });
    (ps.weights||[]).slice().sort((a,b)=>a.d<b.d?-1:1).forEach(w=>wt.push([w.d,name,w.w]));
    Object.keys(ps.wlog||{}).sort().forEach(d=>Object.keys(ps.wlog[d]).forEach(ex=>{ const v=ps.wlog[d][ex]; wl.push([d,name,ex,v.w,v.r,v.s]); })); });
  S.who=me; return {food,ck,wt,wl}; }
function dl(blob,name){ const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1000); }
const stamp=()=>ymd(new Date());
document.getElementById('xlsExport').onclick=()=>{ const r=exportRows(); dl(xlsx([{name:'Food log',rows:r.food},{name:'Check-in',rows:r.ck},{name:'Weight',rows:r.wt},{name:'Workouts',rows:r.wl}]),`meal-planner-${stamp()}.xlsx`); bkMsg('Excel file downloaded.',true); };
document.getElementById('csvExport').onclick=()=>{ const r=exportRows(); const csv=(rows)=>rows.map(row=>row.map(v=>{ v=String(v??''); return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v; }).join(',')).join('\n'); dl(new Blob(['﻿'+csv(r.food)+'\n\nCHECK-IN\n'+csv(r.ck)+'\n\nWEIGHT\n'+csv(r.wt)+'\n\nWORKOUTS\n'+csv(r.wl)],{type:'text/csv'}),`meal-planner-${stamp()}.csv`); bkMsg('CSV downloaded.',true); };
// ---- Sheets: swipe down or tap outside to close ----
function closeAny(ov){ ov.classList.remove('show'); }
document.querySelectorAll('.ov').forEach(ov=>{ const sh=ov.querySelector('.sheet'); if(!sh) return; let y0=null, drag=false;
  if(ov.id!=='ovKey') ov.addEventListener('click',e=>{ if(e.target===ov) closeAny(ov); });
  sh.addEventListener('touchstart',e=>{ if(sh.scrollTop<=0){ y0=e.touches[0].clientY; drag=true; sh.style.transition='none'; } else y0=null; },{passive:true});
  sh.addEventListener('touchmove',e=>{ if(y0===null) return; const dy=e.touches[0].clientY-y0; if(dy>0&&sh.scrollTop<=0){ sh.style.transform=`translateY(${dy}px)`; } else { y0=null; sh.style.transform=''; } },{passive:true});
  sh.addEventListener('touchend',e=>{ if(y0===null) return; const dy=e.changedTouches[0].clientY-y0; sh.style.transition=''; sh.style.transform=''; y0=null; if(dy>90&&ov.id!=='ovKey') closeAny(ov); },{passive:true}); });
document.getElementById('syncNow').onclick=()=>{ if(!CLOUD.on) return; if(!CLOUD.key) askKey(); else { Object.keys(S.people).forEach(w=>{ if(CLOUD.dirty[w]) cloudPush(w); }); cloudPull(); } };
document.getElementById('syncOut').onclick=()=>{ if(Object.values(CLOUD.dirty).some(Boolean)&&!confirm('Some changes have not reached the server yet. Sign out anyway and discard them on this device?')) return;
  if(!confirm('Sign out on this device? Everything stored on this phone is removed; your data stays on the server and comes back when you sign in.')) return;
  const done=()=>{ CLOUD.key=''; CLOUD.me=null; try{ ['kl-token','kl-key','kl-user','kl-members','kl-meal-v2','kl-theme','kl-ydis'].forEach(k=>localStorage.removeItem(k)); }catch(e){}
    if('caches' in window){ caches.keys().then(ks=>ks.forEach(k=>caches.delete(k))).catch(()=>{}); }
    location.replace(location.pathname); };
  if(CLOUD.key){ api('logout').catch(()=>{}).finally(done); } else done(); };   // the server forgets this device's token too
// ---- v16.3 account card and page ----
function acctCard(){ const b=document.getElementById('openAcct'); if(!b) return; const me=CLOUD.me; b.hidden=!(me&&CLOUD.key&&!DEMOMODE); if(b.hidden) return; const k=String(me.id); const u=photoUrl(k); const av=document.getElementById('acAv'); av.textContent=u?'':me.name.slice(0,1).toUpperCase(); av.style.backgroundImage=u?`url('${u}')`:''; document.getElementById('acName').textContent=me.name; document.getElementById('acMail').textContent=me.email+(me.verified?'':' · not confirmed')+(me.pendingEmail?' · changing to '+me.pendingEmail:''); }
function acctRender(){ const me=CLOUD.me; const k=String(me.id); const u=photoUrl(k); const av=document.getElementById('acAv2'); av.textContent=u?'':me.name.slice(0,1).toUpperCase(); av.style.backgroundImage=u?`url('${u}')`:''; document.getElementById('acPhotoDel').hidden=!PEOPLE[k].photo; document.getElementById('acNameIn').value=me.name; document.getElementById('acMailIn').value=me.pendingEmail||me.email; document.getElementById('acMailNote').textContent=me.pendingEmail?`Waiting for you to confirm ${me.pendingEmail}. Your sign-in is still ${me.email}.`:'A confirmation link goes to the new address; the old one keeps working until you tap it.'; ['acMailPw','acPwOld','acPwNew','acPwNew2'].forEach(id=>document.getElementById(id).value=''); document.getElementById('acMsg').textContent=''; }
document.getElementById('openAcct').onclick=()=>{ document.getElementById('ovSet').classList.remove('show'); document.getElementById('ovAcct').classList.add('show'); acctRender(); };
document.getElementById('acClose').onclick=()=>{ document.getElementById('ovAcct').classList.remove('show'); acctCard(); render(); };
const acMsg=(t,where)=>{ ['acMsg','acNameMsg','acMailMsg','acPwMsg'].forEach(id=>{ const el=document.getElementById(id); if(el) el.textContent=''; }); const el=document.getElementById(where||'acMsg'); if(el) el.textContent=t; };   // v16.5.5: the message sits under the field it belongs to
document.getElementById('acNameSave').onclick=async()=>{ const n=document.getElementById('acNameIn').value.trim(); if(!n){ acMsg('Enter your name.','acNameMsg'); return; } try{ applyMe(await api('account_put',null,{name:n})); toast('Saved'); acctRender(); }catch(e){ acMsg(e.msg||'Could not save.','acNameMsg'); } };
document.getElementById('acMailSave').onclick=async()=>{ const email=document.getElementById('acMailIn').value.trim().toLowerCase(), pw=document.getElementById('acMailPw').value; if(!email||!pw){ acMsg('Enter the new e-mail and your current password.','acMailMsg'); return; } acMsg('Sending…','acMailMsg'); try{ const j=await api('email_change',null,{email,password:pw}); applyMe(j); acctRender(); acMsg(j.sent?`Confirmation sent to ${email}. Tap the link there to switch.`:'Could not send the confirmation e-mail.','acMailMsg'); }catch(e){ acMsg(e.msg||'Could not change.','acMailMsg'); } };
document.getElementById('acPwSave').onclick=async()=>{ const o=document.getElementById('acPwOld').value, n=document.getElementById('acPwNew').value, n2=document.getElementById('acPwNew2').value; if(n.length<10){ acMsg('New password must be at least 10 characters.','acPwMsg'); return; } if(n!==n2){ acMsg('New passwords do not match.','acPwMsg'); return; } acMsg('Changing…','acPwMsg'); try{ await api('password_change',null,{password:o,newPassword:n}); acctRender(); acMsg('Password changed. Other devices are signed out.','acPwMsg'); }catch(e){ acMsg(e.msg||'Could not change.','acPwMsg'); } };
document.getElementById('acOutAll').onclick=async()=>{ if(!confirm('Sign out every other device? They will ask for the password next time.')) return; try{ const j=await api('logout_all',null,{}); toast(`Signed out ${j.removed} device${j.removed===1?'':'s'}`); }catch(e){ acMsg(e.msg||'Could not do that.'); } };
// Photo: pick, then move and scale inside a circle, then a 256 px square JPEG (about 20 KB) goes up as base64 in JSON.
const CROP={img:null, zoom:1, x:0, y:0, drag:null};
document.getElementById('acPhotoPick').onclick=()=>document.getElementById('acPhotoFile').click();
document.getElementById('acPhotoFile').onchange=(ev)=>{ const f=ev.target.files&&ev.target.files[0]; ev.target.value=''; if(!f) return; acMsg('Reading…');
  const rd=new FileReader(); rd.onerror=()=>acMsg('Could not read that image.'); rd.onload=()=>{ const im=new Image(); im.onload=()=>{ if(im.naturalWidth<64||im.naturalHeight<64){ acMsg('That image is too small.'); return; } CROP.img=im; CROP.zoom=1; CROP.x=0; CROP.y=0; document.getElementById('cropZoom').value='1'; acMsg(''); document.getElementById('ovCrop').classList.add('show'); cropDraw(); }; im.onerror=()=>acMsg('Could not read that image. Try a JPEG or PNG.'); im.src=rd.result; }; rd.readAsDataURL(f); };
function cropGeom(){ const im=CROP.img; const base=300/Math.min(im.naturalWidth,im.naturalHeight); const sc=base*CROP.zoom; const w=im.naturalWidth*sc, h=im.naturalHeight*sc; const maxX=Math.max(0,(w-300)/2), maxY=Math.max(0,(h-300)/2); CROP.x=Math.max(-maxX,Math.min(maxX,CROP.x)); CROP.y=Math.max(-maxY,Math.min(maxY,CROP.y)); return {sc,w,h,dx:(300-w)/2+CROP.x,dy:(300-h)/2+CROP.y}; }
function cropDraw(){ const c=document.getElementById('cropCv'); const g=c.getContext('2d'); g.fillStyle='#111'; g.fillRect(0,0,300,300); if(!CROP.img) return; const q=cropGeom(); g.drawImage(CROP.img,q.dx,q.dy,q.w,q.h); }
(()=>{ const c=document.getElementById('cropCv'); const pos=(e)=>{ const t=e.touches?e.touches[0]:e; return {x:t.clientX,y:t.clientY}; };
  const down=(e)=>{ const p=pos(e); CROP.drag={x:p.x-CROP.x,y:p.y-CROP.y}; e.preventDefault(); }; const move=(e)=>{ if(!CROP.drag) return; const p=pos(e); CROP.x=p.x-CROP.drag.x; CROP.y=p.y-CROP.drag.y; cropDraw(); e.preventDefault(); }; const up=()=>{ CROP.drag=null; };
  c.addEventListener('mousedown',down); window.addEventListener('mousemove',move); window.addEventListener('mouseup',up); c.addEventListener('touchstart',down,{passive:false}); c.addEventListener('touchmove',move,{passive:false}); c.addEventListener('touchend',up);
  document.getElementById('cropZoom').oninput=(e)=>{ CROP.zoom=+e.target.value; cropDraw(); }; })();
document.getElementById('cropCancel').onclick=()=>{ document.getElementById('ovCrop').classList.remove('show'); CROP.img=null; };
document.getElementById('cropSave').onclick=async()=>{ if(!CROP.img) return; const msg=document.getElementById('cropMsg'); msg.textContent='Uploading…';
  try{ const q=cropGeom(); const out=document.createElement('canvas'); out.width=256; out.height=256; const g=out.getContext('2d'); const k=256/300; g.drawImage(CROP.img,q.dx*k,q.dy*k,q.w*k,q.h*k);
    let quality=0.85, dataUrl=out.toDataURL('image/jpeg',quality); while(dataUrl.length>120000&&quality>0.4){ quality-=0.1; dataUrl=out.toDataURL('image/jpeg',quality); }
    const j=await api('photo_put',String(CLOUD.me.id),{jpeg:dataUrl}); delete PHOTOS[String(CLOUD.me.id)]; applyMe(j); document.getElementById('ovCrop').classList.remove('show'); CROP.img=null; acctRender(); acMsg('Photo saved.'); acctCard(); renderNames(); }
  catch(e){ msg.textContent=e.msg||(e.message==='auth'?'Sign in again.':'Upload failed: '+e.message); } };
document.getElementById('acPhotoDel').onclick=async()=>{ try{ const j=await api('photo_del',String(CLOUD.me.id),{}); delete PHOTOS[String(CLOUD.me.id)]; applyMe(j); acctRender(); acMsg('Photo removed.'); }catch(e){ acMsg(e.msg||'Could not remove.'); } };
// Admin: security counts, suspicious events, households overview. Never food data.
async function secRender(){ const b=document.getElementById('secBody'); b.innerHTML='<div class="gf">Loading…</div>'; try{ const s=await api('security'); const h=await api('households'); const t=(l,v,v7,warn)=>`<div class="sec-tile${warn&&v>0?' warn':''}"><b>${v}</b><span>${l}</span><br><i>${v7} in 7 days</i></div>`; const c=s.counts; const when=(ts)=>new Date(ts).toLocaleString(undefined,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}); const ago=(x)=>x?new Date(x*1000).toLocaleDateString(undefined,{day:'numeric',month:'short'}):'never';
    b.innerHTML=`<div class="gh">Last 24 hours</div><div class="sec-grid">${t('failed sign-ins',c.bad_password[0],c.bad_password[1],true)}${t('lockouts',c.locked[0],c.locked[1],true)}${t('bad session tokens',c.bad_token[0],c.bad_token[1],true)}${t('bad invite links',c.bad_code[0],c.bad_code[1],true)}${t('sign-ups',c.signup[0],c.signup[1])}${t('rejected writes',c.rejected[0],c.rejected[1],true)}</div>
      <div class="gh">Now</div><div class="sec-grid"><div class="sec-tile"><b>${s.households}</b><span>households</span></div><div class="sec-tile"><b>${s.users}</b><span>people</span></div><div class="sec-tile"><b>${s.sessions}</b><span>signed-in devices</span></div><div class="sec-tile"><b>${Object.keys(s.topIps).length}</b><span>IPs with failures (7 d)</span></div></div>
      <div class="gh">Backups</div><div class="grp"><div class="row"><span>${s.backups.count?`${s.backups.count} cop${s.backups.count===1?'y':'ies'} · newest ${when(s.backups.last*1000)} · ${Math.round(s.backups.bytes/1024)} KB`:'No backups yet'}</span><span class="ipn ${!s.backups.count||Date.now()/1000-s.backups.last>2*86400?'hot':''}">${!s.backups.count?'set up':Date.now()/1000-s.backups.last>2*86400?'stale':'ok'}</span></div></div>
      ${Object.keys(s.topIps).length?`<div class="gh">Failures by IP, 7 days</div><div class="grp">${Object.entries(s.topIps).map(([ip,n])=>`<div class="row"><span>${esc(ip)}</span><span class="ipn ${n>=10?'hot':''}">${n}</span></div>`).join('')}</div>`:''}
      <div class="gh">Recent suspicious events</div><div class="grp">${s.events.length?s.events.map(e=>`<div class="row dev"><div class="rl"><span class="rico ${e.outcome==='locked'?'c-red':'c-orange'}"><b class="avl s12">!</b></span><div class="devt"><b>${esc(e.outcome.replace('_',' '))} · ${esc(e.action)}</b><span>${when(e.ts)} · ${esc(e.ip)} · ${esc(e.ua)}</span></div></div></div>`).join(''):'<div class="row"><span class="muted">Nothing in the last 7 days.</span></div>'}</div>
      <div class="gh">Households</div><div class="grp">${h.households.map(x=>`<div class="row dev"><div class="rl"><span class="rico c-blue"><b class="avl">${esc(x.name.slice(0,1).toUpperCase())}</b></span><div class="devt"><b>${esc(x.name)}</b><span>${x.members} member${x.members===1?'':'s'} · owner ${esc(x.owner||'')} · created ${ago(x.created)} · last active ${ago(x.seen)}</span></div></div></div>`).join('')}</div>
      <div class="gf">Counts come from the activity log, which records who did what and the result, never food, weights or passwords. Household data stays private to its members.</div>`; }catch(e){ b.innerHTML='<div class="gf">'+(e.msg||'Could not load.')+'</div>'; } }
document.getElementById('openSec').onclick=()=>{ document.getElementById('ovSet').classList.remove('show'); document.getElementById('ovSec').classList.add('show'); secRender(); };
document.getElementById('secClose').onclick=()=>document.getElementById('ovSec').classList.remove('show');
// Signed-in devices (fix 10): list every active session and remove any of them.
async function devLoad(){ const l=document.getElementById('devList'); l.innerHTML='<div class="gf">Loading…</div>'; try{ const r=await api('sessions'); const ago=(t)=>{ const m=Math.round((Date.now()/1000-t)/60); return m<2?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'; }; const dev=(ua)=>/iPhone/.test(ua)?'iPhone':/iPad/.test(ua)?'iPad':/Android/.test(ua)?'Android':/Macintosh/.test(ua)?'Mac':/Windows/.test(ua)?'Windows':'Browser';
    l.innerHTML=r.sessions.map(x=>`<div class="row dev"><div class="rl"><span class="rico ${x.current?'c-green':'c-gray'}"><svg viewBox="0 0 24 24"><rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M11 17.5h2"/></svg></span><div class="devt"><b>${dev(x.ua)}${x.current?' · this device':''}${x.user&&PEOPLE[x.user]?' · '+esc(PEOPLE[x.user].name):''}</b><span>Signed in ${ago(x.created)} · active ${ago(x.last)}</span></div></div>${x.current?'':`<button class="btn q devrm" data-id="${x.id}">Remove</button>`}</div>`).join('')||'<div class="gf">No sessions.</div>';
    l.querySelectorAll('.devrm').forEach(b=>b.onclick=async()=>{ if(!confirm('Sign that device out? It will ask for the password next time.')) return; try{ await api('revoke',null,{id:b.dataset.id}); }catch(e){} devLoad(); });
  }catch(e){ l.innerHTML='<div class="gf">Could not load sessions. '+(e.message==='auth'?'Sign in again.':'')+'</div>'; } }
document.getElementById('openDev').onclick=()=>{ if(!CLOUD.key){ askKey(); return; } document.getElementById('ovSet').classList.remove('show'); document.getElementById('ovDev').classList.add('show'); devLoad(); };
document.getElementById('devClose').onclick=()=>document.getElementById('ovDev').classList.remove('show');
document.getElementById('openSettings').addEventListener('click',()=>{ const ss=document.getElementById('syncState'); if(ss) ss.textContent=CLOUD.on&&CLOUD.key?CLOUD.status:'Off'; document.getElementById('syncInfo').textContent = CLOUD.on ? (CLOUD.key&&CLOUD.me?'Signed in as '+CLOUD.me.name+' ('+CLOUD.me.email+')'+(CLOUD.me.verified?'':' · e-mail not confirmed yet')+'. Changes save to the server as you make them.':'Not signed in. Sign in to sync with the server.') : 'No server on this site; data stays on this device.'; const acc=document.getElementById('accInfo'); if(acc) acc.textContent=CLOUD.me?(CLOUD.household?CLOUD.household.name+' · ':'')+memberIds().length+' member'+(memberIds().length>1?'s':''):''; const rs=document.getElementById('resendVerify'); if(rs) rs.hidden=!(CLOUD.me&&!CLOUD.me.verified); const ad=document.getElementById('admGrp'); if(ad) ad.hidden=!(CLOUD.me&&CLOUD.me.admin); acctCard(); });
document.getElementById('wtAdd').onclick=()=>{ const d=document.getElementById('wtDate').value, w=parseFloat(document.getElementById('wtVal').value); if(!d||!w) return; if(d>ymd(new Date())){ alert('Weigh-ins cannot be in the future.'); return; } const ps=PS(); ps.weights=ps.weights.filter(x=>x.d!==d); ps.weights.push({d,w}); document.getElementById('wtVal').value=''; save(); render(); };
// ---- v16.2 landing page (signed out), demo household, join links, app admin ----
function showLanding(on){ if(on) bootDone(); const l=document.getElementById('landing'); l.hidden=!on; document.getElementById('ldVer').textContent=document.getElementById('appVer').textContent.replace('Fitbitly ',''); if(on){ setStatus('Not signed in','warn'); document.getElementById('ovKey').classList.remove('show'); } }
document.getElementById('ldLogin').onclick=()=>{ document.getElementById('landing').hidden=true; askKey(''); };
document.getElementById('ldSignup').onclick=()=>{ document.getElementById('landing').hidden=true; document.getElementById('ovKey').classList.add('show'); authMode('signup'); if(!CLOUD.canSignup&&!CLOUD.joinCode) document.getElementById('keyMsg').textContent='Sign-up is by invitation. Open the invite link you were sent, or ask the person who runs this site for one.'; };
document.getElementById('ldDemo').onclick=()=>startDemo();
async function openJoin(code){ document.getElementById('landing').hidden=true; document.getElementById('ovKey').classList.add('show'); authMode('signup'); document.getElementById('keyCode').value=code; CLOUD.joinCode=code;
  try{ const j=await api('joincheck&code='+code); if(!j.valid){ CLOUD.joinCode=''; document.getElementById('keyMsg').textContent='This invite link is no longer valid. Ask for a new one.'; } else { document.getElementById('keySub').textContent=(j.note?'Invite for '+j.note+'. ':'')+'You become the owner of a new household and can add family from Settings.'; } }catch(e){} }
// Demo: two made-up people and two weeks of plausible logs, kept in memory only. No server calls, nothing saved.
function startDemo(){ DEMOMODE=true; CLOUD.on=false; CLOUD.key=''; CLOUD.me={id:'d1',name:'Sam',role:'owner',admin:false,verified:1}; CLOUD.household={id:0,name:'Demo home'};
  setMembers([{id:'d1',name:'Sam',role:'owner',verified:1,hasPassword:true,kcal:1900,protein:150,floor:1700,maint:2500,pMin:120,carbMax:200,fatMax:65,kg:86,goal:78,steps:8000,restCut:100,sex:'m',age:34,height:176,cuisines:['ca','in'],vegDays:[]},{id:'d2',name:'Priya',role:'member',verified:1,hasPassword:true,kcal:1550,protein:120,floor:1350,maint:2100,pMin:95,carbMax:170,fatMax:55,kg:68,goal:62,steps:8000,restCut:80,sex:'f',age:32,height:162,cuisines:['in','ca'],vegDays:[1,4,5]}]);
  const PICKS=[
    {bf:['ca_eggs2toast','ca_overnight','ca_gyparfait','ca_oatmeal','ca_protsmoothie'], mid:['f_apple','ca_gy0','ca_stringcheese','f_banana'], lunch:[['ca_chkbreast','ca_quinoa','ca_gardensalad'],['ca_chkwrap'],['ca_burritobowl'],['ca_chksalad'],['ca_tunasandwich','ca_carrotshummus']], snack:['ca_applepb','ca_proteinshake','ca_trailmix'], dinner:[['ca_sheetpan'],['ca_salmon','ca_roastveg','ca_bakedpotato'],['ca_stirfry'],['ca_chili','ca_dinnerroll'],['ca_pastachk']], wake:['ca_coffeeblack']},
    {bf:['bs_pesarattu1','b_upma','b_poha','b_gyberries','ni_alooparatha'], mid:['f_pomeg','k_chana','f_banana','ca_gy0'], lunch:[['c_rice100','ni_daltadka','v_bhendi'],['c_roti1','ni_palakpaneer','ni_raita'],['t_sambarrice_h'],['c_quinoa150','ni_rajma','v_salad'],['ni_cholemasala','c_roti1']], snack:['k_chana','ni_chai','f_apple'], dinner:[['p_tofupepper','v_salad'],['p_soyaveg','c_roti1'],['ni_mixveg','c_roti1','s_curd3'],['c_mroti1','h_senagapappu','v_beans'],['ni_paneertikka','v_salad']], wake:['d_limewater']} ];
  const vegOnly=(ids)=>ids.filter(i=>F[i]&&F[i].t!=='n'&&F[i].t!=='tn');
  ['d1','d2'].forEach((who,pi)=>{ const P=PEOPLE[who]; const pick=PICKS[pi]; const days={}, log={}, weights=[]; const scale=pi?0.8:1;
    for(let i=14;i>=0;i--){ const dt=new Date(); dt.setDate(dt.getDate()-i); const k=ymd(dt); const dow=(dt.getDay()+6)%7; const veg=P.vegDays.includes(dow); const r=(n)=>(i*7+pi*3+n)%97;
      const m=(name,time,ids)=>({name,time,items:(veg?vegOnly(ids):ids).map(id=>({id,q:+(scale*(0.75+(r(id.length)%3)*0.25)).toFixed(2)}))});
      const L=pick.lunch[r(1)%pick.lunch.length], D=pick.dinner[r(2)%pick.dinner.length];
      const forMeal=(name)=>{ const n=name.toLowerCase(); if(/wak/.test(n)) return pick.wake; if(/break/.test(n)) return [pick.bf[r(3)%pick.bf.length]]; if(/mid|morning/.test(n)) return i%3?[pick.mid[r(4)%pick.mid.length]]:[]; if(/lunch/.test(n)) return veg&&L.some(x=>F[x]&&F[x].t==='n')?pick.lunch[pick.lunch.length-1]:L; if(/dinner/.test(n)) return veg&&D.some(x=>F[x]&&F[x].t==='n')?pick.dinner[0]:D; if(/^gym/.test(n)) return null; return i%2?[pick.snack[r(5)%pick.snack.length]]:[]; };
      days[k]=P.meals.map(x=>{ const ids=forMeal(x.name); if(ids===null) return {name:x.name,time:x.time,items: i%7===6||i%7===2?[]:[{id:'g_gym',q:1}]}; return m(x.name,x.time,ids); });
      if(i===0){ days[k].forEach(mm=>{ if(/lunch|dinner|gym|afternoon|snack|pre/i.test(mm.name)) mm.items=[]; }); }
      log[k]={water:i===0?3:5+(r(6)%4), steps:'', bed:['22:45','23:10','23:30','22:30'][r(7)%4], wake:['06:45','07:00','07:15','06:30'][r(8)%4]};
      if(i%2===0) weights.push({d:k, w:+((pi?68.5:86.5) - (14-i)*(pi?0.04:0.05) + ((r(9)%5)-2)*0.1).toFixed(1)}); }
    S.people[who]={eggsVeg:false, allVeg:false, allNonVeg:false, seafood:false, days, log, weights, customs:[], templates:[], vegDays:P.vegDays.slice(), wlog:{}, manual:{}, gen:1, m7:1}; });
  S.who='d1'; document.getElementById('landing').hidden=true; document.getElementById('ovKey').classList.remove('show'); document.getElementById('demoBar').hidden=false; document.querySelector('.seg').classList.add('demo'); setStatus('Demo','warn'); render(); }
document.getElementById('demoExit').onclick=()=>{ location.replace(location.pathname); };
document.getElementById('demoSignup').onclick=()=>{ DEMOMODE=false; document.getElementById('ovKey').classList.add('show'); authMode('signup'); if(!CLOUD.canSignup) document.getElementById('keyMsg').textContent='Sign-up is by invitation. Open the invite link you were sent, or ask the person who runs this site for one.'; };
// App admin: hand out sign-up invites (one use, 14 days). Only accounts listed in ADMIN_EMAILS on the server see this.
function admLinkPanel(j){ const msg=document.getElementById('admMsg'); const who=j.note||'someone';
  msg.innerHTML=`<div class="admlink"><b>${j.mailed===true?'Invite e-mailed to '+esc(j.to):'Invite link for '+esc(who)}</b><span>Works once, for 14 days.${j.mailed===true?' You can also send the link yourself:':' Send it by message:'}</span><input class="hhlink" id="admLink" readonly value="${esc(j.link)}"><div class="admlinkbtns"><button class="btn pri" id="admCopy" type="button">Copy link</button><button class="btn" id="admShare" type="button">Share</button></div></div>`;
  document.getElementById('admCopy').onclick=async()=>{ try{ await navigator.clipboard.writeText(j.link); toast('Link copied'); }catch(e){ document.getElementById('admLink').select(); document.execCommand('copy'); toast('Link copied'); } };
  const sh=document.getElementById('admShare'); if(navigator.share) sh.onclick=()=>navigator.share({title:'Fitbitly invite',text:`Here is your invite to Fitbitly. Open it on your phone to create your account: ${j.link}`}).catch(()=>{}); else sh.hidden=true;
  msg.scrollIntoView({behavior:'smooth',block:'nearest'}); }
// App admin: hand out sign-up invites (one use, 14 days). Only accounts listed in ADMIN_EMAILS on the server see this.
async function admRender(j){ const w=document.getElementById('admList'); try{ if(!j) j=await api('codes'); const day=(t)=>new Date(t*1000).toLocaleDateString(undefined,{day:'numeric',month:'short'});
    const wait=j.codes.filter(c=>c.status==='pending'), joined=j.codes.filter(c=>c.status==='used'), past=j.codes.filter(c=>c.status==='revoked'||c.status==='expired');
    const row=(c,sub,btns='')=>`<div class="row dev adm ${c.status}"><div class="rl"><span class="rico admst" aria-hidden="true"></span><div class="devt"><b>${esc(c.note||'Invite')}</b><span>${sub}</span></div></div>${btns}</div>`;
    let h='';
    h+=wait.map(c=>row(c,`Waiting · expires ${day(c.expires)}`,`<div class="admbtns"><button class="btn admsend" type="button" data-id="${c.id}">Send again</button><button class="btn admrev devrm" type="button" data-id="${c.id}" data-note="${esc(c.note||'this invite')}">Revoke</button></div>`)).join('');
    h+=joined.map(c=>row(c,`Joined: ${esc(c.usedBy)}${c.usedHh?` (${esc(c.usedHh)})`:''} on ${day(c.usedAt)}`)).join('');
    if(!wait.length&&!joined.length) h+='<div class="gf">No invites yet.</div>';
    if(past.length) h+=`<details class="admpast"><summary>Past invites (${past.length}) <span>expired or revoked</span></summary>${past.map(c=>row(c,c.status==='revoked'?'Revoked':`Expired ${day(c.expires)}`)).join('')}<button class="btn admclear" type="button">Clear past invites</button></details>`;
    w.innerHTML=h;
    w.querySelectorAll('.devrm').forEach(b=>b.onclick=async()=>{ if(!confirm(`Revoke the invite for ${b.dataset.note}? The link stops working and it is removed from the list.`)) return; try{ document.getElementById('admMsg').textContent=''; admRender(await api('code_revoke',null,{id:b.dataset.id})); toast('Invite revoked'); }catch(e){ alert(e.msg||'Could not revoke.'); } });
    w.querySelectorAll('.admsend').forEach(b=>b.onclick=async()=>{ try{ const email=(prompt('Send the new link by e-mail too? Enter their e-mail, or leave empty to just copy the link.','')||'').trim(); if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ alert('That e-mail address does not look right.'); return; } const r=await api('code_resend',null,{id:b.dataset.id,email}); admRender(r); admLinkPanel(r); toast(r.mailed===true?'New link e-mailed to '+r.to+'. The old one no longer works.':r.mailed===false?'New link ready, but the e-mail failed. Copy it instead.':'New link ready. The old one no longer works.'); }catch(e){ alert(e.msg||'Could not make a new link.'); admRender(); } });
    const cl=w.querySelector('.admclear'); if(cl) cl.onclick=async()=>{ try{ admRender(await api('code_clear')); toast('Past invites cleared'); }catch(e){ alert(e.msg||'Could not clear.'); } };
  }catch(e){ w.innerHTML='<div class="gf">'+(e.msg||'Could not load invites.')+'</div>'; } }
document.getElementById('openAdm').onclick=()=>{ document.getElementById('ovSet').classList.remove('show'); document.getElementById('ovAdm').classList.add('show'); document.getElementById('admMsg').textContent=''; admRender(); };
document.getElementById('admClose').onclick=()=>document.getElementById('ovAdm').classList.remove('show');
document.getElementById('admNew').onclick=async()=>{ const note=document.getElementById('admNote').value.trim(); const msg=document.getElementById('admMsg'); msg.textContent='Creating…'; try{ const email=document.getElementById('admEmail').value.trim(); if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ msg.textContent='That e-mail address does not look right.'; return; } const j=await api('code_new',null,{note,days:14,email}); document.getElementById('admNote').value=''; document.getElementById('admEmail').value=''; admLinkPanel(Object.assign({},j,{note})); admRender(j); if(j.mailed===false) toast('Could not send the e-mail. Copy the link instead.'); }catch(e){ msg.textContent=e.msg||'Could not create.'; } };
// ---- auth sheet: sign in, create account, forgot password, set password (reset or invite link) ----
function authMode(m,opts={}){ const ov=document.getElementById('ovKey'); ov.dataset.mode=m; ov.querySelectorAll('[data-m]').forEach(el=>{ el.hidden=!el.dataset.m.split(' ').includes(m); }); document.getElementById('keyMsg').textContent='';
  document.getElementById('keyTitle').textContent={login:'Sign in',signup:'Create your account',forgot:'Reset password',reset:opts.invite?'Welcome, set your password':'Choose a new password'}[m];
  document.getElementById('keySub').textContent={login:'Use the e-mail and password of your account.',signup:'You become the owner of a new household and can add family from Settings.',forgot:'We will e-mail you a link that works for one hour.',reset:opts.invite?'Pick a password of at least 10 characters. You will use it with your e-mail to sign in.':'At least 10 characters. Every other device will be signed out.'}[m];
  document.getElementById('keyGo').textContent={login:'Sign in',signup:'Create account',forgot:'Send reset link',reset:'Save password'}[m];
  document.getElementById('keyToSignup').hidden=!(m==='login'&&CLOUD.canSignup); document.getElementById('keyToLogin').hidden=(m==='login'); document.getElementById('keyToForgot').hidden=(m!=='login'); document.getElementById('keySkip').hidden=true; }
function openReset(token,invite){ CLOUD.resetToken=token; document.getElementById('ovKey').classList.add('show'); authMode('reset',{invite}); setStatus('Not signed in','warn'); }
document.getElementById('keyToSignup').onclick=()=>authMode('signup'); document.getElementById('keyToLogin').onclick=()=>authMode('login'); document.getElementById('keyToForgot').onclick=()=>authMode('forgot');
document.getElementById('keyGo').onclick=async()=>{ const m=document.getElementById('ovKey').dataset.mode||'login'; const msg=document.getElementById('keyMsg'); const v=(id)=>document.getElementById(id).value.trim(); const email=v('keyEmail').toLowerCase(), pw=document.getElementById('keyIn').value, pw2=document.getElementById('keyIn2').value;
  const fail=(e)=>{ msg.textContent= e.message==='locked' ? 'Too many wrong attempts. Wait 15 minutes.' : e.msg || (e.message==='auth' ? 'Wrong e-mail or password.' : 'Cannot reach the server.'); };
  const finish=(j)=>{ CLOUD.key=j.token; try{ localStorage.setItem('kl-token',j.token); }catch(e){} setTimeout(tryJoin,400); document.getElementById('keyIn').value=''; document.getElementById('keyIn2').value=''; document.getElementById('ovKey').classList.remove('show'); document.getElementById('landing').hidden=true; DEMOMODE=false; CLOUD.joinCode=''; applyMe(j); CLOUD.on=true; cloudPull(); };
  try{
    if(m==='login'){ if(!email||!pw){ msg.textContent='Enter your e-mail and password.'; return; } msg.textContent='Signing in…'; finish(await signIn(email,pw)); }
    else if(m==='signup'){ const name=v('keyName'); if(!name||!email||!pw){ msg.textContent='Name, e-mail and password are required.'; return; } if(!document.getElementById('keyAdultCb').checked){ msg.textContent='This app is for adults. Tick the box to confirm you are 18 or older.'; return; } if(pw.length<10){ msg.textContent='Password must be at least 10 characters.'; return; } if(pw!==pw2){ msg.textContent='Passwords do not match.'; return; } msg.textContent='Creating…'; const j=await api('signup',null,{name,email,password:pw,household:v('keyHh'),code:v('keyCode')||CLOUD.joinCode||''}); finish(j); setTimeout(()=>toast(j.mail?'Check your e-mail to confirm the address':'Account created'),600); }
    else if(m==='forgot'){ if(!email){ msg.textContent='Enter your e-mail.'; return; } msg.textContent='Sending…'; await api('forgot',null,{email}); msg.textContent='If that address has an account, a reset link is on its way. Check spam too.'; }
    else if(m==='reset'){ if(pw.length<10){ msg.textContent='Password must be at least 10 characters.'; return; } if(pw!==pw2){ msg.textContent='Passwords do not match.'; return; } msg.textContent='Saving…'; const j=await api('reset',null,{token:CLOUD.resetToken,password:pw}); CLOUD.resetToken=''; finish(j); setTimeout(()=>toast('Password saved'),600); }
  }catch(e){ fail(e); } };
document.getElementById('keySkip').onclick=()=>{ if(!confirm('Use this device only? Nothing syncs until you sign in.')) return; document.getElementById('ovKey').classList.remove('show'); setStatus('This device only','warn'); };

// ---- v19.1 onboarding: one question per screen, asked by the coach, in four parts (About you, Training, Your body, Food), then targets.
// Runs for a member on first sign-in and from Profiles at any time. Saves the same profile fields as before, plus the home kit list.
const ONB={step:0, d:null, who:null, built:false};
const ONB_SEC=['About you','Training','Your body','Food'];
const ONB_SECOF={hi:0,goal:0,why:0,level:0,wkType:1,days:1,when:1,ownrt:1,kit:1,body:2,weight:2,activity:2,pace:2,food:3,vegdays:3,avoid:3,rhythm:3,cuisines:3};
const ONB_LOGO='<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M80 272h352a16 16 0 0 1 16 16c0 95-77 172-184 172S80 383 80 288a16 16 0 0 1 16-16z"/><rect x="239" y="118" width="34" height="150" rx="10"/><path d="M256 150c-50-6-94-44-108-96 52 0 96 28 108 76z"/><path d="M256 150c50-6 94-44 108-96-52 0-96 28-108 76z"/></svg>';
// home kit: id, label, icon path (own drawings)
const ONB_KIT=[['dumbbells','Dumbbells','M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12'],['kettlebell','Kettlebell','M12 21a6 6 0 0 0 4.5-10L15.5 9h-7L7.5 11A6 6 0 0 0 12 21zM9 9V7a3 3 0 0 1 6 0v2'],['bands','Resistance bands','M5 12c0-5 14-5 14 0s-14 5-14 0zM8.5 12c0-2 7-2 7 0'],['ankle','Ankle weights','M5 9h13v6H5zM9 9v6M13 9v6M18 11h2v2h-2'],['blocks','Yoga blocks','M4 9l8-4 8 4v7l-8 4-8-4zM4 9l8 4 8-4M12 13v7'],['pullup','Pull-up bar','M3 5h18M5 5v15M19 5v15M9 5v4M15 5v4'],['bench','Bench','M3 11h18M5 11v7M19 11v7M8 11V8h8v3'],['barbell','Barbell','M2 12h20M6 8v8M4 10v4M18 8v8M20 10v4'],['plates','Weight plates','M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM12 10a2 2 0 1 0 0 4a2 2 0 0 0 0-4z'],['step','Step platform','M3 14h18v3H3zM6 10h12v4H6z'],['backpack','Backpack','M7 9a5 5 0 0 1 10 0v10H7zM10 6V5a2 2 0 0 1 4 0v1M9 14h6v5H9z'],['rope','Jump rope','M6 3v6M18 3v6M6 9c0 12 12 12 12 0'],['roller','Foam roller','M5 9h14a3 3 0 0 1 0 6H5a3 3 0 0 1 0-6zM5 9a3 3 0 0 1 0 6'],['ball','Exercise ball','M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM5 8c4 3 10 3 14 0M5 16c4-3 10-3 14 0'],['sliders','Sliders','M4 15c0-4 16-4 16 0s-16 4-16 0zM8 15c0-1.5 8-1.5 8 0'],['abwheel','Ab wheel','M12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10zM3 12h4M17 12h4']];
const onbEquipOf=(kit)=>kit.includes('dumbbells')?'dumbbells':kit.includes('kettlebell')?'kettlebell':(kit.includes('bands')||kit.includes('ankle'))?'bands':'body';
// food types picked (any number) map onto the stored diet, avoid list and vegan rule
function onbFoodOf(d){ const f=[]; if(d.diet==='nonveg') f.push('nonveg'); if(d.diet!=='veg'&&!d.avoid.includes('eggs')) f.push('eggs'); if(d.rules.includes('vegan')) f.push('vegan'); else f.push('veg'); if(d.diet==='nonveg'&&!d.avoid.includes('seafood')) f.push('seafood'); return f; }
function onbApplyFood(d){ const f=d.food, has=(x)=>f.includes(x), set=(arr,x,on)=>{ const i=arr.indexOf(x); if(on&&i<0) arr.push(x); if(!on&&i>=0) arr.splice(i,1); };
  d.diet=(has('nonveg')||has('seafood'))?'nonveg':has('eggs')?'eggs':'veg';
  set(d.avoid,'eggs',d.diet!=='veg'&&!has('eggs')); set(d.avoid,'seafood',d.diet==='nonveg'&&!has('seafood'));
  set(d.rules,'vegan',has('vegan')&&!has('nonveg')&&!has('eggs')&&!has('seafood')); }
function onbScreens(d){ const s=['hi','goal','why','level','wkType'];
  if(d.wkType!=='none'){ s.push('days','when'); if(d.wkType==='gym') s.push('ownrt'); if(d.wkType==='home'||d.wkType==='sport') s.push('kit'); }
  s.push('body','weight','activity'); if(d.goalType!=='maintain') s.push('pace');
  s.push('food'); if(d.diet!=='veg') s.push('vegdays'); s.push('avoid','rhythm','cuisines','targets'); return s; }
function onbId(){ const s=onbScreens(ONB.d); if(ONB.step>=s.length) ONB.step=s.length-1; return s[ONB.step]; }
function onbOpen(who){ const k=String(who||CLOUD.me.id); const P=PEOPLE[k]; if(!P) return; ONB.who=k; ONB.step=0; ONB.built=false; clearInterval(ONB.timer);
  ONB.d={units:(ONB.d&&ONB.d.units)||'metric', keepMaint:false, name:P.name, sex:P.sex||'x', age:P.age||'', height:P.height||'', kg:P.kg||'', goal:P.goal||'', goalType:P.goalType||'lose', pace:P.pace||0.5, activity:P.activity||'light', diet:P.diet||(S.people[k]&&S.people[k].allVeg?'veg':'nonveg'), vegDays:((S.people[k]&&S.people[k].vegDays)||P.vegDays||[]).slice(), avoid:(P.avoid||[]).slice(), cuisines:(P.cuisines||['in','ca']).slice(), rules:(P.rules||[]).slice(), fastDays:(P.fastDays||[]).slice(), mealsPerDay:P.mealsPerDay||0, why:P.why||'', wkType:P.wkType||'gym', wkDays:P.wkDays!=null?P.wkDays:3, wkTime:P.wkTime||'pm', level:P.level||'some', wkOn:((P.wkOn&&P.wkOn.length===(P.wkDays!=null?P.wkDays:3))?P.wkOn:(DAYSETS[P.wkDays!=null?P.wkDays:3]||[0,2,4])).slice(), equip:P.equip||'dumbbells', kit:(P.kit&&P.kit.length)?P.kit.slice():({dumbbells:['dumbbells'],kettlebell:['kettlebell'],bands:['bands']}[P.equip]||[]), ownRt:hasRoutine(P)?'yes':'no', t:null, notesTitle:P.notesTitle||'', notes:P.notesList||[], steps:P.steps};
  ONB.d.food=onbFoodOf(ONB.d);
  document.getElementById('ovOnb').classList.add('show'); onbRender(); }
function onbRender(){ const d=ONB.d, id=onbId(), list=onbScreens(d), b=document.getElementById('onbBody'); const last=id==='targets';
  document.getElementById('onbTitle').textContent=last?'Your targets':ONB_SEC[ONB_SECOF[id]]; document.getElementById('onbStep').textContent=''; document.getElementById('onbMsg').textContent='';
  document.getElementById('onbBack').textContent=ONB.step?'Back':'Later';
  const fld=(fid,label,unit,val,attrs='')=>`<div class="fld"><span>${label}</span><div><input id="${fid}" type="number" inputmode="decimal" ${attrs} value="${val===''||val==null?'':val}"><small>${unit}</small></div></div>`;
  // progress: one bar per part, filled by the questions answered in it
  const prog=last?'':`<div class="obp" aria-hidden="true">${ONB_SEC.map((_,sec)=>{ const mine=list.filter(x=>ONB_SECOF[x]===sec); const done=mine.filter(x=>list.indexOf(x)<=ONB.step).length; return `<div class="obseg">${mine.map((_,i)=>`<i class="${i<done?'on':''}"></i>`).join('')}</div>`; }).join('')}</div>`;
  const ask=(...lines)=>`<div class="obq"><span class="obav">${ONB_LOGO}</span><div class="obbs">${lines.map(l=>`<div class="obb">${l}</div>`).join('')}</div></div>`;
  const said=(t)=>t?`<div class="oba">${esc(t)}</div>`:'';
  const one=(key,opts)=>{ const cur=opts.find(o=>o[0]===d[key]); return said(cur?cur[1]:'')+`<div class="obcs">${opts.map(([v,t,sub,off,warn])=>`<button type="button" class="obc${d[key]===v?' on':''}${off?' off':''}${warn?' warnopt':''}" ${off?'disabled':''} aria-pressed="${d[key]===v}" data-k="${key}" data-v="${v}"><span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span><i class="obx" aria-hidden="true"></i></button>`).join('')}</div>`; };
  const many=(key,opts,showSaid)=>{ const sel=opts.filter(o=>d[key].includes(o[0])).map(o=>o[1]); return (showSaid?said(sel.length>3?sel.length+' selected':sel.join(', ')):'')+`<div class="obcs">${opts.map(([v,t,sub])=>`<button type="button" class="obc${d[key].includes(v)?' on':''}" aria-pressed="${d[key].includes(v)}" data-mk="${key}" data-v="${v}"><span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span><i class="obx" aria-hidden="true"></i></button>`).join('')}</div>`; };
  const chips=(key,opts)=>`<div class="obchips">${opts.map(([v,t])=>`<button type="button" class="obchip${d[key].includes(v)?' on':''}" aria-pressed="${d[key].includes(v)}" data-mk="${key}" data-v="${v}">${t}</button>`).join('')}</div>`;
  const DN=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  let h='', cta='Continue';
  if(id==='hi'){ cta="Let's build it"; h=ask('Hi, I am your Fitbitly coach.','Give me 3 minutes. I will build a training plan and a meal plan around your goal, your kit and your kitchen.','Everything can be changed later in Profiles.')+`<div class="obhero"><small>WHAT YOU GET</small><div>A week of workouts for your kit</div><div>Daily calories and protein, set carefully</div><div>Progress you can see week by week</div></div>`; }
  if(id==='goal') h=ask('What is your main goal? There is no wrong answer.')+one('goalType',[['lose','Lose fat','Eat a little less, keep lifting to keep your muscle'],['gain','Build muscle','Heavier lifts and a small calorie surplus'],['maintain','Stay here','Hold your weight, get stronger and fitter']]);
  if(id==='why') h=ask('What is behind it? This sets the tone of the daily coaching.')+one('why',[['fat','Look and feel leaner'],['health','A health number','Blood sugar, pressure, cholesterol'],['muscle','Strength and muscle'],['event','An event or date','Wedding, trip, race'],['habit','Eat better, no target']]);
  if(id==='level') h=ask('How much training experience do you have?')+one('level',[['new','New or coming back','First weeks, or back after a long break'],['some','Some experience','A few months in'],['regular','Experienced','A year or more of regular training']]);
  if(id==='wkType') h=ask('How will you train most of the time?','It shapes your day: a workout slot, your steps target and the meals around training.')+one('wkType',[['gym','Gym','Weights and machines'],['home','Home workouts','No bench or bar needed'],['walk','Walking or running'],['yoga','Yoga or stretching'],['sport','A sport','Badminton, cricket, football'],['none','Nothing yet','Start with food and steps']]);
  if(id==='days') h=ask('Which days can you train? Tap the days that really work for you.','Regular beats ambitious.')+said(d.wkOn.length?d.wkOn.slice().sort((a,b)=>a-b).map(i=>DN[i]).join(', '):'')+`<div class="daychips obdays">${DN.map((n,i)=>`<button type="button" data-won="${i}" class="${d.wkOn.includes(i)?'on':''}" aria-pressed="${d.wkOn.includes(i)}">${n}</button>`).join('')}</div><div class="obnote">${d.wkOn.length?d.wkOn.length+(d.wkOn.length===1?' day':' days')+' a week. ':''}${d.wkOn.length>=6?'Keep at least one easy day. Rest is part of the plan.':'The other days are rest days.'}</div>`;
  if(id==='when') h=ask('When do you usually train?')+one('wkTime',[['am','Morning','Before breakfast'],['pm','Evening','After work']]);
  if(id==='ownrt') h=ask('Do you already follow a gym routine?')+one('ownRt',[['no','No, build one for me','A week matched to your goal and days'],['yes','Yes, I have my own','Pick your exercises for each day after setup']]);
  if(id==='kit'){ const sel=ONB_KIT.filter(k=>d.kit.includes(k[0])).map(k=>k[1]); if(!sel.length) cta='Use the basics only';
    h=ask('What else do you have at home?','Tap what you have. The basics are already in your plan.')+said(sel.length>3?sel.length+' selected':sel.join(', '))+`<div class="obcard"><b>Already in your plan</b><span>Bodyweight, a chair and a yoga mat.</span></div><div class="obkit">${ONB_KIT.map(([v,t,p])=>`<button type="button" class="obt${d.kit.includes(v)?' on':''}" aria-pressed="${d.kit.includes(v)}" data-mk="kit" data-v="${v}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg><span>${t}</span></button>`).join('')}</div><div class="obnote">Your plan is built from dumbbells, a kettlebell, bands or bodyweight today. The rest is saved for exercises still to come.</div>`; }
  if(id==='body'){ const imp=d.units==='imp'; const toIn=(cm)=>cm?Math.round(cm/2.54):'';
    h=ask('A few numbers for your calorie and protein targets. They stay private to your household.')+`<div class="daychips mb10"><button type="button" data-u="metric" class="${imp?'':'on'}">cm · kg</button><button type="button" data-u="imp" class="${imp?'on':''}">ft in · lb</button></div>
    <div class="grp mb14"><div class="fld"><span>Name</span><input id="onbName" type="text" maxlength="40" value="${esc(d.name)}" class="w160"></div>${fld('onbAge','Age','years',d.age,'min="18" max="110"')}
    ${imp?`<div class="fld"><span>Height</span><div><input id="onbHft" type="number" inputmode="numeric" min="3" max="8" value="${d.height?Math.floor(toIn(d.height)/12):''}" class="w50"><small>ft</small><input id="onbHin" type="number" inputmode="numeric" min="0" max="11" value="${d.height?toIn(d.height)%12:''}" class="w50"><small>in</small></div></div>`:fld('onbH','Height','cm',d.height,'min="100" max="250"')}</div>
    <div class="obnote left">Body type for the formula</div><div class="daychips">${[['f','Female'],['m','Male'],['x','Prefer not to say']].map(([v,t])=>`<button type="button" data-k="sex" data-v="${v}" class="${d.sex===v?'on':''}" aria-pressed="${d.sex===v}">${t}</button>`).join('')}</div>`; }
  if(id==='weight'){ const imp=d.units==='imp'; const toLb=(kg)=>kg?Math.round(kg*2.2046*10)/10:''; const u=imp?'lb':'kg';
    h=ask('What do you weigh today, and what weight do you want to reach?','Leave the goal the same as today if you want to stay where you are.')+`<div class="grp mb14">${fld('onbW','Weight now',u,imp?toLb(d.kg):d.kg,imp?'min="44" max="660" step="0.1"':'min="20" max="300" step="0.1"')}${fld('onbG','Goal weight',u,imp?toLb(d.goal):d.goal,imp?'min="44" max="660" step="0.1"':'min="20" max="300" step="0.1"')}</div><div class="obcall" id="onbCall" hidden></div>`; }
  if(id==='activity') h=ask('Outside your workouts, how active is a normal day?')+one('activity',[['desk','Mostly seated','Desk job, little walking'],['light','Lightly active','Walks, 2 to 3 workouts a week'],['active','Active','On your feet, or 4 to 5 workouts'],['athlete','Very active','Physical job or daily training']]);
  if(id==='pace'){ const mp=maxPace(d), hp=maxPace(d,true); const opts=[[0.25,'Gentle','0.25 kg a week'],[0.5,'Standard','0.5 kg a week'],[0.75,'Faster','0.75 kg a week']].map(o=>d.goalType==='lose'&&o[0]>hp+0.06?[o[0],o[1],'Not for your stats: it would go below your resting rate',true]:d.goalType==='lose'&&o[0]>mp+0.02?[o[0],o[1],`${o[2]}: above the usual 20 percent cut, so expect hunger; keep protein up and watch the weekly trend`,false,true]:o); if(d.goalType==='lose'&&d.pace>hp+0.06) d.pace=opts.filter(o=>!o[3]).map(o=>o[0]).pop()||0.25;
    h=ask(d.goalType==='gain'?'How fast do you want to gain?':'How fast do you want to go? Slower keeps more muscle, and the cut never goes below your resting rate.')+one('pace',opts); }
  if(id==='food') h=ask('How do you eat at home? Pick every type that applies.','Suggestions and the food list follow this.')+many('food',[['nonveg','Non-veg','Chicken and meat dishes'],['eggs','Eggs','Egg dishes'],['veg','Vegetarian','No meat, fish or eggs'],['vegan','Vegan','No dairy or eggs either'],['seafood','Seafood','Fish and shellfish']],true)+(d.food.includes('seafood')&&!d.food.includes('nonveg')?'<div class="obnote">Fish-only menus are not built yet, so chicken dishes can still show up in suggestions.</div>':'');
  if(id==='vegdays') h=ask('Any vegetarian days? Tap the days you keep meat-free.','Skip this if there are none.')+said(d.vegDays.length?d.vegDays.slice().sort().map(i=>DN[i]).join(', '):'')+`<div class="daychips obdays">${DN.map((n,i)=>`<button type="button" data-day="${i}" class="${d.vegDays.includes(i)?'on':''}" aria-pressed="${d.vegDays.includes(i)}">${n}</button>`).join('')}</div>`;
  if(id==='avoid') h=ask('Anything I should never show you, or rules you follow?','Skip this if there are none.')+`<div class="obnote left">Never show me</div>${chips('avoid',[['beef','Beef'],['pork','Pork'],['dairy','Dairy'],['nuts','Nuts'],['gluten','Gluten'],['soy','Soy']])}<div class="obnote left">Rules I follow</div>${chips('rules',[['halal','Halal'],['jain','Jain'],['lowcarb','Low carb'],['diabetic','Diabetic-friendly']])}`;
  if(id==='rhythm') h=ask('Your day has three meals: breakfast, lunch and dinner.','Any fasting days? Tap them. Skip this if there are none.')+said(d.fastDays.length?d.fastDays.slice().sort().map(i=>DN[i]).join(', '):'')+`<div class="daychips obdays">${DN.map((n,i)=>`<button type="button" data-fast="${i}" class="${d.fastDays.includes(i)?'on':''}" aria-pressed="${d.fastDays.includes(i)}">${n}</button>`).join('')}</div>`;
  if(id==='cuisines'){ cta='Build my plan'; h=ask('Last one. What do you cook and eat? Pick any.','The first one you pick leads the suggestions.')+many('cuisines',[['in','Indian','South and North Indian home food'],['ca','Canadian and American','Home cooking, grocery and chain items'],['med','Mediterranean','Food list growing; menus soon'],['ea','East Asian','Food list growing; menus soon'],['mx','Mexican','Food list growing; menus soon']],true); }
  if(last&&!ONB.built){ // a short build screen, then the targets
    document.getElementById('onbNext').hidden=true; document.getElementById('onbBack').hidden=true; document.getElementById('onbTitle').textContent='';
    b.innerHTML=`<div class="obbuild"><div class="obring"><svg viewBox="0 0 200 200" role="img" aria-label="Building your plan"><circle class="t" cx="100" cy="100" r="86"/><circle class="v" id="onbRing" cx="100" cy="100" r="86" stroke-dasharray="540.4" stroke-dashoffset="540.4" transform="rotate(-90 100 100)"/></svg><b id="onbPct">0%</b></div><small>BUILDING YOUR PLAN</small><h3>This takes a few seconds</h3><span id="onbBuildNote">Matching exercises to your kit</span></div>`;
    let p=0; clearInterval(ONB.timer); ONB.timer=setInterval(()=>{ p+=4; const r=document.getElementById('onbRing'); if(!r||p>=100){ clearInterval(ONB.timer); ONB.built=true; if(document.getElementById('ovOnb').classList.contains('show')&&onbId()==='targets') onbRender(); return; } r.setAttribute('stroke-dashoffset',(540.4*(1-p/100)).toFixed(1)); document.getElementById('onbPct').textContent=p+'%'; document.getElementById('onbBuildNote').textContent=p<35?'Matching exercises to your kit':p<70?'Setting calories and protein':'Laying out your week'; },60);
    return; }
  document.getElementById('onbNext').hidden=false; document.getElementById('onbBack').hidden=false;
  if(last){ cta='Finish'; const t=d.t=computeTargets(d); const cur=PEOPLE[ONB.who]; const had=!!(cur&&(cur.onboarded||ONB.rerun||!(cur.target.k===1900&&cur.target.p===150))); const cmp=(a,b2)=>had&&a!==b2?` <small class="muted">(now ${a})</small>`:'';
    const wk=d.wkType==='none'?'Food and steps':(d.wkDays+'x a week');
    b.innerHTML=`<div class="obplan"><em>Built from your answers</em><h3>Your plan is ready.</h3><div class="obstats"><div><small>TRAINING</small><b>${wk}</b><span>${{gym:'Gym',home:'Home',walk:'Walking or running',yoga:'Yoga',sport:'Sport',none:'Start when ready'}[d.wkType]||''}</span></div><div><small>NUTRITION</small><b>${t.kcal} kcal</b><span>${t.protein} g protein</span></div></div></div>
    <div class="onb-q">Resting rate about ${t.bmr} kcal, maintenance about ${t.maint} kcal. ${d.goalType==='lose'?`At this intake you lose about ${t.weekly} kg a week${t.cutCapped?', the most that keeps you above your resting rate':''}.${t.aggressive?' This is a bigger cut than the usual 20 percent: fine for a few weeks if protein stays at target, but ease off if you feel wiped out or lose more than 1 percent of body weight a week.':''}`:d.goalType==='gain'?'A small surplus so most of the gain is muscle.':'Calories to hold your weight.'} Adjust anything you like.</div>
    <div class="grp"><div class="fld"><span>Calories a day${cmp(cur.target.k,t.kcal)}</span><div><input id="onbKcal" type="number" inputmode="decimal" value="${t.kcal}"><small>kcal</small></div></div><div class="fld"><span>Protein a day${cmp(cur.target.p,t.protein)}</span><div><input id="onbProt" type="number" inputmode="decimal" value="${t.protein}"><small>g</small></div></div>${fld('onbCarb','Carbs max','g',t.carbMax)}${fld('onbFat','Fat max','g',t.fatMax)}${fld('onbSteps','Steps a day','',t.steps)}</div>
    ${had?`<button type="button" class="btn q keepbtn" id="onbKeep">Keep my current targets (${cur.target.k} kcal, ${cur.target.p} g) and save the rest</button>`:''}
    <div class="onb-q mt12">These are estimates. Judge by the weekly weight trend, not single days, and raise calories if you lose faster than 1 percent of body weight a week. If you have a medical condition, are pregnant or breastfeeding, check targets with your doctor.</div>`;
    const keep=document.getElementById('onbKeep'); if(keep) keep.onclick=()=>{ document.getElementById('onbKcal').value=cur.target.k; document.getElementById('onbProt').value=cur.target.p; document.getElementById('onbCarb').value=cur.carbMax; document.getElementById('onbFat').value=cur.fatMax; document.getElementById('onbSteps').value=cur.steps; d.keepMaint=true; document.getElementById('onbNext').click(); }; }
  else b.innerHTML=prog+h;
  document.getElementById('onbNext').textContent=cta;
  const sh=document.querySelector('#ovOnb .sheet'); if(sh&&ONB.lastId!==id) sh.scrollTop=0; ONB.lastId=id;
  b.querySelectorAll('[data-u]').forEach(el=>el.onclick=()=>{ onbRead(); d.units=el.dataset.u; onbRender(); });
  b.querySelectorAll('[data-k]').forEach(el=>el.onclick=()=>{ onbRead(); const v=el.dataset.v, k=el.dataset.k; d[k]=(k==='pace'||k==='mealsPerDay')?+v:v; onbRender(); });
  b.querySelectorAll('[data-mk]').forEach(el=>el.onclick=()=>{ const k=el.dataset.mk, v=el.dataset.v; const i=d[k].indexOf(v); if(i>=0) d[k].splice(i,1); else d[k].push(v); if(k==='food') onbApplyFood(d); onbRender(); });
  b.querySelectorAll('[data-day]').forEach(el=>el.onclick=()=>{ const i=+el.dataset.day; const j=d.vegDays.indexOf(i); if(j>=0) d.vegDays.splice(j,1); else d.vegDays.push(i); onbRender(); });
  b.querySelectorAll('[data-fast]').forEach(el=>el.onclick=()=>{ const i=+el.dataset.fast; const j=d.fastDays.indexOf(i); if(j>=0) d.fastDays.splice(j,1); else d.fastDays.push(i); onbRender(); });
  b.querySelectorAll('[data-won]').forEach(el=>el.onclick=()=>{ const i=+el.dataset.won; const j=d.wkOn.indexOf(i); if(j>=0) d.wkOn.splice(j,1); else d.wkOn.push(i); d.wkDays=d.wkOn.length; onbRender(); });
  if(id==='weight'){ const call=()=>{ onbRead(); const c=document.getElementById('onbCall'); if(!c) return; const kg=+d.kg, g=+d.goal||kg; if(!(kg>=20)){ c.hidden=true; return; } const diff=Math.round((g-kg)*10)/10, imp=d.units==='imp', show=(x)=>imp?(Math.round(Math.abs(x)*2.2046*10)/10)+' lb':Math.abs(x).toFixed(1)+' kg'; const rate=diff<0?0.5:0.25;
      c.hidden=false; c.innerHTML=Math.abs(diff)<0.5?'<b>Keep your weight</b>Calories at maintenance. You lose some fat and add some muscle while the scale stays about the same.':`<b>${diff<0?'Lose':'Gain'} ${show(diff)}, about ${Math.max(1,Math.round(Math.abs(diff)/rate))} weeks</b>${diff<0?'At a steady 0.5 kg a week. Slower keeps more muscle, and you pick the pace next.':'At a steady 0.25 kg a week, so most of the gain is muscle.'}`; };
    ['onbW','onbG'].forEach(x=>{ const el=document.getElementById(x); if(el) el.oninput=call; }); call(); } }
function onbRead(){ const d=ONB.d, id=onbId(); const g=(x)=>{ const el=document.getElementById(x); return el?el.value.trim():null; }; const n=(x)=>{ const v=g(x); return v===null||v===''?'':+v; };
  if(id==='body'&&document.getElementById('onbName')){ d.name=g('onbName')||d.name; d.age=n('onbAge');
    if(d.units==='imp'){ const ft=n('onbHft'), inch=n('onbHin'); d.height=(ft!==''||inch!=='')?Math.round(((+ft||0)*12+(+inch||0))*2.54):''; } else d.height=n('onbH'); }
  if(id==='weight'&&document.getElementById('onbW')){ if(d.units==='imp'){ d.kg=n('onbW')!==''?Math.round(n('onbW')/2.2046*10)/10:''; d.goal=n('onbG')!==''?Math.round(n('onbG')/2.2046*10)/10:''; } else { d.kg=n('onbW'); d.goal=n('onbG'); } }
  if(id==='targets'&&d.t&&document.getElementById('onbKcal')){ d.t.kcal=n('onbKcal')||d.t.kcal; d.t.protein=n('onbProt')||d.t.protein; d.t.carbMax=n('onbCarb')||d.t.carbMax; d.t.fatMax=n('onbFat')||d.t.fatMax; d.t.steps=n('onbSteps')||d.t.steps; } }
function onbValid(){ const d=ONB.d, id=onbId(), msg=document.getElementById('onbMsg');
  if(id==='why'&&!d.why) d.why='habit';
  if(id==='days'&&!(d.wkOn.length>=1)){ msg.textContent='Pick at least one day.'; return false; }
  if(id==='body'){ if(!d.name){ msg.textContent='Name is required.'; return false; } if(!(d.age>=18&&d.age<=110)){ msg.textContent='This app is for adults: age must be 18 or over.'; return false; } if(!(d.height>=100&&d.height<=250)){ msg.textContent=d.units==='imp'?'Enter your height in feet and inches.':'Height in cm, 100 to 250.'; return false; } }
  if(id==='weight'){ if(!(d.kg>=20&&d.kg<=300)){ msg.textContent='Enter your weight.'; return false; } if(!(d.goal>=20&&d.goal<=300)) d.goal=d.kg; }
  if(id==='food'&&!d.food.length){ msg.textContent='Pick at least one.'; return false; }
  if(id==='cuisines'&&!d.cuisines.some(c=>c==='in'||c==='ca')){ msg.textContent=d.cuisines.length?'Pick Indian or Canadian and American too: those have menus today.':'Pick at least one cuisine.'; return false; }
  if(id==='targets'){ const t=d.t; if(!(t.kcal>=800&&t.kcal<=6000)||!(t.protein>=30&&t.protein<=400)){ msg.textContent='Calories 800 to 6000 and protein 30 to 400.'; return false; } }
  return true; }
document.getElementById('onbBack').onclick=async()=>{ if(ONB.step===0){ document.getElementById('ovOnb').classList.remove('show'); const P=PEOPLE[ONB.who]; if(P&&!P.onboarded){ try{ applyMe(await api('profile_put',ONB.who,{profile:Object.assign(profOf(ONB.who),{onboarded:1,cuisines:P.cuisines,avoid:P.avoid,vegDays:P.vegDays||[]})})); }catch(e){} } return; } onbRead(); ONB.step--; onbRender(); };
document.getElementById('onbNext').onclick=async()=>{ onbRead(); if(!onbValid()) return; if(onbId()!=='targets'){ ONB.step++; onbRender(); return; }
  const d=ONB.d, t=d.t, msg=document.getElementById('onbMsg'); msg.textContent='Saving…';
  onbApplyFood(d);
  if(d.rules.includes('vegan')){ d.diet='veg'; ['dairy','eggs'].forEach(x=>{ if(!d.avoid.includes(x)) d.avoid.push(x); }); }
  const homeKit=d.wkType==='home'||d.wkType==='sport';
  const prof={name:d.name, sex:d.sex, age:d.age, height:d.height, kg:d.kg, goal:d.goal, goalType:d.goalType, pace:d.goalType==='maintain'?0:d.pace, activity:d.activity, diet:d.diet, vegDays:d.diet==='veg'?[]:d.vegDays.slice().sort(), avoid:d.avoid, cuisines:d.cuisines, rules:d.rules, fastDays:d.fastDays.slice().sort(), why:d.why||'habit', wkType:d.wkType, wkDays:d.wkType==='none'?0:d.wkOn.length, wkOn:d.wkType==='none'?[]:d.wkOn.slice().sort((a,b)=>a-b), wkTime:d.wkTime, level:d.level, equip:homeKit?onbEquipOf(d.kit):d.equip, kit:d.kit, onboarded:1, kcal:t.kcal, protein:t.protein, floor:Math.max(d.sex==='f'?1200:1500,t.kcal-200), maint:t.maint, pMin:Math.round(t.protein*0.8/5)*5, carbMax:t.carbMax, fatMax:t.fatMax, steps:t.steps, restCut:t.restCut};
  if(d.keepMaint){ const cur=PEOPLE[ONB.who]; prof.floor=cur.floor; prof.pMin=cur.pMin; prof.restCut=cur.restCut; }
  if(d.notesTitle) prof.notesTitle=d.notesTitle; if(d.notes.length) prof.notes=d.notes;
  const cur=PEOPLE[ONB.who]; if(cur&&cur.meals&&cur.mealsCustom) prof.meals=cur.meals;
  try{ const j=await api('profile_put',ONB.who,{profile:prof}); applyMe(j);
    if(homeKit){ try{ localStorage.removeItem('kl-woequip-'+ONB.who); }catch(e){} }
    const prev=S.who; S.who=ONB.who; const ps=PS(); ps.allVeg=d.diet==='veg'; ps.allNonVeg=false; ps.eggsVeg=d.diet==='eggs'; ps.vegDays=prof.vegDays.slice(); ps.seafood=!d.avoid.includes('seafood'); save(); S.who=prev;
    document.getElementById('ovOnb').classList.remove('show'); document.getElementById('ovProf').classList.remove('show'); render(); toast('Targets set'); if(d.wkType==='gym'&&d.ownRt==='yes'&&!hasRoutine(PEOPLE[ONB.who])) setTimeout(()=>rtOpen(ONB.who,true),350); }
  catch(e){ msg.textContent=e.msg||(e.message==='auth'?'Sign in again.':'Could not reach the server.'); } };
document.getElementById('pfOnb').onclick=()=>{ if(!CLOUD.me) return; ONB.rerun=true; onbOpen(CLOUD.me.id); };
// ---- household sheet: members, invites, removal, name ----
async function hhRender(){ const w=document.getElementById('hhList'); const me=CLOUD.me; const owner=me&&me.role==='owner'; const ids=memberIds();
  document.getElementById('hhName').value=CLOUD.household?CLOUD.household.name:''; document.getElementById('hhName').disabled=!owner; document.getElementById('hhNameSave').hidden=!owner; document.getElementById('hhInvite').hidden=!owner; document.getElementById('hhFoot').textContent=owner?'As the owner you can add up to 8 people, edit their profiles and see their logs. Members see the household but only edit their own data.':'Only the household owner can add or remove people.';
  w.innerHTML=ids.map(k=>{ const P=PEOPLE[k]; const mine=String(me.id)===k; const u=photoUrl(k); return `<div class="row dev"><div class="rl"><span class="rico ${u?'img':(P.role==='owner'?'c-blue':'c-green')}" data-av="${k}"><b class="avl">${u?'':esc(P.name.slice(0,1).toUpperCase())}</b></span><div class="devt"><b>${esc(P.name)}${mine?' (you)':''}</b><span>${P.role==='owner'?'Owner':'Member'} · ${esc(P.email||'')}${P.hasPassword?'':' · invite pending'}${P.hasPassword&&!P.verified?' · e-mail not confirmed':''}</span></div></div>${owner&&!mine?(P.hasPassword?`<span class="hhact"><button class="btn q devmv" data-id="${k}" data-n="${esc(P.name)}">Move out</button><button class="btn q danger devrm" data-id="${k}" data-n="${esc(P.name)}" data-p="1">Delete</button></span>`:`<span class="hhact"><button class="btn q devrm" data-id="${k}" data-n="${esc(P.name)}" data-e="${esc(P.email||'')}" data-p="0">Resend</button><button class="btn q danger devrm" data-id="${k}" data-n="${esc(P.name)}" data-p="1">Cancel</button></span>`):''}</div>`; }).join('');
  applyAvatars(w);
  w.querySelectorAll('.devmv').forEach(b=>b.onclick=async()=>{ if(!confirm(`Move ${b.dataset.n} to a household of their own? They keep their account, logs, weights, targets and photo; you stop seeing them. They can join you again later from an invite.`)) return; try{ applyMe(await api('member_move',null,{id:+b.dataset.id})); toast(b.dataset.n+' now has their own household'); }catch(e){ alert(e.msg||'Could not move.'); } hhRender(); });
  w.querySelectorAll('.devrm').forEach(b=>b.onclick=async()=>{ if(b.dataset.p==='1'){ if(!confirm(`Delete ${b.dataset.n}'s account? Their logs, weights, profile and photo are deleted from the server. This cannot be undone. To keep their data, use Move out instead.`)) return; try{ applyMe(await api('member_remove',null,{id:+b.dataset.id})); }catch(e){ alert(e.msg||'Could not remove.'); } }
    else { try{ const j=await api('invite',null,{email:b.dataset.e,name:b.dataset.n}); applyMe(j); showInviteLink(j, b.dataset.n); }catch(e){ alert(e.msg||'Could not send.'); } } hhRender(); }); }
function showInviteLink(j,name){ const msg=document.getElementById('hhMsg'); msg.innerHTML=`${j.existing?`${esc(name)} already has an account. ${j.sent?'An e-mail asks them to join':'The e-mail could not be sent; ask them to open the link below to join'} this household with all their data; nothing changes until they accept.`:(j.sent?'Invite e-mail sent.':'The e-mail could not be sent.')} If it does not arrive, send ${esc(name)} this link yourself (works for 7 days, one use):<br><input class="hhlink" id="hhLink" readonly value="${esc(j.link)}"><button class="btn q" id="hhCopy" type="button">Copy link</button><button class="btn q" id="hhShare" type="button">Share…</button>`;
  document.getElementById('hhCopy').onclick=async()=>{ try{ await navigator.clipboard.writeText(j.link); toast('Link copied'); }catch(e){ const i=document.getElementById('hhLink'); i.select(); document.execCommand('copy'); toast('Link copied'); } };
  const sh=document.getElementById('hhShare'); if(navigator.share) sh.onclick=()=>navigator.share({title:'Fitbitly invite',text:`Set your password for Fitbitly: ${j.link}`}).catch(()=>{}); else sh.hidden=true; }
document.getElementById('openHh').onclick=()=>{ if(!CLOUD.key){ askKey(); return; } document.getElementById('ovSet').classList.remove('show'); document.getElementById('ovHh').classList.add('show'); hhRender(); };
document.getElementById('hhClose').onclick=()=>document.getElementById('ovHh').classList.remove('show');
document.getElementById('hhNameSave').onclick=async()=>{ try{ applyMe(await api('household_put',null,{name:document.getElementById('hhName').value.trim()})); toast('Saved'); hhRender(); }catch(e){ alert(e.msg||'Could not save.'); } };
document.getElementById('hhInviteGo').onclick=async()=>{ const email=document.getElementById('hhEmail').value.trim().toLowerCase(), name=document.getElementById('hhNewName').value.trim(); const msg=document.getElementById('hhMsg'); if(!email||!name){ msg.textContent='Name and e-mail are required.'; return; } msg.textContent='Sending…'; try{ const j=await api('invite',null,{email,name}); applyMe(j); showInviteLink(j,name); document.getElementById('hhEmail').value=''; document.getElementById('hhNewName').value=''; hhRender(); }catch(e){ msg.textContent=e.msg||(e.message==='auth'?'Sign in again.':'Could not reach the server.'); } };
document.getElementById('resendVerify').onclick=async()=>{ try{ const j=await api('resend'); toast(j.sent?'Confirmation e-mail sent':'Could not send'); }catch(e){ toast(e.msg||'Could not send'); } };
document.getElementById('accDelete').onclick=async()=>{ const owner=CLOUD.me&&CLOUD.me.role==='owner'; const pw=prompt(owner?'Delete the whole household, every member and all data? Type your password to confirm.':'Delete your account and all your data? Type your password to confirm.'); if(pw===null||pw==='') return; try{ await api('account_delete',null,{password:pw}); CLOUD.key=''; CLOUD.me=null; try{ ['kl-token','kl-members','kl-meal-v2'].forEach(k=>localStorage.removeItem(k)); }catch(e){} location.replace(location.pathname); }catch(e){ alert(e.msg||'Could not delete.'); } };
['keyIn','keyIn2','keyEmail','keyName','keyHh'].forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{ if(e.key==='Enter') document.getElementById('keyGo').click(); }));
render();
cloudInit();

// Offline: register the service worker (shell cache; api.php stays live)

// ================= v17.2: PULL TO REFRESH =================
// Drag down from the top of the page: pulls the latest data from the server and, if a newer app version has been deployed, reloads into it.
const PTR={y0:null,dy:0,busy:false,el:null};
function ptrInit(){ const el=document.createElement('div'); el.id='ptr'; el.innerHTML='<span class="ptrsp"></span><span class="ptrt">Pull to refresh</span>'; document.body.prepend(el); PTR.el=el;
  const ok=()=>!PTR.busy&&window.scrollY<=0&&!document.querySelector('.ov.show')&&!DEMOMODE;
  document.addEventListener('touchstart',e=>{ if(ok()) { PTR.y0=e.touches[0].clientY; PTR.dy=0; } else PTR.y0=null; },{passive:true});
  document.addEventListener('touchmove',e=>{ if(PTR.y0===null) return; const dy=e.touches[0].clientY-PTR.y0; if(dy<=0||window.scrollY>0){ ptrShow(0); PTR.dy=0; return; } PTR.dy=Math.min(dy,140); ptrShow(PTR.dy); },{passive:true});
  document.addEventListener('touchend',()=>{ if(PTR.y0===null) return; const go=PTR.dy>=70; PTR.y0=null; if(go) ptrRun(); else ptrShow(0); },{passive:true});
}
function ptrShow(dy){ const el=PTR.el; if(!el) return; el.style.height=dy?Math.round(Math.min(dy,80)*0.75)+'px':'0px'; el.style.opacity=dy?Math.min(1,dy/60):0; el.classList.toggle('ready',dy>=70); el.querySelector('.ptrt').textContent=dy>=70?'Release to refresh':'Pull to refresh'; }
async function ptrRun(){ if(PTR.busy) return; PTR.busy=true; const el=PTR.el; el.classList.add('busy'); el.querySelector('.ptrt').textContent='Refreshing…'; el.style.height='60px'; el.style.opacity=1;
  let updated=false;
  try{ if(CLOUD.on&&CLOUD.key&&!isLocked()){ PULLED_AT=0; if(Object.values(CLOUD.dirty).some(Boolean)){ for(const w of Object.keys(CLOUD.dirty)){ if(CLOUD.dirty[w]) await cloudPush(w); } } await cloudPull(); } }catch(e){}
  try{ updated=await checkAppUpdate(); }catch(e){}
  if(!updated){ el.querySelector('.ptrt').textContent='Up to date'; setTimeout(()=>{ el.classList.remove('busy'); ptrShow(0); PTR.busy=false; },700); }
}
// Compares the deployed index.html with the one running; a different asset version means a new deploy. Lets the service worker fetch the new shell, then reloads.
async function checkAppUpdate(){ const cur=(document.querySelector('script[src^="app.js"]')||{}).getAttribute?.('src')||''; const r=await fetch('index.html?fresh='+Date.now(),{cache:'no-store'}); if(!r.ok) return false; const html=await r.text(); const m=html.match(/app\.js\?v=(\d+)/); if(!m||('app.js?v='+m[1])===cur) return false;
  toast('Updating to the new version…'); try{ const reg=await navigator.serviceWorker?.getRegistration(); if(reg){ await reg.update(); await Promise.all(['index.html','app.js?v='+m[1],'app.css?v='+m[1]].map(u=>fetch(u,{cache:'reload'}).catch(()=>{}))); } }catch(e){} setTimeout(()=>location.reload(),600); return true; }
document.addEventListener('DOMContentLoaded',ptrInit);
if('serviceWorker' in navigator && /^https:/.test(location.protocol)){ window.addEventListener('load',()=>{ navigator.serviceWorker.register('sw.js').catch(()=>{}); }); }

// Lock the page behind an open sheet (iOS otherwise scrolls the page and the sheet drifts off screen)
(function(){ let y=0; const sync=()=>{ const open=[...document.querySelectorAll('.ov')].some(o=>o.classList.contains('show')); if(open&&!document.body.classList.contains('lock')){ y=window.scrollY; document.body.style.top=(-y)+'px'; document.body.classList.add('lock'); } else if(!open&&document.body.classList.contains('lock')){ document.body.classList.remove('lock'); document.body.style.top=''; window.scrollTo(0,y); } };
  const mo=new MutationObserver(sync); document.querySelectorAll('.ov').forEach(o=>mo.observe(o,{attributes:true,attributeFilter:['class']})); })();

// ===== Activity log (fix 4b): reads data/audit.log through api.php, signed in only =====
const AU={lines:[],you:'',f:'main'};   // v16.5.6: default view hides routine reads (loaded, checked, opened); 'all' shows everything
const AU_OUT={ok:['OK','ok'],bad_password:['Wrong password','bad'],no_key:['Not signed in','warn'],locked:['Locked out','bad'],rejected:['Data rejected','bad'],bad_body:['Bad request','warn'],too_large:['Too large','warn'],unknown_action:['Unknown request','warn'],bad_request:['Bad request','warn'],bad_token:['Session expired','warn'],pw_locked:['Password tries used up','bad'],bad_code:['Bad invite','bad'],forbidden:['Not allowed','warn'],exists:['Already exists','warn'],bad_email:['Bad e-mail','warn'],mail_failed:['E-mail failed','warn'],unverified:['E-mail not confirmed','warn'],closed:['Sign-up needs an invite','warn'],method:['Bad request','warn']};
const AU_ACT={ping:'Opened the app',target_step:'Changed calorie target',get:'Loaded data',put:'Saved changes',rev:'Checked for changes',audit:'Viewed activity log',login:'Signed in',logout:'Signed out',logout_all:'Signed out other devices',profile_put:'Saved profile',household_put:'Renamed household',invite:'Invited someone',member_move:'Moved someone out',member_remove:'Deleted a member',join_accept:'Joined a household',email_change:'Asked to change e-mail',password_change:'Changed password',photo_put:'Changed photo',photo_del:'Removed photo',account_put:'Saved account',account_delete:'Deleted account',forgot:'Asked for a reset link',reset:'Set a password',verify:'Confirmed e-mail',signup:'Created an account',code_new:'Made a sign-up invite',code_revoke:'Revoked a sign-up invite',security:'Viewed security',households:'Viewed households',sessions:'Viewed devices',revoke:'Signed out a device',unknown:'Unknown request'};
function auDevice(ua){ ua=ua||''; if(/iPhone/.test(ua)) return 'iPhone'; if(/iPad/.test(ua)) return 'iPad'; if(/Android/.test(ua)) return 'Android'; if(/Macintosh/.test(ua)) return 'Mac'; if(/Windows/.test(ua)) return 'Windows PC'; if(/Linux|X11/.test(ua)) return 'Linux'; if(/curl|python|wget/i.test(ua)) return 'Script ('+ua.split('/')[0]+')'; if(/ZAP|nmap|nikto|sqlmap/i.test(ua)) return 'Scanner'; return ua?ua.split(' ')[0]:'Unknown device'; }
function auKind(l){ if(l.action==='ping'||l.outcome==='bad_password'||l.outcome==='no_key'||l.outcome==='locked') return 'signin'; if(l.action==='put') return 'save'; return 'other'; }
function auProblem(l){ return l.outcome!=='ok'&&l.outcome!=='no_key'; }
function auName(u){ return (u&&PEOPLE[u])?PEOPLE[u].name:(u==='invalid'?'Unknown account':(u||'')); }
async function auLoad(){
  const sub=document.getElementById('auSub'); sub.textContent='Loading…';
  try{ const r=await api('audit'); AU.lines=(r.lines||[]).slice().reverse(); AU.you=r.you||''; sub.textContent=`Last ${AU.lines.length} events · log file ${(r.size/1024).toFixed(0)} KB · newest first`; }
  catch(e){ sub.textContent= e.message==='auth'?'Sign in to view the activity log.': e.message==='locked'?'Locked out. Wait 15 minutes.':'Cannot reach the server.'; AU.lines=[]; }
  auRender();
}
function auRender(){
  const day=Date.now()-86400000; const recent=AU.lines.filter(l=>new Date(l.ts).getTime()>day);
  const fails=recent.filter(l=>l.outcome==='bad_password').length, locks=recent.filter(l=>l.outcome==='locked').length, saves=recent.filter(l=>l.action==='put'&&l.outcome==='ok').length, ips=new Set(recent.map(l=>l.ip)).size;
  document.getElementById('auStats').innerHTML=`<div><b>${saves}</b><small>saves, 24 h</small></div><div class="${fails?'bad':''}"><b>${fails}</b><small>wrong passwords</small></div><div class="${locks?'bad':''}"><b>${locks}</b><small>lockouts</small></div><div><b>${ips}</b><small>IP addresses</small></div>`;
  const list=document.getElementById('auList'); const routine=(l)=>l.outcome==='ok'&&(l.action==='get'||l.action==='rev'||l.action==='ping'||l.action==='audit'||l.action==='security'||l.action==='photo'||l.action==='sessions'||l.action==='households'||l.action==='codes'); let rows=AU.lines.filter(l=>AU.f==='all'||(AU.f==='main'?!routine(l):AU.f==='problem'?auProblem(l):auKind(l)===AU.f));
  // collapse runs of the same thing by the same person from the same device within 10 minutes into one row with a count
  const grouped=[]; for(const l of rows){ const g=grouped[grouped.length-1]; if(g&&g.action===l.action&&g.outcome===l.outcome&&g.user===l.user&&g.who===l.who&&g.ip===l.ip&&g.ua===l.ua&&Math.abs(new Date(g.ts)-new Date(l.ts))<600000){ g.n=(g.n||1)+1; } else grouped.push(Object.assign({},l)); } rows=grouped;
  if(!rows.length){ list.innerHTML='<div class="empty">Nothing here yet.</div>'; return; }
  let html='', lastD='';
  for(const l of rows){ const d=new Date(l.ts); const dk=d.toDateString(); if(dk!==lastD){ lastD=dk; const td=new Date().toDateString(), yd=new Date(Date.now()-86400000).toDateString(); html+=`<div class="aud">${dk===td?'Today':dk===yd?'Yesterday':d.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})}</div>`; }
    const o=AU_OUT[l.outcome]||[l.outcome,'warn']; const act=AU_ACT[l.action]||l.action; const who=l.who&&l.who!==l.user&&PEOPLE[l.who]?` for ${PEOPLE[l.who].name}`:'';
    html+=`<div class="aur${l.ip===AU.you?' you':''}"><span class="aut">${d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})}</span><span class="aum">${act}${who}${l.n>1?` <i class="aun">×${l.n}</i>`:''}<small>${auName(l.user)}${l.user?' · ':''}${auDevice(l.ua)} · ${l.ip||''}</small></span><span class="aus ${o[1]}">${o[0]}</span></div>`; }
  list.innerHTML=html;
}
document.getElementById('openAudit').onclick=()=>{ document.getElementById('ovSet').classList.remove('show'); document.getElementById('ovAudit').classList.add('show'); auLoad(); };
document.getElementById('auClose').onclick=()=>document.getElementById('ovAudit').classList.remove('show');
document.getElementById('auRefresh').onclick=auLoad;
document.getElementById('auFil').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; AU.f=b.dataset.f; document.querySelectorAll('#auFil button').forEach(x=>x.classList.toggle('on',x===b)); auRender(); };
document.getElementById('auCsv').onclick=()=>{ const esc=v=>'"'+String(v??'').replace(/"/g,'""')+'"'; const rows=[['Time (local)','Account','Action','For','Result','Device','IP','Revision','Bytes']];
  for(const l of AU.lines){ rows.push([new Date(l.ts).toLocaleString(),auName(l.user),AU_ACT[l.action]||l.action,l.who?auName(l.who):'',(AU_OUT[l.outcome]||[l.outcome])[0],auDevice(l.ua),l.ip||'',l.rev??'',l.bytes??'']); }
  dl(new Blob(['﻿'+rows.map(r=>r.map(esc).join(',')).join('\r\n')],{type:'text/csv'}),'meal-planner-activity-'+ymd(new Date())+'.csv'); };

// ===== keyboard-aware sheets: size the open sheet to the visible viewport so the keyboard never covers the list =====
(function(){ const vv=window.visualViewport; if(!vv) return;
  function fit(){ const ov=document.querySelector('.ov.show'); if(!ov) return; const sh=ov.querySelector('.sheet'); if(!sh) return;
    const kb=window.innerHeight-vv.height>120;   // keyboard (or similar) is up
    ov.style.top=kb?vv.offsetTop+'px':''; ov.style.height=kb?vv.height+'px':''; ov.classList.toggle('kb',kb);
    sh.style.height=kb?vv.height+'px':''; sh.style.maxHeight=kb?vv.height+'px':''; }
  vv.addEventListener('resize',fit); vv.addEventListener('scroll',fit);
  document.addEventListener('focusin',e=>{ if(e.target&&e.target.id==='search'){ setTimeout(()=>{ fit(); const sh=e.target.closest('.sheet'); if(sh) sh.scrollTo({top:e.target.offsetTop-10,behavior:'smooth'}); },250); } });
  document.addEventListener('focusout',()=>setTimeout(fit,100));
})();

(function(){ const bar=document.createElement('div'); bar.id='savebar'; bar.innerHTML='<span></span><button type="button">Retry</button>'; document.body.appendChild(bar); bar.querySelector('button').onclick=()=>{ memberIds().forEach(w=>{ if(CLOUD.dirty[w]) schedulePush(w,0); }); if(!Object.values(CLOUD.dirty).some(Boolean)) cloudPull(); }; })();
