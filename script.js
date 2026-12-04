const dishes = [
    { id: "indigirka", name: "Индигирка", nameRus: "Салат «Индигирка»", category: "Холодные блюда", time: "20 минут", image: "./images/indigirka.jpg",
      description: "Традиционный якутский салат из свежей рыбы с луком.",
      history: "Этот салат — визитная карточка якутской кухни. Его название происходит от реки Индигирка, где издавна ловили муксуна и нельму. В старину рыбу не готовили на огне, а замораживали и ели сырой, щедро сдабривая солью и луком. Со временем появился этот салат — символ гостеприимства и щедрости северной земли.",
      ingredients: ["Свежая рыба — 300 г", "Репчатый лук — 1 шт", "Соль, перец — по вкусу", "Растительное масло — 2 ст. л."],
      steps: ["Рыбу очистить и нарезать мелкими кусочками.", "Лук нарезать полукольцами.", "Смешать рыбу с луком, посолить, поперчить.", "Заправить маслом и дать настояться 15 минут."] },
    { id: "stroganina", name: "Строганина", nameRus: "Строганина", category: "Холодные блюда", time: "10 минут", image: "./images/stroganina.jpg",
      description: "Замороженная рыба, настроганная тонкими стружками.",
      history: "Строганина — древнейшее блюдо народов Севера. Название происходит от слова «строгать»: замороженную рыбу (чаще всего муксуна или нельму) нарезают тонкими стружками прямо за столом. Это не просто еда, а целый ритуал, который передаётся из поколения в поколение. Строганину ели во время долгих зимних переходов, чтобы согреться и восстановить силы.",
      ingredients: ["Мороженая рыба — 500 г", "Соль — по вкусу", "Перец — по вкусу"],
      steps: ["Рыбу слегка подморозить.", "Настрогать тонкими стружками.", "Подавать сразу, посыпав солью и перцем."] },
    { id: "uteheleeh-et", name: "Үтэһэлээх эт", nameRus: "Отварное мясо", category: "Холодные блюда", time: "3 часа", image: "./images/uteheleeh-et.jpg",
      description: "Отварная конина или говядина, праздничное блюдо народа саха.",
      history: "Үтэһэлээх эт — это не просто отварное мясо, а главное угощение на празднике Ысыах. Конина всегда считалась у якутов священным животным, а блюда из неё готовили только в особых случаях. Мясо варили в больших котлах на открытом огне, а бульон подавали отдельно в чашках. Считалось, что аромат варёной конины приносит удачу и достаток в дом.",
      ingredients: ["Конина или говядина — 1 кг", "Лук — 1 шт", "Соль, лавровый лист — по вкусу"],
      steps: ["Мясо промыть, залить холодной водой.", "Варить 2–3 часа на медленном огне.", "Добавить лук, соль, лавровый лист за 30 минут до готовности.", "Нарезать порционными кусками."] },
    { id: "tansyk", name: "Тансык", nameRus: "Мясной деликатес из печени жеребёнка", category: "Холодные блюда", time: "40 минут", image: "./images/tansyk.jpg",
      description: "Изысканное блюдо из печени жеребёнка — деликатес якутской кухни.",
      history: "Тансык — настоящий северный деликатес, который готовят из печени жеребёнка. В старину это блюдо подавали только в самых богатых домах и на большие праздники. Печень нарезали тонкими ломтиками, обжаривали на масле и тушили с луком и специями. Считалось, что тансык дарит силу и выносливость, поэтому его часто давали охотникам перед долгим промыслом.",
      ingredients: ["Печень жеребёнка — 500 г", "Лук — 1 шт", "Соль, перец — по вкусу", "Масло — для обжарки"],
      steps: ["Печень промыть и нарезать кусками.", "Обжарить на масле до готовности.", "Добавить лук, соль, перец.", "Тушить 10 минут и подать."] },
    { id: "byyrpah", name: "Быырпах", nameRus: "Быырпах", category: "Напитки", time: "10 минут", image: "./images/byyrpah.jpg",
      description: "Традиционный якутский кисломолочный напиток.",
      history: "Быырпах — это густой кисломолочный напиток, который якуты готовят из кобыльего молока. В древности его использовали не только как еду, но и как лекарство от простуды. Быырпах готовили в специальной деревянной посуде и взбивали до образования пышной пены. Считалось, что он приносит здоровье и долголетие.",
      ingredients: ["Кобылье молоко — 1 л", "Закваска — по инструкции"],
      steps: ["Молоко подогреть до тёплого состояния.", "Добавить закваску.", "Оставить в тёплом месте на несколько часов.", "Подавать охлаждённым."] },
    { id: "kymys", name: "Кымыс", nameRus: "Кумыс", category: "Напитки", time: "2 дня", image: "./images/kymys.jpg",
      description: "Напиток из кобыльего молока, символ якутского гостеприимства.",
      history: "Кумыс — один из самых древних напитков человечества. Якуты называли его «напитком богатырей» и верили, что он даёт силу и храбрость. Кумыс готовили в специальных кожаных мешках (саба) и взбивали специальной палкой. На празднике Ысыах без кумыса не обходилось ни одно застолье — его пили из особых чаш (чороон), передавая из рук в руки как знак уважения.",
      ingredients: ["Кобылье молоко — 1 л", "Кумысная закваска — по инструкции"],
      steps: ["Молоко довести до тёплого состояния.", "Добавить закваску и перемешать.", "Оставить для брожения на 1–2 дня.", "Подавать охлаждённым."] },
    { id: "suorat", name: "Суорат", nameRus: "Суорат", category: "Напитки", time: "6 часов", image: "./images/suorat.jpg",
      description: "Кисломолочный напиток, популярный у народа саха.",
      history: "Суорат — простой и сытный кисломолочный напиток, который готовили в каждом якутском доме. В отличие от кумыса, его делали из коровьего молока, поэтому он был доступен круглый год. Суорат часто давали детям и пожилым людям, так как он легко усваивается и богат витаминами. Летом его пили холодным, а зимой — тёплым, с добавлением масла и соли.",
      ingredients: ["Молоко — 1 л", "Закваска — по инструкции"],
      steps: ["Молоко вскипятить и остудить.", "Добавить закваску.", "Оставить в тёплом месте на несколько часов.", "Подавать охлаждённым."] },
    { id: "leppieske", name: "Лэппиэскэ", nameRus: "Якутская лепёшка", category: "Выпечка", time: "40 минут", image: "./images/leppieske.jpg",
      description: "Традиционная якутская лепёшка, мягкая и ароматная.",
      history: "Лэппиэскэ — это традиционная якутская лепёшка, которую пекли в каждом доме. В старину её готовили в русской печи на раскалённых углях, а тесто замешивали на молоке и сметане. Лэппиэскэ ели с маслом, сметаной, вареньем или просто с чаем. Считалось, что запах свежей лепёшки привлекает в дом удачу и благополучие.",
      ingredients: ["Мука — 500 г", "Молоко — 200 мл", "Яйцо — 1 шт", "Сахар, соль — по вкусу", "Масло — для жарки"],
      steps: ["Замесить тесто из муки, молока, яйца, сахара и соли.", "Дать тесту отдохнуть 20 минут.", "Раскатать лепёшки.", "Обжарить на масле до золотистой корочки."] },
    { id: "alaady", name: "Алаадьы", nameRus: "Якутские оладьи", category: "Выпечка", time: "30 минут", image: "./images/alaady.jpg",
      description: "Пышные якутские оладьи.",
      history: "Алаадьы — это якутские оладьи, которые готовили на завтрак или к чаю. В отличие от русских оладий, их делали на кефире с добавлением соды, поэтому они получались особенно пышными и мягкими. В старину алаадьы пекли на чугунной сковороде, смазанной нутряным салом. Подавали их со сметаной, вареньем или просто с маслом — это было любимое лакомство детей и взрослых.",
      ingredients: ["Мука — 300 г", "Кефир — 200 мл", "Яйцо — 1 шт", "Сахар, соль, сода — по вкусу"],
      steps: ["Смешать кефир, яйцо, сахар и соль.", "Добавить муку и соду, замесить тесто.", "Жарить оладьи на разогретой сковороде.", "Подавать со сметаной или вареньем."] },
    { id: "baahyyla", name: "Баахыла", nameRus: "Якутские вафли", category: "Выпечка", time: "30 минут", image: "./images/baahyyla.jpg",
      description: "Хрустящие якутские вафли.",
      history: "Баахыла — это якутские вафли, которые появились в регионе относительно недавно, но уже стали любимым лакомством. Их готовят на молоке и масле, а иногда добавляют в тесто ягоды или изюм. Хрустящие снаружи и мягкие внутри, они особенно хороши с горячим чаем или молоком. В современной Якутии баахыла — частый гость на семейных чаепитиях.",
      ingredients: ["Мука — 300 г", "Молоко — 200 мл", "Яйцо — 2 шт", "Сахар, соль — по вкусу", "Масло — 100 г"],
      steps: ["Растопить масло, смешать с молоком и яйцами.", "Добавить муку, сахар и соль.", "Замесить тесто.", "Выпекать в вафельнице до готовности."] },
    { id: "haan", name: "Хаан", nameRus: "Кровяная колбаса", category: "Горячие блюда", time: "2 часа", image: "./images/haan.jpg",
      description: "Традиционная якутская кровяная колбаса.",
      history: "Хаан — это кровяная колбаса, которую у якутов готовили после забоя скота. Кровь смешивали с луком, специями и разными крупами, затем набивали в кишки и варили. Это блюдо символизировало достаток и сытую жизнь. Хаан готовили в больших котлах и угощали им всех гостей — считалось, что тот, кто отведал кровяной колбасы, обретёт силу и здоровье.",
      ingredients: ["Кровь — 500 мл", "Кишка — для начинки", "Лук — 1 шт", "Соль, специи — по вкусу"],
      steps: ["Смешать кровь с луком и специями.", "Наполнить кишку.", "Варить в подсоленной воде 40 минут.", "Подавать горячей."] },
    { id: "salamaat", name: "Саламаат", nameRus: "Саламаат", category: "Горячие блюда", time: "40 минут", image: "./images/salamaat.jpg",
      description: "Густая мучная каша на сметане.",
      history: "Саламаат — это густая мучная каша, которую у якутов готовили на завтрак или в холодное время года. В старину её варили на сметане или молоке, добавляли масло и соль. Саламаат очень сытный и калорийный — он отлично согревает в морозы и даёт силы на весь день. Это блюдо часто готовили охотникам и оленеводам перед долгой дорогой.",
      ingredients: ["Мука — 200 г", "Сметана — 500 мл", "Масло — 50 г", "Соль — по вкусу"],
      steps: ["Растопить масло в казане.", "Добавить муку и обжарить.", "Влить сметану и варить до густоты.", "Посолить и подать горячим."] },
    { id: "silii", name: "Силии", nameRus: "Костный мозг", category: "Горячие блюда", time: "2 часа", image: "./images/silii.jpg",
      description: "Костный мозг — питательное блюдо якутской кухни.",
      history: "Силии — это костный мозг, который у якутов считался настоящим деликатесом. В старину кости варили в больших котлах, а затем извлекали мозг и ели его с горячим чаем. Силии очень питательный — он содержит множество полезных веществ и витаминов. Считалось, что тот, кто ест костный мозг, становится мудрее и выносливее.",
      ingredients: ["Кости с мозгом — 1 кг", "Соль — по вкусу", "Лавровый лист — по вкусу"],
      steps: ["Кости промыть и залить водой.", "Варить 2 часа на медленном огне.", "Добавить соль и лавровый лист.", "Подавать горячим."] },
    { id: "is-miine", name: "Ис миинэ", nameRus: "Суп из потрохов", category: "Горячие блюда", time: "1,5 часа", image: "./images/is-miine.jpg",
      description: "Наваристый суп из потрохов.",
      history: "Ис миинэ — это наваристый суп из потрохов, который у якутов готовили после забоя оленя или скота. В ход шло всё: сердце, печень, лёгкие, почки. Потроха долго варили на медленном огне, добавляя картофель, лук и специи. Суп получался очень сытным и ароматным. Это блюдо учило бережливости — ничего не выбрасывать, всё использовать с умом.",
      ingredients: ["Потроха — 500 г", "Картофель — 3 шт", "Лук — 1 шт", "Соль, специи — по вкусу"],
      steps: ["Потроха промыть и варить 1 час.", "Добавить картофель и лук.", "Варить до готовности.", "Посолить и подать горячим."] },
    { id: "tyl", name: "Тыл", nameRus: "Говяжий язык", category: "Горячие блюда", time: "2 часа", image: "./images/tyl.jpg",
      description: "Отварной говяжий язык — нежное блюдо.",
      history: "Тыл — это отварной говяжий или олений язык, который у якутов считался праздничным блюдом. Язык варили в подсоленной воде с лавровым листом, а затем нарезали тонкими ломтиками. Блюдо получалось нежным и ароматным. Тыл часто подавали на свадьбах и больших праздниках — он символизировал богатство и уважение к гостям.",
      ingredients: ["Говяжий язык — 1 шт", "Лук — 1 шт", "Соль, лавровый лист — по вкусу"],
      steps: ["Язык промыть и залить водой.", "Варить 2 часа на медленном огне.", "Добавить лук, соль, лавровый лист.", "Снять кожицу и нарезать."] },
    { id: "sobo-miine", name: "Собо миинэ", nameRus: "Уха из карася", category: "Горячие блюда", time: "1 час", image: "./images/sobo-miine.jpg",
      description: "Ароматная уха из карася по-якутски.",
      history: "Собо миинэ — это уха из карася, которую готовили в якутских деревнях. Карась водится в местных озёрах и реках, поэтому это блюдо было доступно круглый год. Рыбу варили целиком, добавляя картофель, лук и зелень. Уха получалась наваристой и ароматной. В старину её готовили на костре в больших котлах и ели всей семьёй, собираясь за большим столом.",
      ingredients: ["Карась — 500 г", "Картофель — 3 шт", "Лук — 1 шт", "Соль, специи — по вкусу"],
      steps: ["Рыбу очистить и промыть.", "Довести воду до кипения и опустить рыбу.", "Добавить картофель и лук.", "Варить до готовности, посолить."] },
    { id: "kus-miine", name: "Кус миинэ", nameRus: "Суп из утки по-якутски", category: "Горячие блюда", time: "1,5 часа", image: "./images/kus-miine.png",
      description: "Сытный суп из утки — одно из традиционных блюд якутской кухни.",
      history: "Кус миинэ — это суп из утки, который у якутов считался особым блюдом. Утку в сухом климате Якутии ценили за питательность и вкус. В старину суп готовили в больших котлах на открытом огне, добавляя картофель, морковь и лук. Бульон получался наваристым и золотистым. Это блюдо часто готовили осенью, когда начинался сезон охоты на водоплавающую дичь.",
      ingredients: ["Утка — 500 г", "Картофель — 3 шт", "Морковь — 1 шт", "Лук — 1 шт", "Зелень — по вкусу", "Соль, специи — по вкусу"],
      steps: ["Утку нарезать небольшими кусочками и обжарить до золотистой корочки.", "Добавить картофель, нарезанный кубиками, и варить 15–20 минут.", "Положить морковь и лук, варить ещё 10 минут.", "Посолить, добавить специи и зелень по вкусу."] },
    { id: "kuercheh", name: "Куерчэх", nameRus: "Сливочный десерт", category: "Десерты", time: "15 минут", image: "./images/kuercheh.jpg",
      description: "Нежный сливочный десерт.",
      history: "Куерчэх — это нежный сливочный десерт, который у якутов готовили на праздники. В старину его делали из взбитых сливок и сахара, а иногда добавляли ягоды или варенье. Куерчэх получался воздушным и таял во рту. Это блюдо символизировало радость и сладкую жизнь. Его часто подавали на свадьбах и днях рождения, чтобы пожелать молодым счастья и благополучия.",
      ingredients: ["Сливки — 500 мл", "Сахар — 100 г", "Желатин — 10 г"],
      steps: ["Сливки взбить с сахаром.", "Добавить растворённый желатин.", "Разлить по формам.", "Охладить до застывания."] },
    { id: "kebuordeekh-leppieske", name: "Кэбүөрдээх лэппиэскэ", nameRus: "Якутская лепёшка с маслом", category: "Десерты", time: "40 минут", image: "./images/kebuordeekh-leppieske.jpg",
      description: "Сладкая якутская лепёшка с маслом.",
      history: "Кэбүөрдээх лэппиэскэ — это сладкая якутская лепёшка, которую готовили к чаю. В отличие от обычной лепёшки, в тесто добавляли больше сахара, а готовое изделие щедро смазывали маслом. Получалось мягкое, ароматное и очень вкусное лакомство. В старину такие лепёшки пекли в русской печи и подавали с горячим чаем или молоком. Это блюдо до сих пор остаётся любимым во многих якутских семьях.",
      ingredients: ["Мука — 500 г", "Молоко — 200 мл", "Яйцо — 1 шт", "Сахар, соль — по вкусу", "Масло — для смазывания"],
      steps: ["Замесить тесто из муки, молока, яйца, сахара и соли.", "Раскатать лепёшки.", "Обжарить на сковороде.", "Смазать маслом и подать."] }
];

const app = document.getElementById("app");

function getSaved() {
    try {
        const raw = JSON.parse(localStorage.getItem('savedRecipes'));
        return Array.isArray(raw) ? raw : [];
    } catch (e) {
        return [];
    }
}

function getDishById(id) {
    return dishes.find(d => d.id === id);
}

function recipeCard(dish, extraStyle = "") {
    return `
        <article class="recipe-card" onclick="showRecipe('${dish.id}')" ${extraStyle}>
            <img src="${dish.image}" alt="${dish.name}">
            <div class="info"><h3>${dish.nameRus}</h3><p>${dish.time} • ${dish.category}</p></div>
        </article>
    `;
}

function showHome() {
    const shuffled = [...dishes].sort(() => 0.5 - Math.random());
    const randomSix = shuffled.slice(0, 6);
    const popular = randomSix.map(dish => recipeCard(dish)).join("");

    app.innerHTML = `
        <section class="hero-banner">
            <div class="hero-bg-pattern"></div>
            <div class="sparkle sparkle-left">✦</div>
            <div class="sparkle sparkle-right">✦</div>
            <div class="hero-side-img left"><img src="./images/sobo-miine.jpg" alt="Суп"></div>
            <div class="hero-side-img right"><img src="./images/indigirka.jpg" alt="Салат"></div>
            <div class="hero-content-center">
                <h1>РЕЦЕПТЫ<br>ЯКУТИИ</h1>
                <p class="hero-sub">Ближе, чем кажется.</p>
                <p class="hero-desc">Готовим блюда дома: с понятными шагами, знакомыми продуктами и уважением к традициям. Просто, сытно, по-домашнему.</p>
            </div>
        </section>

        <div class="promo-grid">
            <div class="promo-card promo-main">
                <div class="promo-header"><span>ВАШ ПЕРВЫЙ РЕЦЕПТ</span><span class="arrow">↗</span></div>
                <h3>Новый вкус.<br>Тёплая история.<br>Ваш стол.</h3>
                <p>Начните с кёрчэха — нежного десерта из взбитых сливок.</p>
                <button class="promo-btn" onclick="showCategoriesPage()">Выбрать рецепт <span class="arrow">→</span></button>
            </div>
            <div class="promo-side">
                <div class="promo-card promo-yellow">
                    <div class="promo-icon">🍲</div>
                    <h4>Без лишней<br>кухонной суеты.</h4>
                    <p>Объясняем каждый шаг</p>
                </div>
                <div class="promo-card promo-orange">
                    <h4>Как дома,<br>только в Якутии.</h4>
                    <p>Мясо, рыба, молоко<br>и северные ягоды</p>
                </div>
            </div>
            <div class="promo-image"><img src="./images/hero.jpg" alt="Природа Якутии"></div>
        </div>

        <div class="categories-header">
            <div>
                <p class="categories-subtitle">НАЙДИТЕ СВОЙ ВКУС</p>
                <h2 class="section-title" style="margin: 0;">ЧТО ПРИГОТОВИМ?</h2>
            </div>
            <div class="categories-badge">Вкус дома — в каждой ложке</div>
        </div>

        <div class="categories-grid">
            <div class="category-card" onclick="showCategory('Холодные блюда')">
                <div class="category-top">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M9 11V9a3 3 0 0 1 6 0v2"/><path d="M12 4v2"/><path d="M10 4v1"/><path d="M14 4v1"/></svg>
                    <span class="arrow">↗</span>
                </div>
                <div class="category-pattern"></div>
                <h3>Холодные<br>блюда</h3>
            </div>
            <div class="category-card" onclick="showCategory('Горячие блюда')">
                <div class="category-top">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 19h20"/><path d="M4 19c0-5 3-8 8-8s8 3 8 8"/><path d="M12 11V7"/><path d="M10 6a2 2 0 1 1 4 0c0 1-1 1-2 1s-2 0-2-1z"/></svg>
                    <span class="arrow">↗</span>
                </div>
                <div class="category-pattern"></div>
                <h3>Горячие<br>блюда</h3>
            </div>
            <div class="category-card" onclick="showCategory('Напитки')">
                <div class="category-top">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2h6v4l-1.5 2v12a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2V8L9 6V2z"/><path d="M9 12h6"/></svg>
                    <span class="arrow">↗</span>
                </div>
                <div class="category-pattern"></div>
                <h3>Напитки</h3>
            </div>
            <div class="category-card" onclick="showCategory('Выпечка')">
                <div class="category-top">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V2"/><path d="M12 6c-2-1-4-1-6 1"/><path d="M12 6c2-1 4-1 6 1"/><path d="M12 12c-2-1-4-1-6 1"/><path d="M12 12c2-1 4-1 6 1"/><path d="M12 18c-2-1-4-1-6 1"/><path d="M12 18c2-1 4-1 6 1"/></svg>
                    <span class="arrow">↗</span>
                </div>
                <div class="category-pattern"></div>
                <h3>Выпечка</h3>
            </div>
            <div class="category-card" onclick="showCategory('Десерты')">
                <div class="category-top">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="18" r="3"/><circle cx="16" cy="18" r="3"/><path d="M8 15c0-3 2-5 4-7"/><path d="M16 15c0-3-2-5-4-7"/><path d="M12 8c2-2 4-2 5-1"/></svg>
                    <span class="arrow">↗</span>
                </div>
                <div class="category-pattern"></div>
                <h3>Десерты</h3>
            </div>
        </div>

        <h2 class="section-title">Рецепты, с которых хочется начать</h2>
        <div class="recipe-grid" style="margin-top: 30px;">${popular}</div>

        <div class="subscribe-wrapper">
            <div class="subscribe-badge">ПОДПИСКА ↗</div>
            <div class="subscribe-banner">
                <div class="subscribe-text">
                    <h2>Будьте ближе<br>к традициям!</h2>
                    <p>Сохраняйте традиции якутской кухни и делитесь ими с близкими.</p>
                    <button class="subscribe-btn" onclick="openSubscribe()">
                        <span class="btn-icon">→</span> Оформить подписку
                    </button>
                </div>
                <div class="subscribe-image">
                    <img src="./images/sobo-miine.jpg" alt="Блюдо">
                </div>
            </div>

            <div class="features-grid">
                <div class="feature-card" onclick="openSubscribe()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    <p>Получайте доступ<br>к новинкам</p>
                </div>
                <div class="feature-card" onclick="openSubscribe()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                    <p>Публикация<br>собственных рецептов</p>
                </div>
                <div class="feature-card" onclick="showProfile()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                    <p>Сохранение<br>любимых блюд</p>
                </div>
            </div>
        </div>

        <div class="feedback-banner" id="feedback-section">
            <div class="feedback-left">
                <span class="feedback-label">РЕЦЕПТЫ И ТЕПЛЫЕ ИСТОРИИ</span>
                <h2>ПУСТЬ ДОМА<br>БУДЕТ ВКУСНО.</h2>
            </div>
            <div class="feedback-right">
                <form onsubmit="event.preventDefault(); alert('Спасибо за подписку!');">
                    <input type="email" placeholder="Ваш email" required>
                    <button type="submit">Зарегистрироваться ↗</button>
                </form>
                <p class="feedback-desc">Зарегистрируясь, вы соглашаетесь с политикой конфиденциальности. Отписаться можно в любом письме.</p>
            </div>
        </div>
    `;
    window.scrollTo(0, 0);
}

function showCategory(category) {
    const filtered = category === "Все блюда" ? dishes : dishes.filter(d => d.category === category);
    const gridHtml = filtered.map(dish => recipeCard(dish)).join("");
    app.innerHTML = `
        <div class="category-page">
            <button class="back-btn" onclick="showHome()">← На главную</button>
            <h1 class="category-title">${category}</h1>
            <div class="recipe-grid" style="padding: 0;">${gridHtml}</div>
        </div>
    `;
    window.scrollTo(0, 0);
}

function showRecipe(id) {
    const dish = getDishById(id);
    if (!dish) { showHome(); return; }
    const saved = getSaved().includes(id);
    app.innerHTML = `
        <div class="recipe-page">
            <button class="back-btn" onclick="showHome()">← Назад</button>
            <div class="recipe-header">
                <img src="${dish.image}" alt="${dish.name}">
                <div class="recipe-header-text">
                    <h1>${dish.nameRus || dish.name}</h1>
                    <p>${dish.description}</p>
                    <div class="recipe-stats">
                        <div class="stat"><span>⏱</span> <b>${dish.time}</b></div>
                        <div class="stat"><span>🔥</span> <b>400 ккал</b></div>
                        <div class="stat"><span>🍽</span> <b>4 порции</b></div>
                    </div>
                    <button class="save-btn" onclick="toggleSave('${id}')">
                        <span id="save-icon">${saved ? '❤️' : '🤍'}</span>
                        <span id="save-text">${saved ? 'В избранном' : 'В избранное'}</span>
                    </button>
                </div>
            </div>
            <div class="recipe-history">
                <h2>История блюда</h2>
                <p>${dish.history}</p>
            </div>
            <div class="recipe-body">
                <div class="recipe-ingredients"><h2>Ингредиенты</h2><ul>${dish.ingredients.map(item => `<li>${item}</li>`).join("")}</ul></div>
                <div class="recipe-steps"><h2>Приготовление</h2><ol>${dish.steps.map(step => `<li>${step}</li>`).join("")}</ol></div>
            </div>
        </div>
    `;
    window.scrollTo(0, 0);
}

function showCategoriesPage() {
    const cats = ['Холодные блюда', 'Горячие блюда', 'Напитки', 'Выпечка', 'Десерты'];
    
    app.innerHTML = `
        <div class="gorgeous-page">
            <button class="back-btn" onclick="showHome()">← На главную</button>
            
            <div class="gorgeous-header">
                <h1>Категории рецептов</h1>
                <p>Найдите свой идеальный вкус среди традиционных блюд Якутии</p>
            </div>
            
            <div class="categories-grid" style="padding: 0; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px;">
                ${cats.map(c => `
                    <div class="category-card" onclick="showCategory('${c}')">
                        <div class="category-top">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                                ${c === 'Холодные блюда' ? '<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M9 11V9a3 3 0 0 1 6 0v2"/><path d="M12 4v2"/><path d="M10 4v1"/><path d="M14 4v1"/>' : ''}
                                ${c === 'Горячие блюда' ? '<path d="M2 19h20"/><path d="M4 19c0-5 3-8 8-8s8 3 8 8"/><path d="M12 11V7"/><path d="M10 6a2 2 0 1 1 4 0c0 1-1 1-2 1s-2 0-2-1z"/>' : ''}
                                ${c === 'Напитки' ? '<path d="M9 2h6v4l-1.5 2v12a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2V8L9 6V2z"/><path d="M9 12h6"/>' : ''}
                                ${c === 'Выпечка' ? '<path d="M12 22V2"/><path d="M12 6c-2-1-4-1-6 1"/><path d="M12 6c2-1 4-1 6 1"/><path d="M12 12c-2-1-4-1-6 1"/><path d="M12 12c2-1 4-1 6 1"/><path d="M12 18c-2-1-4-1-6 1"/><path d="M12 18c2-1 4-1 6 1"/>' : ''}
                                ${c === 'Десерты' ? '<circle cx="8" cy="18" r="3"/><circle cx="16" cy="18" r="3"/><path d="M8 15c0-3 2-5 4-7"/><path d="M16 15c0-3-2-5-4-7"/><path d="M12 8c2-2 4-2 5-1"/>' : ''}
                            </svg>
                            <span class="arrow">↗</span>
                        </div>
                        <div class="category-pattern"></div>
                        <h3>${c.replace(' ', '<br>')}</h3>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    window.scrollTo(0, 0);
}
function showProfile() {
    const savedRecipes = getSaved();
    let content = '';
    if (savedRecipes.length === 0) {
        content = '<p style="font-size: 16px; color: #888; grid-column: 1/-1; text-align: center; padding: 20px;">Вы пока не добавили ни одного рецепта в избранное.</p>';
    } else {
        content = savedRecipes.map(id => {
            const dish = getDishById(id);
            if (!dish) return '';
            return recipeCard(dish, 'style="box-shadow: none; border: 1px solid #EAD8B1; border-radius: 20px;"');
        }).join('');
    }

    app.innerHTML = `
        <div class="profile-page">
            <button class="back-btn" onclick="showHome()" style="margin-bottom: 20px; margin-left: 20px;">← На главную</button>
            <div class="profile-card">
                <div class="profile-cover"></div>
                <div class="profile-avatar-wrapper"><img src="./images/logo.png" alt="Аватар" class="profile-avatar"></div>
                <div class="profile-info">
                    <h2>Ваше имя</h2>
                    <div class="profile-actions">
                        <button class="btn-subscribe">подписаться</button>
                        <button class="btn-bookmark">🔖</button>
                    </div>
                </div>
                <hr class="profile-divider">
                <div class="profile-stats">
                    <div class="stat-item"><span class="stat-icon">★</span><span class="stat-value">0,0</span><span class="stat-label">рейтинг</span></div>
                    <div class="stat-item"><span class="stat-icon">📝</span><span class="stat-value">${savedRecipes.length}</span><span class="stat-label">посты</span></div>
                    <div class="stat-item"><span class="stat-icon">👤</span><span class="stat-value">0</span><span class="stat-label">подписчики</span></div>
                </div>
                <button class="btn-add-post" onclick="alert('Здесь будет форма добавления рецепта!')"><span class="plus-icon">+</span> Добавить пост</button>
            </div>
            <div class="profile-saved">
                <h3 style="font-family: 'Unbounded', sans-serif; font-size: 22px; margin-bottom: 20px; margin-top: 40px; padding: 0 20px;">Мои рецепты (${savedRecipes.length})</h3>
                <div class="recipe-grid" style="padding: 0 20px; grid-template-columns: repeat(2, 1fr); gap: 15px;">${content}</div>
            </div>
        </div>
    `;
    window.scrollTo(0, 0);
}

function toggleSave(id) {
    let savedRecipes = getSaved();
    savedRecipes = savedRecipes.includes(id) ? savedRecipes.filter(i => i !== id) : [...savedRecipes, id];
    localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    const icon = document.getElementById('save-icon');
    const text = document.getElementById('save-text');
    if (!icon || !text) return;
    if (savedRecipes.includes(id)) {
        icon.textContent = '❤️'; text.textContent = 'В избранном';
    } else {
        icon.textContent = '🤍'; text.textContent = 'В избранное';
    }
}

function showAbout() {
    app.innerHTML = `
        <div class="gorgeous-page">
            <button class="back-btn" onclick="showHome()">← На главную</button>
            <div class="gorgeous-header">
                <h1>О проекте «Ытык»</h1>
                <p>Сохраняем традиции, готовим вместе, делимся теплом</p>
            </div>
            
            <div class="about-content">
                <p style="font-size: 18px; line-height: 1.8; color: var(--brown); text-align: center; max-width: 800px; margin: 0 auto;">«Ытык» — это пространство, посвященное традиционной кухне народа саха. Мы создали этот сайт, чтобы сохранить и передать молодому поколению уникальные рецепты, которые веками передавались из уст в уста.</p>
                
                <div class="about-quote">
                    Здесь вы найдете не просто еду, а настоящую культуру Якутии: от строганины и саламаата до традиционных кисломолочных напитков и сладостей.
                </div>
                
                <div class="about-features">
                    <div class="about-feature-item">
                        <span class="icon">📜</span>
                        <h4>История</h4>
                        <p>Каждый рецепт — это часть древней культуры</p>
                    </div>
                    <div class="about-feature-item">
                        <span class="icon">👨‍🍳</span>
                        <h4>Доступность</h4>
                        <p>Готовим из понятных и знакомых продуктов</p>
                    </div>
                    <div class="about-feature-item">
                        <span class="icon">❤️</span>
                        <h4>Тепло</h4>
                        <p>Делаем национальную кухню красивой и аппетитной</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    window.scrollTo(0, 0);
}

function showContacts() {
    app.innerHTML = `
        <div class="gorgeous-page">
            <button class="back-btn" onclick="showHome()">← На главную</button>
            <div class="gorgeous-header">
                <h1>Связаться с нами</h1>
                <p>Всегда рады обратной связи, вопросам и предложениям о сотрудничестве!</p>
            </div>
            
            <div class="contacts-grid">
                <div class="contact-card">
                    <div class="contact-icon">📍</div>
                    <h3>Адрес</h3>
                    <p>г. Якутск,<br>ул. Кулинарная, д. 1</p>
                </div>
                <div class="contact-card">
                    <div class="contact-icon">📞</div>
                    <h3>Телефон</h3>
                    <a href="tel:+79991234567">+7 (999) 123-45-67</a>
                </div>
                <div class="contact-card">
                    <div class="contact-icon">✉️</div>
                    <h3>Email</h3>
                    <a href="mailto:hello@ytyk.ru">hello@ytyk.ru</a>
                </div>
            </div>
            
            <div class="social-links-box">
                <div>
                    <h3 style="font-family: 'Unbounded', sans-serif; font-size: 20px; color: var(--brown); margin-bottom: 5px;">Мы в соцсетях</h3>
                    <p style="font-size: 14px; color: var(--brown-soft);">Присоединяйтесь к нашему сообществу</p>
                </div>
                <div style="display: flex; gap: 15px;">
                    <a href="#" class="social-btn">✈️ Telegram</a>
                    <a href="#" class="social-btn">💬 VK</a>
                </div>
            </div>
        </div>
    `;
    window.scrollTo(0, 0);
}

/* ===== ПОИСК ===== */
function openSearch() {
    const panel = document.getElementById('searchPanel');
    panel.classList.add('open');
    const input = document.getElementById('searchInput');
    input.value = '';
    renderSearchResults('');
    setTimeout(() => input.focus(), 50);
}

function closeSearch() {
    document.getElementById('searchPanel').classList.remove('open');
}

function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const resultsEl = document.getElementById('searchResults');
    if (!resultsEl) return;

    const categories = ['Холодные блюда', 'Горячие блюда', 'Напитки', 'Выпечка', 'Десерты']
        .filter(c => c.toLowerCase().includes(q));

    const matchedDishes = q === ''
        ? []
        : dishes.filter(d =>
            d.nameRus.toLowerCase().includes(q) ||
            d.name.toLowerCase().includes(q) ||
            d.category.toLowerCase().includes(q)
        );

    if (q === '') {
        resultsEl.innerHTML = '<p class="search-empty">Начните вводить название блюда или категорию…</p>';
        return;
    }

    if (categories.length === 0 && matchedDishes.length === 0) {
        resultsEl.innerHTML = '<p class="search-empty">Ничего не найдено 😕</p>';
        return;
    }

    let html = '';

    categories.forEach(c => {
        html += `
            <div class="search-result-item" onclick="closeSearch(); showCategory('${c}')">
                <div style="width:56px;height:56px;border-radius:14px;background:#FDD835;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;">🍽</div>
                <div class="sri-text">
                    <h4>${c}</h4>
                    <p>Категория рецептов</p>
                </div>
            </div>
        `;
    });

    matchedDishes.forEach(d => {
        html += `
            <div class="search-result-item" onclick="closeSearch(); showRecipe('${d.id}')">
                <img src="${d.image}" alt="${d.name}">
                <div class="sri-text">
                    <h4>${d.nameRus}</h4>
                    <p>${d.category} • ${d.time}</p>
                </div>
            </div>
        `;
    });

    resultsEl.innerHTML = html;
}

/* ===== ПОДПИСКА ===== */
function openSubscribe() {
    document.getElementById('subscribeModal').classList.add('open');
    setTimeout(() => document.getElementById('subscribeEmail')?.focus(), 50);
}

function closeSubscribe() {
    document.getElementById('subscribeModal').classList.remove('open');
}

function submitSubscribe(event) {
    event.preventDefault();
    const email = document.getElementById('subscribeEmail').value.trim();
    if (!email) return;
    closeSubscribe();
    alert(`Спасибо! Мы отправили письмо на ${email}`);
}

// Слушатели событий
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('searchInput');
    if (input) input.addEventListener('input', e => renderSearchResults(e.target.value));

    document.getElementById('searchPanel')?.addEventListener('click', e => {
        if (e.target.id === 'searchPanel') closeSearch();
    });

    document.getElementById('subscribeModal')?.addEventListener('click', e => {
        if (e.target.id === 'subscribeModal') closeSubscribe();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { closeSearch(); closeSubscribe(); }
    });
});

showHome();