const ingredients = new Map();
const movements = new Map();

ingredients.set(0, `- 2 cornetti (Italian croissants)<br>
- 2 tbsp apricot jam<br>
- 1 egg yolk<br>
- 1 tsp milk<br>
- 1 tsp powdered sugar`);

movements.set(0, `1. Preheat the oven to 180°C.<br>
2. Mix the egg yolk with milk.<br>
3. Lightly brush the cornetti with the mixture.<br>
4. Bake for 5–7 minutes until warm and golden.<br>
5. Serve with apricot jam and powdered sugar.`);

ingredients.set(1, `- 4 eggs<br>
- 50 ml milk<br>
- ½ onion, diced<br>
- 1 tbsp olive oil<br>
- 30 g Parmesan cheese<br>
- Salt and black pepper`);

movements.set(1, `1. Heat olive oil in a frying pan.<br>
2. Add the diced onion and cook for 3 minutes.<br>
3. Beat the eggs with milk, Parmesan, salt and pepper.<br>
4. Pour the egg mixture into the pan.<br>
5. Cook over low heat for 5–7 minutes until almost set.<br>
6. Cover and cook for another 2 minutes.`);

ingredients.set(2, `- 4 eggs<br>
- 200 g canned chopped tomatoes<br>
- 1 garlic clove, minced<br>
- 1 tbsp olive oil<br>
- ½ tsp dried oregano<br>
- Salt and black pepper<br>
- 2 slices of bread`);

movements.set(2, `1. Heat olive oil in a frying pan.<br>
2. Add minced garlic and cook for 30 seconds.<br>
3. Add tomatoes, oregano, salt and pepper.<br>
4. Simmer for 5–7 minutes.<br>
5. Make four small spaces in the sauce and crack an egg into each.<br>
6. Cover and cook for 5–6 minutes until the eggs are set.<br>
7. Serve with toasted bread.`);

ingredients.set(3, `- 4 eggs<br>
- 30 ml milk<br>
- 15 g butter<br>
- Salt and black pepper<br>
- 2 slices of bread`);

movements.set(3, `1. Beat the eggs with milk, salt and pepper.<br>
2. Melt butter in a non-stick frying pan over low heat.<br>
3. Pour in the egg mixture.<br>
4. Stir slowly with a spatula until soft curds form.<br>
5. Remove from heat while the eggs are still slightly creamy.<br>
6. Serve with toasted bread.`);

ingredients.set(4, `- 4 slices of baguette<br>
- 150 g ripe tomatoes<br>
- 1 garlic clove<br>
- 2 tbsp olive oil<br>
- 5 g fresh basil<br>
- Salt and black pepper`);

movements.set(4, `1. Dice the tomatoes and place them in a bowl.<br>
2. Add chopped basil, olive oil, salt and pepper.<br>
3. Toast the baguette slices until golden.<br>
4. Rub one side of each slice with the garlic clove.<br>
5. Spoon the tomato mixture onto the bread.<br>
6. Serve immediately.`);

ingredients.set(5, `- 4 slices of rustic bread<br>
- 150 g ricotta cheese<br>
- 2 tsp honey<br>
- 20 g walnuts<br>
- ½ tsp lemon zest`);

movements.set(5, `1. Toast the bread slices until lightly golden.<br>
2. Spread ricotta evenly over each slice.<br>
3. Drizzle with honey.<br>
4. Sprinkle with chopped walnuts and lemon zest.<br>
5. Serve immediately.`);

ingredients.set(6, `- 4 slices of bread<br>
- 60 g prosciutto<br>
- 60 g mozzarella<br>
- 10 g butter<br>
- 1 tsp olive oil`);

movements.set(6, `1. Place prosciutto and sliced mozzarella between two slices of bread.<br>
2. Spread a little butter on the outside of each sandwich.<br>
3. Heat olive oil in a frying pan.<br>
4. Cook the sandwiches for 2–3 minutes on each side.<br>
5. Press gently until the bread is golden and the cheese melts.<br>
6. Cut in half and serve warm.`);

ingredients.set(7, `- 100 g ricotta<br>
- 1 egg<br>
- 70 g flour<br>
- 60 ml milk<br>
- 1 tbsp sugar<br>
- ½ tsp baking powder<br>
- ½ tsp vanilla extract<br>
- 1 tbsp butter`);

movements.set(7, `1. Mix ricotta, egg, milk, sugar and vanilla.<br>
2. Add flour and baking powder.<br>
3. Stir until a smooth batter forms.<br>
4. Melt a little butter in a frying pan.<br>
5. Pour small portions of batter into the pan.<br>
6. Cook for about 2 minutes on each side.<br>
7. Serve with honey, fruit or jam.`);

ingredients.set(8, `- 120 g flour<br>
- 60 g sugar<br>
- 1 egg<br>
- 50 ml milk<br>
- 40 ml vegetable oil<br>
- ½ tsp baking powder<br>
- ½ tsp vanilla extract<br>
- ½ tsp lemon zest`);

movements.set(8, `1. Preheat the oven to 180°C.<br>
2. Beat the egg with sugar until pale.<br>
3. Add milk, oil, vanilla and lemon zest.<br>
4. Mix in flour and baking powder.<br>
5. Pour the batter into a small greased ring-shaped baking pan.<br>
6. Bake for 25–30 minutes.<br>
7. Allow to cool before serving.`);

ingredients.set(9, `- 150 g flour<br>
- 60 g cold butter<br>
- 50 g sugar<br>
- 1 egg yolk<br>
- ½ tsp vanilla extract<br>
- 100 g fruit jam<br>
- 1–2 tbsp cold water`);

movements.set(9, `1. Mix flour and sugar in a bowl.<br>
2. Add cold butter and rub it into the flour.<br>
3. Add egg yolk, vanilla and enough water to form a dough.<br>
4. Refrigerate the dough for 20 minutes.<br>
5. Preheat the oven to 180°C.<br>
6. Press most of the dough into a small tart pan.<br>
7. Spread jam over the base.<br>
8. Use the remaining dough to make thin strips across the top.<br>
9. Bake for 25–30 minutes until golden.`);


ingredients.set(10, `- 4 lasagna sheets<br>
- 200 g ground beef<br>
- 150 g canned chopped tomatoes<br>
- ½ onion<br>
- ½ carrot<br>
- 1 celery stalk<br>
- 1 tbsp olive oil<br>
- 150 ml milk<br>
- 15 g butter<br>
- 15 g flour<br>
- 40 g grated Parmesan<br>
- Salt and black pepper`);

movements.set(10, `1. Finely chop the onion, carrot and celery.<br>
2. Heat olive oil in a pan and cook the vegetables for 5 minutes.<br>
3. Add ground beef and cook until browned.<br>
4. Add tomatoes, salt and pepper. Simmer for 20 minutes.<br>
5. Melt butter in a saucepan, add flour and stir for 1 minute.<br>
6. Gradually pour in milk, stirring until the sauce thickens.<br>
7. Spread a little meat sauce in a small baking dish.<br>
8. Add lasagna sheets, meat sauce and white sauce in layers.<br>
9. Repeat the layers and finish with white sauce and Parmesan.<br>
10. Bake at 180°C for 30–35 minutes. Let rest before serving.`);

ingredients.set(11, `- 180 g spaghetti<br>
- 80 g guanciale or pancetta<br>
- 2 egg yolks<br>
- 1 whole egg<br>
- 50 g Pecorino Romano<br>
- Black pepper<br>
- Salt for pasta water`);

movements.set(11, `1. Bring a pot of salted water to a boil.<br>
2. Cook spaghetti according to the package instructions until al dente.<br>
3. Cut guanciale into small pieces.<br>
4. Fry it in a pan until golden and crisp.<br>
5. Mix egg yolks, whole egg, grated Pecorino and black pepper in a bowl.<br>
6. Reserve a little pasta water, then drain the spaghetti.<br>
7. Add spaghetti to the pan with guanciale and remove from heat.<br>
8. Stir in the egg mixture, adding a little pasta water until creamy.<br>
9. Serve immediately with extra Pecorino and black pepper.`);

ingredients.set(12, `- 180 g pasta<br>
- 30 g fresh basil<br>
- 30 g Parmesan<br>
- 20 g pine nuts<br>
- 1 garlic clove<br>
- 60 ml olive oil<br>
- Salt<br>
- 1 tbsp pasta water`);

movements.set(12, `1. Bring salted water to a boil and cook the pasta until al dente.<br>
2. Place basil, Parmesan, pine nuts and garlic in a blender.<br>
3. Add olive oil and blend until smooth.<br>
4. Add a little pasta water if the pesto is too thick.<br>
5. Drain the pasta, reserving some cooking water.<br>
6. Mix the pasta with the pesto.<br>
7. Serve with extra Parmesan and a few basil leaves..`);

ingredients.set(13, `- 180 g penne<br>
- 250 g canned chopped tomatoes<br>
- 2 garlic cloves<br>
- 2 tbsp olive oil<br>
- ½ tsp chili flakes<br>
- 1 tbsp chopped parsley<br>
- Salt<br>
- 20 g Parmesan`);

movements.set(13, `1. Cook penne in salted boiling water until al dente.<br>
2. Heat olive oil in a pan.<br>
3. Add minced garlic and chili flakes. Cook for 30 seconds.<br>
4. Add chopped tomatoes and salt.<br>
5. Simmer for 10–12 minutes.<br>
6. Drain the pasta and add it to the sauce.<br>
7. Toss until evenly coated.<br>
8. Sprinkle with parsley and Parmesan before serving.`);

ingredients.set(14, `- 180 g spaghetti<br>
- 300 g canned peeled tomatoes<br>
- 2 garlic cloves<br>
- 2 tbsp olive oil<br>
- 5 g fresh basil<br>
- 20 g Parmesan<br>
- Salt and black pepper`);

movements.set(14, `1. Cook spaghetti in salted boiling water until al dente.<br>
2. Heat olive oil in a saucepan.<br>
3. Add garlic and cook until fragrant.<br>
4. Add tomatoes, salt and pepper.<br>
5. Simmer for 15 minutes, breaking up the tomatoes with a spoon.<br>
6. Remove the garlic if desired.<br>
7. Add the cooked spaghetti to the sauce.<br>
8. Toss with fresh basil and serve with Parmesan.`);

ingredients.set(15, `- 160 g Arborio rice<br>
- 600 ml warm vegetable or chicken stock<br>
- ½ onion<br>
- 30 g butter<br>
- 40 g Parmesan<br>
- A pinch of saffron threads<br>
- 50 ml dry white wine<br>
- Salt`);

movements.set(15, `1. Warm the stock in a saucepan and add the saffron.<br>
2. Finely chop the onion.<br>
3. Melt half the butter in another saucepan.<br>
4. Add the onion and cook until soft.<br>
5. Add the rice and stir for 1–2 minutes.<br>
6. Pour in the white wine and let it evaporate.<br>
7. Add warm stock one ladle at a time, stirring frequently.<br>
8. Continue cooking for about 18 minutes, adding more stock as needed.<br>
9. Remove from heat and stir in the remaining butter and Parmesan.<br>
10. Serve while creamy.`);

ingredients.set(16, `- 300 g potato gnocchi<br>
- 250 g canned chopped tomatoes<br>
- 1 garlic clove<br>
- 1 tbsp olive oil<br>
- 5 g fresh basil<br>
- 30 g Parmesan<br>
- Salt and black pepper`);

movements.set(16, `1. Heat olive oil in a saucepan.<br>
2. Add minced garlic and cook for 30 seconds.<br>
3. Add tomatoes, salt and pepper.<br>
4. Simmer for 10–12 minutes.<br>
5. Bring a pot of salted water to a boil.<br>
6. Add gnocchi and cook according to the package instructions. They are usually ready when they float.<br>
7. Drain the gnocchi and add them to the sauce.<br>
8. Stir gently and add fresh basil.<br>
9. Serve with grated Parmesan.`);

ingredients.set(17, `- 200 g fresh ricotta and spinach ravioli<br>
- 30 g butter<br>
- 6 fresh sage leaves<br>
- 30 g Parmesan<br>
- Salt<br>
- Black pepper`);

movements.set(17, `1. Bring salted water to a boil.<br>
2. Cook ravioli according to the package instructions.<br>
3. Melt butter in a frying pan over low heat.<br>
4. Add sage leaves and cook for 1–2 minutes.<br>
5. Drain the ravioli carefully.<br>
6. Add them to the pan and coat gently with the butter.<br>
7. Serve with Parmesan and black pepper.`);

ingredients.set(18, `- 1 large eggplant<br>
- 250 g tomato passata<br>
- 125 g mozzarella<br>
- 40 g Parmesan<br>
- 1 garlic clove<br>
- 2 tbsp olive oil<br>
- 5 g fresh basil<br>
- Salt<br>
- 2 tbsp flour`);

movements.set(18, `1. Slice the eggplant into rounds about 1 cm thick.<br>
2. Sprinkle with salt and leave for 15 minutes. Pat dry.<br>
3. Lightly coat the slices with flour.<br>
4. Heat olive oil in a pan and cook the eggplant until golden on both sides.<br>
5. In another saucepan, cook garlic with tomato passata for 10 minutes.<br>
6. Spread a little tomato sauce in a small baking dish.<br>
7. Add a layer of eggplant, mozzarella, Parmesan and basil.<br>
8. Repeat the layers and finish with tomato sauce and Parmesan.<br>
9. Bake at 180°C for 25–30 minutes.<br>
10. Let rest for 10 minutes before serving.`);

ingredients.set(19, `- 250 g ground beef<br>
- 30 g breadcrumbs<br>
- 1 egg<br>
- 30 g Parmesan<br>
- 1 garlic clove<br>
- 1 tbsp chopped parsley<br>
- 250 g tomato passata<br>
- 1 tbsp olive oil<br>
- Salt and black pepper`);

movements.set(19, `1. Mix ground beef, breadcrumbs, egg, Parmesan, minced garlic, parsley, salt and pepper.<br>
2. Shape the mixture into small meatballs.<br>
3. Heat olive oil in a frying pan.<br>
4. Brown the meatballs on all sides.<br>
5. Add tomato passata.<br>
6. Cover and simmer for 15–20 minutes until fully cooked.<br>
7. Serve with fresh parsley and bread or pasta.`);

ingredients.set(20, `- 2 veal shanks (about 300 g each)<br>
- 1 small onion<br>
- 1 carrot<br>
- 1 celery stalk<br>
- 200 g canned chopped tomatoes<br>
- 150 ml beef stock<br>
- 100 ml dry white wine<br>
- 2 tbsp flour<br>
- 2 tbsp olive oil<br>
- 20 g butter<br>
- Salt and black pepper<br>
- 1 tsp lemon zest<br>
- 1 tbsp chopped parsley`);

movements.set(20, `1. Season the veal shanks with salt and pepper, then coat lightly with flour.<br>
2. Heat olive oil and butter in a heavy pot.<br>
3. Brown the shanks on both sides, then remove them.<br>
4. Chop the onion, carrot and celery.<br>
5. Cook the vegetables in the same pot for 5 minutes.<br>
6. Pour in the wine and let it reduce slightly.<br>
7. Add tomatoes and beef stock.<br>
8. Return the veal shanks to the pot.<br>
9. Cover and simmer gently for 1½–2 hours until tender.<br>
10. Mix parsley with lemon zest and sprinkle over the meat before serving.`);

ingredients.set(21, `- 400 g chicken thighs or drumsticks<br>
- 200 g canned chopped tomatoes<br>
- ½ onion<br>
- 1 garlic clove<br>
- 50 g black olives<br>
- 100 ml dry white wine<br>
- 1 tbsp olive oil<br>
- 1 sprig rosemary<br>
- 1 tsp dried oregano<br>
- Salt and black pepper`);

movements.set(21, `1. Season the chicken with salt and pepper.<br>
2. Heat olive oil in a large pan.<br>
3. Brown the chicken on all sides, then remove it.<br>
4. Add chopped onion and garlic to the pan.<br>
5. Cook for 3 minutes.<br>
6. Pour in the white wine and let it reduce.<br>
7. Add tomatoes, olives, rosemary and oregano.<br>
8. Return the chicken to the pan.<br>
9. Cover and simmer for 30–35 minutes until fully cooked.<br>
10. Serve with the tomato and olive sauce.`);

ingredients.set(22, `- 2 thin veal cutlets (about 150 g each)<br>
- 2 slices prosciutto<br>
- 4 fresh sage leaves<br>
- 2 tbsp flour<br>
- 20 g butter<br>
- 60 ml dry white wine<br>
- 1 tbsp olive oil<br>
- Black pepper`);

movements.set(22, `1. Place a slice of prosciutto and two sage leaves on each veal cutlet.<br>
2. Secure with toothpicks.<br>
3. Lightly coat the other side of each cutlet with flour.<br>
4. Heat butter and olive oil in a frying pan.<br>
5. Place the cutlets prosciutto-side down and cook for 2 minutes.<br>
6. Turn and cook for another 2 minutes, or until fully cooked.<br>
7. Remove the cutlets from the pan.<br>
8. Pour in the wine and scrape up the browned bits.<br>
9. Simmer briefly until the sauce reduces.<br>
10. Pour the sauce over the veal and serve.`);

ingredients.set(23, `- 1 T-bone steak (about 500–600 g)<br>
- 1 tbsp olive oil<br>
- 1 tsp coarse salt<br>
- ½ tsp black pepper<br>
- 1 sprig rosemary<br>
- ½ lemon`);

movements.set(23, `1. Remove the steak from the refrigerator about 20 minutes before cooking.<br>
2. Pat it dry with paper towels.<br>
3. Rub lightly with olive oil.<br>
4. Heat a grill pan or heavy frying pan until very hot.<br>
5. Cook the steak on both sides, adjusting the time to its thickness and preferred doneness.<br>
6. Check that the center reaches a safe temperature for the desired level of doneness.<br>
7. Let the steak rest for 5–10 minutes.<br>
8. Season with salt and pepper.<br>
9. Slice and serve with rosemary and lemon.`);

ingredients.set(24, `- 2 small sea bream or sea bass fillets (about 150 g each)<br>
- 200 g potatoes<br>
- 1 lemon<br>
- 2 garlic cloves<br>
- 2 tbsp olive oil<br>
- 1 sprig rosemary<br>
- Salt and black pepper`);

movements.set(24, `1. Preheat the oven to 190°C.<br>
2. Slice the potatoes thinly.<br>
3. Arrange them in a baking dish with olive oil, salt and pepper.<br>
4. Bake for 15 minutes.<br>
5. Place the fish fillets over the potatoes.<br>
6. Add sliced lemon, garlic and rosemary.<br>
7. Drizzle with a little more olive oil.<br>
8. Bake for another 12–15 minutes, or until the fish is cooked through and flakes easily.<br>
9. Serve immediately.`);

ingredients.set(25, `- 2 sea bass fillets (about 150 g each)<br>
- 1 lemon<br>
- 20 g butter<br>
- 1 tbsp olive oil<br>
- 1 garlic clove<br>
- 1 tbsp chopped parsley<br>
- Salt and black pepper`);

movements.set(25, `1. Pat the fish fillets dry and season with salt and pepper.<br>
2. Heat olive oil in a frying pan.<br>
3. Place the fillets skin-side down.<br>
4. Cook for 3–4 minutes, then carefully turn them.<br>
5. Cook for another 2–3 minutes, until fully cooked.<br>
6. Remove the fish from the pan.<br>
7. Add butter, minced garlic and lemon juice.<br>
8. Stir for about 30 seconds.<br>
9. Pour the sauce over the fish and garnish with parsley.`);

ingredients.set(26, `- 300 g cleaned squid rings<br>
- 60 g flour<br>
- 30 g cornstarch<br>
- ½ tsp salt<br>
- ½ tsp paprika<br>
- Vegetable oil for frying<br>
- ½ lemon`);

movements.set(26, `1. Pat the squid rings completely dry.<br>
2. Mix flour, cornstarch, salt and paprika.<br>
3. Coat the squid rings in the flour mixture.<br>
4. Heat vegetable oil in a deep pan.<br>
5. Fry the squid in small batches until lightly golden, following safe frying practices.<br>
6. Transfer to paper towels.<br>
7. Serve with lemon wedges.`);

ingredients.set(27, `- 250 g peeled shrimp<br>
- 3 garlic cloves<br>
- 2 tbsp olive oil<br>
- 20 g butter<br>
- ½ lemon<br>
- 1 tbsp chopped parsley<br>
- Salt and black pepper<br>
- A pinch of chili flakes`);

movements.set(27, `1. Pat the shrimp dry.<br>
2. Heat olive oil and butter in a frying pan.<br>
3. Add finely chopped garlic and chili flakes.<br>
4. Cook for about 30 seconds.<br>
5. Add the shrimp and season with salt and pepper.<br>
6. Cook until the shrimp are opaque and fully cooked, turning once.<br>
7. Add lemon juice and chopped parsley.<br>
8. Toss gently and serve immediately.`);

ingredients.set(28, `- 1 large eggplant<br>
- 150 g ricotta<br>
- 100 g tomato passata<br>
- 40 g Parmesan<br>
- 1 garlic clove<br>
- 1 tbsp olive oil<br>
- 5 g fresh basil<br>
- Salt and black pepper`);

movements.set(28, `1. Preheat the oven to 190°C.<br>
2. Slice the eggplant lengthwise into thin strips.<br>
3. Brush with olive oil and bake for 10 minutes until flexible.<br>
4. Mix ricotta with half the Parmesan, salt and pepper.<br>
5. Place a spoonful of filling on each eggplant slice and roll it up.<br>
6. Spread tomato passata in a small baking dish.<br>
7. Arrange the rolls in the dish.<br>
8. Sprinkle with the remaining Parmesan.<br>
9. Bake for 20–25 minutes.<br>
10. Garnish with basil before serving.`);

ingredients.set(29, `- 250 g Italian sausages<br>
- 300 g potatoes<br>
- 1 small onion<br>
- 2 tbsp olive oil<br>
- 1 sprig rosemary<br>
- ½ tsp paprika<br>
- Salt and black pepper`);

movements.set(29, `1. Preheat the oven to 200°C.<br>
2. Cut potatoes into small wedges.<br>
3. Slice the onion.<br>
4. Place potatoes and onion in a baking dish.<br>
5. Add olive oil, rosemary, paprika, salt and pepper.<br>
6. Cut the sausages into large pieces and arrange them among the potatoes.<br>
7. Bake for 30–35 minutes, turning the ingredients halfway through.<br>
8. Check that the sausages are fully cooked and the potatoes are tender.<br>
9. Serve hot.`);


ingredients.set(30, `- 200 g cooked risotto rice, cooled<br>
- 50 g mozzarella<br>
- 40 g breadcrumbs<br>
- 1 egg<br>
- 30 g flour<br>
- 100 g tomato sauce<br>
- Vegetable oil for frying<br>
- Salt and black pepper`);

movements.set(30, `1. Make sure the cooked rice is completely cool.<br>
2. Take a handful of rice and flatten it in your palm.<br>
3. Place a small cube of mozzarella in the center.<br>
4. Shape the rice around the cheese into a ball.<br>
5. Repeat with the remaining rice.<br>
6. Coat each ball in flour, beaten egg and breadcrumbs.<br>
7. Heat vegetable oil in a deep pan.<br>
8. Fry the rice balls in small batches until golden.<br>
9. Drain on paper towels.<br>
10. Serve with warm tomato sauce.`);

ingredients.set(31, `- 180 g cooked risotto rice<br>
- 80 g tomato passata<br>
- 50 g mozzarella<br>
- 30 g grated Parmesan<br>
- 1 egg<br>
- 50 g breadcrumbs<br>
- 25 g flour<br>
- 1 tbsp olive oil<br>
- Salt and black pepper<br>
- Vegetable oil for frying`);

movements.set(31, `1. Heat olive oil in a pan and add tomato passata.<br>
2. Simmer for 5 minutes, then mix with the cooked rice.<br>
3. Add Parmesan, salt and pepper.<br>
4. Allow the mixture to cool completely.<br>
5. Cut mozzarella into small sticks.<br>
6. Take some rice mixture and place mozzarella in the center.<br>
7. Shape into oval croquettes.<br>
8. Coat each croquette in flour, beaten egg and breadcrumbs.<br>
9. Fry until golden and crisp.<br>
10. Drain and serve warm.`);

ingredients.set(32, `- 4 slices of baguette<br>
- 150 g ripe tomatoes<br>
- 1 garlic clove<br>
- 2 tbsp olive oil<br>
- 5 g fresh basil<br>
- Salt and black pepper`);

movements.set(32, `1. Dice the tomatoes and place them in a bowl.<br>
2. Add chopped basil, olive oil, salt and pepper.<br>
3. Toast the baguette slices until golden.<br>
4. Rub one side of each slice with garlic.<br>
5. Spoon the tomato mixture onto the bread.<br>
6. Serve immediately.`);

ingredients.set(33, `- 4 small slices of baguette<br>
- 150 g chicken livers<br>
- ½ small onion<br>
- 1 tbsp olive oil<br>
- 20 g butter<br>
- 50 ml chicken stock<br>
- 1 tsp capers<br>
- 1 tsp chopped parsley<br>
- Salt and black pepper`);

movements.set(33, `1. Finely chop the onion.<br>
2. Heat olive oil in a frying pan and cook the onion until soft.<br>
3. Clean the chicken livers and add them to the pan.<br>
4. Cook until browned and fully cooked through.<br>
5. Add chicken stock and simmer for 3 minutes.<br>
6. Transfer the mixture to a food processor.<br>
7. Add butter, capers, parsley, salt and pepper.<br>
8. Blend into a coarse or smooth spread.<br>
9. Toast the bread slices.<br>
10. Spread the liver mixture over the toast and serve.`);

ingredients.set(34, `- 200 g flour<br>
- 100 ml warm water<br>
- 3 g dry yeast<br>
- 1 tbsp olive oil<br>
- ½ tsp salt<br>
- 100 g mozzarella<br>
- 100 g tomato passata<br>
- 1 tsp dried oregano<br>
- Vegetable oil for frying`);

movements.set(34, `1. Mix warm water, yeast and olive oil.<br>
2. Add flour and salt.<br>
3. Knead until a smooth dough forms.<br>
4. Cover and leave to rise for about 1 hour.<br>
5. Mix tomato passata with oregano.<br>
6. Divide the dough into four balls and roll each into a circle.<br>
7. Add tomato sauce and diced mozzarella to one half of each circle.<br>
8. Fold the dough over and seal the edges firmly.<br>
9. Fry in warm vegetable oil until golden on both sides.<br>
10. Drain on paper towels and serve warm.`);

ingredients.set(35, `- 200 g pizza dough<br>
- 100 g tomato passata<br>
- 100 g mozzarella<br>
- 1 tbsp olive oil<br>
- ½ tsp dried oregano<br>
- 5 g fresh basil<br>
- Salt`);

movements.set(35, `1. Preheat the oven to 200°C.<br>
2. Divide the dough into four small portions.<br>
3. Flatten each portion into a small round shape.<br>
4. Mix tomato passata with olive oil, oregano and salt.<br>
5. Spread the sauce over each dough round.<br>
6. Add small pieces of mozzarella.<br>
7. Bake for 10–15 minutes until the edges are golden.<br>
8. Garnish with fresh basil.`);

ingredients.set(36, `- 16 large pitted green olives<br>
- 100 g ground beef<br>
- 30 g breadcrumbs<br>
- 20 g Parmesan<br>
- ½ small onion<br>
- 1 tbsp olive oil<br>
- 1 egg<br>
- 30 g flour<br>
- 40 g breadcrumbs for coating<br>
- Vegetable oil for frying<br>
- Salt and black pepper`);

movements.set(36, `1. Finely chop the onion.<br>
2. Heat olive oil in a pan and cook the onion until soft.<br>
3. Add ground beef and cook until fully browned.<br>
4. Season with salt and pepper.<br>
5. Allow the mixture to cool.<br>
6. Mix in Parmesan and breadcrumbs.<br>
7. Carefully fill each olive with a little meat mixture.<br>
8. Coat the olives in flour, beaten egg and breadcrumbs.<br>
9. Fry until golden and crisp.<br>
10. Drain on paper towels before serving.`);

ingredients.set(37, `- 1 medium zucchini (about 250 g)<br>
- 1 egg<br>
- 50 g flour<br>
- 30 g Parmesan<br>
- 1 tbsp chopped parsley<br>
- ½ garlic clove<br>
- Salt and black pepper<br>
- 2 tbsp olive oil`);

movements.set(37, `1. Grate the zucchini.<br>
2. Squeeze out as much excess liquid as possible.<br>
3. Mix zucchini with egg, flour, Parmesan, parsley and minced garlic.<br>
4. Season with salt and pepper.<br>
5. Heat olive oil in a frying pan.<br>
6. Spoon small portions of the mixture into the pan.<br>
7. Flatten gently and cook for 2–3 minutes on each side.<br>
8. Transfer to paper towels and serve warm.`);

ingredients.set(38, `- 150 g flour<br>
- 40 ml olive oil<br>
- 50 ml dry white grape juice or water<br>
- ½ tsp fennel seeds<br>
- ½ tsp salt<br>
- A pinch of black pepper`);

movements.set(38, `1. Preheat the oven to 180°C.<br>
2. Mix flour, salt, fennel seeds and pepper.<br>
3. Add olive oil and grape juice or water.<br>
4. Knead until a firm dough forms.<br>
5. Divide into small pieces and roll each into a thin rope.<br>
6. Join the ends to form small rings.<br>
7. Bring a pot of water to a gentle boil.<br>
8. Boil the rings in small batches until they float.<br>
9. Remove and allow them to dry.<br>
10. Bake for 25–30 minutes until crisp and golden.`);

ingredients.set(39, `- 150 g flour<br>
- 90 ml warm water<br>
- 3 g dry yeast<br>
- 1 tbsp olive oil<br>
- ½ tsp salt<br>
- 1 tsp sesame seeds`);

movements.set(39, `1. Mix warm water and yeast.<br>
2. Add flour, olive oil and salt.<br>
3. Knead into a smooth dough.<br>
4. Cover and let rise for 45–60 minutes.<br>
5. Preheat the oven to 190°C.<br>
6. Divide the dough into small pieces.<br>
7. Roll each piece into a thin breadstick.<br>
8. Sprinkle with sesame seeds.<br>
9. Bake for 15–20 minutes until golden and crisp.<br>
10. Allow to cool before serving.`);


ingredients.set(40, `- 150 g all-purpose flour<br>
- 40 ml warm milk<br>
- 35 g sugar<br>
- 1 egg<br>
- 35 g softened butter<br>
- 3 g dry yeast<br>
- 40 g raisins<br>
- 25 g candied orange peel<br>
- 1 tsp vanilla extract<br>
- A pinch of salt`);

movements.set(40, `1. Mix warm milk, yeast and 1 tsp sugar. Leave for 10 minutes until foamy.<br>
2. Combine flour, remaining sugar and salt. Add the egg, vanilla and yeast mixture.<br>
3. Knead the dough, gradually adding softened butter. Continue until smooth and elastic.<br>
4. Fold in raisins and candied orange peel.<br>
5. Cover and let rise for about 1–2 hours, until doubled in size.<br>
6. Place the dough in a small tall baking tin. Let it rise again for 30–45 minutes.<br>
7. Bake at 170°C for 30–35 minutes, until golden and cooked through. Cool before slicing.`);

ingredients.set(41, `- 120 g all-purpose flour<br>
- 45 g softened butter<br>
- 40 g sugar<br>
- 1 egg<br>
- 30 ml warm milk<br>
- 3 g dry yeast<br>
- 1 tsp vanilla extract<br>
- A pinch of salt<br>
- 1 tbsp powdered sugar`);

movements.set(41, `1. Mix warm milk, yeast and 1 tsp sugar. Leave for 10 minutes.<br>
2. Combine flour, remaining sugar and salt. Add the egg, vanilla and yeast mixture.<br>
3. Knead until a dough forms, then gradually work in the softened butter.<br>
4. Cover and let rise for 1–2 hours.<br>
5. Transfer to a small star-shaped baking tin greased with butter.<br>
6. Let rise for another 30–45 minutes.<br>
7. Bake at 170°C for 25–30 minutes. Cool and dust with powdered sugar.`);

ingredients.set(42, `- 150 g all-purpose flour<br>
- 1 egg<br>
- 20 g butter<br>
- 20 g sugar<br>
- ½ tsp baking powder<br>
- ½ tsp vanilla extract<br>
- A pinch of salt<br>
- 80 ml vegetable oil for frying<br>
- 70 g honey<br>
- 20 g colorful sprinkles`);

movements.set(42, `1. Mix flour, sugar, baking powder and salt.<br>
2. Add the egg, softened butter and vanilla. Knead into a smooth dough.<br>
3. Roll the dough into thin ropes and cut them into small pieces.<br>
4. Heat the oil in a deep pan. Fry the dough pieces in small batches until golden.<br>
5. Warm the honey gently in a saucepan.<br>
6. Add the fried dough balls and stir until coated.<br>
7. Arrange on a plate and decorate with sprinkles.`);

ingredients.set(43, `- 100 g honey<br>
- 70 g sugar<br>
- 1 egg white<br>
- 100 g roasted almonds<br>
- ½ tsp vanilla extract<br>
- 2 sheets edible wafer paper`);

movements.set(43, `1. Line a small rectangular container with one sheet of wafer paper.<br>
2. Heat honey and sugar in a saucepan over low heat, stirring until dissolved.<br>
3. In a separate bowl, beat the egg white until soft peaks form.<br>
4. Carefully and gradually pour the hot honey mixture into the egg white while whisking. The mixture will become thick.<br>
5. Fold in the roasted almonds and vanilla.<br>
6. Spread the mixture evenly in the prepared container.<br>
7. Cover with the second wafer sheet, press gently and let cool completely before cutting.`);

ingredients.set(44, `- 100 g almond flour<br>
- 70 g powdered sugar<br>
- 1 egg white<br>
- ½ tsp almond extract<br>
- ½ tsp lemon zest<br>
- A pinch of salt<br>
- Extra powdered sugar for coating`);

movements.set(44, `1. Combine almond flour, powdered sugar and salt.<br>
2. Add the egg white, almond extract and lemon zest.<br>
3. Mix until a soft, slightly sticky dough forms.<br>
4. Cover and refrigerate for at least 1 hour.<br>
5. Shape the dough into small oval cookies and coat them with powdered sugar.<br>
6. Place on a baking tray lined with parchment paper.<br>
7. Bake at 160°C for 15–18 minutes. Let cool before serving.`);

ingredients.set(45, `- 120 g all-purpose flour<br>
- 30 g ground almonds<br>
- 35 g honey<br>
- 25 g sugar<br>
- 15 g cocoa powder<br>
- ½ tsp cinnamon<br>
- ¼ tsp ground cloves<br>
- ½ tsp baking powder<br>
- 30 ml milk<br>
- 40 g dark chocolate`);

movements.set(45, `1. Combine flour, ground almonds, cocoa, sugar, cinnamon, cloves and baking powder.<br>
2. Add honey and milk. Mix into a firm dough.<br>
3. Roll out the dough to about 1 cm thickness.<br>
4. Cut into diamond shapes and place on a lined baking tray.<br>
5. Bake at 180°C for 12–15 minutes.<br>
6. Melt the dark chocolate gently.<br>
7. Once the cookies have cooled, coat the tops with melted chocolate and let it set.`);

ingredients.set(46, `- 120 g all-purpose flour<br>
- 20 ml olive oil<br>
- 45 ml warm water<br>
- 1 tsp sugar<br>
- A pinch of salt<br>
- Vegetable oil for frying<br>
- 50 g honey<br>
- ½ tsp ground cinnamon`);

movements.set(46, `1. Mix flour, sugar and salt in a bowl.<br>
2. Add olive oil and warm water. Knead until smooth.<br>
3. Roll the dough very thinly.<br>
4. Cut into long strips about 3 cm wide.<br>
5. Fold each strip lengthwise and pinch the edges together at regular intervals.<br>
6. Roll the strip into a rose shape, pinching the folds to keep it together.<br>
7. Fry until golden and crisp. Drain on paper towels.<br>
8. Warm the honey with cinnamon and drizzle over the pastries.`);

ingredients.set(47, `- 120 g all-purpose flour<br>
- 20 ml olive oil<br>
- 45 ml warm water<br>
- 1 tsp sugar`);

movements.set(47, `1. Mix flour, olive oil, sugar and warm water. Knead into a smooth dough.<br>
2. Combine mashed chestnuts, chocolate, ground almonds, honey and cinnamon.<br>
3. Roll the dough thinly and cut into small circles.<br>
4. Place a teaspoon of filling in the center of each circle.<br>
5. Fold the dough over and press the edges firmly to seal.<br>
6. Fry in hot oil until golden on both sides.<br>
7. Drain on paper towels and dust with powdered sugar.`);

ingredients.set(48, `- 150 g all-purpose flour<br>
- 1 egg<br>
- 50 g ricotta<br>
- 25 g grated Parmesan<br>
- A pinch of nutmeg<br>
- Salt and black pepper<br>
- 700 ml chicken or vegetable broth<br>
- 1 tsp olive oil`);

movements.set(48, `1. Mix the flour and egg until a firm dough forms. Knead for 5–7 minutes.<br>
2. Cover and rest for 20 minutes.<br>
3. Combine ricotta, Parmesan, nutmeg, salt and pepper.<br>
4. Roll the dough very thinly and cut into small squares.<br>
5. Place a little filling in the center of each square. Fold into triangles, press the edges together, then join the two corners to form small hats.<br>
6. Bring the broth to a gentle boil.<br>
7. Add the cappelletti and cook for 3–5 minutes, or until the pasta is tender.<br>
8. Serve hot in the broth.`);

ingredients.set(49, `- 150 g fresh tortellini<br>
- 700 ml chicken or vegetable broth<br>
- 30 g grated Parmesan<br>
- ½ carrot<br>
- ½ celery stalk<br>
- A small piece of onion<br>
- Salt and black pepper`);

movements.set(49, `1. Dice the carrot, celery and onion.<br>
2. Bring the broth to a boil in a saucepan.<br>
3. Add the vegetables and simmer for 10–12 minutes until tender.<br>
4. Add the tortellini and cook according to the package instructions.<br>
5. Taste and adjust the seasoning.<br>
6. Divide the tortellini and broth between two bowls.<br>
7. Finish with grated Parmesan.`);


ingredients.set(50, `- 180 g spaghetti<br>
- 3 garlic cloves<br>
- 3 tbsp olive oil<br>
- ½ tsp chili flakes<br>
- 2 tbsp chopped fresh parsley<br>
- Salt<br>
- 2 tbsp pasta cooking water`);

movements.set(50, `1. Bring salted water to a boil and cook the spaghetti according to the package instructions.<br>
2. Thinly slice the garlic.<br>
3. Heat olive oil in a pan over low heat. Add the garlic and cook gently until fragrant and lightly golden.<br>
4. Add the chili flakes.<br>
5. Transfer the cooked spaghetti to the pan.<br>
6. Add a little pasta water and toss until the oil forms a light sauce.<br>
7. Stir in the parsley and serve immediately.`);

ingredients.set(51, `- 180 g spaghetti<br>
- 250 g tomato passata<br>
- 1 garlic clove<br>
- 1 tbsp olive oil<br>
- ½ tsp dried oregano<br>
- 4 fresh basil leaves<br>
- 25 g grated Parmesan<br>
- Salt and black pepper`);

movements.set(51, `1. Cook the spaghetti in salted boiling water according to the package instructions.<br>
2. Heat olive oil in a pan and gently cook the garlic for about 30 seconds.<br>
3. Add the tomato passata, oregano, salt and pepper.<br>
4. Simmer for 12–15 minutes, stirring occasionally.<br>
5. Remove the garlic and add the basil leaves.<br>
6. Drain the spaghetti, reserving a little pasta water.<br>
7. Add the spaghetti to the sauce and toss together.<br>
8. Serve with grated Parmesan.`);

ingredients.set(52, `- 180 g penne or spaghetti<br>
- 120 g canned tuna, drained<br>
- 200 g tomato passata<br>
- ½ small onion<br>
- 1 garlic clove<br>
- 1 tbsp olive oil<br>
- ½ tsp dried oregano<br>
- Salt and black pepper`);

movements.set(52, `1. Cook the pasta in salted boiling water according to the package instructions.<br>
2. Finely chop the onion and garlic.<br>
3. Heat olive oil in a pan and cook the onion until soft.<br>
4. Add the garlic and cook for another 30 seconds.<br>
5. Stir in the tomato passata and oregano. Simmer for 8–10 minutes.<br>
6. Add the drained tuna and break it into smaller pieces with a spoon.<br>
7. Cook for another 2–3 minutes.<br>
8. Mix with the drained pasta and serve.`);

ingredients.set(53, `- 180 g spaghetti or fettuccine<br>
- 40 g butter<br>
- 35 g grated Parmesan<br>
- Salt<br>
- Black pepper<br>
- 3 tbsp pasta cooking water`);

movements.set(53, `1. Cook the pasta in salted boiling water until al dente.<br>
2. Melt the butter in a large pan over low heat.<br>
3. Add the drained pasta to the pan.<br>
4. Pour in the pasta cooking water and toss gently.<br>
5. Add the Parmesan gradually, stirring until it melts into a creamy coating.<br>
6. Season with black pepper.<br>
7. Serve immediately with a little extra Parmesan.`);

ingredients.set(54, `- 180 g spaghetti<br>
- 70 g finely grated Pecorino Romano<br>
- 1 tsp freshly ground black pepper<br>
- Salt<br>
- 100 ml pasta cooking water, approximatelyr`);

movements.set(54, `1. Cook the spaghetti in lightly salted boiling water.<br>
2. Toast the black pepper in a dry pan over low heat for about 1 minute.<br>
3. Add a few tablespoons of pasta water to the pan.<br>
4. Mix the grated Pecorino with a little warm pasta water in a bowl to form a thick paste.<br>
5. Transfer the cooked spaghetti to the pan with the pepper.<br>
6. Remove the pan from the heat and allow it to cool briefly.<br>
7. Add the cheese paste and toss quickly, adding pasta water a little at a time until creamy.<br>
8. Serve immediately.`);

ingredients.set(55, `- 120 g small pasta<br>
- 200 g canned chickpeas, drained<br>
- ½ small onion<br>
- 1 garlic clove<br>
- 1 tbsp olive oil<br>
- 500 ml vegetable broth<br>
- ½ tsp dried rosemary<br>
- Salt and black pepper`);

movements.set(55, `1. Finely chop the onion and garlic.<br>
2. Heat olive oil in a saucepan and cook the onion until soft.<br>
3. Add the garlic and rosemary.<br>
4. Add the chickpeas and vegetable broth.<br>
5. Bring to a boil, then simmer for 5 minutes.<br>
6. Mash a few chickpeas with a fork to make the broth thicker.<br>
7. Add the pasta and cook according to its package instructions, stirring regularly.<br>
8. Season with salt and pepper and serve warm.`);

ingredients.set(56, `- 100 g small pasta<br>
- 200 g canned cannellini beans, drained<br>
- ½ carrot<br>
- ½ celery stalk<br>
- ½ small onion<br>
- 1 tbsp olive oil<br>
- 400 ml vegetable broth<br>
- 100 g chopped tomatoes<br>
- Salt and black pepper`);

movements.set(56, `1. Finely dice the carrot, celery and onion.<br>
2. Heat olive oil in a saucepan and cook the vegetables for 5 minutes.<br>
3. Add the chopped tomatoes and cook for another 3 minutes.<br>
4. Pour in the vegetable broth and add the beans.<br>
5. Bring to a boil and simmer for 10 minutes.<br>
6. Mash a few beans to thicken the soup.<br>
7. Add the pasta and cook until tender, following the package instructions.<br>
8. Season with salt and pepper and serve hot.`);

ingredients.set(57, `- 3 eggs<br>
- 200 g potatoes<br>
- ½ small onion<br>
- 25 g grated Parmesan<br>
- 1 tbsp olive oil<br>
- Salt and black pepper<br>
- 1 tbsp chopped parsley`);

movements.set(57, `1. Peel the potatoes and cut them into small cubes.<br>
2. Boil the potatoes for 7–8 minutes until almost tender, then drain.<br>
3. Finely chop the onion.<br>
4. Heat olive oil in a non-stick pan and cook the onion until soft.<br>
5. Add the potatoes and cook for another 3–4 minutes.<br>
6. Beat the eggs with Parmesan, salt, pepper and parsley.<br>
7. Pour the egg mixture over the potatoes.<br>
8. Cook over low heat until the bottom is set, then carefully flip or finish under a grill until fully cooked.`);

ingredients.set(58, `- 3 eggs<br>
- 250 g tomato passata<br>
- ½ small onion<br>
- 1 garlic clove<br>
- 1 tbsp olive oil<br>
- ½ tsp dried oregano<br>
- 4 fresh basil leaves<br>
- Salt and black pepper`);

movements.set(58, `1. Finely chop the onion and garlic.<br>
2. Heat olive oil in a pan and cook the onion until soft.<br>
3. Add the garlic and cook briefly.<br>
4. Pour in the tomato passata and add oregano, salt and pepper.<br>
5. Simmer for 8–10 minutes.<br>
6. Make three small spaces in the sauce and crack an egg into each one.<br>
7. Cover the pan and cook until the egg whites are fully set.<br>
8. Add basil leaves and serve with bread.`);

ingredients.set(59, `- 150 g stale bread<br>
- 2 ripe tomatoes<br>
- ½ cucumber<br>
- ¼ red onion<br>
- 6 fresh basil leaves<br>
- 2 tbsp olive oil<br>
- 1 tbsp red wine vinegar<br>
- Salt and black pepper`);

movements.set(59, `1. Cut the bread into cubes and lightly toast it in a pan or oven.<br>
2. Cut the tomatoes and cucumber into bite-sized pieces.<br>
3. Thinly slice the red onion.<br>
4. Combine the vegetables and bread in a large bowl.<br>
5. Tear the basil leaves and add them to the salad.<br>
6. Mix olive oil, vinegar, salt and pepper.<br>
7. Pour the dressing over the salad and toss gently.<br>
8. Let rest for 10–15 minutes before serving so the bread absorbs the juices.`);



ingredients.set(60, `- 120 g all-purpose flour<br>
- 15 g sugar<br>
- 3 g dry yeast<br>
- 60 ml warm milk<br>
- ½ tsp salt<br>
- 15 g softened butter for the dough<br>
- 70 g cold butter for lamination<br>
- 1 egg for brushing`);

movements.set(60, `1. Mix flour, sugar, yeast, salt and warm milk in a bowl.<br>
2. Add the softened butter and knead until a smooth dough forms.<br>
3. Cover and refrigerate for 30 minutes.<br>
4. Place the cold butter between two sheets of baking paper and roll it into a small rectangle.<br>
5. Roll the dough into a larger rectangle, place the butter in the center and fold the dough over it.<br>
6. Roll gently into a rectangle and fold into thirds. Refrigerate for 20 minutes.<br>
7. Repeat the rolling and folding process two more times, chilling the dough between folds.<br>
8. Roll the dough into a thin rectangle and cut it into two triangles.<br>
9. Roll each triangle from the wide end toward the tip to form a croissant.<br>
10. Place on a baking tray, cover loosely and let rise for about 1 hour.<br>
11. Brush with beaten egg and bake at 190°C for 15–20 minutes until deeply golden.`);

ingredients.set(61, `- 120 g all-purpose flour<br>
- 15 g sugar<br>
- 3 g dry yeast<br>
- 60 ml warm milk<br>
- ½ tsp salt<br>
- 15 g softened butter for the dough<br>
- 70 g cold butter for lamination<br>
- 40 g dark chocolate, cut into small bars<br>
- 1 egg for brushing`);

movements.set(61, `1. Mix flour, sugar, yeast, salt and warm milk.<br>
2. Add softened butter and knead until smooth.<br>
3. Cover and refrigerate for 30 minutes.<br>
4. Roll the cold butter between two sheets of baking paper into a rectangle.<br>
5. Roll the dough into a larger rectangle, place the butter in the center and fold the dough over it.<br>
6. Roll out and fold into thirds. Refrigerate for 20 minutes.<br>
7. Repeat the rolling and folding process two more times, chilling between folds.<br>
8. Roll the dough into a rectangle and cut it into two smaller rectangles.<br>
9. Place chocolate bars near one edge of each piece, fold the dough over them, add another chocolate bar and finish rolling.<br>
10. Place seam-side down on a baking tray and let rise for about 1 hour.<br>
11. Brush with beaten egg and bake at 190°C for 15–20 minutes until golden.`);

ingredients.set(62, `- 120 g all-purpose flour<br>
- 15 g sugar<br>
- 3 g dry yeast<br>
- 60 ml warm milk<br>
- ½ tsp salt<br>
- 15 g softened butter for the dough<br>
- 60 g cold butter for lamination<br>
- 35 g raisins<br>
- 1 egg for brushing<br>
- 100 ml milk for the custard<br>
- 1 egg yolk<br>
- 15 g sugar for the custard<br>
- 1 tsp cornstarch<br>
- ½ tsp vanilla extract`);

movements.set(62, `1. Mix flour, sugar, yeast, salt and warm milk. Add softened butter and knead until smooth.<br>
2. Cover and refrigerate for 30 minutes.<br>
3. Roll the cold butter into a rectangle between baking paper sheets.<br>
4. Enclose the butter in the dough, roll out and fold into thirds. Chill for 20 minutes.<br>
5. Repeat the rolling and folding twice more, chilling between folds.<br>
6. To make the custard, whisk egg yolk, sugar and cornstarch in a small bowl.<br>
7. Heat the milk until warm, then slowly whisk it into the egg mixture.<br>
8. Return to the saucepan and cook over low heat, stirring until thick. Add vanilla and cool completely.<br>
9. Roll the pastry into a rectangle, spread with a thin layer of custard and sprinkle with raisins.<br>
10. Roll tightly into a log and refrigerate for 20 minutes.<br>
11. Cut into two thick spirals and place on a baking tray.<br>
12. Let rise for about 45 minutes, brush with beaten egg and bake at 190°C for 18–22 minutes.`);

ingredients.set(63, `- 150 g all-purpose flour<br>
- 25 g sugar<br>
- 4 g dry yeast<br>
- 2 eggs<br>
- 50 g softened butter<br>
- 30 ml warm milk<br>
- ½ tsp salt<br>
- 1 egg for brushing`);

movements.set(63, `1. Mix warm milk, yeast and a teaspoon of sugar. Leave for 10 minutes.<br>
2. Combine flour, remaining sugar and salt in a bowl.<br>
3. Add the eggs and yeast mixture. Mix until a dough forms.<br>
4. Gradually knead in the softened butter until the dough becomes smooth and elastic.<br>
5. Cover and let rise for about 1 hour, until doubled in size.<br>
6. Divide the dough into two portions and shape into small buns.<br>
7. Place in a greased baking tin and let rise for another 30 minutes.<br>
8. Brush with beaten egg.<br>
9. Bake at 180°C for 20–25 minutes until golden and cooked through.`);

ingredients.set(64, `- 4 slices of French baguette<br>
- 30 g softened butter<br>
- 3 tbsp strawberry or apricot jam`);

movements.set(64, `1. Slice the baguette into four pieces.<br>
2. Toast lightly if desired.<br>
3. Spread each slice with softened butter.<br>
4. Add a layer of jam on top.<br>
5. Arrange on a plate and serve.`);


ingredients.set(65, `- 100 g all-purpose flour<br>
- 50 g cold butter<br>
- 1–2 tbsp cold water<br>
- 75 g bacon, diced<br>
- 2 eggs<br>
- 100 ml heavy cream<br>
- 30 g grated Gruyère cheese (optional)<br>
- Salt and black pepper<br>
- A pinch of nutmeg`);

movements.set(65, `1. Preheat the oven to 180°C.<br>
2. Mix flour and cold butter until crumbly. Add cold water gradually and form a dough.<br>
3. Roll out the dough and press it into a small tart tin. Prick the base with a fork.<br>
4. Bake the pastry for 10 minutes.<br>
5. Fry the diced bacon in a pan until lightly golden, then drain excess fat.<br>
6. Whisk eggs, cream, salt, pepper and nutmeg in a bowl.<br>
7. Spread the bacon over the pastry base and add the cheese if using.<br>
8. Pour the egg mixture over the filling.<br>
9. Bake for 30–35 minutes until the center is set and the top is golden.<br>
10. Let rest for a few minutes before slicing.`);

ingredients.set(66, `- 4 slices of white sandwich bread<br>
- 2 slices of ham<br>
- 60 g grated Gruyère or Emmental cheese<br>
- 20 g butter<br>
- 1 tbsp all-purpose flour<br>
- 100 ml milk<br>
- A pinch of nutmeg<br>
- Salt and black pepper<br>
- 1 tsp Dijon mustard (optional)`);

movements.set(66, `1. Melt 10 g butter in a small saucepan.<br>
2. Stir in the flour and cook for about 1 minute.<br>
3. Gradually whisk in the milk until smooth and thick. Season with salt, pepper and nutmeg.<br>
4. Spread mustard on two slices of bread if desired.<br>
5. Add ham and half of the grated cheese, then cover with the remaining bread slices.<br>
6. Spread the béchamel sauce over the top of each sandwich.<br>
7. Sprinkle with the remaining cheese.<br>
8. Melt the remaining butter in a frying pan and lightly brown the sandwiches on the bottom.<br>
9. Transfer to a baking tray and bake at 200°C for 5–7 minutes, until the cheese is melted and golden.`);

ingredients.set(67, `- 4 slices of white sandwich bread<br>
- 2 slices of ham<br>
- 60 g grated Gruyère or Emmental cheese<br>
- 20 g butter<br>
- 1 tbsp all-purpose flour<br>
- 100 ml milk<br>
- 2 eggs<br>
- A pinch of nutmeg<br>
- Salt and black pepper`);

movements.set(67, `1. Melt 10 g butter in a saucepan and stir in the flour.<br>
2. Cook for 1 minute, then gradually whisk in the milk until a smooth béchamel sauce forms.<br>
3. Season with salt, pepper and nutmeg.<br>
4. Place ham and half of the cheese between two slices of bread to make each sandwich.<br>
5. Spread béchamel sauce over the top and sprinkle with the remaining cheese.<br>
6. Bake at 200°C for 8–10 minutes until the cheese is melted and golden.<br>
7. Meanwhile, melt the remaining butter in a pan and fry the eggs until the whites are fully set.<br>
8. Place one fried egg on each sandwich and serve immediately.`);

ingredients.set(68, `- 2 beef steaks, about 150 g each<br>
- 400 g potatoes<br>
- 2 tbsp vegetable oil<br>
- 20 g butter<br>
- 1 garlic clove<br>
- 1 sprig fresh thyme<br>
- Salt and black pepper`);

movements.set(68, `1. Peel the potatoes and cut them into thin fries.<br>
2. Rinse the fries in cold water and dry them thoroughly with a clean towel.<br>
3. Toss with 1 tablespoon of oil and arrange in a single layer on a baking tray.<br>
4. Bake at 220°C for 25–30 minutes, turning halfway through, until golden and crisp.<br>
5. Season the steaks with salt and black pepper.<br>
6. Heat the remaining oil in a frying pan over medium-high heat.<br>
7. Cook the steaks for a few minutes on each side, adjusting the time to the thickness and desired doneness.<br>
8. Add butter, crushed garlic and thyme to the pan. Spoon the melted butter over the steaks.<br>
9. Let the steaks rest for 5 minutes before serving with the fries.`);

ingredients.set(69, `- 2 chicken thighs<br>
- 80 g bacon, diced<br>
- 100 g mushrooms<br>
- 1 small carrot<br>
- 1 small onion<br>
- 1 garlic clove<br>
- 150 ml dry red wine<br>
- 100 ml chicken stock<br>
- 1 tbsp tomato paste<br>
- 1 tbsp all-purpose flour<br>
- 1 tbsp olive oil<br>
- 1 sprig thyme<br>
- 1 bay leaf<br>
- Salt and black pepper`);

movements.set(69, `1. Season the chicken thighs with salt and pepper.<br>
2. Heat olive oil in a heavy pot and brown the chicken on both sides. Remove and set aside.<br>
3. Add the bacon and cook until lightly crisp.<br>
4. Add chopped onion, carrot, mushrooms and garlic. Cook for 5 minutes.<br>
5. Stir in the tomato paste and flour.<br>
6. Pour in the red wine and chicken stock, stirring to remove any browned bits from the bottom.<br>
7. Return the chicken to the pot and add thyme and bay leaf.<br>
8. Cover and simmer gently for 60–75 minutes, until the chicken is thoroughly cooked and tender.<br>
9. Remove the bay leaf and adjust the seasoning.<br>
10. Serve hot with bread or potatoes.`);

ingredients.set(70, `- 1 duck breast, about 350–400 g<br>
- Salt and black pepper<br>
- 1 sprig fresh thyme<br>
- 1 tsp honey (optional)<br>
- 1 tbsp balsamic vinegar (optional)`);

movements.set(70, `1. Pat the duck breast dry with paper towels.<br>
2. Score the skin in a shallow criss-cross pattern, taking care not to cut into the meat.<br>
3. Season both sides with salt and black pepper.<br>
4. Place the duck breast skin-side down in a cold frying pan.<br>
5. Turn the heat to medium and cook for about 8–12 minutes, allowing the fat to render and the skin to become crisp. Carefully pour off excess fat as needed.<br>
6. Turn the breast over and cook the other side until it reaches a safe internal temperature of 74°C.<br>
7. Add thyme during the final minute of cooking.<br>
8. Transfer to a plate and rest for 5–10 minutes before slicing.<br>
9. If desired, briefly warm honey and balsamic vinegar in the pan to make a simple glaze, then serve with the duck.`);


ingredients.set(71, `- 2 small sole fillets, about 300 g total<br>
- 40 g all-purpose flour<br>
- 30 g butter<br>
- 1 tbsp olive oil<br>
- ½ lemon<br>
- 1 tbsp chopped parsley<br>
- Salt and black pepper`);

movements.set(71, `1. Pat the sole fillets dry and season with salt and pepper.<br>
2. Lightly coat each fillet in flour and shake off the excess.<br>
3. Heat olive oil and half of the butter in a frying pan over medium heat.<br>
4. Cook the fillets for about 2–3 minutes per side, depending on thickness, until golden and fully cooked.<br>
5. Transfer the fish to warm plates.<br>
6. Add the remaining butter to the pan and cook until it turns lightly golden and smells nutty.<br>
7. Stir in lemon juice and chopped parsley.<br>
8. Pour the sauce over the fish and serve immediately.`);

ingredients.set(72, `- 2 chicken thighs<br>
- 1 red bell pepper<br>
- ½ green bell pepper<br>
- 2 tomatoes<br>
- 1 small onion<br>
- 2 garlic cloves<br>
- 1 tbsp olive oil<br>
- 1 tsp sweet paprika<br>
- 100 ml chicken stock<br>
- ½ tsp dried thyme<br>
- Salt and black pepper`);

movements.set(72, `1. Season the chicken thighs with salt, pepper and paprika.<br>
2. Heat olive oil in a deep frying pan or pot.<br>
3. Brown the chicken on both sides, then remove and set aside.<br>
4. Slice the peppers and onion, and chop the garlic and tomatoes.<br>
5. Add the onion and peppers to the same pan and cook for 5–6 minutes.<br>
6. Stir in the garlic, tomatoes and thyme.<br>
7. Pour in the chicken stock and return the chicken to the pan.<br>
8. Cover and simmer gently for 25–30 minutes, until the chicken is fully cooked and tender.<br>
9. Adjust the seasoning and serve with rice or potatoes.`);

ingredients.set(73, `- 400 g rabbit pieces<br>
- 2 tbsp Dijon mustard<br>
- 100 ml chicken stock<br>
- 80 ml heavy cream<br>
- 1 small shallot<br>
- 1 garlic clove<br>
- 1 tbsp olive oil<br>
- 1 sprig thyme<br>
- Salt and black pepper<br>
- 1 tbsp chopped parsley`);

movements.set(73, `1. Season the rabbit pieces with salt and black pepper.<br>
2. Heat olive oil in a heavy pot and brown the rabbit on all sides. Remove and set aside.<br>
3. Add chopped shallot and garlic to the pot and cook for 2 minutes.<br>
4. Stir in the Dijon mustard and chicken stock.<br>
5. Return the rabbit to the pot and add thyme.<br>
6. Cover and simmer gently for 60–70 minutes, until the rabbit is tender and fully cooked.<br>
7. Stir in the cream and simmer uncovered for another 5 minutes.<br>
8. Sprinkle with parsley and serve with potatoes or vegetables.`);

ingredients.set(74, `- 2 veal cutlets, about 120–150 g each<br>
- 40 g all-purpose flour<br>
- 1 egg<br>
- 60 g breadcrumbs<br>
- 25 g butter<br>
- 1 tbsp olive oil<br>
- Salt and black pepper<br>
- ½ lemon`);

movements.set(74, `1. Place the veal cutlets between two sheets of baking paper and gently flatten them to an even thickness.<br>
2. Season with salt and black pepper.<br>
3. Put flour, beaten egg and breadcrumbs into three separate shallow dishes.<br>
4. Coat each cutlet in flour, dip into egg and cover with breadcrumbs.<br>
5. Heat butter and olive oil in a frying pan over medium heat.<br>
6. Cook the cutlets for about 3–4 minutes per side, until golden and fully cooked.<br>
7. Transfer to plates and serve with lemon wedges.`);


ingredients.set(75, `- Water — 60 ml<br>
- Milk — 60 ml<br>
- Butter — 40 g<br>
- All-purpose flour — 75 g<br>
- Eggs — 2<br>
- Gruyère cheese — 60 g<br>
- Salt and black pepper — to taste`);

movements.set(75, `1. Preheat the oven to 200°C.<br>
2. Heat the water, milk, butter and salt in a saucepan until boiling.<br>
3. Add the flour all at once and stir until the dough forms a ball and pulls away from the sides.<br>
4. Remove from the heat and let the dough cool slightly.<br>
5. Add the eggs one at a time, mixing well after each addition.<br>
6. Fold in the grated cheese and black pepper.<br>
7. Place small portions of dough on a baking tray and bake for 20–25 minutes until golden.`);

ingredients.set(76, `- White sandwich bread — 4 slices<br>
- Ham — 2 slices<br>
- Gruyère cheese — 60 g<br>
- Butter — 20 g<br>
- Milk — 40 ml<br>
- All-purpose flour — 1 tsp<br>
- Salt and black pepper — to taste`);

movements.set(76, `1. Melt half the butter in a small saucepan.<br>
2. Add the flour and stir for about one minute.<br>
3. Gradually pour in the milk, stirring until the sauce thickens.<br>
4. Add half the grated cheese, salt and pepper.<br>
5. Spread the sauce over two slices of bread, add the ham and cover with the remaining slices.<br>
6. Cut the sandwiches into small squares or triangles.<br>
7. Sprinkle with the remaining cheese and bake at 200°C for about 10 minutes.`);

ingredients.set(77, `- Puff pastry — 200 g<br>
- Grated hard cheese — 70 g<br>
- Egg — 1<br>
- Dried thyme — ½ tsp<br>
- Black pepper — a pinch`);

movements.set(77, `1. Preheat the oven to 200°C.<br>
2. Roll out the puff pastry into a rectangle.<br>
3. Brush it with beaten egg and sprinkle with grated cheese, thyme and pepper.<br>
4. Cut the pastry into long strips and twist each strip gently.<br>
5. Place the sticks on a baking tray lined with parchment paper.<br>
6. Bake for 12–15 minutes until golden and crisp.`);

ingredients.set(78, `- Puff pastry — 200 g<br>
- Grated hard cheese — 50 g<br>
- Dijon mustard — 1 tbsp<br>
- Dried oregano — ½ tsp<br>
- Egg — 1`);

movements.set(78, `1. Preheat the oven to 200°C.<br>
2. Roll out the puff pastry into a rectangle.<br>
3. Spread the Dijon mustard evenly over the pastry.<br>
4. Sprinkle with grated cheese and oregano.<br>
5. Fold both long edges towards the center until they meet, then fold the pastry in half.<br>
6. Cut into slices about 1 cm thick.<br>
7. Place on a baking tray, brush with beaten egg and bake for 15–18 minutes.`);

ingredients.set(79, `- Shortcrust pastry — 200 g<br>
- Eggs — 2<br>
- Heavy cream — 100 ml<br>
- Ham — 50 g<br>
- Grated cheese — 40 g<br>
- Salt and black pepper — to taste`);

movements.set(79, `1. Preheat the oven to 180°C.<br>
2. Divide the pastry into small portions and press them into mini tartlet tins.<br>
3. Prick the pastry bases with a fork and bake for 8 minutes.<br>
4. Whisk the eggs with the cream, salt and pepper.<br>
5. Add the chopped ham and grated cheese.<br>
6. Pour the mixture into the pastry cases.<br>
7. Bake for 18–20 minutes until the filling is set.`);


ingredients.set(80, `- Eggs — 3<br>
- Sugar — 90 g<br>
- All-purpose flour — 75 g<br>
- Cocoa powder — 15 g<br>
- Baking powder — ½ tsp<br>
- Heavy cream — 150 ml<br>
- Dark chocolate — 100 g<br>
- Butter — 20 g<br>
- Powdered sugar — 1 tbsp`);

movements.set(80, `1. Preheat the oven to 180°C and line a baking tray with parchment paper.<br>
2. Beat the eggs and sugar until pale, thick and fluffy.<br>
3. Sift in the flour, cocoa powder and baking powder, then gently fold together.<br>
4. Spread the batter evenly on the tray and bake for 10–12 minutes.<br>
5. Turn the warm sponge onto a clean kitchen towel dusted with powdered sugar.<br>
6. Carefully roll it up with the towel and leave it to cool.<br>
7. Heat the cream, pour it over the chopped chocolate and stir until smooth. Add the butter.<br>
8. Unroll the sponge, spread half the chocolate cream over it and roll it up again.<br>
9. Cover the cake with the remaining cream and decorate it to resemble a log.`);

ingredients.set(81, `- Puff pastry — 250 g<br>
- Ground almonds — 70 g<br>
- Butter — 50 g<br>
- Sugar — 50 g<br>
- Egg — 1<br>
- Almond extract — ½ tsp<br>
- Egg yolk — 1<br>
- Milk — 1 tsp`);

movements.set(81, `1. Preheat the oven to 190°C.<br>
2. Beat the butter and sugar until creamy.<br>
3. Add the egg, ground almonds and almond extract, then mix into a smooth filling.<br>
4. Cut the puff pastry into two circles of equal size.<br>
5. Spread the almond filling over one circle, leaving a border around the edge.<br>
6. Cover with the second pastry circle and press the edges together firmly.<br>
7. Mix the egg yolk with milk and brush the top of the pastry.<br>
8. Draw a decorative pattern on top with a knife without cutting through the pastry.<br>
9. Bake for 25–30 minutes until puffed and golden.`);

ingredients.set(82, `- All-purpose flour — 150 g<br>
- Honey — 100 g<br>
- Milk — 60 ml<br>
- Brown sugar — 30 g<br>
- Butter — 30 g<br>
- Baking soda — ½ tsp<br>
- Ground cinnamon — ½ tsp<br>
- Ground ginger — ½ tsp<br>
- Ground cloves — a pinch<br>
- Orange zest — 1 tsp`);

movements.set(82, `1. Preheat the oven to 170°C and grease a small loaf tin.<br>
2. Heat the honey, milk, butter and brown sugar in a saucepan until the butter melts.<br>
3. In a bowl, mix the flour, baking soda, cinnamon, ginger, cloves and orange zest.<br>
4. Gradually pour the warm honey mixture into the dry ingredients.<br>
5. Stir until a smooth batter forms.<br>
6. Pour the batter into the prepared tin.<br>
7. Bake for 40–45 minutes, until a skewer inserted into the center comes out clean.<br>
8. Allow the bread to cool before slicing.`);

ingredients.set(83, `- Dark chocolate — 120 g<br>
- Heavy cream — 60 ml<br>
- Butter — 15 g<br>
- Cocoa powder — 2 tbsp<br>
- Vanilla extract — ½ tsp`);

movements.set(83, `1. Finely chop the chocolate and place it in a heatproof bowl.<br>
2. Heat the cream until steaming, then pour it over the chocolate.<br>
3. Leave for one minute, then stir until smooth.<br>
4. Add the butter and vanilla extract and mix until combined.<br>
5. Refrigerate the mixture for about 1–2 hours until firm enough to shape.<br>
6. Roll small portions into balls using your hands or a small spoon.<br>
7. Roll each truffle in cocoa powder and keep refrigerated until serving.`);

ingredients.set(84, `- All-purpose flour — 150 g<br>
- Butter — 75 g<br>
- Sugar — 60 g<br>
- Egg yolk — 1<br>
- Vanilla extract — ½ tsp<br>
- Ground cinnamon — ½ tsp<br>
- Salt — a pinch`);

movements.set(84, `1. Beat the butter and sugar until creamy.<br>
2. Add the egg yolk and vanilla extract and mix well.<br>
3. Add the flour, cinnamon and salt, then mix until a soft dough forms.<br>
4. Wrap the dough and refrigerate for 20 minutes.<br>
5. Preheat the oven to 180°C.<br>
6. Roll out the dough and cut out Christmas shapes using cookie cutters.<br>
7. Place the cookies on a lined baking tray.<br>
8. Bake for 10–12 minutes until the edges are lightly golden.<br>
9. Cool completely before decorating or serving.`);


ingredients.set(85, `- Eggs — 3<br>
- Milk — 2 tbsp<br>
- Grated cheese — 40 g<br>
- Butter — 10 g<br>
- Salt and black pepper — to taste`);

movements.set(85, `1. Crack the eggs into a bowl and add the milk, salt and pepper.<br>
2. Whisk until combined.<br>
3. Melt the butter in a frying pan over medium-low heat.<br>
4. Pour in the egg mixture and cook gently.<br>
5. When the bottom begins to set, sprinkle the cheese over one half.<br>
6. Fold the omelette in half and cook until the cheese melts and the eggs are fully set.<br>
7. Serve immediately.`);

ingredients.set(86, `- Pasta — 180 g<br>
- Butter — 30 g<br>
- Grated Parmesan — 30 g<br>
- Salt — to taste<br>
- Black pepper — to taste`);

movements.set(86, `1. Bring a pot of salted water to a boil.<br>
2. Add the pasta and cook according to the package instructions.<br>
3. Reserve a little pasta water, then drain the pasta.<br>
4. Return the pasta to the pot and add the butter.<br>
5. Stir until the butter melts and coats the pasta.<br>
6. Add the grated Parmesan and a splash of pasta water if needed.<br>
7. Season with black pepper and serve.`);

ingredients.set(87, `- Pasta — 180 g<br>
- Canned chopped tomatoes — 200 g<br>
- Garlic — 1 clove<br>
- Olive oil — 1 tbsp<br>
- Dried oregano — ½ tsp<br>
- Sugar — ½ tsp<br>
- Grated cheese — 30 g<br>
- Salt and black pepper — to taste`);

movements.set(87, `1. Cook the pasta in salted boiling water according to the package instructions.<br>
2. Heat the olive oil in a frying pan.<br>
3. Add the minced garlic and cook briefly until fragrant.<br>
4. Add the chopped tomatoes, oregano, sugar, salt and pepper.<br>
5. Simmer for 10–12 minutes until the sauce thickens.<br>
6. Drain the pasta and mix it with the tomato sauce.<br>
7. Serve with grated cheese.`);

ingredients.set(88, `- White sandwich bread — 4 slices<br>
- Ham — 2 slices<br>
- Gruyère or other melting cheese — 60 g<br>
- Butter — 20 g<br>
- Milk — 50 ml<br>
- Flour — 1 tsp<br>
- Salt and black pepper — to taste`);

movements.set(88, `1. Melt half the butter in a small saucepan.<br>
2. Add the flour and stir for one minute.<br>
3. Gradually pour in the milk, stirring until a smooth sauce forms.<br>
4. Season with salt and pepper.<br>
5. Spread a little sauce on two slices of bread, add the ham and half the cheese.<br>
6. Cover with the remaining bread and spread the rest of the sauce on top.<br>
7. Sprinkle with the remaining cheese.<br>
8. Bake at 200°C for 10–12 minutes until golden and melted.`);

ingredients.set(89, `- White sandwich bread — 4 slices<br>
- Ham — 2 slices<br>
- Grated Gruyère — 60 g<br>
- Eggs — 2<br>
- Butter — 20 g<br>
- Milk — 50 ml<br>
- Flour — 1 tsp<br>
- Salt and black pepper — to taste`);

movements.set(89, `1. Melt half the butter in a saucepan and stir in the flour.<br>
2. Gradually add the milk, stirring until the sauce thickens.<br>
3. Spread some sauce over two slices of bread.<br>
4. Add the ham and half the cheese, then cover with the remaining bread.<br>
5. Spread the remaining sauce over the sandwiches and sprinkle with the rest of the cheese.<br>
6. Bake at 200°C for 10–12 minutes until golden.<br>
7. Meanwhile, melt the remaining butter in a frying pan and fry the eggs until the whites are set.<br>
8. Place one fried egg on each sandwich and serve.`);



ingredients.set(90, `- 4 eggs<br>
- 1 tbsp milk or dashi<br>
- 1 tsp soy sauce<br>
- 1 tsp sugar<br>
- 1 tsp vegetable oil`);

movements.set(90, `1. Beat the eggs with milk or dashi, soy sauce and sugar.<br>
2. Heat a lightly oiled rectangular or non-stick pan over medium-low heat.<br>
3. Pour in a thin layer of egg mixture. When it begins to set, roll it toward one side of the pan.<br>
4. Add another thin layer, lifting the roll so the egg flows underneath. Roll again.<br>
5. Repeat until all the mixture is used. Let it cool slightly, then slice.`);

ingredients.set(91, `- 300 g cooked Japanese short-grain rice<br>
- 2 pasteurized eggs<br>
- 2 tsp soy sauce<br>
- 1 tsp sesame seeds<br>
- 1 spring onion, finely sliced`);

movements.set(91, `1. Divide the freshly cooked, hot rice between two bowls.<br>
2. Place one pasteurized egg on top of each portion.<br>
3. Add soy sauce and sesame seeds.<br>
4. Mix thoroughly until the egg coats the rice evenly.<br>
5. Garnish with sliced spring onion and serve immediately.`);

ingredients.set(92, `- 300 g cooked Japanese rice<br>
- 400 ml brewed green tea or dashi broth<br>
- 80 g cooked salmon, flaked<br>
- 1 sheet nori, cut into thin strips<br>
- 1 tsp soy sauce<br>
- 1 tsp sesame seeds<br>
- 2 tsp chopped spring onion`);

movements.set(92, `1. Divide the cooked rice between two bowls.<br>
2. Place the flaked salmon on top of the rice.<br>
3. Pour hot green tea or dashi broth over the rice.<br>
4. Add soy sauce, nori, sesame seeds and spring onion.<br>
5. Serve immediately while hot.`);

ingredients.set(93, `- 2 eggs, separated<br>
- 50 g all-purpose flour<br>
- 2 tbsp milk<br>
- 2 tbsp sugar<br>
- ½ tsp baking powder<br>
- ½ tsp vanilla extract<br>
- 1 tsp butter for cooking<br>
- Maple syrup or fruit for serving`);

movements.set(93, `1. Mix the egg yolks with milk and vanilla extract.<br>
2. Add flour and baking powder, then mix until smooth.<br>
3. Beat the egg whites until foamy. Gradually add sugar and continue beating until stiff peaks form.<br>
4. Gently fold the egg whites into the yolk mixture.<br>
5. Heat a non-stick pan over low heat and lightly grease it with butter.<br>
6. Spoon the batter into tall rounds. Add a little water to the pan and cover with a lid.<br>
7. Cook slowly, carefully flip the pancakes and cook the other side until fully set.<br>
8. Serve with maple syrup or fruit.`);

ingredients.set(94, `- 100 g all-purpose flour<br>
- 2 eggs<br>
- 50 g sugar<br>
- 1 tbsp honey<br>
- ½ tsp baking powder<br>
- 2 tbsp water<br>
- 100 g sweet red bean paste<br>
- 1 tsp vegetable oil`);

movements.set(94, `1. Beat the eggs with sugar and honey until combined.<br>
2. Add flour and baking powder, then mix until smooth.<br>
3. Stir in the water and let the batter rest for 10 minutes.<br>
4. Heat a lightly oiled non-stick pan over medium-low heat.<br>
5. Pour small circles of batter into the pan and cook until bubbles appear. Flip and cook briefly on the other side.<br>
6. Spread red bean paste over one pancake and cover with another.<br>
7. Press the edges gently together and serve.`);


ingredients.set(95, `- 2 chicken breasts (about 300 g total)<br>
- 50 g all-purpose flour<br>
- 1 egg<br>
- 80 g panko breadcrumbs<br>
- ½ tsp salt<br>
- ¼ tsp black pepper<br>
- Vegetable oil for frying<br>
- 200 g cooked rice<br>
- 100 g shredded cabbage<br>
- 2 tbsp tonkatsu sauce`);

movements.set(95, `1. Flatten the chicken breasts to an even thickness and season with salt and pepper.<br>
2. Prepare three shallow plates: one with flour, one with beaten egg and one with panko breadcrumbs.<br>
3. Coat each chicken breast in flour, dip it into the egg and cover with panko.<br>
4. Heat a layer of vegetable oil in a frying pan over medium heat.<br>
5. Fry the chicken for about 4–6 minutes per side, depending on thickness, until golden and cooked through (74°C in the center).<br>
6. Let the cutlets rest briefly, then slice into strips.<br>
7. Serve with rice, shredded cabbage and tonkatsu sauce.`);

ingredients.set(96, `- 2 pork loin cutlets (about 300 g total)<br>
- 50 g all-purpose flour<br>
- 1 egg<br>
- 80 g panko breadcrumbs<br>
- ½ tsp salt<br>
- ¼ tsp black pepper<br>
- Vegetable oil for frying<br>
- 200 g cooked rice<br>
- 100 g shredded cabbage<br>
- 2 tbsp tonkatsu sauce`);

movements.set(96, `1. Make small cuts along the edges of the pork to prevent it from curling while cooking.<br>
2. Flatten the cutlets gently and season with salt and pepper.<br>
3. Coat each cutlet in flour, dip into beaten egg and cover with panko breadcrumbs.<br>
4. Heat vegetable oil in a frying pan over medium heat.<br>
5. Fry the pork for about 4–5 minutes per side, until golden and fully cooked (63°C followed by a 3-minute rest).<br>
6. Drain on paper towels and slice into strips.<br>
7. Serve with rice, cabbage and tonkatsu sauce.`);

ingredients.set(97, `- 2 cooked pork cutlets, prepared as tonkatsu<br>
- 300 g cooked Japanese rice<br>
- 2 eggs<br>
- 1 small onion, thinly sliced<br>
- 150 ml dashi broth<br>
- 1 tbsp soy sauce<br>
- 1 tbsp mirin<br>
- 1 tsp sugar<br>
- 1 spring onion, sliced`);

movements.set(97, `1. Cut the cooked pork cutlets into strips.<br>
2. Combine dashi, soy sauce, mirin and sugar in a frying pan.<br>
3. Add the sliced onion and simmer for 4–5 minutes until softened.<br>
4. Place the pork cutlet strips over the onion.<br>
5. Beat the eggs lightly and pour them evenly over the pork.<br>
6. Cover and cook over low heat until the egg is fully set.<br>
7. Divide the rice between two bowls and slide the pork and egg mixture on top.<br>
8. Garnish with spring onion and serve.`);

ingredients.set(98, `- 250 g boneless chicken thighs<br>
- 300 g cooked Japanese rice<br>
- 3 eggs<br>
- 1 small onion, thinly sliced<br>
- 150 ml dashi broth<br>
- 1 tbsp soy sauce<br>
- 1 tbsp mirin<br>
- 1 tsp sugar<br>
- 1 spring onion, sliced`);

movements.set(98, `1. Cut the chicken into bite-sized pieces.<br>
2. Combine dashi, soy sauce, mirin and sugar in a frying pan.<br>
3. Add the onion and simmer for 3 minutes.<br>
4. Add the chicken and cook until completely cooked through.<br>
5. Beat the eggs lightly and pour them over the chicken.<br>
6. Cover and cook over low heat until the egg is fully set.<br>
7. Divide the rice between two bowls and place the chicken and egg mixture on top.<br>
8. Garnish with spring onion.`);

ingredients.set(99, `- 250 g thinly sliced beef<br>
- 300 g cooked Japanese rice<br>
- 1 medium onion, thinly sliced<br>
- 150 ml dashi broth<br>
- 2 tbsp soy sauce<br>
- 1 tbsp mirin<br>
- 1 tsp sugar<br>
- 1 tsp grated ginger<br>
- 1 spring onion, sliced`);

movements.set(99, `1. Combine dashi, soy sauce, mirin, sugar and ginger in a saucepan.<br>
2. Add the sliced onion and simmer for 5 minutes until softened.<br>
3. Add the beef in small portions, separating the slices as they cook.<br>
4. Simmer for 5–7 minutes until the beef is fully cooked and tender.<br>
5. Divide the rice between two bowls.<br>
6. Spoon the beef and onions over the rice, adding some cooking sauce.<br>
7. Garnish with spring onion and serve.`);


ingredients.set(100, `- 300 g fresh ramen noodles<br>
- 700 ml chicken broth<br>
- 2 tbsp soy sauce<br>
- 1 tbsp mirin<br>
- 1 tsp sesame oil<br>
- 2 slices cooked chicken<br>
- 2 soft-boiled eggs<br>
- 2 spring onions<br>
- 1 sheet nori`);

movements.set(100, `1. Heat the chicken broth in a saucepan.<br>
2. Add soy sauce, mirin, and sesame oil. Simmer for 5 minutes.<br>
3. Cook the ramen noodles according to the package instructions.<br>
4. Divide the noodles between two bowls and pour the hot broth over them.<br>
5. Add chicken, halved eggs, chopped spring onions, and nori.`);

ingredients.set(101, `- 2 portions ramen noodles<br>
- 700 ml chicken or vegetable broth<br>
- 2 tbsp miso paste<br>
- 1 tbsp soy sauce<br>
- 1 tsp sesame oil<br>
- 100 g mushrooms<br>
- 100 g corn<br>
- 2 soft-boiled eggs<br>
- 1 spring onion`);

movements.set(101, `1. Heat the broth in a saucepan and add the mushrooms.<br>
2. Simmer for about 5 minutes.<br>
3. Mix the miso paste with a little hot broth, then stir it into the saucepan.<br>
4. Add soy sauce and sesame oil. Avoid boiling the broth after adding miso.<br>
5. Cook the noodles according to the package instructions.<br>
6. Divide the noodles and broth between bowls. Add corn, halved eggs, and chopped spring onion.`);

ingredients.set(102, `- 2 portions ramen noodles<br>
- 700 ml chicken broth<br>
- 1 tsp salt, or to taste<br>
- 1 tbsp soy sauce<br>
- 1 tsp sesame oil<br>
- 150 g chicken breast<br>
- 2 soft-boiled eggs<br>
- 1 spring onion<br>
- 1 sheet nori`);

movements.set(102, `1. Cook the chicken breast in the broth until fully cooked.<br>
2. Remove the chicken and slice it into thin pieces.<br>
3. Season the broth with salt, soy sauce, and sesame oil.<br>
4. Cook the ramen noodles according to the package instructions.<br>
5. Divide the noodles and broth between two bowls.<br>
6. Top with chicken, halved eggs, spring onion, and nori.`);

ingredients.set(103, `- 2 portions ramen noodles<br>
- 700 ml prepared tonkotsu broth<br>
- 150 g cooked pork belly or pork slices<br>
- 2 soft-boiled eggs<br>
- 1 spring onion<br>
- 1 sheet nori<br>
- 50 g mushrooms<br>
- 1 tsp sesame oil`);

movements.set(103, `1. Heat the tonkotsu broth in a saucepan.<br>
2. Add the mushrooms and simmer until tender.<br>
3. Cook the ramen noodles according to the package instructions.<br>
4. Warm the cooked pork in the broth.<br>
5. Divide the noodles and broth between two bowls.<br>
6. Add pork, halved eggs, chopped spring onion, and nori.`);

ingredients.set(104, `- 250 g thinly sliced beef<br>
- 150 g firm tofu<br>
- 100 g mushrooms<br>
- 1 small onion<br>
- 100 g napa cabbage<br>
- 100 g shirataki noodles<br>
- 100 ml water<br>
- 3 tbsp soy sauce<br>
- 2 tbsp mirin<br>
- 1 tbsp sugar`);

movements.set(104, `1. Mix water, soy sauce, mirin, and sugar in a small bowl.<br>
2. Cut the tofu, onion, cabbage, and mushrooms into bite-sized pieces.<br>
3. Heat a large pan and briefly sear the beef.<br>
4. Add the vegetables, tofu, and shirataki noodles.<br>
5. Pour in the sauce and simmer until the vegetables are tender and the beef is fully cooked.<br>
6. Serve hot in bowls.`);


ingredients.set(105, `- 120 g all-purpose flour<br>
- 1 tbsp sugar<br>
- 1 tsp baking powder<br>
- 1 egg<br>
- 100 ml milk<br>
- 100 g sweet red bean paste<br>
- 1 tsp vegetable oil`);

movements.set(105, `1. Mix flour, sugar, and baking powder in a bowl.<br>
2. Add the egg and milk, then whisk until smooth.<br>
3. Preheat a taiyaki pan and lightly grease it with oil.<br>
4. Pour batter into the fish-shaped moulds, add a spoonful of red bean paste, and cover with more batter.<br>
5. Close the pan and cook, turning occasionally, until both sides are golden and the pastry is cooked through.`);

ingredients.set(106, `- 100 g glutinous rice flour<br>
- 50 g silken tofu<br>
- 1–2 tbsp water, if needed<br>
- 1 tsp sugar<br>
- 4 wooden skewers`);

movements.set(106, `1. Mix glutinous rice flour, tofu, and sugar in a bowl.<br>
2. Knead until a smooth, soft dough forms, adding a little water if necessary.<br>
3. Divide the dough into small pieces and roll them into balls.<br>
4. Boil the dumplings until they float, then cook for another 2 minutes.<br>
5. Transfer them to cold water and let them cool.<br>
6. Thread three or four dumplings onto each skewer before serving.`);

ingredients.set(107, `- 100 g glutinous rice flour<br>
- 50 g silken tofu<br>
- 1 tbsp soy sauce<br>
- 2 tbsp sugar<br>
- 60 ml water<br>
- 1 tsp cornstarch<br>
- 1 tbsp water for the cornstarch mixture<br>
- 4 wooden skewers`);

movements.set(107, `1. Mix rice flour and tofu until a smooth dough forms.<br>
2. Roll the dough into small balls.<br>
3. Boil the balls until they float, then cook for another 2 minutes.<br>
4. Transfer them to cold water and let them cool slightly.<br>
5. Mix soy sauce, sugar, and 60 ml water in a saucepan. Bring to a gentle simmer.<br>
6. Stir the cornstarch with 1 tablespoon of water and add it to the sauce. Cook until thickened.<br>
7. Thread the dumplings onto skewers and coat them with the glaze.`);

ingredients.set(108, `- 100 g glutinous rice flour<br>
- 30 g sugar<br>
- 150 ml water<br>
- 2 tbsp cornstarch or potato starch for dusting`);

movements.set(108, `1. Mix glutinous rice flour, sugar, and water in a microwave-safe bowl.<br>
2. Cover loosely and microwave for 1 minute.<br>
3. Stir the mixture, then microwave in 30-second intervals, stirring each time, until thick and translucent.<br>
4. Dust a work surface with starch and transfer the warm dough onto it.<br>
5. Let it cool until safe to handle, then divide into small pieces.<br>
6. Shape each piece into a soft, round rice cake and dust lightly with starch.`);

ingredients.set(109, `- 100 g glutinous rice flour<br>
- 30 g sugar<br>
- 150 ml water<br>
- 100 g sweet red bean paste<br>
- 2 tbsp potato starch or cornstarch for dusting`);

movements.set(109, `1. Divide the red bean paste into four small portions and roll them into balls.<br>
2. Mix rice flour, sugar, and water in a microwave-safe bowl.<br>
3. Microwave for 1 minute, stir, then continue in 30-second intervals until the dough becomes thick and translucent.<br>
4. Dust a work surface with starch and transfer the dough onto it.<br>
5. Divide the dough into four pieces and flatten each one into a small circle.<br>
6. Place a red bean paste ball in the centre of each circle and carefully wrap the dough around it.<br>
7. Pinch the edges together and place each daifuku seam-side down.`);


ingredients.set(110, `- 2 eggs<br>
- 60 g sugar<br>
- 60 g cake flour<br>
- 15 g melted butter<br>
- 200 ml whipping cream<br>
- 2 tbsp powdered sugar<br>
- 150 g fresh strawberries<br>
- 1/2 tsp vanilla extract`);

movements.set(110, `1. Preheat the oven to 170°C and line a small round cake tin with parchment paper.<br>
2. Beat the eggs and sugar until pale, thick, and fluffy.<br>
3. Sift in the flour and gently fold it into the egg mixture.<br>
4. Add the melted butter and fold until combined.<br>
5. Pour the batter into the tin and bake for 20–25 minutes, until a skewer inserted in the centre comes out clean.<br>
6. Let the cake cool completely, then slice it horizontally into two layers.<br>
7. Whip the cream with powdered sugar and vanilla until soft peaks form.<br>
8. Spread cream and sliced strawberries between the layers, then cover the cake with the remaining cream and decorate with strawberries.`);

ingredients.set(111, `- 400 g boneless chicken thighs<br>
- 2 tbsp soy sauce<br>
- 1 tbsp sake or water<br>
- 1 tsp grated ginger<br>
- 1 garlic clove, minced<br>
- 4 tbsp potato starch<br>
- 2 tbsp all-purpose flour<br>
- Vegetable oil for frying<br>
- Lemon wedges for serving`);

movements.set(111, `1. Cut the chicken into medium-sized pieces.<br>
2. Mix soy sauce, sake, ginger, and garlic in a bowl.<br>
3. Add the chicken and marinate for 20 minutes.<br>
4. Combine potato starch and flour in a separate bowl.<br>
5. Coat each chicken piece evenly in the flour mixture.<br>
6. Fry in hot oil in batches until golden and fully cooked, reaching 74°C internally.<br>
7. Drain on paper towels and serve with lemon wedges.`);

ingredients.set(112, `- 1 small whole chicken, about 1–1.2 kg<br>
- 2 tbsp olive oil<br>
- 2 garlic cloves, minced<br>
- 1 tsp salt<br>
- 1/2 tsp black pepper<br>
- 1 tsp dried rosemary<br>
- 1 lemon<br>
- 2 medium potatoes<br>
- 1 carrot`);

movements.set(112, `1. Preheat the oven to 190°C.<br>
2. Mix olive oil, garlic, salt, pepper, and rosemary.<br>
3. Rub the seasoning mixture over the chicken, including underneath the skin where possible.<br>
4. Cut the lemon into quarters and place it inside the chicken cavity.<br>
5. Cut the potatoes and carrot into chunks and arrange them around the chicken in a roasting dish.<br>
6. Roast for approximately 70–80 minutes, depending on the chicken's size, until the thickest part reaches 74°C internally.<br>
7. Let the chicken rest for 10 minutes before carving and serving.`);

ingredients.set(113, `- 200 g sushi rice<br>
- 250 ml water<br>
- 2 tbsp rice vinegar<br>
- 1 tbsp sugar<br>
- 1/2 tsp salt<br>
- 100 g sushi-grade salmon or cooked shrimp<br>
- 1/2 cucumber<br>
- 1/2 avocado<br>
- 2 nori sheets<br>
- Soy sauce for serving`);

movements.set(113, `1. Rinse the sushi rice several times until the water becomes mostly clear.<br>
2. Cook the rice with water according to the package instructions.<br>
3. Mix rice vinegar, sugar, and salt, then gently fold the mixture into the warm rice.<br>
4. Let the rice cool to room temperature.<br>
5. Slice the cucumber, avocado, and seafood into suitable pieces.<br>
6. Use the rice and nori to prepare small sushi rolls and nigiri-style pieces with the toppings.<br>
7. Arrange the sushi on a festive serving plate and serve with soy sauce.`);

ingredients.set(114, `- 200 g sushi rice<br>
- 250 ml water<br>
- 2 tbsp rice vinegar<br>
- 1 tbsp sugar<br>
- 1/2 tsp salt<br>
- 50 g sushi-grade salmon<br>
- 50 g cooked shrimp<br>
- 1/2 avocado<br>
- 1 small cucumber<br>
- 1 tsp sesame seeds`);

movements.set(114, `1. Rinse and cook the sushi rice according to the package instructions.<br>
2. Mix rice vinegar, sugar, and salt, then fold into the warm rice.<br>
3. Let the rice cool until it can be handled comfortably.<br>
4. Slice the salmon, shrimp, avocado, and cucumber into thin pieces.<br>
5. Place a topping piece on a small square of plastic wrap.<br>
6. Add a small ball of rice on top, gather the plastic wrap, and twist gently to shape a compact ball.<br>
7. Remove the wrap and arrange the temari sushi on a plate, decorating with sesame seeds.`);


ingredients.set(115, `- 300 g cooked rice, preferably chilled<br>
- 2 eggs<br>
- 1 small carrot<br>
- 50 g frozen peas<br>
- 2 spring onions<br>
- 1 tbsp soy sauce<br>
- 1 tbsp vegetable oil<br>
- Black pepper to taste`);

movements.set(115, `1. Dice the carrot and chop the spring onions.<br>
2. Heat the oil in a large frying pan.<br>
3. Scramble the eggs until just set, then transfer them to a plate.<br>
4. Add the carrot and peas to the pan and stir-fry for 3–4 minutes.<br>
5. Add the rice and break up any large clumps.<br>
6. Stir in the soy sauce, cooked eggs, and spring onions.<br>
7. Season with black pepper and serve hot.`);

ingredients.set(116, `- 300 g cooked Japanese short-grain rice<br>
- 2 tbsp soy sauce<br>
- 1 tsp sesame oil<br>
- 1 tsp sesame seeds<br>
- A little salt`);

movements.set(116, `1. Let the cooked rice cool until it is comfortable to handle but still warm.<br>
2. Wet your hands with water and sprinkle them lightly with salt.<br>
3. Divide the rice into four portions and shape each into a firm triangle or oval.<br>
4. Mix soy sauce and sesame oil in a small bowl.<br>
5. Heat a non-stick frying pan and grill the rice balls on both sides until lightly golden.<br>
6. Brush with the soy sauce mixture and grill briefly until glazed.<br>
7. Sprinkle with sesame seeds and serve.`);

ingredients.set(117, `- 200 g spaghetti or other pasta<br>
- 30 g butter<br>
- 2 tbsp soy sauce<br>
- 100 g mushrooms<br>
- 1 garlic clove<br>
- 2 spring onions<br>
- Black pepper to taste`);

movements.set(117, `1. Cook the pasta according to the package instructions, reserving a little pasta water.<br>
2. Slice the mushrooms and finely chop the garlic.<br>
3. Melt the butter in a frying pan.<br>
4. Add the garlic and mushrooms and cook until the mushrooms are tender.<br>
5. Add the drained pasta and soy sauce.<br>
6. Toss everything together, adding a little pasta water if needed.<br>
7. Season with black pepper and garnish with chopped spring onions.`);

ingredients.set(118, `- 200 g pasta<br>
- 1 tbsp white miso paste<br>
- 30 g butter<br>
- 2 tbsp milk<br>
- 100 g mushrooms<br>
- 1 garlic clove<br>
- 1 tsp soy sauce<br>
- 1 spring onion`);

movements.set(118, `1. Cook the pasta according to the package instructions and reserve some pasta water.<br>
2. Slice the mushrooms and mince the garlic.<br>
3. Melt the butter in a frying pan and cook the mushrooms with garlic until tender.<br>
4. Mix the miso paste with milk and soy sauce until smooth.<br>
5. Add the drained pasta and miso mixture to the pan.<br>
6. Toss over low heat until the sauce coats the pasta, adding pasta water if necessary.<br>
7. Garnish with chopped spring onion.`);

ingredients.set(119, `- 300 g potatoes<br>
- 1/2 carrot<br>
- 1/2 cucumber<br>
- 2 tbsp mayonnaise<br>
- 1 tsp rice vinegar<br>
- 1 boiled egg<br>
- Salt and black pepper to taste`);

movements.set(119, `1. Peel and cut the potatoes into chunks.<br>
2. Boil the potatoes until tender, then drain and mash them roughly.<br>
3. Boil the carrot until tender and cut it into small pieces.<br>
4. Thinly slice the cucumber, sprinkle with salt, and leave for 5 minutes. Squeeze out excess liquid.<br>
5. Let the potatoes cool, then mix them with the carrot and cucumber.<br>
6. Add mayonnaise, rice vinegar, and black pepper.<br>
7. Fold in the chopped boiled egg and serve chilled.`);



ingredients.set(120, `- 400 g cottage cheese<br>
- 1 egg<br>
- 50 g wheat flour<br>
- 30 g sugar<br>
- 1 tsp vanilla sugar<br>
- 2 tbsp sunflower oil<br>
- 50 g sour cream`);

movements.set(120, `1. Mash the cottage cheese in a bowl.<br>
2. Add the egg, sugar, vanilla sugar and flour.<br>
3. Mix everything until a soft dough forms.<br>
4. Shape small round pancakes.<br>
5. Fry them in sunflower oil until golden on both sides.<br>
6. Serve with sour cream.`);

ingredients.set(121, `- 2 eggs <br>
- 250 ml milk <br>
- 100 g flour <br>
- 1 tbsp sugar <br>
- A pinch of salt <br>
- 1 tbsp vegetable oil <br>
- 200 g cottage cheese for filling <br>
- 1 tbsp sugar for filling <br>
- 1 tbsp sour cream`);

movements.set(121, `1. Whisk the eggs with milk, sugar, and salt. <br>
2. Gradually add the flour, mixing until the batter is smooth. Stir in the oil. <br>
3. Heat a lightly greased frying pan and pour in a thin layer of batter. <br>
4. Cook each crepe for about 1 minute per side. <br>
5. Mix the cottage cheese with sugar and sour cream. <br>
6. Place some filling on each crepe, fold or roll it, and serve.`);

ingredients.set(122, `- 500 g potatoes <br>
- 1 small onion <br>
- 1 egg <br>
- 2 tbsp flour <br>
- ½ tsp salt <br>
- A pinch of black pepper <br>
- 3 tbsp vegetable oil for frying`);

movements.set(122, `1. Peel and finely grate the potatoes and onion. <br>
2. Drain excess liquid from the grated mixture. <br>
3. Add the egg, flour, salt, and pepper. Mix well. <br>
4. Heat the oil in a frying pan over medium heat. <br>
5. Spoon small portions of the mixture into the pan and flatten them. <br>
6. Fry for 3–4 minutes on each side until golden and cooked through. <br>
7. Serve hot with sour cream.`);

ingredients.set(123, `- 150 g millet<br>
- 250 g pumpkin<br>
- 400 ml milk<br>
- 200 ml water<br>
- 30 g butter<br>
- 1 tbsp sugar<br>
- 1 pinch salt`);

movements.set(123, `1. Wash the millet thoroughly.<br>
2. Peel and cut the pumpkin into small cubes.<br>
3. Boil the pumpkin in water until slightly soft.<br>
4. Add millet, milk, sugar and salt.<br>
5. Cook over low heat until the millet becomes soft.<br>
6. Add butter and mix gently.<br>
7. Serve warm.`);

ingredients.set(124, `- 120 g pearl barley <br>
- 400 ml water <br>
- 200 ml milk <br>
- 1 tbsp butter <br>
- ½ tsp salt <br>
- 1 tbsp sugar (optional)`);

movements.set(124, `1. Rinse the barley under cold water. <br>
2. Place it in a saucepan with the water and salt. <br>
3. Bring to a boil, then reduce the heat and simmer for about 25 minutes. <br>
4. Add the milk and cook for another 10–15 minutes, stirring occasionally. <br>
5. Stir in the butter and sugar if desired. <br>
6. Let the porridge rest for a few minutes before serving.`);


ingredients.set(125, `- 200 g beef for broth <br>
- 1 medium beetroot <br>
- 1 potato <br>
- 150 g cabbage <br>
- 1 small carrot <br>
- 1 small onion <br>
- 1 tbsp tomato paste <br>
- 1 tbsp vegetable oil <br>
- 1.2 litres water <br>
- 1 tbsp vinegar or lemon juice <br>
- Salt and black pepper <br>
- 1 bay leaf <br>
- Fresh dill and sour cream for serving`);

movements.set(125, `1. Place the beef in a saucepan with water and the bay leaf. Bring to a boil, remove any foam, and simmer until tender, about 60 minutes. <br>
2. Remove the beef, cut it into small pieces, and strain the broth if needed. <br>
3. Grate the beetroot and carrot, and finely chop the onion. <br>
4. Heat the oil in a pan. Cook the onion and carrot for 4–5 minutes. <br>
5. Add the beetroot, tomato paste, and vinegar. Cook for another 8–10 minutes. <br>
6. Dice the potato and shred the cabbage. Add both to the broth and cook for 10 minutes. <br>
7. Add the beetroot mixture and beef. Simmer for another 10–15 minutes until the vegetables are tender. <br>
8. Season with salt and pepper, then serve with sour cream and fresh dill.`);

ingredients.set(126, `- 150 g fresh sorrel <br>
- 2 potatoes <br>
- 1 small carrot <br>
- 1 small onion <br>
- 2 eggs <br>
- 1 tbsp vegetable oil <br>
- 1 litre vegetable or chicken broth <br>
- Salt and black pepper <br>
- Fresh dill <br>
- Sour cream for serving`);

movements.set(126, `1. Boil the eggs separately until hard-boiled, then cool and peel them. <br>
2. Dice the potatoes, grate the carrot, and finely chop the onion. <br>
3. Heat the oil in a saucepan and cook the onion and carrot for 4–5 minutes. <br>
4. Pour in the broth and add the potatoes. Simmer for 15 minutes until tender. <br>
5. Wash and roughly chop the sorrel, then add it to the soup. <br>
6. Cook for another 3–5 minutes and season with salt and pepper. <br>
7. Serve with chopped boiled egg, fresh dill, and sour cream.`);

ingredients.set(127, `- 200 g pork shoulder <br>
- 200 g sauerkraut <br>
- 1 potato <br>
- 1 small carrot <br>
- 1 small onion <br>
- 1 tbsp tomato paste <br>
- 1 tbsp vegetable oil <br>
- 1 litre water or broth <br>
- 1 bay leaf <br>
- Salt and black pepper`);

movements.set(127, `1. Cut the pork into small pieces and place it in a saucepan with water and the bay leaf. <br>
2. Bring to a boil, remove any foam, and simmer for about 40 minutes until the meat is tender. <br>
3. Dice the potato, grate the carrot, and chop the onion. <br>
4. Add the potato to the broth and cook for 10 minutes. <br>
5. Heat the oil in a frying pan and cook the onion and carrot for 4–5 minutes. Stir in the tomato paste. <br>
6. Add the sauerkraut and cook for another 5 minutes. <br>
7. Transfer the vegetables and sauerkraut to the soup. Simmer for 15 minutes until everything is tender. <br>
8. Season with salt and pepper, then serve hot.`);

ingredients.set(128, `- 100 g chicken <br>
- 40 g pearl barley <br>
- 2 pickled cucumbers <br>
- 1 potato <br>
- 1 small carrot <br>
- 1 small onion <br>
- 1 tbsp vegetable oil <br>
- 1 litre water or chicken broth <br>
- 2 tbsp pickle brine <br>
- Salt and black pepper <br>
- Fresh dill`);

movements.set(128, `1. Rinse the pearl barley and cook it in boiling water for about 25 minutes until nearly tender. Drain if necessary. <br>
2. Place the chicken in a saucepan with the broth and simmer for 25–30 minutes until cooked through. <br>
3. Remove the chicken, cut it into small pieces, and return it to the broth. <br>
4. Dice the potato and add it to the saucepan. Cook for 10 minutes. <br>
5. Grate the carrot, chop the onion, and fry them in oil for 4–5 minutes. <br>
6. Grate or finely dice the pickled cucumbers and add them to the frying pan. Cook for another 3 minutes. <br>
7. Add the barley, vegetables, and pickle brine to the soup. Simmer for 5–7 minutes. <br>
8. Season carefully and garnish with fresh dill.`);

ingredients.set(129, `- 300 g white fish fillets or fish pieces <br>
- 2 potatoes <br>
- 1 small carrot <br>
- 1 small onion <br>
- 1 litre water <br>
- 1 bay leaf <br>
- 5 black peppercorns <br>
- Salt to taste <br>
- Fresh parsley or dill`);

movements.set(129, `1. Pour the water into a saucepan and add the bay leaf, peppercorns, and salt. Bring to a boil. <br>
2. Dice the potatoes, slice the carrot, and chop the onion. <br>
3. Add the vegetables to the saucepan and simmer for 12–15 minutes. <br>
4. Cut the fish into medium-sized pieces and carefully add them to the soup. <br>
5. Simmer gently for 8–10 minutes, until the fish is fully cooked and flakes easily. <br>
6. Remove the bay leaf, adjust the seasoning, and garnish with fresh herbs.`);


ingredients.set(130, `- 2 chicken breasts (400 g)<br>
- 100 g butter<br>
- 15 g fresh parsley<br>
- 2 garlic cloves<br>
- 100 g wheat flour<br>
- 2 eggs<br>
- 150 g breadcrumbs<br>
- 500 ml sunflower oil<br>
- 1 tsp salt<br>
- 1/2 tsp black pepper`);

movements.set(130, `- 2 chicken breasts (400 g)<br>
- 100 g butter<br>
- 15 g fresh parsley<br>
- 2 garlic cloves<br>
- 100 g wheat flour<br>
- 2 eggs<br>
- 150 g breadcrumbs<br>
- 500 ml sunflower oil<br>
- 1 tsp salt<br>
- 1/2 tsp black pepper`);

ingredients.set(131, `- 400 g pork loin<br>
- 200 g mushrooms<br>
- 100 g onion<br>
- 2 tbsp sunflower oil<br>
- 100 ml sour cream<br>
- 150 ml water<br>
- 1 tsp mustard<br>
- 1 tsp salt<br>
- 1/2 tsp black pepper<br>
- 10 g fresh parsley`);

movements.set(131, `1. Cut the pork into thin slices.<br>
2. Flatten each slice gently.<br>
3. Chop the mushrooms and onion.<br>
4. Fry the onion and mushrooms in sunflower oil.<br>
5. Season the mushroom mixture with salt and pepper.<br>
6. Place the filling on each pork slice.<br>
7. Roll the meat tightly and secure with toothpicks.<br>
8. Brown the rolls in a frying pan.<br>
9. Mix sour cream, mustard and water.<br>
10. Pour the sauce over the rolls.<br>
11. Cover and simmer until the pork is fully cooked.<br>
12. Garnish with parsley.`);

ingredients.set(132, `- 400 g pork shoulder<br>
- 150 g onion<br>
- 2 tbsp sunflower oil<br>
- 2 garlic cloves<br>
- 1 tsp paprika<br>
- 1 tsp salt<br>
- 1/2 tsp black pepper<br>
- 100 ml water<br>
- 10 g fresh parsley`);

movements.set(132, `1. Cut the pork into small cubes.<br>
2. Chop the onion and garlic.<br>
3. Heat sunflower oil in a deep frying pan.<br>
4. Add the pork and brown it on all sides.<br>
5. Add the onion and cook until softened.<br>
6. Add garlic, paprika, salt and black pepper.<br>
7. Pour in the water.<br>
8. Cover and simmer until the pork is tender and fully cooked.<br>
9. Garnish with fresh parsley and serve.`);

ingredients.set(133, `- 500 g minced pork<br>
- 3 garlic cloves<br>
- 1 tsp salt<br>
- 1/2 tsp black pepper<br>
- 1/2 tsp marjoram<br>
- 50 ml cold water<br>
- 2 m natural sausage casings`);

movements.set(133, `1. Place the minced pork in a large mixing bowl.<br>
2. Add crushed garlic, salt, pepper and marjoram.<br>
3. Pour in cold water and mix thoroughly.<br>
4. Prepare the sausage according to the casing package instructions.<br>
5. Cook the sausage in an oven-safe dish until fully cooked.<br>
6. Check that the center reaches a safe temperature of 71°C.<br>
7. Allow it to rest before slicing.<br>
8. Serve with vegetables or bread.`);

ingredients.set(134, `- 1 whole duck (1.5 kg)<br>
- 3 medium apples (400 g)<br>
- 2 tbsp honey<br>
- 2 garlic cloves<br>
- 1 tsp salt<br>
- 1/2 tsp black pepper<br>
- 1 tsp dried marjoram<br>
- 1 tbsp sunflower oil<br>
- 100 ml water`);

movements.set(134, `1. Wash and dry the duck thoroughly.<br>
2. Season the duck inside and outside with salt and pepper.<br>
3. Cut the apples into quarters and remove the cores.<br>
4. Mix the apples with crushed garlic and marjoram.<br>
5. Fill the duck cavity with the apple mixture.<br>
6. Place the duck in a roasting dish.<br>
7. Mix honey with sunflower oil and brush over the duck.<br>
8. Add water to the roasting dish.<br>
9. Roast at 180°C until golden and fully cooked.<br>
10. Allow the duck to rest before carving.`);


ingredients.set(135, `- 300 g wheat flour<br>
- 180 ml warm water<br>
- 7 g dry yeast<br>
- 1 tbsp sugar<br>
- 1 tsp salt<br>
- 2 tbsp vegetable oil<br>
- 3 garlic cloves<br>
- 2 tbsp chopped dill`);

movements.set(135, `1. Mix warm water, yeast, and sugar. Leave for 10 minutes.<br>
2. Add flour, salt, and oil. Knead into a soft dough.<br>
3. Cover and let the dough rise for 60 minutes.<br>
4. Shape small rolls and place them on a baking tray.<br>
5. Bake at 190°C for 20–25 minutes.<br>
6. Mix crushed garlic, dill, and a little oil. Brush over warm rolls.`);

ingredients.set(136, `- 300 g wheat flour<br>
- 150 ml warm water<br>
- 7 g dry yeast<br>
- 1 tbsp sugar<br>
- 1 tsp salt<br>
- 400 g potatoes<br>
- 1 onion<br>
- 2 tbsp vegetable oil`);

movements.set(136, `1. Mix warm water, yeast, and sugar. Leave for 10 minutes.<br>
2. Add flour, salt, and oil. Knead the dough and let it rise for 45 minutes.<br>
3. Boil potatoes until soft and mash them.<br>
4. Fry chopped onion until golden and mix it with the potatoes.<br>
5. Divide the dough into portions and fill each with potato mixture.<br>
6. Shape into small pastries and bake at 180°C for 25 minutes.`);

ingredients.set(137, `- 400 g wheat flour<br>
- 200 ml warm milk<br>
- 7 g dry yeast<br>
- 1 egg<br>
- 2 tbsp sugar<br>
- 1 tsp salt<br>
- 300 g cabbage<br>
- 1 onion<br>
- 2 tbsp vegetable oil`);

movements.set(137, `1. Mix warm milk, yeast, and sugar. Leave for 10 minutes.<br>
2. Add flour, egg, salt, and oil. Knead the dough.<br>
3. Cover and let it rise for 60 minutes.<br>
4. Chop cabbage and onion, then fry until soft.<br>
5. Divide the dough, add cabbage filling, and seal the edges.<br>
6. Bake at 180°C for 20–25 minutes until golden.`);

ingredients.set(138, `- 300 g wheat flour<br>
- 2 eggs<br>
- 80 g sour cream<br>
- 2 tbsp sugar<br>
- 1 tbsp butter<br>
- 1 tsp baking powder<br>
- 1 tsp vanilla sugar<br>
- Powdered sugar for serving`);

movements.set(138, `1. Mix eggs, sour cream, sugar, and melted butter.<br>
2. Add flour, baking powder, and vanilla sugar.<br>
3. Knead into a smooth dough and roll it out thinly.<br>
4. Cut into strips and make a small opening in the center of each.<br>
5. Pull one end through the opening to create a twisted shape.<br>
6. Fry in hot oil until golden and sprinkle with powdered sugar.`);

ingredients.set(139, `- 300 g wheat flour<br>
- 150 ml warm milk<br>
- 7 g dry yeast<br>
- 1 tbsp sugar<br>
- 1 egg<br>
- 200 g farmer cheese<br>
- 50 g hard cheese<br>
- 1 tbsp sour cream<br>
- 1 tsp salt`);

movements.set(139, `1. Mix warm milk, yeast, and sugar. Leave for 10 minutes.<br>
2. Add flour, egg, and salt. Knead the dough and let it rise for 45 minutes.<br>
3. Mix farmer cheese, grated hard cheese, and sour cream.<br>
4. Divide the dough into portions and flatten each one.<br>
5. Add the cheese filling and fold the edges around it.<br>
6. Bake at 180°C for 20–25 minutes.`);


ingredients.set(140, `- 200 g wheat berries<br>
- 80 g poppy seeds<br>
- 3 tbsp honey<br>
- 50 g walnuts<br>
- 50 g raisins<br>
- 1 pinch salt`);

movements.set(140, `1. Soak wheat berries overnight in cold water.<br>
2. Drain the wheat and boil it in fresh water until tender.<br>
3. Rinse poppy seeds and simmer them for 15 minutes.<br>
4. Drain and grind the poppy seeds until they release their natural oils.<br>
5. Mix cooked wheat with poppy seeds, honey, walnuts, and raisins.<br>
6. Add a little warm water if the mixture is too thick.`);

ingredients.set(141, `- 100 g dried apples<br>
- 80 g dried pears<br>
- 80 g prunes<br>
- 2.5 l water<br>
- 2 tbsp honey<br>
- 1 cinnamon stick`);

movements.set(141, `1. Rinse all dried fruits under cold water.<br>
2. Bring water to a boil in a large pot.<br>
3. Add dried apples, pears, and prunes.<br>
4. Simmer gently for 25–30 minutes.<br>
5. Turn off the heat and let the drink cool slightly.<br>
6. Stir in honey and cinnamon, then let it infuse before serving.`);

ingredients.set(142, `- 250 g wheat flour<br>
- 120 ml warm water<br>
- 1 tbsp vegetable oil<br>
- 1 pinch salt<br>
- 40 g dried mushrooms<br>
- 1 onion<br>
- 2 tbsp vegetable oil for frying<br>
- 1 pinch black pepper`);

movements.set(142, `1. Soak dried mushrooms in warm water until soft.<br>
2. Drain and finely chop the mushrooms.<br>
3. Fry chopped onion in oil, then add mushrooms and pepper.<br>
4. Mix flour, water, oil, and salt to make a firm dough.<br>
5. Roll the dough thinly and cut it into small squares.<br>
6. Place a little mushroom filling in the center of each square.<br>
7. Fold into small dumplings and seal the edges carefully.<br>
8. Boil in salted water for 3–4 minutes after they float.`);

ingredients.set(143, `- 600 g white fish fillets<br>
- 1 carrot<br>
- 1 onion<br>
- 1.2 l water<br>
- 20 g powdered gelatin<br>
- 2 bay leaves<br>
- 5 black peppercorns<br>
- 1 tbsp lemon juice<br>
- Fresh parsley for decoration`);

movements.set(143, `1. Place fish, carrot, onion, bay leaves, and peppercorns in a pot.<br>
2. Add water and simmer gently until the fish is cooked.<br>
3. Remove the fish and vegetables, then strain the broth.<br>
4. Prepare gelatin according to the package instructions.<br>
5. Stir the gelatin into the warm strained broth.<br>
6. Arrange fish pieces, carrot slices, and parsley in a serving dish.<br>
7. Pour the broth over the ingredients.<br>
8. Refrigerate until the aspic becomes firm.`);

ingredients.set(144, `- 400 g ready-to-eat salted herring fillets<br>
- 1 red onion<br>
- 3 tbsp sunflower oil<br>
- 1 tbsp apple cider vinegar<br>
- 1 tsp sugar<br>
- 5 black peppercorns<br>
- Fresh dill for serving`);

movements.set(144, `1. Cut the herring fillets into bite-sized pieces.<br>
2. Slice the onion into thin rings.<br>
3. Mix sunflower oil, vinegar, and sugar in a small bowl.<br>
4. Arrange herring and onion in a container.<br>
5. Add peppercorns and pour the dressing over the fish.<br>
6. Cover and refrigerate for at least 2 hours.<br>
7. Garnish with fresh dill before serving.`);


ingredients.set(145, `- 500 g potatoes<br>
- 1 egg<br>
- 3 tbsp wheat flour<br>
- 1 small onion<br>
- 2 tbsp vegetable oil<br>
- 1 pinch salt<br>
- 1 pinch black pepper`);

movements.set(145, `1. Peel and boil the potatoes until soft.<br>
2. Mash the potatoes until smooth.<br>
3. Finely chop the onion and fry it until golden.<br>
4. Mix the onion, egg, flour, salt, and pepper into the mashed potatoes.<br>
5. Shape the mixture into small flat patties.<br>
6. Fry in vegetable oil until golden on both sides.`);

ingredients.set(146, `- 250 g pasta<br>
- 200 g minced meat<br>
- 1 onion<br>
- 1 tbsp vegetable oil<br>
- 1 pinch salt<br>
- 1 pinch black pepper`);

movements.set(146, `1. Boil the pasta according to the package instructions.<br>
2. Finely chop the onion.<br>
3. Heat oil in a frying pan and cook the onion until soft.<br>
4. Add minced meat and cook until fully browned and cooked through.<br>
5. Season with salt and black pepper.<br>
6. Add the drained pasta and mix everything together.`);

ingredients.set(147, `- 200 g barley groats<br>
- 1 carrot<br>
- 1 onion<br>
- 1 tbsp vegetable oil<br>
- 500 ml water<br>
- 1 pinch salt<br>
- 1 pinch black pepper`);

movements.set(147, `1. Rinse the barley groats under cold water.<br>
2. Bring water to a boil and add the groats.<br>
3. Cook according to the package instructions until tender.<br>
4. Grate the carrot and finely chop the onion.<br>
5. Fry the vegetables in oil until soft.<br>
6. Mix the cooked vegetables with the barley and season to taste.`);

ingredients.set(148, `- 200 g fresh mushrooms<br>
- 3 eggs<br>
- 1 small onion<br>
- 1 tbsp vegetable oil<br>
- 1 tbsp milk<br>
- 1 pinch salt<br>
- 1 pinch black pepper`);

movements.set(148, `1. Clean and slice the mushrooms.<br>
2. Finely chop the onion.<br>
3. Heat oil in a frying pan and cook the onion until soft.<br>
4. Add mushrooms and cook until tender.<br>
5. Beat eggs with milk, salt, and pepper.<br>
6. Pour the egg mixture into the pan and cook until set.`);

ingredients.set(149, `- 200 g rice<br>
- 1 carrot<br>
- 100 g frozen peas<br>
- 1 small onion<br>
- 1 tbsp vegetable oil<br>
- 450 ml water<br>
- 1 pinch salt`);

movements.set(149, `1. Rinse the rice under cold water.<br>
2. Finely chop the onion and grate the carrot.<br>
3. Heat oil in a pan and cook the vegetables for 5 minutes.<br>
4. Add rice and stir for another minute.<br>
5. Pour in water, add salt, and bring to a boil.<br>
6. Cover and cook on low heat until the rice is tender.<br>
7. Stir in the peas and cook for another 5 minutes.`);