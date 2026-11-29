

const app = document.getElementById("app");

const saveRecipes = document.getElementById("recipes");

const ingredientInput = document.getElementById("ingredient");

let conversion = {
  "とりにく":"鶏肉",
  "トリニク":"鶏肉",
  "たまねぎ":"玉ねぎ",
  "タマネギ":"玉ねぎ",
  "たまご":"卵",
  "タマゴ":"卵",
  "こめ":"米",
  "コメ":"米",
  "ニンジン":"にんじん",
  "人参":"にんじん",
  "ぶたにく":"豚肉",
  "ブタニク":"豚肉",
  "きゃべつ":"キャベツ",
  "ぎゅうにく":"牛肉",
  "ギュウニク":"牛肉",
  "ぱすためん":"パスタ麵",
  "パスタメン":"パスタ麵",
  "ぱすた麺":"パスタ麵",
  "あいびきにく":"合挽き肉",
  "アイビキニク":"合挽き肉",
  "あいびき肉":"合挽き肉",
  "アイビキ肉":"合挽き肉"
};

let refrigerator = ["卵","鶏肉","米","にんじん","玉ねぎ","豚肉","キャベツ","牛肉","パスタ麺","合挽き肉"];

let saveIngredients = [];

let screenHistory = [];

let currentIndex = -1;

const recipes = [  
 { label: "オムライス",
   ingredients: ["卵","鶏肉","米","にんじん","玉ねぎ"],
   steps: ["材料(2人分)",
           "卵・・・2個",
           "鶏肉・・・200g",
           "米・・・150g",
           "にんじん・・・1/2本",
           "玉ねぎ・・・1/2個",
           "バター・・・5g",
           "ケチャップ・・・お好みで",
           "調理手順", 
           "1:にんじんと玉ねぎを細切れにする",
           "2:鶏肉を1口サイズに切る",
           "3:バター5gをフライパンにひいて鶏肉をいれて中火で焼く",
           "4:鶏肉に焼き目が付いたら、にんじんと玉ねぎと米をいれる",
           "5:いれた具材に火が通ってきたら、ケチャップをいれてよく混ぜる",
           "6:完成したチキンライスをお皿に盛る",
           "7:卵を2個ボウルに入れて、とく",
           "8:フライパンに残りのバターを引き、といた卵をいれ、弱火で焼く",
           "9:卵を焼くときは、混ぜながら半熟の状態まで焼く",
           "10:チキンライスをお皿に盛りつけて、その上に焼いた卵をのせる"
           ],
   image: "image/調理加工食品類_オムライス_001_239mm.png"
 },

 { label: "チャーハン",
   ingredients: ["卵","米","にんじん","豚肉","キャベツ"],
   steps: ["材料(2人分)",
           "卵・・・1個",
           "米・・・300g",
           "にんじん・・・1/2本",
           "豚肉・・・100g",
           "キャベツ・・・1/4玉",
           "醤油・・・小さじ2",
           "塩コショウ・・・小さじ1/2",
           "サラダ油・・・適量",
           "調理手順",
           "1:にんじん、キャベツ、豚肉を一口サイズに切る",  
           "2:フライパンにサラダ油を入れて熱し、米をいれて強火で炒める",
           "3:米に火が通ってきたら、切っておいたにんじん、キャベツ、豚肉をいれて中火で炒める",
           "4:「3」でいれた食材にも火が通ってきたら、溶き卵をいれ弱火で炒める",
           "5:最後に醤油と塩コショウをいれたら完成"
          ],
   image: "image/調理加工食品類_炒飯_006_169mm_217g.png"
 },

 { label: "ハンバーグ",
   ingredients: ["卵","玉ねぎ","合挽き肉"],
   steps: ["材料(2人分)",
           "卵・・・1個",
           "玉ねぎ・・・1/2個",
           "合挽き肉・・・200g",
           "パン粉・・・1/4カップ",
           "牛乳・・・大さじ1/2個",
           "塩コショウ・・・小さじ1/2",
           "料理酒・・・小さじ2",
           "バター・・・5g",
           "ケチャップ・・・お好みの量",
           "調理手順",
           "1:玉ねぎをみじん切りにする",  
           "2:ボウルに玉ねぎ、合挽き肉、塩コショウ、卵、パン粉、牛乳をいれて、良く混ぜる",
           "3:良く混ぜたものを手のひらサイズの小判型にし、中央にくぼみをつくる",
           "4:バターをフライパンにひき、3で作ったものを中火で3分焼く",
           "5:3分焼いたら裏面にし、料理酒をいれ、5分蒸す",
           "6:お皿に盛りつけて完成"
          ],
    image: "image/調理加工食品類_合いびきハンバーグ_002_180mm_172g.png"
 },

 { label: "唐揚げ",
   ingredients: ["鶏肉","卵"],
   steps: ["材料(2人分)",
           "鶏肉・・・250g",
           "卵・・・1個",
           "料理酒・・・小さじ2",
           "醤油・・・小さじ2",
           "砂糖・・・小さじ1/3",
           "にんにくチューブ・・・小さじ2",
           "片栗粉・・・大さじ3",
           "サラダ油・・・適量",
           "調理手順",
           "1:鶏肉を2口サイズに切る",
           "2:料理酒、醤油、砂糖、にんにくチューブと切った鶏肉をビニール袋にいれ、よくもみ10分冷蔵庫の中に置く",
           "3:「2」を冷蔵庫から取り出し、それに溶き卵をいれる",
           "4:「3」に片栗粉を混ぜる",
           "5:160℃に熱した油に4をいれて3分間揚げる",
           "6:3分間揚げたら一度3分間休ませる",
           "7:その後また170℃で1分間揚げて完成"
          ],
    image: "image/PAK85_karaagetenkomori20150203190356_TP_V4.jpg"
 },

 { label: "お好み焼き",
   ingredients: ["卵","豚肉","キャベツ"],
   steps: ["材料(2人分)",
           "豚肉・・・200g",
           "卵・・・1個",
           "キャベツ・・・1/2玉",
           "お好み焼き粉・・・100g",
           "水・・・160ml",
           "天かす・・・適量",
           "紅ショウガ・・・適量",
           "青のり・・・お好みの量",
           "かつお節・・・お好みの量",  
           "マヨネーズ・・・お好みの量",
           "サラダ油・・・適量",
           "調理手順",
           "1:お好み焼き粉、水、卵を混ぜる",
           "2:「1」にキャベツをいれて混ぜる",
           "3:豚肉の上に「2」をのせて中火で4分間焼く",
           "4:表に焼き目が付いたら、裏返す",
           "5:裏は3分間焼き火が通ったら完成"
          ],
    image: "image/調理加工食品類_お好み焼き_002_205mm_281g.png"
 },
 
 { label: "カレーライス",
   ingredients: ["米","にんじん","玉ねぎ","牛肉"],
   steps: ["材料(2人分)",
           "米・・・300g",
           "にんじん・・・1本",
           "玉ねぎ・・・1/2個",
           "ジャガイモ・・・1個",
           "牛肉・・・200g",
           "カレールー・・・4個",
           "水・・・800ml",
           "サラダ油・・・適量",
           "調理手順",
           "1:玉ねぎを薄切りにし、にんじんはいちょう切り、ジャガイモは角切りにする",
           "2:フライパンにサラダ油をひいて、にんじん、ジャガイモ、玉ねぎをいれて炒める",
           "3:2でいれたものに火が通ってきたら、牛肉をいれて、火が通るまで炒める",
           "4:火が通ったら水をいれ沸騰させ、具材が柔らかくなるまで、15分煮る",
           "5:15分煮たら弱火にし、カレールーをいれてとろみがつくまで10分煮こんで完成"
          ],
    image: "image/☆調理加工食品類_カレーライス_001_455mm.png"
 },

 { label: "ナポリタン",
   ingredients: ["玉ねぎ","鶏肉","パスタ麵"],
   steps: ["材料(2人分)",
           "玉ねぎ・・・1/2個",
           "鶏肉・・・200g",
           "パスタ麵・・・200g",
           "ピーマン・・・1個",
           "ケチャップ・・・大さじ6",
           "水・・・500cc",
           "コンソメキューブ・・・1個",
           "塩・・・小さじ1/3",
           "コショウ・・・少々",
           "バター・・・5g",
           "調理手順",
           "1:鶏肉を一口サイズに切り、玉ねぎとピーマンは薄切りにする",
           "2:フライパンにバターをひき、鶏肉と玉ねぎをいれて中火で炒める",
           "3:玉ねぎがあめ色になってきたら、ケチャップ、水、コンソメキューブ、塩、コショウを混ぜたものをいれる",
           "4:その後ピーマンもいれて、炒める",
           "5:パスタ麺を水を沸騰させた鍋にいれ、7分茹でる",
           "6:茹で終わったら、「4」にいれて弱火で混ぜながら炒め、完成"
          ],
    image: "image/ナポリタン_002_206mm_242g.png"
 },

 { label: "ボロネーゼ",
   ingredients: ["玉ねぎ","合挽き肉","にんじん","パスタ麵"],
   steps: ["材料(2人分)",
           "合挽き肉・・・200g",
           "玉ねぎ・・・1/2個",
           "にんじん・・・1/3本",
           "パスタ麵・・・200g",
           "ケチャップ・・・大さじ1.5",
           "砂糖・・・小さじ1/2",
           "水・・・大さじ1",
           "醤油・・・小さじ1/2",
           "バター・・・5g",
           "調理手順",
           "1:玉ねぎとにんじんをみじん切りにする",
           "2:フライパンにバターをいれみじん切りにした野菜を中火でしんなりするまで炒める",
           "3:一旦「2」を皿に移し、合挽き肉をいれて炒める",
           "4:火が通ったら、皿に移しておいた野菜をいれ混ぜる",
           "5:「4」にケチャップ、砂糖、水、醤油をいれて弱火で煮る",
           "6:パスタ麵を沸騰させたお湯がいれてある鍋に入れ7分茹でる",
           "7:茹でたパスタ麺を「5」にいれ、絡めるように混ぜて完成"
          ],
    image: "image/調理加工食品類_ボロネーゼ_002_208mm_313g.png"
 },

 { label: "野菜炒め",
   ingredients: ["豚肉","にんじん","キャベツ"],
   steps: ["材料",
           "豚肉・・・200g",
           "にんじん・・・1/2本",
           "キャベツ・・・1/4玉",
           "もやし・・・一袋",
           "焼き肉のたれ・・・大さじ2",
           "サラダ油・・・適量",
           "調理手順",
           "1:にんじんとキャベツを薄切りにする",
           "2:フライパンにサラダ油をいれ、キャベツ、にんじん、もやしをいれ中火で炒める",
           "3:野菜がしんなりしてきたら、豚肉をいれ、豚肉に火が通るまで炒める",
           "4:炒めたら焼き肉のたれをかけて完成"
          ],
    image: "image/35496294_s.jpg"
 }
];

function handleSubmit(){ //調理開始を押したとき
 let input = document.getElementById("itemLabel").value.trim();

  if(!input){
     alert("材料名を入力してください");
    return; 
  }

  if(conversion[input]){
    input = conversion[input];
  }

  if(!refrigerator.includes(input)) {
      alert("登録されていません"); 
     return;
  }

  saveIngredients.push(input);

   renderIngredientList();

   renderSelectRecipes();
}

function renderIngredientList(){
  const container = document.getElementById("ingredientList");

  let html = "";

  saveIngredients.push((ingredient,index) => {
    html += `
     <p>
      ${ingredient}
      <button onclick = "deleteIngredient(${index})">
       削除
      </button>
     </p> 
    `;
  });
  container.innerHTML = html;
}

function judgeRecipes(){  //recipesの中のingredientsに入力された値が含まれているかを判定し、分ける
 let selectRecipe = recipes.filter((recipe) => {
    return recipe.ingredients.some((ingredient) => {  
     return saveIngredients.includes(ingredient);
   });
  });
  return selectRecipe;
}

renderInputScreen();

function renderInputScreen(){  //入力画面を表示
 let html = `
    <div class = "box1">
     <h3>材料入力</h3>
      <h2>こちらから入力する材料を選んでください</h2>
       <h1>(卵,鶏肉,米,にんじん,玉ねぎ,豚肉,キャベツ,牛肉,パスタ麺,合挽き肉)</h1>
       <p>
        材料名:<br>
        <input 
         type = "text"
         id = "itemLabel"
         placeholder = "例:リンゴ"
         >
       </p>
      
      <button onclick = "handleSubmit()">
       調理開始
      </button>
    </div>
  `;
  saveScreen(html);
}

function renderSelectRecipes(){  //材料を入力後
 let result = judgeRecipes();
   let html = `
    <div class = "box2">
   `;
   result.forEach((recipe) => {
    html += `
     <button onclick = "selectMenu('${recipe.label}')">
       ${recipe.label}
     </button>  
    `;
 }); 

 html += `</div>`;

 saveScreen(html);
}

function selectMenu(label){
 let selectedRecipe = recipes.find((recipe) => {
   return recipe.label === label;
  });
  if(!selectedRecipe){
    return;
  }
 let html = recipeImage(selectedRecipe)
  let steps = selectedRecipe.steps;
    steps.forEach((method) => {
     html += `
      <P>${highlightText(method)}</p>
     `;
   });
  saveScreen(html);
}

function recipeImage(selectedRecipe){
  return`
   <img src = "${selectedRecipe.image}" alt = "${selectedRecipe.label}">
   `; 
}

function saveScreen(html){
  screenHistory = screenHistory.slice(0,currentIndex +1);
  
  screenHistory.push(html);

  currentIndex++;

  app.innerHTML = html;
}

function backScreen(){
  if(currentIndex === 1){
    currentIndex--;
    renderScreen();
  }
  
  if(currentIndex === 2){
    currentIndex--;
    renderScreen();
  }

}

function renderScreen(){
  app.innerHTML = screenHistory[currentIndex];
}

function historyButton(){
  let backButton = document.getElementById("btnBack");

  backButton.addEventListener("click",backScreen);
}

historyButton();

function highlightText(method) {

  let highlightWords = ["「2」","「3」","「4」","「5」"];

  highlightWords.forEach((word) => {
    method = method.replace(
      word,
      `<span class="highlight">${word}</span>`
    );
  });

  return method;
}


