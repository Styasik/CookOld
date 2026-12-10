class Good {
    id;
    country;
    image;
    name;
    difficulty;
    filter;
    time;

    constructor(id, country, image, name, difficulty, filter, time) {
        this.id = id;
        this.country = country;
        this.image = image;
        this.name = name;
        this.difficulty = difficulty;
        this.filter = filter;
        this.time = time;
    }
}

let recipesList = [
    new Good(0, Country.Italy, 'Cornetto.webp', 'Cornetto — Italian Croissant', Difficulty.Hard, Filter.Breakfast, 240),
    new Good(1, Country.Italy, 'Frittata.jpg', 'Frittata — Italian Omelette', Difficulty.Easy, Filter.Breakfast, 25),
    new Good(2, Country.Italy, 'Uova al Pomodoro.jpg', 'Uova al Pomodoro — Eggs in Tomato Sauce', Difficulty.Easy, Filter.Breakfast, 25),
    new Good(3, Country.Italy, 'Uova Strapazzate.jpg', 'Uova Strapazzate — Scrambled Eggs', Difficulty.Easy, Filter.Breakfast, 10),
    new Good(4, Country.Italy, 'Bruschetta al Pomodoro.jpg', 'Bruschetta al Pomodoro — Tomato Bruschetta', Difficulty.Easy, Filter.Breakfast, 15),
    new Good(5, Country.Italy, 'Pane e Ricotta.jpg', 'Pane e Ricotta — Bread with Ricotta', Difficulty.Easy, Filter.Breakfast, 5),
    new Good(6, Country.Italy, 'Toast Prosciutto e Formaggio.jpg', 'Toast Prosciutto e Formaggio — Prosciutto and Cheese Toast', Difficulty.Easy, Filter.Breakfast, 10),
    new Good(7, Country.Italy, 'Pancakes alla Ricotta.jpg', 'Pancakes alla Ricotta — Ricotta Pancakes', Difficulty.Easy, Filter.Breakfast, 25),
    new Good(8, Country.Italy, 'Ciambella.jpg', 'Ciambella — Italian Ring Cake', Difficulty.Medium, Filter.Breakfast, 65),
    new Good(9, Country.Italy, 'Crostata alla Marmellata.jpg', 'Crostata alla Marmellata — Italian Jam Tart', Difficulty.Medium, Filter.Breakfast, 90),

    new Good(10, Country.Italy, 'Lasagne alla Bolognese.jpg', 'Lasagne alla Bolognese — Bolognese Lasagna', Difficulty.Medium, Filter.Lunch, 100),
    new Good(11, Country.Italy, 'Spaghetti alla Carbonara.jpg', 'Spaghetti alla Carbonara — Spaghetti Carbonara', Difficulty.Medium, Filter.Lunch, 25),
    new Good(12, Country.Italy, 'Pasta al Pesto.jpg', 'Pasta al Pesto — Pasta with Basil Pesto', Difficulty.Easy, Filter.Lunch, 20),
    new Good(13, Country.Italy, "Penne all'Arrabbiata.jpg", "Penne all'Arrabbiata — Spicy Tomato Penne", Difficulty.Easy, Filter.Lunch, 25),
    new Good(14, Country.Italy, "Spaghetti al Pomodoro.jpg", "Spaghetti al Pomodoro — Spaghetti with Tomato Sauce", Difficulty.Easy, Filter.Lunch, 25),
    new Good(15, Country.Italy, "Risotto alla Milanese.jpg", "Risotto alla Milanese — Milanese Saffron Risotto", Difficulty.Medium, Filter.Lunch, 40),
    new Good(16, Country.Italy, "Gnocchi al Pomodoro.jpg", "Gnocchi al Pomodoro — Potato Gnocchi with Tomato Sauce", Difficulty.Medium, Filter.Lunch, 35),
    new Good(17, Country.Italy, "Ravioli Ricotta e Spinaci.jpg", "Ravioli Ricotta e Spinaci — Ricotta and Spinach Ravioli", Difficulty.Hard, Filter.Lunch, 90),
    new Good(18, Country.Italy, "Parmigiana di Melanzane.jpg", "Parmigiana di Melanzane — Eggplant Parmesan", Difficulty.Medium, Filter.Lunch, 75),
    new Good(19, Country.Italy, "Polpette al Sugo.jpg", "Polpette al Sugo — Meatballs in Tomato Sauce", Difficulty.Medium, Filter.Lunch, 50),
    
    new Good(20, Country.Italy, "Osso Buco.jpg", "Osso Buco — Braised Veal Shanks", Difficulty.Hard, Filter.Dinner, 180),
    new Good(21, Country.Italy, "Pollo alla Cacciatora.jpg", "Pollo alla Cacciatora — Hunter-Style Chicken", Difficulty.Medium, Filter.Dinner, 75),
    new Good(22, Country.Italy, "Saltimbocca alla Romana.jpg", "Saltimbocca alla Romana — Roman-Style Veal with Prosciutto and Sage", Difficulty.Medium, Filter.Dinner, 35),
    new Good(23, Country.Italy, "Bistecca alla Fiorentina.jpg", "Bistecca alla Fiorentina — Florentine T-Bone Steak", Difficulty.Medium, Filter.Dinner, 30),
    new Good(24, Country.Italy, "Pesce al Forno.jpg", "Pesce al Forno — Italian Baked Fish", Difficulty.Easy, Filter.Dinner, 40),
    new Good(25, Country.Italy, "Branzino al Limone.jpg", "Branzino al Limone — Sea Bass with Lemon", Difficulty.Medium, Filter.Dinner, 35),
    new Good(26, Country.Italy, "Calamari Fritti.jpg", "Calamari Fritti — Fried Calamari", Difficulty.Medium, Filter.Dinner, 35),
    new Good(27, Country.Italy, "Gamberi all'Aglio.jpg", "Gamberi all'Aglio — Garlic Shrimp", Difficulty.Easy, Filter.Dinner, 20),
    new Good(28, Country.Italy, "Involtini di Melanzane.jpg", "Involtini di Melanzane — Eggplant Rolls", Difficulty.Medium, Filter.Dinner, 55),
    new Good(29, Country.Italy, "Salsiccia e Patate.jpg", "Salsiccia e Patate — Italian Sausage and Potatoes", Difficulty.Easy, Filter.Dinner, 50),
    
    new Good(30, Country.Italy, "Arancini.jpg", "Arancini — Sicilian Rice Balls", Difficulty.Hard, Filter.Snack, 100),
    new Good(31, Country.Italy, "Supplì.jpg", "Supplì — Roman Fried Rice Croquettes", Difficulty.Hard, Filter.Snack, 90),
    new Good(32, Country.Italy, "Bruschetta al Pomodoro.jpg", "Bruschetta al Pomodoro — Tomato Bruschetta", Difficulty.Easy, Filter.Snack, 15),
    new Good(33, Country.Italy, "Crostini Toscani.jpg", "Crostini Toscani — Tuscan Chicken Liver Crostini", Difficulty.Medium, Filter.Snack, 35),
    new Good(34, Country.Italy, "Panzerotti.jpg", "Panzerotti — Fried Italian Mini Calzones", Difficulty.Hard, Filter.Snack, 100),
    new Good(35, Country.Italy, "Mini Pizzette.jpg", "Mini Pizzette — Mini Italian Pizzas", Difficulty.Medium, Filter.Snack, 60),
    new Good(36, Country.Italy, "Olive all'Ascolana.jpg", "Olive all'Ascolana — Ascolana Stuffed Olives", Difficulty.Hard, Filter.Snack, 90),
    new Good(37, Country.Italy, "Frittelle di Zucchine.jpg", "Frittelle di Zucchine — Zucchini Fritters", Difficulty.Easy, Filter.Snack, 30),
    new Good(38, Country.Italy, "Taralli.jpg", "Taralli — Italian Savory Ring Crackers", Difficulty.Medium, Filter.Snack, 75),
    new Good(39, Country.Italy, "Grissini.jpg", "Grissini — Italian Breadsticks", Difficulty.Medium, Filter.Snack, 90),
    
    new Good(40, Country.Italy, "Panettone.jpg", "Panettone — Italian Christmas Fruit Bread", Difficulty.Hard, Filter.Christmas, 240),
    new Good(41, Country.Italy, "Pandoro.jpg", "Pandoro — Italian Golden Christmas Cake", Difficulty.Hard, Filter.Christmas, 210),
    new Good(42, Country.Italy, "Struffoli.jpg", "Struffoli — Italian Honey Dough Balls", Difficulty.Medium, Filter.Christmas, 60),
    new Good(43, Country.Italy, "Torrone.jpg", "Torrone — Italian Nougat", Difficulty.Hard, Filter.Christmas, 90),
    new Good(44, Country.Italy, "Ricciarelli.jpg", "Ricciarelli — Tuscan Almond Cookies", Difficulty.Easy, Filter.Christmas, 40),
    new Good(45, Country.Italy, "Mostaccioli.jpg", "Mostaccioli — Italian Spiced Chocolate Cookies", Difficulty.Easy, Filter.Christmas, 40),
    new Good(46, Country.Italy, "Cartellate.jpg", "Cartellate — Italian Fried Honey Pastries", Difficulty.Hard, Filter.Christmas, 100),
    new Good(47, Country.Italy, "Caggionetti.jpg", "Caggionetti — Italian Sweet Fried Pastries", Difficulty.Medium, Filter.Christmas, 75),
    new Good(48, Country.Italy, "Cappelletti in Brodo.jpg", "Cappelletti in Brodo — Pasta Hats in Broth", Difficulty.Hard, Filter.Christmas, 90),
    new Good(49, Country.Italy, "Tortellini in Brodo.jpg", "Tortellini in Brodo — Tortellini in Broth", Difficulty.Medium, Filter.Christmas, 35),
    
    new Good(50, Country.Italy, "Pasta Aglio e Olio.jpg", "Pasta Aglio e Olio — Garlic and Olive Oil Pasta", Difficulty.Easy, Filter.StudentsFriendly, 20),
    new Good(51, Country.Italy, "Spaghetti al Pomodoro.jpg", "Spaghetti al Pomodoro — Spaghetti with Tomato Sauce", Difficulty.Easy, Filter.StudentsFriendly, 25),
    new Good(52, Country.Italy, "Pasta al Tonno.jpg", "Pasta al Tonno — Tuna Pasta", Difficulty.Easy, Filter.StudentsFriendly, 25),
    new Good(53, Country.Italy, "Pasta al Burro.jpg", "Pasta al Burro — Butter Pasta", Difficulty.Easy, Filter.StudentsFriendly, 15),
    new Good(54, Country.Italy, "Pasta Cacio e Pepe.jpg", "Pasta Cacio e Pepe — Cheese and Black Pepper Pasta", Difficulty.Medium, Filter.StudentsFriendly, 20),
    new Good(55, Country.Italy, "Pasta e Ceci.jpg", "Pasta e Ceci — Pasta with Chickpeas", Difficulty.Easy, Filter.StudentsFriendly, 35),
    new Good(56, Country.Italy, "Pasta e Fagioli.jpg", "Pasta e Fagioli — Pasta and Bean Soup", Difficulty.Easy, Filter.StudentsFriendly, 40),
    new Good(57, Country.Italy, "Frittata di Patate.jpg", "Frittata di Patate — Italian Potato Omelette", Difficulty.Easy, Filter.StudentsFriendly, 30),
    new Good(58, Country.Italy, "Uova al Pomodoro.jpg", "Uova al Pomodoro — Eggs in Tomato Sauce", Difficulty.Easy, Filter.StudentsFriendly, 25),
    new Good(59, Country.Italy, "Panzanella.jpg", "Panzanella — Tuscan Bread and Tomato Salad", Difficulty.Easy, Filter.StudentsFriendly, 20),
    
    
    new Good(60, Country.France, "Croissant.jpg", "Croissant — French Butter Croissant", Difficulty.Hard, Filter.Breakfast, 240),
    new Good(61, Country.France, "Pain au Chocolat.jpg", "Pain au Chocolat — French Chocolate Pastry", Difficulty.Hard, Filter.Breakfast, 240),
    new Good(62, Country.France, "Pain aux Raisins.jpg", "Pain aux Raisins — French Raisin and Custard Swirl", Difficulty.Hard, Filter.Breakfast, 210),
    new Good(63, Country.France, "Brioche.jpg", "Brioche — French Sweet Butter Bread", Difficulty.Medium, Filter.Breakfast, 150),
    new Good(64, Country.France, "Tartine Beurre-Confiture.jpg", "Tartine Beurre-Confiture — French Bread with Butter and Jam", Difficulty.Easy, Filter.Breakfast, 10),
    
    new Good(65, Country.France, "Quiche Lorraine.jpg", "Quiche Lorraine — French Bacon and Egg Tart", Difficulty.Medium, Filter.Lunch, 75),
    new Good(66, Country.France, "Croque Monsieur.jpg", "Croque Monsieur — French Ham and Cheese Sandwich", Difficulty.Easy, Filter.Lunch, 20),
    new Good(67, Country.France, "Croque Madame.jpg", "Croque Madame — French Ham and Cheese Sandwich with Egg", Difficulty.Medium, Filter.Lunch, 25),
    new Good(68, Country.France, "Steak Frites.jpg", "Steak Frites — French Steak with French Fries", Difficulty.Medium, Filter.Lunch, 40),
    new Good(69, Country.France, "Coq au Vin.jpg", "Coq au Vin — Chicken Braised in Wine Sauce", Difficulty.Hard, Filter.Lunch, 120),
    
    new Good(70, Country.France, "Magret de Canard.jpg", "Magret de Canard — French Pan-Seared Duck Breast", Difficulty.Medium, Filter.Dinner, 35),
    new Good(71, Country.France, "Sole Meunière.jpg", "Sole Meunière — French Sole with Butter and Lemon", Difficulty.Medium, Filter.Dinner, 25),
    new Good(72, Country.France, "Poulet Basquaise.jpg", "Poulet Basquaise — Basque-Style Chicken with Peppers and Tomatoes", Difficulty.Medium, Filter.Dinner, 35),
    new Good(73, Country.France, "Lapin à la Moutarde.jpg", "Lapin à la Moutarde — French Rabbit in Mustard Sauce", Difficulty.Hard, Filter.Dinner, 90),
    new Good(74, Country.France, "Escalope de Veau.jpg", "Escalope de Veau — French Veal Cutlet", Difficulty.Easy, Filter.Dinner, 25),
    
    new Good(75, Country.France, "Gougères.jpg", "Gougères — French Cheese Puffs", Difficulty.Medium, Filter.Snack, 45),
    new Good(76, Country.France, "Croque Mini.jpg", "Croque Mini — Mini Ham and Cheese Sandwiches", Difficulty.Easy, Filter.Snack, 25),
    new Good(77, Country.France, "Feuilletés au Fromage.jpg", "Feuilletés au Fromage — Cheese Puff Pastry Sticks", Difficulty.Easy, Filter.Snack, 30),
    new Good(78, Country.France, "Palmiers Salés.jpg", "Palmiers Salés — Savory Puff Pastry Palmiers", Difficulty.Easy, Filter.Snack, 35),
    new Good(79, Country.France, "Mini Quiches.jpg", "Mini Quiches — Mini Savory Quiches", Difficulty.Medium, Filter.Snack, 45),
    
    new Good(80, Country.France, "Bûche de Noël.jpg", "Bûche de Noël — Christmas Yule Log Cake", Difficulty.Hard, Filter.Christmas, 90),
    new Good(81, Country.France, "Galette des Rois.jpg", "Galette des Rois — French King's Cake", Difficulty.Medium, Filter.Christmas, 60),
    new Good(82, Country.France, "Pain d'Épices.jpg", "Pain d'Épices — French Honey Spice Bread", Difficulty.Easy, Filter.Christmas, 70),
    new Good(83, Country.France, "Truffes au Chocolat.jpg", "Truffes au Chocolat — French Chocolate Truffles", Difficulty.Easy, Filter.Christmas, 40),
    new Good(84, Country.France, "Sablés de Noël.jpg", "Sablés de Noël — Christmas Shortbread Cookies", Difficulty.Easy, Filter.Christmas, 50),
    
    new Good(85, Country.France, "Omelette au Fromage.jpg", "Omelette au Fromage — French Cheese Omelette", Difficulty.Easy, Filter.StudentsFriendly, 15),
    new Good(86, Country.France, "Pâtes au Beurre.jpg", "Pâtes au Beurre — Pasta with Butter", Difficulty.Easy, Filter.StudentsFriendly, 15),
    new Good(87, Country.France, "Pâtes à la Tomate.jpg", "Pâtes à la Tomate — Pasta with Tomato Sauce", Difficulty.Easy, Filter.StudentsFriendly, 25),
    new Good(88, Country.France, "Croque Monsieur.jpg", "Croque Monsieur — French Ham and Cheese Sandwich", Difficulty.Easy, Filter.StudentsFriendly, 20),
    new Good(89, Country.France, "Croque Madame.jpg", "Croque Madame — French Ham, Cheese and Egg Sandwich", Difficulty.Medium, Filter.StudentsFriendly, 25),
    

    new Good(90, Country.Japan, "Tamagoyaki.jpg", "Tamagoyaki — Japanese Rolled Omelette", Difficulty.Medium, Filter.Breakfast, 20),
    new Good(91, Country.Japan, "Tamago Kake Gohan.jpg", "Tamago Kake Gohan — Rice Topped with Egg and Soy Sauce", Difficulty.Easy, Filter.Breakfast, 15),
    new Good(92, Country.Japan, "Ochazuke.jpg", "Ochazuke — Rice Served with Green Tea or Broth", Difficulty.Easy, Filter.Breakfast, 15),
    new Good(93, Country.Japan, "Japanese Pancakes.jpg", "Japanese Pancakes — Fluffy Japanese-Style Pancakes", Difficulty.Medium, Filter.Breakfast, 35),
    new Good(94, Country.Japan, "Dorayaki.jpg", "Dorayaki — Pancakes Filled with Sweet Red Bean Paste", Difficulty.Easy, Filter.Breakfast, 35),
    
    new Good(95, Country.Japan, "Chicken Katsu.jpg", "Chicken Katsu — Breaded and Fried Chicken Cutlet", Difficulty.Easy, Filter.Lunch, 35),
    new Good(96, Country.Japan, "Tonkatsu.jpg", "Tonkatsu — Breaded and Fried Pork Cutlet", Difficulty.Easy, Filter.Lunch, 35),
    new Good(97, Country.Japan, "Katsudon.jpg", "Katsudon — Rice Bowl with Pork Cutlet and Egg", Difficulty.Medium, Filter.Lunch, 40),
    new Good(98, Country.Japan, "Oyakodon.jpg", "Oyakodon — Rice Bowl with Chicken and Egg", Difficulty.Easy, Filter.Lunch, 35),
    new Good(99, Country.Japan, "Gyudon.jpg", "Gyudon — Rice Bowl with Simmered Beef and Onions", Difficulty.Easy, Filter.Lunch, 25),

    new Good(100, Country.Japan, "Shoyu Ramen.jpg", "Shoyu Ramen — Noodles in Soy Sauce-Based Broth", Difficulty.Hard, Filter.Dinner, 45),
    new Good(101, Country.Japan, "Miso Ramen.jpg", "Miso Ramen — Noodles in Rich Miso Broth", Difficulty.Medium, Filter.Dinner, 40),
    new Good(102, Country.Japan, "Shio Ramen.jpg", "Shio Ramen — Noodles in Salt-Based Broth", Difficulty.Medium, Filter.Dinner, 40),
    new Good(103, Country.Japan, "Tonkotsu Ramen.jpg", "Tonkotsu Ramen — Noodles in Creamy Pork Bone Broth", Difficulty.Hard, Filter.Dinner, 60),
    new Good(104, Country.Japan, "Sukiyaki.jpg", "Sukiyaki — Thinly Sliced Beef Simmered with Vegetables and Tofu", Difficulty.Medium, Filter.Dinner, 40),
    
    new Good(105, Country.Japan, "Taiyaki.jpg", "Taiyaki — Fish-Shaped Pastry Filled with Sweet Red Bean Paste", Difficulty.Medium, Filter.Snack, 35),
    new Good(106, Country.Japan, "Dango.jpg", "Dango — Chewy Rice Dumplings Served on Skewers", Difficulty.Easy, Filter.Snack, 30),
    new Good(107, Country.Japan, "Mitarashi Dango.jpg", "Mitarashi Dango — Rice Dumplings Glazed with Sweet Soy Sauce", Difficulty.Medium, Filter.Snack, 35),
    new Good(108, Country.Japan, "Mochi.jpg", "Mochi — Soft and Chewy Rice Cakes", Difficulty.Medium, Filter.Snack, 25),
    new Good(109, Country.Japan, "Daifuku.jpg", "Daifuku — Mochi Filled with Sweet Bean Paste", Difficulty.Medium, Filter.Snack, 35),
    
    new Good(110, Country.Japan, "Christmas Cake.jpg", "Christmas Cake — Japanese Strawberry Shortcake with Whipped Cream", Difficulty.Medium, Filter.Christmas, 70),
    new Good(111, Country.Japan, "Christmas Fried Chicken.jpg", "Christmas Fried Chicken — Japanese-Style Fried Chicken Served During Christmas", Difficulty.Medium, Filter.Christmas, 45),
    new Good(112, Country.Japan, "Roast Chicken.jpg", "Roast Chicken — Oven-Roasted Chicken with Seasoning", Difficulty.Medium, Filter.Christmas, 90),
    new Good(113, Country.Japan, "Christmas Sushi.jpg", "Christmas Sushi — Assorted Sushi Prepared for a Festive Meal", Difficulty.Hard, Filter.Christmas, 60),
    new Good(114, Country.Japan, "Temari Sushi.jpg", "Temari Sushi — Small Ball-Shaped Sushi with Colorful Toppings", Difficulty.Medium, Filter.Christmas, 45),
    
    new Good(115, Country.Japan, "Japanese Fried Rice.jpg", "Japanese Fried Rice — Stir-Fried Rice with Eggs and Vegetables", Difficulty.Easy, Filter.StudentsFriendly, 20),
    new Good(116, Country.Japan, "Yakionigiri.jpg", "Yakionigiri — Grilled Rice Balls with Soy Sauce", Difficulty.Easy, Filter.StudentsFriendly, 20),
    new Good(117, Country.Japan, "Butter Shoyu Pasta.jpg", "Butter Shoyu Pasta — Pasta with Butter and Soy Sauce", Difficulty.Easy, Filter.StudentsFriendly, 20),
    new Good(118, Country.Japan, "Pasta with Miso Sauce.jpg", "Pasta with Miso Sauce — Pasta with a Savory Miso-Based Sauce", Difficulty.Easy, Filter.StudentsFriendly, 20),
    new Good(119, Country.Japan, "Japanese Potato Salad.jpg", "Japanese Potato Salad — Creamy Potato Salad with Vegetables", Difficulty.Easy, Filter.StudentsFriendly, 30),
    
    new Good(120, Country.Ukraine, "Syrnyky.jpg", "Syrnyky — Ukrainian Cottage Cheese Pancakes", Difficulty.Easy, Filter.Breakfast, 25),
    new Good(121, Country.Ukraine, "Nalysnyky.jpg", "Nalysnyky — Ukrainian Crepes with Filling", Difficulty.Medium, Filter.Breakfast, 40),
    new Good(122, Country.Ukraine, "Deruny.jpg", "Deruny — Ukrainian Potato Pancakes", Difficulty.Easy, Filter.Breakfast, 30),
    new Good(123, Country.Ukraine, "Kashа z Harbuzom.jpg", "Kashа z Harbuzom — Millet porridge with sweet pumpkin.", Difficulty.Easy, Filter.Breakfast, 40),
    new Good(124, Country.Ukraine, "Yachneva Kasha.jpg", "Yachneva Kasha — Creamy Barley Porridge", Difficulty.Easy, Filter.Breakfast, 40),
    
    new Good(125, Country.Ukraine, "Borshch.jpg", "Borshch — Traditional Ukrainian Beetroot Soup", Difficulty.Medium, Filter.Lunch, 90),
    new Good(126, Country.Ukraine, "Zelenyi Borshch.jpg", "Zelenyi Borshch — Ukrainian Sorrel Soup", Difficulty.Easy, Filter.Lunch, 45),
    new Good(127, Country.Ukraine, "Kapusniak.jpg", "Kapusniak — Ukrainian Sauerkraut Soup", Difficulty.Medium, Filter.Lunch, 75),
    new Good(128, Country.Ukraine, "Rosolnyk.jpg", "Rosolnyk — Ukrainian Pickle Soup with Grains", Difficulty.Medium, Filter.Lunch, 70),
    new Good(129, Country.Ukraine, "Yushka z Ryboyu.jpg", "Yushka z Ryboyu — Ukrainian Fish Soup", Difficulty.Easy, Filter.Lunch, 45),
    
    new Good(130, Country.Ukraine, "Kotleta Po-Kyivsky.jpg", "Kotleta Po-Kyivsky — Breaded chicken breast filled with garlic herb butter.", Difficulty.Hard, Filter.Dinner, 60),
    new Good(131, Country.Ukraine, "Kruchenyky z Hrybamy.jpg", "Kruchenyky z Hrybamy — Ppork rolls filled with sautéed mushrooms and onions.", Difficulty.Medium, Filter.Dinner, 55),
    new Good(132, Country.Ukraine, "Smazhenyna.jpg", "Smazhenyna — Pan-fried pork with onions and aromatic spices.", Difficulty.Easy, Filter.Dinner, 40),
    new Good(133, Country.Ukraine, "Ukrainska Kovbasa.jpg", "Ukrainska Kovbasa — Homemade pork sausage seasoned with garlic and black pepper.", Difficulty.Hard, Filter.Dinner, 90),
    new Good(134, Country.Ukraine, "Kachka z Yablukamy.jpg", "Kachka z Yablukamy — Roasted duck stuffed with apples and aromatic herbs.", Difficulty.Hard, Filter.Dinner, 150),
    
    new Good(135, Country.Ukraine, "Pampushky z Chasnykom.jpg", "Pampushky z Chasnykom — Soft Garlic Bread Rolls", Difficulty.Medium, Filter.Snack, 100),
    new Good(136, Country.Ukraine, "Knyshi z Kartopleiu.jpg", "Knyshi z Kartopleiu — Зotato-Filled Pastries", Difficulty.Medium, Filter.Snack, 90),
    new Good(137, Country.Ukraine, "Pyrizhky z Kapustoiu.jpg", "Pyrizhky z Kapustoiu — Cabbage-Filled Buns", Difficulty.Medium, Filter.Snack, 110),
    new Good(138, Country.Ukraine, "Verhuny.jpg", "Verhuny — Twisted Fried Pastries", Difficulty.Medium, Filter.Snack, 45),
    new Good(139, Country.Ukraine, "Knysh z Syrom.jpg", "Knysh z Syrom — Cheese-Filled Pastry", Difficulty.Medium, Filter.Snack, 80),
    
    new Good(140, Country.Ukraine, "Kutia.jpg", "Kutia — Christmas Wheat Pudding", Difficulty.Easy, Filter.Christmas, 90),
    new Good(141, Country.Ukraine, "Uzvar.jpg", "Uzvar — Dried Fruit Compote", Difficulty.Easy, Filter.Christmas, 45),
    new Good(142, Country.Ukraine, "Vushka z Hrybamy.jpg", "Vushka z Hrybamy — Small Ukrainian Mushroom Dumplings", Difficulty.Medium, Filter.Christmas, 75),
    new Good(143, Country.Ukraine, "Ryba v Zhele.jpg", "Ryba v Zhele — Festive Fish Aspic", Difficulty.Hard, Filter.Christmas, 120),
    new Good(144, Country.Ukraine, "Oseledets z Tsibuleiu.jpg", "Oseledets z Tsibuleiu — Marinated Herring with Onion", Difficulty.Easy, Filter.Christmas, 20),
    
    new Good(145, Country.Ukraine, "Kartoplyanyky.jpg", "Kartoplyanyky — Potato Patties", Difficulty.Easy, Filter.StudentsFriendly, 40),
    new Good(146, Country.Ukraine, "Makarony po-Flotsky.jpg", "Makarony po-Flotsky — Navy-Style Pasta with Minced Meat", Difficulty.Easy, Filter.StudentsFriendly, 30),
    new Good(147, Country.Ukraine, "Yachna Kasha z Ovочamy.jpg", "Yachna Kasha z Ovochamy — Barley Groats with Vegetables", Difficulty.Easy, Filter.StudentsFriendly, 35),
    new Good(148, Country.Ukraine, "Ryzhky z Yaitsem.jpg", "Yaitsia z Hrybamy — Scrambled Eggs with Mushrooms", Difficulty.Easy, Filter.StudentsFriendly, 20),
    new Good(149, Country.Ukraine, "Ris z Ovоchamy.jpg", "Ris z Ovochamy — Rice with Mixed Vegetables", Difficulty.Easy, Filter.StudentsFriendly, 30),
];

const savedSavings = localStorage.getItem("savings");

let savings = savedSavings !== null ?
    new Map(JSON.parse(savedSavings)) :
    new Map([
    [0, false],
    [1, false],
    [2, false],
    [3, false],
    [4, false],
    [5, false],
    [6, false],
    [7, false],
    [8, false],
    [9, false],
    [10, false],
    [11, false],
    [12, false],
    [13, false],
    [14, false],
    [15, false],
    [16, false],
    [17, false],
    [18, false],
    [19, false],
    [20, false],
    [21, false],
    [22, false],
    [23, false],
    [24, false],
    [25, false],
    [26, false],
    [27, false],
    [28, false],
    [29, false],
    [30, false],
    [31, false],
    [32, false],
    [33, false],
    [34, false],
    [35, false],
    [36, false],
    [37, false],
    [38, false],
    [39, false],
    [40, false],
    [41, false],
    [42, false],
    [43, false],
    [44, false],
    [45, false],
    [46, false],
    [47, false],
    [48, false],
    [49, false],
    [50, false],
    [51, false],
    [52, false],
    [53, false],
    [54, false],
    [55, false],
    [56, false],
    [57, false],
    [58, false],
    [59, false],
    [60, false],
    [61, false],
    [62, false],
    [63, false],
    [64, false],
    [65, false],
    [66, false],
    [67, false],
    [68, false],
    [69, false],
    [70, false],
    [71, false],
    [72, false],
    [73, false],
    [74, false],
    [75, false],
    [76, false],
    [77, false],
    [78, false],
    [79, false],
    [80, false],
    [81, false],
    [82, false],
    [83, false],
    [84, false],
    [85, false],
    [86, false],
    [87, false],
    [88, false],
    [89, false],
    [90, false],
    [91, false],
    [92, false],
    [93, false],
    [94, false],
    [95, false],
    [96, false],
    [97, false],
    [98, false],
    [99, false],
    [100, false],
    [101, false],
    [102, false],
    [103, false],
    [104, false],
    [105, false],
    [106, false],
    [107, false],
    [108, false],
    [109, false],
    [110, false],
    [111, false],
    [112, false],
    [113, false],
    [114, false],
    [115, false],
    [116, false],
    [117, false],
    [118, false],
    [119, false]
]);

localStorage.setItem("savings", JSON.stringify(Array.from(savings)));

function getRecipeById(id) {
    for (let recipe of recipesList) {
        if (recipe.id === id) {
            return recipe;
        }
    }
}

function loadGoods() {
    const recipeInfo = document.querySelector(".recipe-info");
    recipeInfo.style.display = 'none';

    selectedCountry = localStorage.getItem('selectedCountry');
    showOnPage(recipesList, selectedCountry, selectedFilter);
}

function showOnPage(recipes, country, filter = Filter.All) {
    let targetHtml = '';
    
    let index = 1;
    console.log(isSaved);
    recipes.forEach((value) => {
        const isSaved = savings.get(Number(value.id)) || savings.get(String(value.id));
        console.log(isSaved);
        if (country === Country.Saved && !isSaved)
            return;

        else if (country !== Country.Saved)
        {
            if (value.country !== country || (value.filter !== filter && filter !== Filter.All))
                return;
        }

        targetHtml +=
            `<div class="recipe" data-recipe-id="${value.id}"
            style="animation-delay: ${0.05 * index}s">
                <button class="recipe-button" onclick=toggleRecipe(event)>
                    <div class="recipe-image-container">
                        <img class="recipe-image" src="img/${value.image}">
                        <img class="plate-image" src="img/plate.png">
                    </div>
                </button>
            </div>`
        
        index++;
        });

    targetHtml += `<div class="recipe-description"></div>`

    const recipesContainer = document.querySelector('.recipes-container');
    recipesContainer.innerHTML = targetHtml;
}

let lastButton = document.querySelector('.js-default-filter');
function changeFilter(event, filter) {
    if (isRecipeOpened && lastRecipeButton)
        closeRecipe(lastRecipeButton);

    lastButton.style.color = "white";
    targetButton = event.currentTarget;
    targetButton.style.color = "rgb(185, 184, 162)";
    lastButton = targetButton;
    selectedFilter = filter;

    if (selectedFilter === Filter.Christmas)
        document.querySelector('.snowman').style.display = 'block';
    else 
        document.querySelector('.snowman').style.display = 'none';

    loadGoods();

    window.scrollTo(
    {
        top: 0,
        behavior: 'instant'
    });
}

function toggleSavingRecipe(event) {
    const button = event.currentTarget;

    const recipeHtml = lastRecipeButton.closest('.recipe');
    const id = Number(recipeHtml.dataset.recipeId);
    const isSaved = !savings.get(Number(id));

    savings.set(Number(id), isSaved);
    localStorage.setItem("savings", JSON.stringify(Array.from(savings)));

    if (isSaved) {
        button.style.backgroundColor = "rgb(160, 91, 59)";
        button.style.borderColor = "rgb(190, 169, 148)"

        button.textContent = "Saved";
    }

    else {
        button.style.backgroundColor = "rgb(190, 169, 148)";
        button.style.borderColor = "rgb(160, 91, 59)";
        button.textContent = "Save";
    }
}

let isRecipeOpened = false;
let lastRecipeButton;
function toggleRecipe(event) {
    lastRecipeButton = event.currentTarget;
    if (isRecipeOpened == false) 
        openRecipe(lastRecipeButton);
    else 
        closeRecipe(lastRecipeButton);
}

let lastGridTemplateColumns;
function openRecipe(button) {
    const recipeInfo = document.querySelector(".recipe-info");
    recipeInfo.style.display = '';

    isRecipeOpened = true;

    const recipes = document.querySelectorAll('.recipe');
    const recipeHtml = button.closest('.recipe')
    const currentId = recipeHtml.dataset.recipeId;
    const recipeDescription = document.querySelector(".recipe-description");
    const recipesContainer = document.querySelector(".recipes-container")

    const recipeIngredientsInfo = document.querySelector(".recipe-ingredients");
    const recipeMovementsInfo = document.querySelector(".recipe-movements");

    recipes.forEach((value) => {
        if (value.dataset.recipeId !== currentId) {
            value.style.display = "none";
        }
    });

    const recipe = getRecipeById(Number(currentId));
    const isSaved = savings.get(Number(currentId));

    lastGridTemplateColumns = recipesContainer.style.gridTemplateColumns;

    recipesContainer.style.gridTemplateColumns = "1fr 4fr";
    
    const isSavedHtml = isSaved ? "recipe-saved-button" : "recipe-save-button";
    const isSavedText = isSaved ? "Saved" : "Save";

    let descriptionHtml = `<div class="recipe-info-container">
        <p class="recipe-name">
            ${recipe.name}
        </p>
        <p class="recipe-filter">${recipe.filter}</p>
        <p class="recipe-difficulty">${recipe.difficulty}</p>
        <p class="recipe-time">${recipe.time} min</p>
        <button class="${isSavedHtml}" onclick="toggleSavingRecipe(event)">${isSavedText}</button>
    </div>`

    let ingredientsInfoHtml = `<p>${ingredients.get(recipe.id)}</p>`;
    let movementsInfoHtml = `<p>${movements.get(recipe.id)}</p>`;

    recipeDescription.innerHTML = descriptionHtml;
    recipeIngredientsInfo.innerHTML = ingredientsInfoHtml;
    recipeMovementsInfo.innerHTML = movementsInfoHtml;

    window.scrollTo(
    {
        top: 0,
        behavior: 'instant'
    });
}

function closeRecipe(button) {
    const recipeInfo = document.querySelector(".recipe-info");
    recipeInfo.style.display = 'none';

    const recipes = document.querySelectorAll('.recipe');
    const recipeHtml = button.closest('.recipe')
    const currentId = recipeHtml.dataset.recipeId;
    const recipeDescription = document.querySelector(".recipe-description");
    const recipesContainer = document.querySelector(".recipes-container")

    const recipeIngredientsInfo = document.querySelector(".recipe-ingredients");
    const recipeMovementsInfo = document.querySelector(".recipe-movements");

    recipes.forEach((value) => {
        if (value.dataset.recipeId !== currentId) {
            value.style.display = "";
        }
    })

    recipesContainer.style.gridTemplateColumns = lastGridTemplateColumns || "1fr 1fr 1fr 1fr 1fr 1fr";

    recipeDescription.innerHTML = '';
    recipeIngredientsInfo.innerHTML = '';
    recipeMovementsInfo.innerHTML = '';
    
    isRecipeOpened = false;
    lastGridTemplateColumns = null;
    lastRecipeButton = null;
}

let selectedFilter = Filter.All;
loadGoods();
