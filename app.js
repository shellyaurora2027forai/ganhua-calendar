/* 幹話日曆 PWA — 全部邏輯 */
(function () {
  'use strict';

  // ---------- 幹話庫 ----------
  var QUOTES = [
    "聽君一席話，如聽一席話。",
    "據我所知，我一無所知。",
    "每呼吸六十秒，生命就會減少一分鐘。",
    "如果我沒猜錯的話，那我應該就是猜對了。",
    "一個人如果不吃飯，那他一定會餓。",
    "七日不見，如隔一周。",
    "你這人什麼都好，就是有點不太好。",
    "努力不一定會成功，但不努力一定很輕鬆。",
    "工作時別跟我談夢想，我的夢想就是不工作。",
    "老闆畫的餅太大，我胃不好消化不了。",
    "我不是在摸魚，我是在幫公司測試網路連線是否正常。",
    "只要我夠廢，就沒有人能利用我。",
    "上班的心情就像上墳，唯一不同的是上墳是去見親人。",
    "世上無難事，只要肯放棄。",
    "沒出息沒關係，有氣息就已經很棒了。",
    "在哪裡跌倒，就在哪裡躺好。",
    "我雖然不是什麼好人，但我也不是什麼人。",
    "雖然我長得醜，但我想得美啊！",
    "很多事情我都想通了，但就是不想動。",
    "其實我很有錢，只是都存在別人的戶頭裡。",
    "凡事往好處想，至少你現在還活著。",
    "你的出發點是好的，但是你先別出發。",
    "遇到困難不要輕易低頭，因為你有雙下巴。",
    "減肥這件事，我最有經驗，我都減幾百次了，問我就對了。",
    "我不是胖，我是可愛在膨脹。",
    "我希望我的朋友大富大貴，帥氣地送我一張黑卡。",
    "不要問我借錢，大家都是同樣的年紀，你沒錢，我就能有嗎？",
    "只要你不尷尬，尷尬的就是別人。",
    "命運扼住了我的喉嚨，我順勢就躺了下來。",
    "失敗並不可怕，可怕的是你還相信這句話。",
    "熬夜對身體不好，所以我建議你通宵。",
    "單身久了，看路邊的兩隻狗都覺得眉清目秀。",
    "關於明天的事，我們後天就知道了。",
    "以前我以為錢能買到快樂，後來發現是我錢不夠多。",
    "愛笑的人運氣都不會太差，因為運氣差的人根本笑不出來。",
    "感情這種事講求緣分，而我跟有錢人明顯無緣。",
    "吃飽了才有力氣減肥。",
    "凡事都有兩面性，就像硬幣有正反面，而我只有側面（因為正面太圓）。",
    "我不是胖，我只是對生活過敏，導致全身腫脹。",
    "世界上最遙遠的距離，是星期一到星期五。",
    "睡眠是一門藝術，誰也無法阻擋我追求藝術的腳步",
    "你的智商就像 Wi-Fi 訊號，離路由器遠一點就斷線了。",
    "說話之前先動腦，如果沒有腦，建議保持微笑就好。",
    "你長得很有創意，活得很有勇氣。",
    "腦子是個好東西，希望你出門記得帶。",
    "只要我躺得夠平，就沒有任何困難能絆倒我。",
    "只要你肯努力，老闆明年就能換一台更貴的新車。",
    "人生沒有過不去的坎，只有過不完的坎。",
    "雖然我一無所有，但我還有滿滿的脂肪。",
    "每天叫醒我的不是夢想，是憋不住的尿意。",
    "老闆畫的餅已經大到我連吞都吞不下去，但他換車的速度卻快到我連車尾燈都看不見。",
    "不要問公司能為你做什麼，要問你能為老闆的下一台保時捷貢獻多少輪胎錢。",
    "只要你肯努力，沒有什麼是老闆買不起的，如果他買不起，那是因為你還不夠努力。",
    "關於我什麼時候結婚這件事，連月老都還在幫我找說明書。",
    "我這個人很隨和，只要不照我的意思做，我只會不開心。",
    "它很貴不是它的缺點，是你的缺點。",
    "明明可以靠臉吃飯，偏偏要靠才華。我不知道『明明』是誰，但我就是『偏偏』。",
    "錢不是萬能的，但沒有錢是萬萬不能的，而我就是那個「萬萬不能」。",
    "每個月總有那麼三十幾天，戶頭裡的餘額讓我感到非常冷靜。",
    "我對金錢沒有概念，因為我根本沒有錢。",
    "以前是沒錢買快樂，現在是連買個便當都要考慮加不加蛋。",
    "只要我不看網銀餘額，我的存款就永遠處於量子疊加態。",
    "薪水就像月經，一個月來一次，一個禮拜就沒了。",
    "根據統計，沒有過生日的人，通常比較早死。",
    "在非洲，每過六十秒，就有一分鐘過去。",
    "當你閉上眼睛的時候，你就會發現什麼都看不見。",
    "這碗湯如果沒有放鹽的話，喝起來就會比較不鹹。",
    "一個人如果同時擁有一百塊跟兩百塊，那他總共就有三百塊。",
    "我不是有拖延症，我只是在等 deadline 給我最後的靈感。",
    "週末的計畫就是沒有計畫，如果計畫有變，那就繼續睡覺。",
    "運動這件事就像讀書一樣，買了裝備就等於已經完成一半了。",
    "今天的我已經盡力了，剩下的就交給奇蹟吧。",
    "只要我不開始做，這件事就永遠不會失敗。",
    "沙發對我有著不可抗拒的引力，我懷疑我家客廳有黑洞。",
    "熬夜會變醜這件事，對我來說已經沒有任何威脅性了。",
    "喜歡一個人是不需要理由的，但如果他沒錢，理由就很多了。",
    "別人談戀愛是費盡心思，我談戀愛是費盡心機。",
    "以前我以為我是他魚塘裡的魚，後來發現我只是魚塘裡的泥巴。",
    "愛情就像鬼一樣，聽過的人多，真正見過的人少。",
    "單身並不可怕，可怕的是連月老都把你拉進了黑名單。",
    "讀書的時候覺得自己是塊海綿，考試的時候發海棉竟然是乾的。",
    "只要我翻書翻得夠快，知識就追不上我的無知。",
    "學海無涯，回頭是岸；既然回頭是岸，我為什麼還要下海？",
    "感謝你的指教，但我這個人最大的優點就是不聽勸。",
    "有時候真羨慕你，沒有腦子還能活得這麼快樂。",
    "聽你說話，讓我深刻體會到什麼叫做「語言的貧乏」。",
    "人生不如意十之八九，剩下的一二是特別不如意。",
    "每天都在「算了」跟「憑什麼」之間反覆橫跳。",
    "歲月是一把殺豬刀，但對長得醜的人特別手下留情。",
    "只要我花錢的速度夠快，貧窮就追不上我。",
    "成年人的崩潰都是無聲的，因為怕吵到鄰居會被報警。",
    "夢想還是要有的，萬一哪天醒了呢？",
    "別人笑我太瘋癲，我笑別人看不穿我的銀行餘額。",
    "遇到困難不要怕，微笑面對它，然後轉身離開。",
    "這天氣熱到連我跟太陽公公的感情都快融化了。",
    "冬天最痛苦的事，不是天氣冷，而是被窩裡太溫暖，導致我無法面對現實。",
    "這種天氣出門約會的都是生死之交，因為一不小心就會熱死或冷死在半路上。",
    "氣象預報說今天降雨機率 30%，結果那 30% 全部精準下在我沒帶傘的時候。",
    "我的雨傘就是我的晴天娃娃。",
    "旅遊的真諦，就是從一個自己待膩的地方，花錢去別人待膩的地方。",
    "來一場「說走就走的旅行」，前提是你的戶頭裡得有「說刷就刷的餘額」。",
    "狼一回頭，不是報恩就是報仇；我一回頭，不是迷路就是過頭。",
    "醫生建議我多運動，所以我每天都在網路上跟別人進行激烈的鍵盤格鬥。",
    "其實我也很想早睡，但我的手機一直挽留我，說它還有 80% 的電量。",
    "保健食品買了一堆，唯一有堅持每天做的事，就是看著它們慢慢過期。",
    "體檢報告上的紅字，是身體在提醒我該換一家醫院檢查看看了。",
    "只要我把問題推給明天的自己，今天的我就沒有任何問題。",
    "凡事都有解決的辦法，如果解決不了，那就解決提出問題的人。",
    "聽說愛笑的人運氣不會太差，但我笑到魚尾紋都出來了，頭獎還是沒中。",
    "很多事情你現在想不通，別著急，過一段時間你就徹底忘了。",
    "不要隨便對我發脾氣，我這個人記仇，一般當場就報了。",
    "開會的本質，就是一群不做事的人，在討論如何讓做事的人更累。",
    "我這個人對工作沒什麼要求，只要準時下班、薪水翻倍就好。",
    "今天的會議非常有建設性，我們成功決定了下次開會的時間。",
    "只要我裝作很忙的樣子在敲鍵盤，就沒有人敢派新工作給我。",
    "職場上沒有永遠的敵人，只有永遠甩不掉的黑鍋。",
    "買東西的時候不看價格，結帳的時候就不看餘額，這叫雙向奔赴。",
    "雙十一沒買到東西的人，雙十二也一樣沒錢買。",
    "錢沒有不見，它只是變成了快遞包裹的形狀來到我身邊。",
    "每次說要「理性消費」，結果買完才發現自己買的是一堆「任性消費」。",
    "貴的東西只有一個缺點，就是貴；便宜的東西只有一個優點，就是便宜。",
    "雖然我買不起跑車，但我買得起跑車的鑰匙圈，四捨五入我也算有車一族。",
    "朋友之間講求的就是一個「義」字，所以你有難的時候，我先幫你加油。",
    "約出門的最高境界，就是兩個人都在等對方先開口說「今天好累改天吧」。",
    "我不是不想回你訊息，我只是在心中演練了一百種回覆方式，然後就忘了按傳送。",
    "真正的友誼，就是平常不聯絡，一聯絡就是「幫我砍一刀」或「借我兩百塊」。",
    "只要我不出門，就沒有人能花到我的錢，也沒人能傷到我的心。",
    "社交對我來說太耗電了，出門兩小時，回家需要躺床充電兩星期。",
    "聚會遲到不是我的錯，是時間走得太快，跟不上我優雅的腳步。",
    "根據我多年的觀察，一個人只要活得夠久，年紀就會越來越大。",
    "冬天起床需要勇氣，而我剛好是個非常膽小的人。",
    "每次看到體重計上的數字，我都懷疑地球的重力是不是又變強了。",
    "睡眠不足會影響記憶力，所以我現在已經忘記昨天為什麼要熬夜了。",
    "天氣冷的時候，記得多穿點衣服，因為別人不會脫給你穿。",
    "凡事不要太較真，像我對待鬧鐘的態度就是：響了就按掉，當作沒這回事。",
    "喝咖啡是為了提神，但我喝完咖啡後，精神好到可以繼續發呆。",
    "人生就像一場戲，而我可能是那個不小心走錯棚的臨演。",
    "現代人的三大安全感：手機滿電、Wi-Fi 滿格、以及外送員顯示「即將抵達」。",
    "我問 AI 怎麼樣才能一夜暴富，它沉默了三秒後建議我早點睡覺。",
    "忘記密碼不可怕，可怕的是重設密碼時系統提示「新密碼不能與舊密碼相同」。",
    "每次想專心做事就把手機關靜音，結果每隔三分鐘就要拿起來看一眼有沒有人找我。",
    "演算法比我媽還懂我，我只是心裡想了一下要買什麼，購物網站就已經推給我了。",
    "家裡的狗每天看起來都無憂無慮，畢竟它既不用上班，也不用還房貸。",
    "這個家裡唯一有資格理直氣壯躺平的，只有那隻每天睡滿十六個小時的毛小孩。",
    "雖然寵物聽不懂我在說什麼，但牠每次點頭的樣子，都比我同事看起來還要專業。",
    "世界上沒有一頓燒烤解決不了的事，如果有，那就再加兩杯手搖飲。",
    "每天最燒腦的哲學問題不是「我是誰」，而是「今天中午到底要吃什麼」。",
    "只要吃得夠快，卡路里就還來不及反應，不會轉化成脂肪。",
    "別總是抱怨生活對你不公平，生活根本就不知道你是誰。",
    "有時候你覺得自己很沒用，別難過，把「覺得」兩個字去掉你會更清醒。",
    "那些殺不死你的東西，通常只會讓你半死不活，而且還要花一大筆醫藥費。",
    "凡事多往好處想，比如雖然你現在很窮，但至少你以後也不一定會有錢。",
    "鹹魚翻了身，還是鹹魚，只是換另一面繼續曬而已。",
    "所謂的成長，就是從以前的「憑什麼」變成了現在的「算了吧」。",
    "只要我對生活沒有任何要求，生活就沒辦法讓我失望。",
    "如果全世界都背叛了你，別怕，我會站在全世界那一邊一起笑你。",
    "支撐我每天早起上班的不是夢想，是『窮』，還有每個月準時來敲門的帳單。",
    "當你覺得實現夢想很困難的時候，不妨閉上眼睛睡一覺，因為夢裡什麼都有。",
    "追求夢想的路上總是充滿荊棘，所以我決定直接躺在起點，免得被刺傷。",
    "公車永遠在你剛放棄等待、轉身叫計程車的那一秒，優雅地進站。",
    "台灣馬路上最神祕的生物不是三寶，是永遠找不到車位的我自己。",
    "捷運上最遙遠的距離，不是南港到頂埔，而是我站著累到快往生，對面的人卻睡得像頭豬。",
    "只要我騎車騎得夠慢，遲到這件事就追不上我的心態。",
    "導航說「前方有測速照相」，其實是在提醒我該整理一下儀容準備拍照了。",
    "房間亂不是因為我懶，這是經過精心設計的「亂中有序防盜系統」。",
    "衣服洗好晾乾只是第一步，要把它們摺好收進衣櫃，通常需要跨越一個季節。",
    "租屋處的隔音差到，連隔壁鄰居半夜幾點打噴嚏，我都能在心裡幫他喊一聲「保重」。",
    "週末宅在家追劇不是廢，這叫「低成本高效率的精神文化建設」。",
    "只要我表現得夠笨，大家就不會對我有任何期待，生活瞬間輕鬆很多。",
    "面對不合理的要求，最好的回應就是微笑點頭，然後轉身當作失憶。",
    "我這個人最大的優點就是自知之明，知道自己做不到，所以從來不勉強。",
    "關於這件事的細節，我們可以再討論，至於什麼時候討論，等我退休再說。",
    "別問我為什麼這麼冷靜，因為發瘋需要消耗卡路里，我捨不得。",
    "只要我不承認我聽懂了，這件事就跟我沒有任何關係。",
    "表面上看起來風平浪靜，其實我的內心已經演完了一整部八點檔。",
    "凡事講求緣分，工作能做完是緣分，做不完就是我們無緣。",
    "每次我一買進股票，大盤就會準時為我舉辦一場盛大的跳水表演。",
    "別人理財是為了財富自由，我理財是為了體驗從有錢變沒錢的刺激感。",
    "只要我不賣出，帳面上的虧損就只是一場美麗的誤會。",
    "記帳最大的好處，就是讓我清楚知道自己到底把錢花在哪些廢物上面。",
    "專家說要「雞蛋不要放在同一個籃子裡」，但問題是我根本沒有那麼多雞蛋。",
    "每次發薪日都像一場煙火秀，燦爛了一秒鐘，下一秒就只剩下滿地灰燼。",
    "只要遇到倒楣的事，通通推給「水星逆行」就對了，反正水星也不會出來反駁。",
    "算命師說我這輩子命中帶財，但我懷疑那筆財可能迷路到別人戶頭裡去了。",
    "每天早上看星座運勢，好運的我就深信不疑，壞運的我就當作作者在胡說八道。",
    "去廟裡拜拜的時候，神明看我的眼神都像在說：「你這個願望連我都覺得有點難度。」",
    "其實我不是懶得努力，我只是在等天上掉餡餅，而且最好是已經幫我切好的那種。",
    "情人節對單身狗最大的善意，就是各大餐廳那天都訂不到位，直接幫我省下一筆錢。",
    "聖誕節交換禮物最怕抽到馬克杯，因為家裡的杯子多到可以開一間陶藝館了。",
    "過節放假唯一的缺點，就是收假前一天晚上的焦慮感比平常強烈十倍。",
    "生日願望每年都許「世界和平」跟「一夜暴富」，目前看起來世界和平比較有機會先實現。",
    "成年人的社交禮儀，就是嘴上說著「改天約吃飯」，心裡卻默默祈禱千萬別約成。",
    "我不是性格孤僻，我只是把社交能量都留給了那些不需要我動腦解釋的人。",
    "很多時候我點頭微笑，並不是因為我認同你，而是因為我想趕快結束這場對話。",
    "只要我夠敷衍，就沒有任何無聊的話題能把我困住。",
    "辦健身房會員卡最大的意義，就是每個月準時提醒我該去洗個免費的熱水澡了。",
    "運動前先拍張自拍發限動，就算只跑了五分鐘，在朋友圈裡我也已經完成了半程馬拉松。",
    "每次做完仰臥起坐，我都覺得自己肚子上的肉只是換了一個姿勢繼續躺平。",
    "跑步機上最漫長的時間，不是最後一公里，而是剛開始跑的前三十秒。",
    "健身教練說「再撐一下就過去了」，但問題是我這個人根本不想撐過去。",
    "我每天都有在進行高強度的有氧運動，叫做「追公車」跟「趕打卡」。",
    "買了瑜珈墊之後，它唯一的用途就是讓我躺在上面更舒服地滑手機。",
    "每天早上站在衣櫃前發呆十分鐘，最後還是穿上了昨天那件最舒服的寬鬆 T 恤。",
    "網路上的穿搭教學叫「慵懶隨性風」，穿在我身上直接變成了「剛睡醒倒垃圾風」。",
    "拍照不需要開美顏濾鏡，只要把鏡頭拉遠到看不見臉的距離，每張都是氛圍感大片。",
    "冬天穿得像一顆球不是因為我胖，是為了給冷空氣一點基本的尊重。",
    "小時候總想著長大後要離家出走，長大後才發現，待在家裡蹭飯吃才是最香的。",
    "我在家裡的地位，通常取決於今天有沒有幫忙倒垃圾跟洗碗。",
    "白天睏得像條狗，一到半夜十二點，大腦就突然清醒得像剛喝了三杯美式咖啡。",
    "睡前滑手機的魔力在於，明明眼睛已經快閉上了，大拇指卻還在自動往下滑。",
    "失眠的時候數羊根本沒用，數到最後我甚至開始替牧羊人擔心羊群的飼料費。",
    "鬧鐘響第一聲的時候是提醒我該起床了，響第五聲的時候是在考驗我的聽力。",
    "人生最大的遺憾，莫過於好不容易培養出睡意，卻發現天已經亮了。",
    "只要我睡得夠晚，昨天就還沒有結束，今天也就還沒開始。",
    "歲月就像一把殺豬刀，不僅殺了我的顏值，還順便把我的髮際線往後推了兩公分。",
    "計畫永遠趕不上變化，而我的變化就是直接放棄計畫。",
    "現代人的身體構造大概是 70% 的水、20% 的手搖飲，以及 10% 的冰美式咖啡。",
    "喝無糖綠茶配雞排，是我對健康飲食最後的妥協與尊重。",
    "早上沒喝咖啡之前，我的靈魂還在床上睡覺，只有肉體在公司打卡。",
    "手搖飲點「微糖微冰」，不是因為怕胖，是因為這樣喝起來比較有自律的錯覺。",
    "遇到解決不了的煩惱，就去買杯珍奶吧，雖然解決不了問題，但至少心情會變甜。",
    "咖啡因已經對我免疫了，現在我喝美式咖啡純粹是為了享受那股苦澀的人生滋味。",
    "年紀大了之後，熬夜一天需要睡三天才能補回來，而且還不一定補得回來。",
    "以前去 KTV 可以唱到天亮，現在唱到晚上十一點就開始看手錶想回家洗洗睡。",
    "彎腰撿個東西都要深呼吸一口氣，順便聽一下膝蓋發出的清脆聲響。",
    "開始對「養生茶」、「泡腳桶」和「按摩椅」產生興趣，是初老最明顯的徵兆。",
    "以前追求的是刺激與冒險，現在追求的是準時排便與一覺到天亮。",
    "每次想進行「斷捨離」，拿起每樣廢物都會覺得「說不定明年就會用到了」，結果一樣都沒丟。",
    "擦窗戶的時候才發現，原來外面不是陰天，是我的玻璃已經半年沒擦了。",
    "整理房間最大的收穫，不是環境變乾淨，而是在沙發縫裡找到去年掉的一百塊。",
    "買了一堆收納盒回來整理房間，最後發現房間裡最佔空間的就是那些收納盒。",
    "掃除到一半突然坐下來看舊相簿，是每個人大掃除必經的標準流程。",
    "上班第一天腦袋空空是正常的，因為靈魂還在度假村裡沒買到回程機票。",
    "凡事不要太為難自己，做不到的事情就交給時間，時間會幫你徹底忘記它。",
    "雖然我沒能成為別人眼中的成功人士，但我成功成為了自己眼中的快樂廢物。",
    "只要心態夠好，每天都是星期五；只要臉皮夠厚，每天都是發薪日。",
    "世界上沒有什麼事是躺平解決不了的，如果有，那就翻個身繼續躺。",
    "世界上沒有什麼事是錢解決不了的，如果有，那就錢不太夠。",
    "別人笑我太瘋癲，我笑他人看不清。",
    "過去的就讓它過去吧，反正你想留也留不住，就像我的頭髮跟存款一樣。",
    "人生無常，大腸包小腸；生活不易，全靠幹話續命。",
    "根據我精密的計算，一個人如果沒有兄弟姊妹，那他通常就是獨生子女。",
    "其實我小時候長得非常可愛，只不過後來長歪的路線稍微有點創意。",
    "如果你把西瓜放進冰箱裡，過了兩個小時再拿出來，它就會變成冰西瓜。",
    "其實我是一個很有原則的人，我的原則只有三個字：「看心情」。",
    "我發現一個驚人的秘密：凡是長得帥的人，通常都不會長得太醜。",
    "每天早上起床第一件事就是呼吸，如果忘了這件事，一整天都會非常不順利。",
    "戴上耳機出門不是為了聽音樂，而是為了告訴全世界：「請勿靠近，我正在與世隔絕。」",
    "網路購物車就像我的夢境一樣，裡面裝滿了我這輩子根本買不起的理想生活。",
    "每次跟朋友約見面說「我快到了」，其實代表我剛剛才把第一隻腳伸進褲管裡。",
    "你這個想法非常大膽，大膽到我建議你直接把它忘掉比較安全。",
    "謝謝你的肯定，雖然我根本不知道自己到底做對了什麼。",
    "這件事情的難度太高了，已經超出了我薪水所能承受的範圍。",
    "只要我把問題反問回去，我就從「解決問題的人」變成了「提出問題的人」。",
    "別跟我談什麼格局，我現在連吃便當都要考慮要不要加一顆滷蛋。",
    "凡事講求效率，所以我決定直接跳過努力的過程，進入放棄的階段。",
    "雖然我們不能同生共死，但我們可以一起在上班時間摸魚等下班。",
    "當你覺得時間過得很快，它確實已經過去了。",
    "每跨出一步，你就會離剛才的位置遠一點。",
    "成功的人都有一個共同點，就是他們成功了。",
    "如果事情沒有變簡單，大概就是還沒有變簡單。",
    "每次睡醒，都代表這次睡覺已經告一段落。",
    "人生就像一條路，通常會從某個地方通往另一個地方。",
    "當你看完這句話，你就已經看完這句話了。",
    "有些話說了等於說了，這句就是一個例子。",
    "凡事都有第一次，除非之前已經發生過。",
    "只要方向正確，走反方向就會離目標越來越遠。",
    "當問題獲得解決，它通常就不再是原本的問題。",
    "想知道明天會發生什麼，到了明天大概就會知道。",
    "一個人只要還沒遲到，就代表目前可能還來得及。",
    "如果前面沒有路，往前走可能會遇到沒有路。",
    "每個厲害的人背後，都有一個他的背後。",
    "只要你願意等，等待的時間就會逐漸增加。",
    "今天過完之後，明天通常會變成今天。",
    "當你學會一件事，你就比還沒學會時更會那件事。",
    "有些答案很簡單，只是問題可能沒有問那個答案。",
    "距離下次休息越近，就代表距離現在越遠。",
    "人生沒有白走的路，因為走路通常會消耗體力。",
    "只要結局還沒出現，故事通常就還沒到結局。",
    "天氣冷的時候，通常不會像天氣熱的時候那麼熱。",
    "改變人生的第一步，是先發生一點改變。",
    "聽懂這句話的人，通常已經理解這句話。",
    "工作沒有做完，通常代表它還沒完成。",
    "只要準時下班，就不會在下班時間前下班。",
    "今天先做今天的事，明天就能面對明天的事。",
    "老闆交代的任務，只要開始做就會進入開始做的狀態。",
    "上班幹話語錄，讓工作看起來多了一點語言包裝。",
    "如果開會沒有結論，那會議結束時就會沒有結論。",
    "工作量很多時，通常會比工作量少時多。",
    "每完成一項任務，待辦清單就可能少一項。",
    "只要事情交給明天，今天就暫時不用在今天處理。",
    "期限還沒到之前，都屬於期限到達以前。",
    "你不是沒有優點，只是優點今天比較低調。",
    "你的邏輯很完整，完整地走向了另一個方向。",
    "你講得太深入，我決定先留在表面等你。",
    "你的計畫很有創意，現實聽完也沉默了。",
    "你很有自己的風格，大家一時還無法模仿。",
    "你的反應速度很穩定，穩定地晚了一點。",
    "你沒有迷路，只是目的地還沒認出你。",
    "你不是忘記，是記憶暫時選擇自由活動。",
    "你的時間管理很好，每件事都能拖到同一時間處理。",
    "你很會製造驚喜，連自己都不知道下一步是什麼。",
    "你的答案很勇敢，完全沒有受到題目的限制。",
    "聽你說完之後，我更加確定你已經說完了。",
    "你的人生很精彩，主要是劇情轉得沒有預告。",
    "你的自信值得欣賞，尤其在毫無線索的時候。",
    "你很有行動力，每次都能迅速決定先休息。",
    "你的方向感很自由，地圖也只能提供參考。",
    "我們想法不同，剛好證明大家想法真的不同。",
    "朋友就是即使幫不上忙，也能在旁邊提供笑聲。",
    "你可以保持神祕，因為我們目前也沒看懂。",
    "今天的你很有精神，看來昨天確實已經過去了。",
    "你的話很有份量，我需要一點 時間放下。",
    "你講得很好，下次可以考慮搭配一個結論。",
    "我不是不同意，我只是還沒找到可以同意的地方。",
    "人生沒有過不去的坎，除非真的過不去。",
    "拋開顏值不談，你長得挺好看的。",
    "我一怒之下，就怒了一下。",
    "我以過來人的身分告訴你，我已經過來了。",
    "當你撐不住的時候，一定要撐住。",
    "做我們這行最忌諱的，就是做我們這行。",
    "我已經不再是當年的那個窮小子，我是今年的窮小子。",
    "退一萬步講的話 根本聽不到你在講什麼。",
    "沒有人可以利用我，因為我沒有用。",
    "只要每天省下買一杯奶茶的錢，十天後就能買十杯奶茶。",
    "在努力與擺爛中，我選擇了努力擺爛。",
    "人在辦公室，沒在辦公事。",
    "人家有背景，我只有背影。",
    "親愛的，你知道我最喜歡你哪一點嗎？「離我遠一點！！！」",
    "你以為我會眼睜睜看著你去送死嗎？我會閉上眼睛。",
    "你有什麼不開心的事? 講出來讓大家開心一下嘛。",
    "最近得知你過得不好，我就安心多了。",
    "耶誕節讓我一個人過，情人節讓我一個人過，有種考試你也讓我一個人過啊！",
    "錢不是問題，問題是我沒錢。",
    "我的興趣分為靜態和動態兩種，靜態就是睡覺，動態就是翻身。",
    "自從得了神經病，我整個人精神好多了。",
    "分享長壽秘訣.......保持呼吸，不要斷氣。",
    "醫學報導連續抽菸600個月，可以多活50歲。",
    "當年差400分就考上台大了。",
    "成功男人背後都有一個女人；沒成功男人背後總有好多女人。",
    "你敷面膜的時候，比本人好看多了。",
    "遇見我是你的榮幸，遇見你是我的不幸。",
    "肝若壞，人生是黑白的；肝哪好，考卷是空白的。",
    "人家有背景，而我只有背影。",
    "如果你討厭你自己的話，別人也會討厭你。如果你喜歡你自己的話，別人也是討厭你。",
    "你知道你有多噁心嗎？當你媽第一次感覺到你的時候，她吐了……。",
    "曖昧就像放屁，你知道，我知道，但是彼此裝作不知道。",
    "每天睡前喝一杯牛奶，可以幫助牛奶業者容易入睡。",
    "吃自己的飯，以不餓為標準；吃朋友的飯，以吃飽為標準。",
    "暴力不能解決問題，但是能解決你。",
    "一百萬和一千萬對我都是一樣的，因為我都沒有。",
    "同樣是拿望遠鏡，在戰場上被稱作「將軍」，在宿舍就被稱作「變態」。",
    "做人要講信用........我說不還錢就是不還錢!",
    "你最近是不是常常跌倒？要不然怎麼一直在地震。",
    "看到你這張臉，我還是比較喜歡我的屁股。",
    "你是獨一無二的....因為我們都不希望再有第二個。",
    "自殺不能逃避問題，但裝死可以。",
    "從猴子到人需要一萬年，從人到猴子只需一瓶酒。",
    "我的優點是：我很帥；我的缺點是：我帥的不明顯",
    "鑽石恆久遠，一顆就破產。",
    "金錢買不到一切，但可以買到我。",
    "如果我們之間有100步的距離，只要你跨出1步，我就馬上烙跑。",
    "你其實很耐看耶…只是我沒耐心。",
    "人生最悲哀的是….考試想偷看別人的答案，卻發現別人也在偷看你。",
    "我吃東西不是肚子餓，只是嘴巴寂寞。",
    "愛情是婚姻的墳墓，小三最愛來盜墓。",
    "上班領的不是薪水，是精神賠償金。",
    "計畫永遠趕不上老闆一句幹話。",
    "準時下班需要的不是努力，是勇氣。",
    "能者多勞？不，是能者過勞。",
    "薪水就像月經一樣，一個月來一次，一個星期就沒了。",
    "我的錢包就像洋蔥，打開它就會想哭。",
    "現實難過的不是為了賺錢而做討厭的工作，而是做了討厭的工作還賺不到錢。",
    "我最大的抗壓適應能力，是以不變的薪水應萬變的物價。",
    "努力不一定會成功，但不努力會很輕鬆。",
    "選擇比努力更重要，所以我選擇不努力。",
    "我的超能力，就是所有事情都超出我的能力。",
    "既然正義都會遲到，為什麼上班不行？",
    "鋤禾日當午，週一最辛苦。",
    "上班啊？學聰明點，能者不是多勞而是脫逃。",
    "上天要毀滅一個人，會先讓他成為上班族，然後再讓他的老闆把他搞瘋。",
    "農民曆上密密麻麻的寫滿每一天適宜的婚喪喜慶，就是沒看到哪天宜上班的。",
    "鬧鐘一響，腦子裡就出現了500多條請假理由，但沒有一條是靠譜的。",
    "再堅持一下，下班後就可以哭了。",
    "繼續努力，老闆很快就能過上他要的生活。",
    "小孩子才做選擇，我都是給人做牛做馬！",
    "不是所有的久別重逢都是開心的，譬如，當你放完連假後第一天上班。",
    "我們的生活總是一成不變，既使沒有明天無所謂。",
    "我正在逃避我的責任，感覺好極了。",
    "如果你覺得自己一整天累得跟狗一樣，你真是誤會大了，狗都沒你這麼累。",
    "每天早起上班的路上就覺得生活真是沒意義，一到下班的時刻覺得這世界真是美妙。",
    "我最大的不足，就是餘額不足。",
    "同事每天裝病又裝忙，應該給他一座奧斯卡。",
    "同事每天都在做實驗，測試我的燃點引爆點。",
    "人生自古誰無屎，隔壁同事最多屎。",
    "除了領薪水以外，我什麼都沒興趣。",
    "心裡有無數句的『去他的』，到了嘴邊都成『好的』。",
    "同事全都是設計師，千方百計想設計我。",
    "希望那些職場小人們，冬至吃湯圓全都噎噎死。",
    "我們都是公司的旗子，同事是卒仔我是炮灰。",
    "還以為在糾察隊上班，每天抓你的錯就飽了。",
    "出包要我救火之前，應該先救救你腦袋。",
    "公司就像一個鳥籠，各種鳥人鳥事通通有。",
    "比你聰明的人都比你努力了，那你努力有個屁用。",
    "成功就像懷孕，大家都會恭喜你，但沒人知道你被搞了幾次才成功！",
    "以前我以為錢可以買到一切，後來才發現沒有辦法，因為我錢不夠。",
    "不努力一下，你怎麼會知道什麼叫做絕望。",
    "如果擺錯地方，鑽石也會被當石頭。但是石頭不管擺哪裡，都還是石頭。",
    "人生很多事，會隨著時間好轉，像很多人原本只是胖，時間久了就變得好胖。",
    "別再說窮到被鬼抓走了，因為連鬼都嫌棄你窮。",
    "不敢跟別人說自己有認真讀書，因為不想證明用盡全力，結果還是個腦殘。",
    "越是沒能力改變自己生活的人，越喜歡批評別人的改變。",
    "有錢不一定快樂，但沒有錢更不快樂。",
    "醜小鴨變天鵝並不是因為他多努力，而是因為他的老母就是天鵝。",
    "很多人愛說都是別人教壞他的小孩，但你怎麼不自己教好自己的小孩呢？",
    "長相是上一代給的，規則是上一代訂的，觀念是上一代教的，環境是上一代留的，結果還好意思說：一代不如一代。",
    "用錢當然買不到快樂，但是有錢，別人會想辦法讓你快樂。",
    "一提到錢，大家就變得沒那麼親熱了。",
    "我一直把錢視為空氣，因為沒有它我就活不下去。",
    "出外靠朋友，出醜靠自己。",
    "世上99%的東西都能用錢解決，剩下的那1%是需要更多的錢。",
    "天下無難事，只要肯放棄。",
    "有錢才能任性，沒錢只能認命。",
    "好好讀書吧！畢竟你也不能靠臉吃飯。",
    "只要是用錢能解決的事情，我一件都解決不了。",
    "生活中的美好事物，都是需要花很多錢。理想很豐滿，現實卻很骨感。",
    "忍一時風平浪靜，退一步越想越氣。",
    "有時候你會懷疑自己的能力，別擔心！你是對的，因為你的能力真的有問題。",
    "小時候說夢想，會整晚想到睡不著。現在說到夢想，只想趕快睡覺。",
    "人生就像遊樂園，只不過大多數的人都是工作人員。",
    "工作許多年，人家還問你是不是剛進社會，不是因為你看起來年輕，而是因為覺得你怎麼那麼笨。",
    "跌倒了就別爬起來，躺著比較舒服。",
    "那些鼓勵大家跳出舒適圈的，問題是我從來沒舒適過。",
    "你必須非常努力，才可以證明自己真的無能為力。",
    "有些人努力了一輩子，也不過是從社會的四流擠入三流。",
    "賴床是對週末最起碼的尊重。",
    "我的「超能力」就是所有的事情都超出我的能力。",
    "如果你很努力還是沒有成功，那就表示你努力也沒有用。",
    "無能，也是一種答案。",
    "不要放棄你的夢！繼續睡！",
    "誰說金錢買不到時間，你的老闆不就買到你了。",
    "騎在白馬上的不一定是王子，也可能是唐三藏。",
    "很多人說抖腳會變窮，講得好像我原本多有錢的樣子。",
    "不用太在意一些人說的話，因為他們有嘴卻不一定有腦。",
    "我覺得人和人還是應該保持適當的距離，尤其是我討厭的人，最好是陰陽相隔。",
    "生活中那些討厭的人表面上風光，其實私底下也過得如魚得水喔！",
    "別一眼就斷定一個人，因為相處過後你會發現，他比原來更討厭！",
    "為什麼總是說天妒英才呢？因為沒有人管笨蛋活多久。",
    "有時候覺得別人很膚淺，這不是偏見，因為他真的是在敷衍你。",
    "麻雀雖小，也沒有我小，因為我超雖小。",
    "很多人都愛說做自己，不過是能力太差，所以連扮演自己都難。",
    "當別人說跟你說忙沒時間，其實他只是要把時間留給更重要的人。",
    "別減肥了，你的醜不是因為胖。",
    "我不是討厭你，而是你沒有一點讓我喜歡。",
    "我的優點是勇於認錯，缺點是堅持不改。",
    "世界上只有騙子肯定是真心，因為他是真心想騙你。",
    "有人考試靠實力，有人考試靠視力，而我考試靠的是豐富的想像力。",
    "常說「自古紅顏多薄命」，那是因為沒人在乎醜的人死活。",
    "先學會不生氣，再學會氣死人。",
    "如果你覺得自己又窮又醜，請不要悲傷，至少你的判斷是正確的。",
    "手機摔了這麼多次都沒事，後來想想還是我的身高救了它。",
    "長得醜就是病，不然整形醫院為什麼會是「醫院」。",
    "你不是一無所有，你還有病啊！",
    "別再說世界上幾十億人，也遇不到一個對的人，就算是選擇題只有四個選項，你還不是一樣照樣選不對。",
    "當全世界都不要你的時候，請記得還有我，我也不要你。",
    "喜歡就去告白呀，說不定人家也等著拒絕你呢！",
    "都要畢業了，你還不快點告白，對方就來不及拒絕你了！",
    "男女之間一定有純友誼，因為每一個我認識的女生，都說最多只能跟我當朋友。",
    "誰說你沒有毅力，單身這件事你不就堅持了好幾十年嗎？",
    "你要好好愛自己，因為沒有人愛你。",
    "一個人連自己的情緒都控制不了，即使給了全世界也是早晚?掉。",
    "不曾擁有的，談不上失去；不屬於自己的，就無法留住；不想留下的，也勉強不來。",
    "我最擅長的戀愛就是自戀，因為愛自己沒情敵。",
    "我這一輩子最情深意長的注目都給了手機。",
    "女人喜歡長得壞壞的男人，而不是長壞的男人。",
    "有一種女人可以讓你變成百萬富翁，但前提是你得先是個千萬富翁。",
    "單身是一種選擇，只不過不是我選的。",
    "女人一生最喜歡兩朵花：一是有錢花，二是盡量花！",
    "人若不是帥，再暖都是變態。",
    "女人之美，在於蠢的無怨無悔，男人之美，在於說謊時的那一張嘴。",
    "如果你覺得自己累得跟狗一樣，那你真的是誤會了，因為狗都沒你這麼累。",
    "現在做什麼事都好難，連想當個宅男，都還要先買得起房子。",
    "別動不動就把錯誤丟給時間去處理，時間才懶得理你這個爛攤子。",
    "很多人常會被罵，說每天睡得跟豬一樣。真的太委屈了，因為豬都起得比你早。",
    "如果你覺得自己很平凡，是個普通人，別難過！還是有機會特別的，就是當個特別普通的人。",
    "有夢最美，失望相隨。",
    "跟長輩聊天，想盡方法想討他們開心，但長輩三言兩語就可以讓我們煩心。",
    "要好好活下去，因為每天都有新的打擊。",
    "小時候我以為我可以拯救全世界，長大後發現全世界都救不了我。",
    "自己選擇的路，走不完換一條就好。",
    "你不用對每個過客負責，也不用對每個路人說教。",
    "愛笑的人一般運氣都不會太差，因為運氣差的笑不出來。",
    "這個世界上願意一輩子對自己不離不棄的，只有自己的影子。"
  ];
  // 立志篇
  var INSPIRE = [
    "今天的努力，是為了讓未來的自己說聲謝謝。",
    "你不需要很厲害才能開始，但要先開始才會變厲害。",
    "跌倒不可恥，躺著不起來才可惜。",
    "把每一個平凡的日子，過成不後悔的樣子。",
    "方向對了，就不怕路遠。",
    "與其羨慕別人，不如成為那個被羨慕的人。",
    "你現在的堅持，叫作將來的底氣。",
    "慢慢來，比較快；穩穩走，才走得遠。",
    "沒有白走的路，每一步都算數。",
    "先把自己照顧好，才有力氣照顧夢想。",
    "改變，從下定決心的那一刻就開始了。",
    "別為小事抓狂，也別把夢想看小。",
    "每天進步一點點，一年後就是全新的你。",
    "最難的不是堅持，而是開始；你已經做到了。",
    "把壓力當動力，把挫折當養分。",
    "你值得擁有你努力爭取的一切。",
    "種一棵樹最好的時間是十年前，其次是現在。",
    "情緒會過去，問題會解決，你會更強大。",
    "今天也要好好吃飯、好好睡覺、好好愛自己。",
    "星光不問趕路人，時間不負有心人。"
  ];
  // 聖經篇（和合本，公共領域）
  var BIBLE = [
    "你要專心仰賴耶和華，不可倚靠自己的聰明。（箴言 3:5）",
    "我靠著那加給我力量的，凡事都能做。（腓立比書 4:13）",
    "應當一無掛慮，只要凡事藉著禱告，將你們所要的告訴神。（腓立比書 4:6）",
    "耶和華是我的牧者，我必不致缺乏。（詩篇 23:1）",
    "凡勞苦擔重擔的人，可以到我這裡來，我就使你們得安息。（馬太福音 11:28）",
    "你的話是我腳前的燈，是我路上的光。（詩篇 119:105）",
    "不要害怕，因為我與你同在。（以賽亞書 41:10）",
    "愛是恆久忍耐，又有恩慈。（哥林多前書 13:4）",
    "萬事都互相效力，叫愛神的人得益處。（羅馬書 8:28）",
    "喜樂的心乃是良藥。（箴言 17:22）",
    "你們要先求祂的國和祂的義，這些東西都要加給你們了。（馬太福音 6:33）",
    "流淚撒種的，必歡呼收割。（詩篇 126:5）",
    "神愛世人，甚至將祂的獨生子賜給他們。（約翰福音 3:16）",
    "你一生的日子怎樣，你的力量也必怎樣。（申命記 33:25）",
    "所以，不要為明天憂慮。（馬太福音 6:34）",
    "在神凡事都能。（馬太福音 19:26）",
    "耶和華必在你前面行，祂必與你同在。（申命記 31:8）",
    "一句話說得合宜，就如金蘋果在銀網子裡。（箴言 25:11）",
    "要常常喜樂，不住地禱告，凡事謝恩。（帖撒羅尼迦前書 5:16-18）",
    "我留下平安給你們，我將我的平安賜給你們。（約翰福音 14:27）"
  ];
  var QUOTE_SETS = { ganhua: QUOTES, inspire: INSPIRE, bible: BIBLE };
  var QUOTE_SET_LABELS = { ganhua: '幹話篇', inspire: '立志篇', bible: '聖經篇' };
  function customSet(id) { return (S.customQuotes || []).filter(function (c) { return c.id === id; })[0]; }
  function currentQuotes() {
    if (S.quoteSet && S.quoteSet.indexOf('c:') === 0) {
      var c = customSet(S.quoteSet.slice(2));
      if (c && c.lines && c.lines.length) return c.lines;
    }
    return QUOTE_SETS[S.quoteSet] || QUOTES;
  }
  function quoteSetLabel(k) {
    if (k && k.indexOf('c:') === 0) { var c = customSet(k.slice(2)); return c ? c.name : '自訂'; }
    return QUOTE_SET_LABELS[k] || '幹話篇';
  }

  // ---------- 星座 ----------
  var ZODIACS = [
    ['aries', '牡羊座', '♈'], ['taurus', '金牛座', '♉'], ['gemini', '雙子座', '♊'],
    ['cancer', '巨蟹座', '♋'], ['leo', '獅子座', '♌'], ['virgo', '處女座', '♍'],
    ['libra', '天秤座', '♎'], ['scorpio', '天蠍座', '♏'], ['sagittarius', '射手座', '♐'],
    ['capricorn', '摩羯座', '♑'], ['aquarius', '水瓶座', '♒'], ['pisces', '雙魚座', '♓']
  ];
  function zodiacByKey(k) {
    for (var i = 0; i < ZODIACS.length; i++) if (ZODIACS[i][0] === k) return ZODIACS[i];
    return ZODIACS[7];
  }

  var HPHRASES = [
    '貴人運旺，適合把拖很久的事做個了結。',
    '腦袋特別清楚，談正事、做決定都順。',
    '情緒有點起伏，深呼吸、少回已讀就好。',
    '財務上宜守不宜攻，別衝動下單。',
    '桃花悄悄來，對人好一點不吃虧。',
    '工作上會有小驚喜，努力被看見。',
    '今天適合耍廢充電，別太為難自己。',
    '溝通是關鍵，把話說清楚能少走冤枉路。'
  ];
  var HCOLORS = ['夜幕藍', '蜜桃橘', '薄荷綠', '葡萄紫', '櫻花粉', '奶油黃', '霧灰', '珊瑚紅'];
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) & 0x7fffffff; return h; }
  function horoscope(zkey, d) {
    var seed = hash(zkey + '-' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate());
    function star(salt) { return 1 + ((seed >> salt) % 5); }
    return {
      overall: star(0), love: star(5), wealth: star(11),
      text: HPHRASES[seed % HPHRASES.length], color: HCOLORS[(seed >> 3) % HCOLORS.length]
    };
  }
  function starStr(n) { return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); }

  // ---------- 線上今日運勢 ----------
  var ZOD_EN = {
    aries: 'Aries', taurus: 'Taurus', gemini: 'Gemini', cancer: 'Cancer',
    leo: 'Leo', virgo: 'Virgo', libra: 'Libra', scorpio: 'Scorpio',
    sagittarius: 'Sagittarius', capricorn: 'Capricorn', aquarius: 'Aquarius', pisces: 'Pisces'
  };
  function isSameDay(a, b) { return keyOf(a) === keyOf(b); }
  function horoCacheGet(zkey, d) {
    try { var c = JSON.parse(localStorage.getItem('gh_horo') || '{}'); return c[zkey + '|' + keyOf(d)]; } catch (e) { return null; }
  }
  function horoCacheSet(zkey, d, payload) {
    try {
      var c = JSON.parse(localStorage.getItem('gh_horo') || '{}');
      // 只保留最近 30 筆，避免無限增長
      var keys = Object.keys(c); if (keys.length > 30) { keys.slice(0, keys.length - 30).forEach(function (k) { delete c[k]; }); }
      c[zkey + '|' + keyOf(d)] = { text: payload.text, sections: payload.sections || null, src: payload.src || 'online', ts: Date.now() };
      localStorage.setItem('gh_horo', JSON.stringify(c));
    } catch (e) {}
  }
  function zodiacIndex(zkey) { for (var i = 0; i < ZODIACS.length; i++) if (ZODIACS[i][0] === zkey) return i; return 7; }
  // 把 HTML 區塊轉成帶換行的純文字
  function blockText(el) {
    try {
      var h = el.innerHTML.replace(/<\s*(br|\/p|\/li|\/div|\/h[1-6]|\/tr)\s*>/gi, '\n');
      var stripped = h.replace(/<[^>]+>/g, '');
      var dec = new DOMParser().parseFromString(stripped, 'text/html').body.textContent || '';
      return dec.replace(/[ \t\u00a0]+/g, ' ').replace(/\n[ \t]+/g, '\n').replace(/\n{2,}/g, '\n').trim();
    } catch (e) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
  }
  function extractFortune(doc) {
    var sels = ['.TODAY_CONTENT', '#Content .TODAY_CONTENT', '.daily_content', '#tab1', '.content'];
    for (var i = 0; i < sels.length; i++) { var el = doc.querySelector(sels[i]); if (el) { var t = blockText(el); if (t && t.length > 30) return t; } }
    var best = '';
    var nodes = doc.querySelectorAll('div,section,article,td');
    for (var j = 0; j < nodes.length; j++) {
      var tx = blockText(nodes[j]);
      if (tx && tx.indexOf('運勢') >= 0 && tx.length > best.length && tx.length < 1400) best = tx;
    }
    return best || null;
  }
  // 多個公用 CORS proxy（回傳原始 bytes），依序嘗試
  var PROXIES = [
    function (u) { return 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u); },
    function (u) { return 'https://corsproxy.io/?url=' + encodeURIComponent(u); },
    function (u) { return 'https://thingproxy.freeboard.io/fetch/' + u; }
  ];
  function fetchBytes(target, i) {
    i = i || 0;
    if (i >= PROXIES.length) return Promise.reject(new Error('all proxies failed'));
    return fetch(PROXIES[i](target)).then(function (r) { if (!r.ok) throw new Error('bad'); return r.arrayBuffer(); })
      .catch(function () { return fetchBytes(target, i + 1); });
  }
  // click108 頁面是 Big5；嘗試 big5 解碼，失敗再試 utf-8
  function decodePage(buf) {
    var html = '';
    try { html = new TextDecoder('big5').decode(buf); } catch (e) { html = ''; }
    if (!html || html.indexOf('運勢') < 0) {
      try { var alt = new TextDecoder('utf-8').decode(buf); if (alt.indexOf('運勢') >= 0 || !html) html = alt; } catch (e2) {}
    }
    return html;
  }
  // 抓 click108 的「今日○○座解析」區塊（含整體/愛情/事業/財運 運勢）
  function extractClick108(doc) {
    var nodes = doc.querySelectorAll('div,section,article,td,ul');
    var best = null, bestLen = 1e9;
    for (var i = 0; i < nodes.length; i++) {
      var t = blockText(nodes[i]);
      if (t && t.indexOf('整體運勢') >= 0 && t.indexOf('愛情運勢') >= 0 && t.length < 1800 && t.length < bestLen) { best = t; bestLen = t.length; }
    }
    return best || extractFortune(doc);
  }
  // r.jina.ai：由它代抓並轉成乾淨文字（自動處理編碼），較穩
  function parseJinaText(txt) {
    if (!txt) return null;
    var i = txt.indexOf('整體運勢');
    if (i < 0) i = txt.indexOf('解析');
    if (i < 0) return null;
    var seg = txt.slice(i, i + 1200);
    ['科技紫微', '熱門服務', '限時', '下載APP', '明日運勢', '本周運勢', '本月運勢', '2027運勢', '紫微', '姓名', '![', '](http'].forEach(function (m) {
      var k = seg.indexOf(m); if (k > 20) seg = seg.slice(0, k);
    });
    seg = seg.replace(/\*\*/g, '').replace(/\s*\[[^\]]*$/, '').replace(/\n{2,}/g, '\n').trim();
    return seg.length > 30 ? seg : null;
  }
  // 把 click108 文字拆成 整體/愛情/事業/財運 四項（星級＋文字）
  function parseClick108Sections(text) {
    if (!text) return null;
    var labels = ['整體運勢', '愛情運勢', '事業運勢', '財運運勢'];
    var out = [];
    for (var i = 0; i < labels.length; i++) {
      var s = text.indexOf(labels[i]); if (s < 0) continue;
      var e = text.length;
      for (var j = 0; j < labels.length; j++) { if (j === i) continue; var p = text.indexOf(labels[j], s + labels[i].length); if (p >= 0 && p < e) e = p; }
      var rest = text.slice(s + labels[i].length, e);
      var sm = rest.match(/[★☆]+/);
      var stars = sm ? sm[0] : '';
      var txt = rest.replace(/[★☆]+/, '').replace(/^[\s:：]+/, '').replace(/\s*\[[^\]]*$/, '').replace(/\s+$/, '').trim();
      if (txt) out.push({ label: labels[i].replace('運勢', ''), stars: stars, text: txt });
    }
    return out.length >= 2 ? out : null;
  }
  function buildHoro(text, src) { return { text: text, sections: (src === 'click108' ? parseClick108Sections(text) : null), src: src }; }
  function fetchHoroJina(zkey, d) {
    var idx = zodiacIndex(zkey);
    var target = 'https://astro.click108.com.tw/daily_0.php?iAstro=' + idx;
    return fetch('https://r.jina.ai/' + target).then(function (r) { return r.text(); }).then(function (txt) {
      var t = parseJinaText(txt);
      if (t) { var p = buildHoro(t, 'click108'); horoCacheSet(zkey, d, p); return p; }
      return null;
    });
  }
  // 依序嘗試多個來源，取到就停
  function tryChain(fns, i) {
    i = i || 0;
    if (i >= fns.length) return Promise.resolve(null);
    return fns[i]().then(function (res) { return (res && res.text) ? res : tryChain(fns, i + 1); })
      .catch(function () { return tryChain(fns, i + 1); });
  }
  // click108（中文）：經由公用 CORS proxy 取頁面、Big5 解碼再解析
  function fetchHoroZh(zkey, d) {
    var idx = zodiacIndex(zkey);
    var target = 'https://astro.click108.com.tw/daily_0.php?iAstro=' + idx;
    return fetchBytes(target).then(function (buf) {
      var html = decodePage(buf); if (!html) return null;
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var t = extractClick108(doc);
      if (t) { var p = buildHoro(t, 'click108'); horoCacheSet(zkey, d, p); return p; }
      return null;
    });
  }
  // 英文來源（備援）
  function fetchHoroEn(zkey, d) {
    var en = ZOD_EN[zkey] || 'Scorpio';
    var url = 'https://horoscope-app-api.vercel.app/api/v1/get-horoscope/daily?sign=' + en + '&day=TODAY';
    return fetch(url).then(function (r) { return r.json(); }).then(function (j) {
      var t = j && j.data && j.data.horoscope_data;
      if (t) { var p = { text: t, sections: null, src: 'en' }; horoCacheSet(zkey, d, p); return p; }
      return null;
    });
  }
  function horoLabel(src) { return src === 'click108' ? '今日運勢（click108）' : (src === 'en' ? '今日運勢（線上·英文）' : '今日運勢（線上）'); }
  // 非同步填入 #horoOnline（render 後呼叫）
  function renderHoroResult(res) {
    var e2 = document.getElementById('horoOnline'); if (!e2) return;
    var stars = document.getElementById('horoStars');
    // 舊版快取只有 text 沒有 sections，這裡即時補拆
    if (res && res.src === 'click108' && (!res.sections || !res.sections.length) && res.text) { res.sections = parseClick108Sections(res.text); }
    if (res && res.sections && res.sections.length) {
      var rows = res.sections.map(function (s) {
        return '<div class="ho-row"><div class="ho-head"><span class="ho-label">' + esc(s.label) + '</span>' +
          (s.stars ? '<span class="ho-stars">' + esc(s.stars) + '</span>' : '') + '</div>' +
          '<div class="ho-text">' + esc(s.text) + '</div></div>';
      }).join('');
      e2.innerHTML = '<div class="ho-title">' + horoLabel(res.src) + '</div>' + rows;
      if (stars) stars.style.display = 'none'; // click108 已有真實評等，隱藏娛樂星級
    } else if (res && res.text) {
      e2.innerHTML = '<b>' + horoLabel(res.src) + '</b><br>' + esc(res.text).replace(/\n/g, '<br>');
      if (stars) stars.style.display = '';
    } else {
      e2.innerHTML = '<span class="tiny">線上運勢暫時取不到，顯示下方離線版。</span>';
      if (stars) stars.style.display = '';
    }
  }
  function loadOnlineHoro(d) {
    var el = document.getElementById('horoOnline');
    if (!el) return;
    var z = zodiacByKey(S.zodiac);
    var cached = horoCacheGet(z[0], d);
    if (cached && cached.text) { renderHoroResult(cached); return; }
    if (!isSameDay(d, new Date())) { el.innerHTML = '<span class="tiny">線上今日運勢只提供「今天」，其他日期顯示下方離線版。</span>'; return; }
    el.innerHTML = '<span class="tiny">正在取得 click108 今日運勢…</span>';
    tryChain([
      function () { return fetchHoroJina(z[0], d); },
      function () { return fetchHoroZh(z[0], d); },
      function () { return fetchHoroEn(z[0], d); }
    ]).then(renderHoroResult).catch(function () { renderHoroResult(null); });
  }

  // ---------- 御籤（日本神社風）----------
  // 運勢等級（仿日本神社：大吉→大凶）
  var OM_LEVELS = [
    { name: '大吉', emoji: '🌸', cls: 'om-daji', weight: 2, msgs: ['你今天開掛了！', '鴻運當頭，心想事成。', '諸事大吉，福星高照。'] },
    { name: '中吉', emoji: '🍃', cls: 'om-zhongji', weight: 3, msgs: ['好運連連～', '穩中帶旺，諸事順遂。', '貴人相助，前景可期。'] },
    { name: '小吉', emoji: '🌿', cls: 'om-xiaoji', weight: 3, msgs: ['一切順心如意。', '小有收穫，踏實是福。', '平穩中見溫暖。'] },
    { name: '吉', emoji: '🪷', cls: 'om-ji', weight: 3, msgs: ['守得雲開見月明。', '腳踏實地，終有好運。', '靜待花開，自有回甘。'] },
    { name: '末吉', emoji: '🍂', cls: 'om-moji', weight: 2, msgs: ['先苦後甘，別急。', '耐心等待，好運在後頭。', '低潮將過，守得雲開。'] },
    { name: '凶', emoji: '🌫️', cls: 'om-xiong', weight: 2, msgs: ['萬事小心。', '今天低調點，別強出頭。', '深呼吸，壞事過了就好。'] }
  ];
  var OM_POEMS = [
    '風起雲開時，守得雲開見月明。',
    '靜水流深處，急事緩行方得福。',
    '山重水複疑無路，柳暗花明又一村。',
    '潮落又潮生，耐心等待好時辰。',
    '心誠則靈驗，所求之事終可成。',
    '花開堪折直須折，把握當下莫遲疑。'
  ];
  // 各項運勢用語（願望/戀愛/工作/財運/健康/學業/旅行）
  var OM_CATS = [
    { label: '願望', opts: ['可成，宜耐心', '心誠則達成', '待時機自成'] },
    { label: '戀愛', opts: ['良緣將至', '以真心相待', '宜主動一點'] },
    { label: '工作', opts: ['穩中有進', '貴人相助', '戒驕戒躁'] },
    { label: '財運', opts: ['偏財可期', '守成為上', '不宜大額出手'] },
    { label: '健康', opts: ['精神飽滿', '留意休息', '多走動為宜'] },
    { label: '學業', opts: ['專注則成', '溫故而知新', '戒浮躁'] },
    { label: '旅行', opts: ['順遂平安', '留意天候', '宜近不宜遠'] }
  ];
  function pickLevel(seed) {
    var total = 0, i;
    for (i = 0; i < OM_LEVELS.length; i++) total += OM_LEVELS[i].weight;
    var r = seed % total, acc = 0;
    for (i = 0; i < OM_LEVELS.length; i++) { acc += OM_LEVELS[i].weight; if (r < acc) return i; }
    return 0;
  }
  // 當日預設籤（同日同支）；抽過/重抽存 localStorage
  function omikujiForDay(d) {
    var k = keyOf(d);
    var saved;
    try { saved = JSON.parse(localStorage.getItem('gh_omikuji') || '{}'); } catch (e) { saved = {}; }
    if (saved[k]) return saved[k];
    var seed = hash('om-' + k);
    return { lvl: pickLevel(seed), seed: seed, drawn: false };
  }
  function saveOmikuji(d, rec) {
    var saved;
    try { saved = JSON.parse(localStorage.getItem('gh_omikuji') || '{}'); } catch (e) { saved = {}; }
    saved[keyOf(d)] = rec;
    try { localStorage.setItem('gh_omikuji', JSON.stringify(saved)); } catch (e) {}
  }

  // ---------- 簡體 → 繁體（農民曆用字）----------
  var _SIMP = "习产亲仓会养动医发启坏墙学宁帐开归无机桥殓涂渔猎盖种竖筑纳经绘络网艺蚁补订讼词诸谢财货车进针钻门问饰馀马丧佣坟扫挂斋断寿庙厕结节国庆劳妇儿树军东龙鸡猪岁";
  var _TRAD = "習產親倉會養動醫發啟壞牆學寧帳開歸無機橋殮塗漁獵蓋種豎築納經繪絡網藝蟻補訂訟詞諸謝財貨車進針鑽門問飾餘馬喪傭墳掃掛齋斷壽廟廁結節國慶勞婦兒樹軍東龍雞豬歲";
  var _MAP = {};
  for (var _i = 0; _i < _SIMP.length; _i++) _MAP[_SIMP[_i]] = _TRAD[_i];
  function toT(s) { return (s == null) ? s : String(s).replace(/[\u4e00-\u9fff]/g, function (c) { return _MAP[c] || c; }); }
  function toTArr(a) { return (a || []).map(toT); }

  // ---------- 行程 / 任務 ----------
  function loadEvents() { try { return JSON.parse(localStorage.getItem('gh_events') || '{}'); } catch (e) { return {}; } }
  function saveEvents() { try { localStorage.setItem('gh_events', JSON.stringify(EVENTS)); } catch (e) {} schedulePush(); }
  var EVENTS = loadEvents();
  function keyOf(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function eventsOn(d) { return (EVENTS[keyOf(d)] || []).filter(function (e) { return !e.deleted; }); }

  // ---------- 台灣國定假日（規則判斷；特殊補假可能略有出入）----------
  function isTWHoliday(d, lunar) {
    var m = d.getMonth() + 1, day = d.getDate();
    if ((m === 1 && day === 1) || (m === 2 && day === 28) || (m === 4 && day === 4) || (m === 10 && day === 10)) return true;
    try { if (lunar.getJieQi() === '清明') return true; } catch (e) {}
    try {
      var lm = lunar.getMonth(), ld = lunar.getDay();
      if (lm === 1 && (ld === 1 || ld === 2 || ld === 3)) return true; // 春節
      if (lm === 5 && ld === 5) return true; // 端午
      if (lm === 8 && ld === 15) return true; // 中秋
      if (lm === 12) { // 除夕：明天是正月初一
        var t = Solar.fromYmd(d.getFullYear(), m, day).next(1).getLunar();
        if (t.getMonth() === 1 && t.getDay() === 1) return true;
      }
    } catch (e) {}
    return false;
  }
  // 官方辦公日曆（放假日，含補假；有資料的年份以此為準，其餘年份用上面的規則推算）
  var HOLIDAYS = {
    2027: ['1-1', '1-2', '1-3',
      '2-4', '2-5', '2-6', '2-7', '2-8', '2-9', '2-10',
      '2-27', '2-28', '3-1',
      '4-3', '4-4', '4-5', '4-6',
      '4-30', '5-1', '5-2',
      '6-9', '9-15', '9-28',
      '10-9', '10-10', '10-11',
      '10-23', '10-24', '10-25',
      '12-24', '12-25', '12-26', '12-31']
  };
  var _HSET = {};
  for (var _y in HOLIDAYS) {
    _HSET[_y] = {};
    for (var _j = 0; _j < HOLIDAYS[_y].length; _j++) _HSET[_y][HOLIDAYS[_y][_j]] = 1;
  }
  function isHolidayDate(d) {
    var y = d.getFullYear();
    if (_HSET[y]) return !!_HSET[y][(d.getMonth() + 1) + '-' + d.getDate()];
    try { return isTWHoliday(d, Solar.fromYmd(d.getFullYear(), d.getMonth() + 1, d.getDate()).getLunar()); }
    catch (e) { return false; }
  }

  // ---------- 狗狗吉祥物 ----------
  // ---------- 狗狗吉祥物（同一隻，每天不同表情）----------
  var _SHADOW = '<ellipse cx="63" cy="111" rx="34" ry="5" fill="#00000010"/>';
  var _EARS = '<path d="M31 52 Q17 35 29 23 Q45 33 43 56 Z" fill="#efeaf2" stroke="#ded6e4" stroke-width="2"/>' +
    '<path d="M95 52 Q109 35 97 23 Q81 33 83 56 Z" fill="#efeaf2" stroke="#ded6e4" stroke-width="2"/>';
  var _HEAD = '<ellipse cx="63" cy="65" rx="42" ry="39" fill="#fff" stroke="#e7ddea" stroke-width="2.5"/>';
  var _PATCH = '<path d="M59 45 Q41 45 39 63 Q39 77 53 77 Q61 67 61 49 Z" fill="#3a3340"/>' +
    '<path d="M67 45 Q85 45 87 63 Q87 77 73 77 Q65 67 65 49 Z" fill="#3a3340"/>';
  var _NOSE = '<ellipse cx="63" cy="80" rx="8" ry="6" fill="#2e2730"/>';
  var _EYES = '<ellipse cx="51" cy="61" rx="6" ry="7.5" fill="#fff"/><ellipse cx="75" cy="61" rx="6" ry="7.5" fill="#fff"/>' +
    '<circle cx="51" cy="63" r="3" fill="#1d1726"/><circle cx="75" cy="63" r="3" fill="#1d1726"/>' +
    '<circle cx="52" cy="61.5" r="1" fill="#fff"/><circle cx="76" cy="61.5" r="1" fill="#fff"/>';
  var _CHEEKS = '<circle cx="37" cy="74" r="5" fill="#ffc2d4" opacity=".7"/><circle cx="89" cy="74" r="5" fill="#ffc2d4" opacity=".7"/>';
  // 各種表情（眼睛/嘴巴/配件）
  var DOG_EXPR = [
    // 0 疑惑 ???
    _PATCH + _EYES + _NOSE +
      '<path d="M63 86 v5" stroke="#2e2730" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M63 91 q-6 4 -11 1 M63 91 q6 4 11 1" stroke="#2e2730" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<text x="86" y="24" font-family="system-ui" font-size="19" font-weight="700" fill="#b0a2e6">?</text>' +
      '<text x="99" y="17" font-family="system-ui" font-size="13" font-weight="700" fill="#c7bdf0">?</text>' +
      '<text x="108" y="26" font-family="system-ui" font-size="11" font-weight="700" fill="#d6cff4">?</text>',
    // 1 開心大笑
    _PATCH + '<path d="M44 63 q7 -9 14 0" stroke="#1d1726" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M68 63 q7 -9 14 0" stroke="#1d1726" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      _NOSE + '<path d="M50 85 Q63 98 76 85" stroke="#2e2730" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + _CHEEKS,
    // 2 眨眼吐舌
    _PATCH + '<ellipse cx="51" cy="61" rx="6" ry="7.5" fill="#fff"/><circle cx="51" cy="63" r="3" fill="#1d1726"/><circle cx="52" cy="61.5" r="1" fill="#fff"/>' +
      '<path d="M68 62 q7 -6 14 0" stroke="#1d1726" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      _NOSE + '<path d="M57 85 h12 v3 a6 6 0 0 1 -12 0 Z" fill="#e86a84"/>' + _CHEEKS,
    // 3 想睡 Zzz
    _PATCH + '<path d="M44 61 q7 6 14 0" stroke="#1d1726" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M68 61 q7 6 14 0" stroke="#1d1726" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      _NOSE + '<path d="M58 88 q5 3 10 0" stroke="#2e2730" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<text x="90" y="30" font-family="system-ui" font-size="15" font-weight="700" fill="#b9aee8">z</text>' +
      '<text x="99" y="22" font-family="system-ui" font-size="11" font-weight="700" fill="#ccc3ef">z</text>',
    // 4 墨鏡酷
    '<rect x="41" y="55" width="18" height="12" rx="5" fill="#2b2533"/><rect x="67" y="55" width="18" height="12" rx="5" fill="#2b2533"/>' +
      '<path d="M59 59 h8" stroke="#2b2533" stroke-width="3"/><path d="M45 58 l5 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>' +
      _NOSE + '<path d="M52 87 q9 6 18 1" stroke="#2e2730" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    // 5 愛心眼
    _PATCH + '<path d="M51 57 c-2 -3 -7 -2 -7 2 c0 3 7 8 7 8 c0 0 7 -5 7 -8 c0 -4 -5 -5 -7 -2 Z" fill="#ff5d8f"/>' +
      '<path d="M75 57 c-2 -3 -7 -2 -7 2 c0 3 7 8 7 8 c0 0 7 -5 7 -8 c0 -4 -5 -5 -7 -2 Z" fill="#ff5d8f"/>' +
      _NOSE + '<path d="M50 85 Q63 97 76 85" stroke="#2e2730" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + _CHEEKS,
    // 6 驚訝
    _PATCH + '<circle cx="51" cy="61" r="8" fill="#fff"/><circle cx="75" cy="61" r="8" fill="#fff"/>' +
      '<circle cx="51" cy="62" r="4.5" fill="#1d1726"/><circle cx="75" cy="62" r="4.5" fill="#1d1726"/>' +
      '<circle cx="52.5" cy="60" r="1.4" fill="#fff"/><circle cx="76.5" cy="60" r="1.4" fill="#fff"/>' +
      _NOSE + '<ellipse cx="63" cy="91" rx="5" ry="6" fill="#7a3b4a"/>' +
      '<text x="95" y="26" font-family="system-ui" font-size="18" font-weight="800" fill="#f3a63b">!</text>',
    // 7 星星眼
    _PATCH + '<path d="M51 53 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#ffd23f"/>' +
      '<path d="M75 53 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#ffd23f"/>' +
      _NOSE + '<path d="M49 84 Q63 99 77 84" stroke="#2e2730" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + _CHEEKS
  ];
  function dogFor(d) {
    var days = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2000, 0, 1)) / 86400000);
    var i = ((days % DOG_EXPR.length) + DOG_EXPR.length) % DOG_EXPR.length;
    return '<svg width="116" height="110" viewBox="0 0 126 120">' + _SHADOW + _EARS + _HEAD + DOG_EXPR[i] + '</svg>';
  }

  // ---------- 貓貓吉祥物 ----------
  var _CEARS = '<path d="M34 42 L27 15 L53 35 Z" fill="#fff" stroke="#e7ddea" stroke-width="2"/>' +
    '<path d="M92 42 L99 15 L73 35 Z" fill="#fff" stroke="#e7ddea" stroke-width="2"/>' +
    '<path d="M37 37 L33 22 L47 34 Z" fill="#ffc2d4"/><path d="M89 37 L93 22 L79 34 Z" fill="#ffc2d4"/>';
  var _CWHISK = '<g stroke="#d7cbdd" stroke-width="1.5" stroke-linecap="round"><path d="M18 69 l17 2"/><path d="M18 76 l17 -1"/><path d="M108 69 l-17 2"/><path d="M108 76 l-17 -1"/></g>';
  var _CNOSE = '<path d="M59.5 75 h7 l-3.5 4.5 Z" fill="#f29eb5"/>';
  var _CEYES = '<ellipse cx="50" cy="62" rx="5.5" ry="7.5" fill="#2b2533"/><ellipse cx="76" cy="62" rx="5.5" ry="7.5" fill="#2b2533"/>' +
    '<circle cx="51.5" cy="60" r="1.5" fill="#fff"/><circle cx="77.5" cy="60" r="1.5" fill="#fff"/>';
  var _CMOUTH = '<path d="M55 81 q4 4 8 0 q4 4 8 0" stroke="#c48aa0" stroke-width="2" fill="none" stroke-linecap="round"/>';
  var CAT_EXPR = [
    // 0 一般
    _CEYES + _CMOUTH,
    // 1 開心
    '<path d="M44 63 q6 -8 12 0" stroke="#2b2533" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M70 63 q6 -8 12 0" stroke="#2b2533" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      _CMOUTH + _CHEEKS,
    // 2 眨眼吐舌
    '<ellipse cx="50" cy="62" rx="5.5" ry="7.5" fill="#2b2533"/><circle cx="51.5" cy="60" r="1.5" fill="#fff"/>' +
      '<path d="M70 62 q6 -6 12 0" stroke="#2b2533" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M58 80 h10 v3 a5 5 0 0 1 -10 0 Z" fill="#e86a84"/>' + _CHEEKS,
    // 3 想睡
    '<path d="M44 62 q6 6 12 0" stroke="#2b2533" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M70 62 q6 6 12 0" stroke="#2b2533" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M59 82 q4 2 8 0" stroke="#c48aa0" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<text x="90" y="30" font-family="system-ui" font-size="15" font-weight="700" fill="#b9aee8">z</text>' +
      '<text x="99" y="22" font-family="system-ui" font-size="11" font-weight="700" fill="#ccc3ef">z</text>',
    // 4 墨鏡
    '<rect x="40" y="56" width="18" height="12" rx="5" fill="#2b2533"/><rect x="68" y="56" width="18" height="12" rx="5" fill="#2b2533"/>' +
      '<path d="M58 60 h10" stroke="#2b2533" stroke-width="3"/><path d="M44 59 l5 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>' +
      '<path d="M55 82 q8 5 16 1" stroke="#c48aa0" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    // 5 愛心眼
    '<path d="M50 58 c-2 -3 -7 -2 -7 2 c0 3 7 8 7 8 c0 0 7 -5 7 -8 c0 -4 -5 -5 -7 -2 Z" fill="#ff5d8f"/>' +
      '<path d="M76 58 c-2 -3 -7 -2 -7 2 c0 3 7 8 7 8 c0 0 7 -5 7 -8 c0 -4 -5 -5 -7 -2 Z" fill="#ff5d8f"/>' +
      _CMOUTH + _CHEEKS,
    // 6 驚訝
    '<circle cx="50" cy="62" r="7.5" fill="#2b2533"/><circle cx="76" cy="62" r="7.5" fill="#2b2533"/>' +
      '<circle cx="52" cy="60" r="1.6" fill="#fff"/><circle cx="78" cy="60" r="1.6" fill="#fff"/>' +
      '<ellipse cx="63" cy="83" rx="4.5" ry="5.5" fill="#9a4a5c"/>',
    // 7 星星眼
    '<path d="M50 54 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#ffd23f"/>' +
      '<path d="M76 54 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#ffd23f"/>' +
      '<path d="M53 82 q10 6 20 0" stroke="#c48aa0" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + _CHEEKS
  ];
  function catFor(d) {
    var days = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2000, 0, 1)) / 86400000);
    var i = ((days % CAT_EXPR.length) + CAT_EXPR.length) % CAT_EXPR.length;
    return '<svg width="116" height="110" viewBox="0 0 126 120">' + _SHADOW + _CEARS + _HEAD + _CWHISK + _CNOSE + CAT_EXPR[i] + '</svg>';
  }
  function mascotFor(d) { return S.dogTheme === 'cat' ? catFor(d) : dogFor(d); }

  // ---------- 自訂插圖主題（存裝置 IndexedDB）----------
  var IDB = (function () {
    var dbp = null;
    function open() {
      if (dbp) return dbp;
      dbp = new Promise(function (res, rej) {
        var r = indexedDB.open('ghcal', 1);
        r.onupgradeneeded = function () { var db = r.result; if (!db.objectStoreNames.contains('imgs')) db.createObjectStore('imgs', { keyPath: 'key' }); };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { rej(r.error); };
      });
      return dbp;
    }
    function tx(mode, fn) {
      return open().then(function (db) {
        return new Promise(function (res, rej) {
          var t = db.transaction('imgs', mode), st = t.objectStore('imgs'), out;
          out = fn(st);
          t.oncomplete = function () { res(out && out.result !== undefined ? out.result : out); };
          t.onerror = function () { rej(t.error); };
        });
      });
    }
    return {
      put: function (rec) { return tx('readwrite', function (st) { st.put(rec); }); },
      get: function (key) { return open().then(function (db) { return new Promise(function (res, rej) { var rq = db.transaction('imgs', 'readonly').objectStore('imgs').get(key); rq.onsuccess = function () { res(rq.result); }; rq.onerror = function () { rej(rq.error); }; }); }); },
      del: function (key) { return tx('readwrite', function (st) { st.delete(key); }); }
    };
  })();
  function imgThemeOf(id) { return (S.imgThemes || []).filter(function (t) { return t.id === id; })[0]; }
  function dayNumOf(d) { return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2000, 0, 1)) / 86400000); }
  function usingImgTheme() { return S.dogTheme && S.dogTheme.indexOf('i:') === 0 && imgThemeOf(S.dogTheme.slice(2)); }
  function loadDayMascot(d) {
    var el = document.getElementById('mascotImg'); if (!el) return;
    var t = usingImgTheme(); if (!t || !t.count) return;
    var i = ((dayNumOf(d) % t.count) + t.count) % t.count;
    IDB.get(t.id + ':' + i).then(function (rec) {
      if (rec && rec.blob) { try { el.src = URL.createObjectURL(rec.blob); } catch (e) {} }
    }).catch(function () {});
  }

  // ---------- 本機儲存 ----------
  var DEF = { zodiac: 'scorpio', showYiji: true, weekStart: 0, quoteSet: 'ganhua', theme: 'light', noteBg: '#fff6ef', darkBg: '#1b1822', noteCats: ['工作', '生活', '待辦'], dogTheme: 'dog', customQuotes: [], imgThemes: [], onlineHoro: true };
  function loadSettings() {
    try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem('gh_settings') || '{}')); }
    catch (e) { return Object.assign({}, DEF); }
  }
  function saveSettings() { try { localStorage.setItem('gh_settings', JSON.stringify(S)); } catch (e) {} schedulePush(); }
  function loadNotes() {
    try { return JSON.parse(localStorage.getItem('gh_notes') || '[]'); } catch (e) { return []; }
  }
  function saveNotes() { try { localStorage.setItem('gh_notes', JSON.stringify(NOTES)); } catch (e) {} schedulePush(); }

  var S = loadSettings();
  var NOTES = loadNotes();

  // ---------- 農曆（lunar-javascript）----------
  function lunarOf(d) {
    try {
      var solar = Solar.fromYmd(d.getFullYear(), d.getMonth() + 1, d.getDate());
      var lunar = solar.getLunar();
      var jq = '';
      try { jq = lunar.getJieQi(); if (!jq) jq = lunar.getNextJieQi().getName(); } catch (e) { jq = ''; }
      var fest = [];
      try { fest = (solar.getFestivals() || []).concat(lunar.getFestivals() || []); } catch (e) {}
      return {
        ganzhi: toT(lunar.getYearInGanZhi()) + '年',
        month: toT(lunar.getMonthInChinese()) + '月',
        day: toT(lunar.getDayInChinese()),
        yi: toTArr(safeArr(function () { return lunar.getDayYi(); })),
        ji: toTArr(safeArr(function () { return lunar.getDayJi(); })),
        chong: '沖' + toT(safeStr(function () { return lunar.getDayChongShengXiao(); })),
        sha: '煞' + toT(safeStr(function () { return lunar.getDaySha(); })),
        jieqi: toT(jq),
        fest: toTArr(fest)
      };
    } catch (e) {
      return { ganzhi: '', month: '', day: '', yi: [], ji: [], chong: '', sha: '', jieqi: '', fest: [] };
    }
  }
  function safeArr(f) { try { return f() || []; } catch (e) { return []; } }
  function safeStr(f) { try { return f() || ''; } catch (e) { return ''; } }

  // ---------- 狀態 ----------
  var tab = 'cal';
  var calView = 'month';
  var cursor = new Date();
  var selected = new Date();
  var funIndex = -1;
  var draftType = 'schedule';
  var noteQuery = '';
  var noteCatFilter = '__all__';

  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function dailyQuote(d) {
    var days = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2000, 0, 1)) / 86400000);
    var len = currentQuotes().length;
    return ((days % len) + len) % len;
  }
  function dowLabels() { return S.weekStart === 1 ? ['一', '二', '三', '四', '五', '六', '日'] : ['日', '一', '二', '三', '四', '五', '六']; }
  function leadingBlank(first) { var wd = first.getDay(); return S.weekStart === 1 ? (wd === 0 ? 6 : wd - 1) : wd; }

  var app = document.getElementById('app');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- 畫面：日曆 ----------
  function viewCalendar() {
    var seg = '<div class="seg">' +
      segBtn('年', 'year') + segBtn('月', 'month') + segBtn('日', 'day') + '</div>';
    var head = '<div class="appbar"><h1>日曆</h1>' + seg + '</div>';
    if (calView === 'year') return head + yearBody();
    if (calView === 'day') return head + '<div id="dayview">' + dayBody() + '</div>';
    return head + monthBody();
  }
  function segBtn(label, v) { return '<button data-view="' + v + '" class="' + (calView === v ? 'on' : '') + '">' + label + '</button>'; }

  function monthBody() {
    var y = cursor.getFullYear(), m = cursor.getMonth();
    var first = new Date(y, m, 1);
    var blanks = leadingBlank(first);
    var dim = new Date(y, m + 1, 0).getDate();
    var today = new Date();
    var cells = '';
    for (var i = 0; i < 42; i++) {
      var dn = i - blanks + 1;
      if (dn < 1 || dn > dim) { cells += '<div></div>'; continue; }
      var date = new Date(y, m, dn);
      var L = lunarOf(date);
      var isToday = sameDay(date, today);
      var isWeekend = date.getDay() === 0 || date.getDay() === 6;
      var isHol = isHolidayDate(date);
      var evs = eventsOn(date);
      var hasS = evs.some(function (e) { return e.type === 'schedule'; });
      var hasT = evs.some(function (e) { return e.type === 'task'; });
      var hasR = evs.some(function (e) { return e.type === 'remind'; });
      var marks = (hasS || hasT || hasR) ? '<span class="marks">' + (hasS ? '<i class="ds"></i>' : '') + (hasT ? '<i class="dt"></i>' : '') + (hasR ? '<i class="dr"></i>' : '') + '</span>' : '';
      cells += '<div class="cell' + ((isWeekend || isHol) ? ' red' : '') + (isToday ? ' today' : '') + '" data-day="' + dn + '">' +
        marks + '<span class="g">' + dn + '</span><span class="l">' + esc(L.day) + '</span></div>';
    }
    var dows = dowLabels().map(function (d) { return '<span style="color:' + ((d === '日' || d === '六') ? 'var(--red)' : '') + '">' + d + '</span>'; }).join('');
    return '<div class="mrow"><button class="arrow" data-nav="pm">‹</button><b>' + y + ' 年 ' + (m + 1) + ' 月</b><button class="arrow" data-nav="nm">›</button></div>' +
      '<div class="dow">' + dows + '</div><div class="mgrid">' + cells + '</div>' +
      '<div class="mlegend"><span><i class="ds"></i> 行程</span><span><i class="dt"></i> 任務</span><span><i class="dr"></i> 提醒</span><span><span class="redk">紅字</span> 假日／週末</span></div>';
  }

  function yearBody() {
    var y = cursor.getFullYear();
    var today = new Date();
    var out = '<div class="mrow"><button class="arrow" data-nav="py">‹</button><b>' + y + ' 年</b><button class="arrow" data-nav="ny">›</button></div><div class="ygrid">';
    for (var m = 0; m < 12; m++) {
      var first = new Date(y, m, 1);
      var blanks = leadingBlank(first);
      var dim = new Date(y, m + 1, 0).getDate();
      var g = '';
      for (var i = 0; i < 42; i++) {
        var dn = i - blanks + 1;
        var isT = dn >= 1 && dn <= dim && y === today.getFullYear() && m === today.getMonth() && dn === today.getDate();
        g += '<span class="' + (isT ? 't' : '') + '">' + (dn >= 1 && dn <= dim ? dn : '') + '</span>';
      }
      out += '<div class="ymini" data-month="' + m + '"><div class="mn">' + (m + 1) + '月</div><div class="mg">' + g + '</div></div>';
    }
    return out + '</div>';
  }

  function dayBody() {
    var d = selected;
    var L = lunarOf(d);
    var z = zodiacByKey(S.zodiac);
    var h = horoscope(z[0], d);
    var wd = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
    if (funIndex < 0) funIndex = dailyQuote(d);

    var mascot = usingImgTheme() ? '<img class="mascot-img" id="mascotImg" alt="每日插圖">' : mascotFor(d);
    var fun = '<div class="funcard"><span class="pin">📌 ' + (d.getMonth() + 1) + '/' + d.getDate() + ' 今日' + esc(quoteSetLabel(S.quoteSet)) + '</span>' +
      mascot + '<div class="q">「' + esc(currentQuotes()[funIndex]) + '」</div>' +
      '<div class="funbtns"><button class="b-more" data-act="more">🎲 換一則</button>' +
      '<button class="b-share" data-act="share">分享 ↗</button></div></div>';

    var dhead = '<div class="dhead"><button class="arrow dnav" data-nav="pd" aria-label="前一天">‹</button>' +
      '<div class="dmid"><div class="big">' + d.getDate() + '</div>' +
      '<div class="sub">' + d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 · 星期' + wd + '</div>' +
      '<div class="lun">農曆 ' + esc(L.month + L.day) + '</div></div>' +
      '<button class="arrow dnav" data-nav="nd" aria-label="後一天">›</button></div>';

    var yiji = '';
    if (S.showYiji) {
      yiji = '<div class="card"><div class="ct">📜 農民曆 · ' + esc(L.ganzhi) + '</div>' +
        '<div class="yiji"><div class="col"><span class="tag yi">宜</span><p>' + fmtList(L.yi) + '</p></div>' +
        '<div class="col"><span class="tag ji">忌</span><p>' + fmtList(L.ji) + '</p></div></div>' +
        '<div class="meta-row"><span>沖煞：<b>' + esc(L.chong + ' ' + L.sha) + '</b></span>' +
        (L.jieqi ? '<span>節氣：<b>' + esc(L.jieqi) + '</b></span>' : '') + '</div>' +
        (L.fest && L.fest.length ? '<div class="meta-row"><span>節日：<b>' + esc(L.fest.join('、')) + '</b></span></div>' : '') +
        '</div>';
    }

    var online = S.onlineHoro
      ? '<div id="horoOnline" class="horo-online"></div>'
      : '';
    var horo = '<div class="card"><div class="ct">' + z[2] + ' ' + z[1] + ' · 今日運勢</div>' +
      online +
      '<div class="horo-stars" id="horoStars"><div class="tiny" style="margin-bottom:2px">今日指數</div>' +
      hrow('整體', h.overall) + hrow('愛情', h.love) + hrow('財運', h.wealth) +
      '<p class="tiny" style="font-size:12px;color:var(--text3);line-height:1.7;margin-top:6px">' + esc(h.text) + ' 幸運色：' + esc(h.color) + '。</p></div>' +
      '<p class="tiny">＊星級為娛樂指數；' + (S.onlineHoro ? '上方今日運勢優先取自 click108（中文），取不到才用英文/離線' : '目前為離線版') + '，非專業占星</p></div>';

    var back = '<button class="linkbtn" data-act="back">← 回到月檢視</button>';
    return fun + dhead + eventsCard(d) + yiji + horo + omikujiCard(d) + back;
  }

  function omikujiCard(d) {
    var rec = omikujiForDay(d);
    var o = OM_LEVELS[rec.lvl];
    var seed = rec.seed || hash('om-' + keyOf(d));
    var inner;
    if (rec.drawn) {
      var poem = OM_POEMS[seed % OM_POEMS.length];
      var msg = o.msgs[(seed >> 2) % o.msgs.length];
      var rows = OM_CATS.map(function (c, i) {
        var opt = c.opts[(seed >> (i + 3)) % c.opts.length];
        return '<div class="om-crow"><span class="om-clabel">' + c.label + '</span><span class="om-cval">' + esc(opt) + '</span></div>';
      }).join('');
      inner = '<div class="om-slip ' + o.cls + '">' +
        '<div class="om-slip-head">おみくじ · 今日御籤</div>' +
        '<div class="om-lvl">' + o.emoji + '<span class="om-lvl-txt">' + o.name + '</span></div>' +
        '<div class="om-poem">「' + esc(poem) + '」</div>' +
        '<div class="om-msg">' + esc(msg) + '</div>' +
        '<div class="om-cats">' + rows + '</div>' +
        '</div>' +
        '<div class="om-redraw-wrap"><button class="om-redraw" data-act="om-redraw">🔄 再抽一次</button></div>';
    } else {
      inner = '<div class="om-tube-wrap"><button class="om-tube" data-act="om-draw" aria-label="搖籤筒">' +
        '<div class="om-sticks"><i></i><i></i><i></i><i></i><i></i></div>' +
        '<div class="om-cup">みくじ</div></button>' +
        '<div class="om-hint">搖一搖籤筒，抽今日御籤 🎋</div></div>';
    }
    return '<div class="card"><div class="ct">🎋 今日抽籤占卜（御籤）</div>' + inner + '</div>';
  }

  var EV_ORDER = { schedule: 0, task: 1, remind: 2 };
  var EV_META = {
    schedule: { label: '行程', tag: 'tag-sch', dot: 'ss' },
    task: { label: '任務', tag: 'tag-task', dot: 'tt' },
    remind: { label: '提醒', tag: 'tag-remind', dot: 'rr' }
  };
  function eventsCard(d) {
    var evs = eventsOn(d).slice();
    // 依類別排序（行程→任務→提醒）；同類未完成在前
    evs.sort(function (a, b) {
      var oa = EV_ORDER[a.type] || 0, ob = EV_ORDER[b.type] || 0;
      if (oa !== ob) return oa - ob;
      return (a.done ? 1 : 0) - (b.done ? 1 : 0);
    });
    var list = evs.length ? evs.map(function (e) {
      var meta = EV_META[e.type] || EV_META.schedule;
      var isTask = e.type === 'task';
      var lead = isTask
        ? '<button class="ev-check' + (e.done ? ' on' : '') + '" data-evcheck="' + e.id + '">' + (e.done ? '✓' : '') + '</button>'
        : '<span class="ev-dot ' + meta.dot + '"></span>';
      return '<div class="ev-item" data-evid="' + e.id + '">' + lead +
        '<span class="ev-tag ' + meta.tag + '">' + meta.label + '</span>' +
        '<span class="ev-text' + (e.done ? ' done' : '') + '">' + esc(e.text) + '</span>' +
        '<button class="ev-del" data-evdel="' + e.id + '">×</button></div>';
    }).join('') : '<div class="ev-empty">這天還沒有行程、任務或提醒</div>';
    return '<div class="card"><div class="ct">🗓️ 今日行程・任務・提醒</div>' +
      '<div class="evadd">' +
      '<div class="typechips">' +
      '<button class="chip chip-sch' + (draftType === 'schedule' ? ' on' : '') + '" data-dt="schedule">行程</button>' +
      '<button class="chip chip-task' + (draftType === 'task' ? ' on' : '') + '" data-dt="task">任務</button>' +
      '<button class="chip chip-remind' + (draftType === 'remind' ? ' on' : '') + '" data-dt="remind">提醒</button>' +
      '</div>' +
      '<div class="evrow"><input id="evInput" placeholder="輸入內容…" autocomplete="off">' +
      '<button class="evadd-btn" id="evAdd">新增</button></div>' +
      '</div><div class="evlist">' + list + '</div></div>';
  }
  function fmtList(a) { return (!a || !a.length) ? '—' : a.slice(0, 6).join(' · '); }
  function hrow(label, v) { return '<div class="horo-item"><span>' + label + '</span><span class="stars">' + starStr(v) + '</span></div>'; }

  // ---------- 畫面：筆記 ----------
  function noteText(n) {
    var tmp = document.createElement('div'); tmp.innerHTML = n.body || '';
    return (n.title + ' ' + (tmp.textContent || '')).toLowerCase();
  }
  function hl(text, q) {
    if (!q) return esc(text);
    var lo = text.toLowerCase(), out = '', i = 0, idx;
    while ((idx = lo.indexOf(q, i)) !== -1) {
      out += esc(text.slice(i, idx)) + '<mark>' + esc(text.slice(idx, idx + q.length)) + '</mark>';
      i = idx + q.length;
    }
    return out + esc(text.slice(i));
  }
  function notesItemsHtml() {
    var q = noteQuery.trim().toLowerCase();
    var arr = NOTES.filter(function (n) { return !n.deleted; }).sort(function (a, b) { return b.updated - a.updated; });
    if (noteCatFilter !== '__all__') {
      arr = arr.filter(function (n) { return (n.cat || '') === (noteCatFilter === '__none__' ? '' : noteCatFilter); });
    }
    if (q) arr = arr.filter(function (n) { return noteText(n).indexOf(q) !== -1; });
    if (!arr.length) {
      return '<div class="empty">' + (q ? '找不到含「' + esc(noteQuery.trim()) + '」的筆記' : '這個分類還沒有筆記，點右上角 ＋ 新增一則') + '</div>';
    }
    return arr.map(function (n) {
      var tmp = document.createElement('div'); tmp.innerHTML = n.body || '';
      var preview = (tmp.textContent || '').replace(/\s+/g, ' ').trim();
      var title = n.title.trim() || '(無標題)';
      return '<div class="nitem" data-id="' + n.id + '">' +
        (n.cat ? '<span class="ncat">' + esc(n.cat) + '</span>' : '') +
        '<div class="nt">' + hl(title, q) + '</div>' +
        (preview ? '<div class="np">' + hl(preview, q) + '</div>' : '') +
        '<div class="nd">' + fmtDate(new Date(n.updated)) + '　（左滑可刪除）</div></div>';
    }).join('');
  }
  function catBarHtml() {
    var cats = [['__all__', '全部']].concat((S.noteCats || []).map(function (c) { return [c, c]; }));
    cats.push(['__none__', '未分類']);
    return '<div class="catbar">' + cats.map(function (c) {
      return '<button data-cat="' + esc(c[0]) + '" class="' + (noteCatFilter === c[0] ? 'on' : '') + '">' + esc(c[1]) + '</button>';
    }).join('') + '</div>';
  }
  function viewNotes() {
    var head = '<div class="appbar notehead"><h1>筆記</h1><button class="addbtn" data-act="add">＋</button></div>';
    var search = '<div class="nsearch"><span class="nsi">🔍</span>' +
      '<input id="noteSearch" placeholder="搜尋筆記關鍵字…" autocomplete="off" value="' + esc(noteQuery) + '">' +
      '<button class="nsx" id="noteSearchClear" title="清除">×</button></div>';
    return head + search + catBarHtml() + '<div class="nlist">' + notesItemsHtml() + '</div>';
  }
  function refreshNotesList() {
    var box = document.querySelector('.nlist');
    if (box) { box.innerHTML = notesItemsHtml(); bindNoteItems(); }
  }
  function bindNoteItems() {
    document.querySelectorAll('.nitem[data-id]').forEach(function (it) {
      it.onclick = function () { openEditor(it.dataset.id); };
      enableSwipeDelete(it);
    });
  }
  function fmtDate(d) {
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  // ---------- 畫面：設定 ----------
  function viewSettings() {
    var opts = ZODIACS.map(function (z) { return '<option value="' + z[0] + '"' + (z[0] === S.zodiac ? ' selected' : '') + '>' + z[1] + z[2] + '</option>'; }).join('');
    var sync;
    if (typeof firebase === 'undefined') {
      sync = '<div class="set-row"><span>雲端同步</span><span class="tiny">需連網</span></div>';
    } else if (fbUser) {
      sync = '<div class="set-row"><span>雲端同步<br><span class="tiny">' + esc(fbUser.email || '已登入') + '</span></span>' +
        '<button class="syncbtn out" id="fbSignOut">登出</button></div>' +
        (syncStateText() ? '<p class="tiny" style="text-align:center;margin:-2px 0 10px">' + syncStateText() + '</p>' : '');
    } else {
      sync = '<div class="set-row"><span>雲端同步<br><span class="tiny">登入後行程/任務/提醒/筆記會自動同步到其他裝置</span></span>' +
        '<button class="syncbtn in" id="fbSignIn">用 Google 登入</button></div>';
    }
    var qsOpts = ['ganhua', 'inspire', 'bible'].map(function (k) {
      return '<option value="' + k + '"' + (S.quoteSet === k ? ' selected' : '') + '>' + QUOTE_SET_LABELS[k] + '</option>';
    }).join('');
    qsOpts += (S.customQuotes || []).map(function (c) {
      var v = 'c:' + c.id;
      return '<option value="' + v + '"' + (S.quoteSet === v ? ' selected' : '') + '>' + esc(c.name) + '（' + c.lines.length + '句）</option>';
    }).join('');
    var isCustomQuote = S.quoteSet && S.quoteSet.indexOf('c:') === 0;
    var dtOpts = [['dog', '醜狗 🐶'], ['cat', '貓貓 🐱']].map(function (k) {
      return '<option value="' + k[0] + '"' + (S.dogTheme === k[0] ? ' selected' : '') + '>' + k[1] + '</option>';
    }).join('');
    dtOpts += (S.imgThemes || []).map(function (t) {
      var v = 'i:' + t.id;
      return '<option value="' + v + '"' + (S.dogTheme === v ? ' selected' : '') + '>' + esc(t.name) + '（' + t.count + '張）</option>';
    }).join('');
    var isCustomImg = S.dogTheme && S.dogTheme.indexOf('i:') === 0;
    var themeSel = '<div class="segtoggle"><button data-theme-set="light" class="' + (S.theme !== 'dark' ? 'on' : '') + '">☀️ 淺色</button>' +
      '<button data-theme-set="dark" class="' + (S.theme === 'dark' ? 'on' : '') + '">🌙 深色</button></div>';
    var isDark = S.theme === 'dark';
    var bgs = isDark ? ['#1b1822', '#14171f', '#1a1512', '#101418', '#1c1320', '#12181a', '#0f1217', '#201a24']
      : ['#fff6ef', '#ffffff', '#fff0f3', '#eef4ff', '#eefaf0', '#fffbe6', '#f3eefb', '#f4f1ec'];
    var curBg = isDark ? (S.darkBg || '#1b1822') : (S.noteBg || '#fff6ef');
    var bgSwatches = bgs.map(function (c) {
      return '<button class="bgsw' + (curBg === c ? ' on' : '') + '" data-bg="' + c + '" style="background:' + c + '"></button>';
    }).join('');
    return '<div class="appbar"><h1>設定</h1></div>' + sync +
      '<div class="set-row"><span>主題</span>' + themeSel + '</div>' +
      '<div class="set-row" style="flex-direction:column;align-items:flex-start;gap:10px"><span>App 背景色<span class="tiny">（目前：' + (isDark ? '深色' : '淺色') + '主題）</span></span><div class="bgrow">' + bgSwatches + '</div></div>' +
      '<div class="set-row" style="flex-direction:column;align-items:flex-start;gap:8px"><span>插圖主題</span>' +
      '<div class="inline-ctrl"><select id="setDogTheme">' + dtOpts + '</select>' +
      '<button class="minibtn" id="illustUpload">＋上傳插圖</button>' +
      (isCustomImg ? '<button class="minibtn del" id="illustDelete">刪除</button>' : '') + '</div>' +
      '<span class="tiny">可一次選多張圖（相簿或檔案），成為一個主題，每天隨機抽一張。圖片存在這台裝置</span></div>' +
      '<div class="set-row" style="flex-direction:column;align-items:flex-start;gap:8px"><span>每日語錄</span>' +
      '<div class="inline-ctrl"><select id="setQuoteSet">' + qsOpts + '</select>' +
      '<button class="minibtn" id="qsUpload">＋上傳 txt</button>' +
      (isCustomQuote ? '<button class="minibtn del" id="qsDelete">刪除</button>' : '') + '</div>' +
      '<span class="tiny">上傳 .txt（一行一句）即可新增一種語錄，每日隨機出現</span></div>' +
      '<div class="set-row"><span>我的星座</span><select id="setZodiac">' + opts + '</select></div>' +
      '<div class="set-row" style="flex-direction:column;align-items:flex-start;gap:4px"><div style="display:flex;justify-content:space-between;align-items:center;width:100%"><span>線上今日運勢</span><button class="sw' + (S.onlineHoro ? '' : ' off') + '" id="setOnlineHoro"></button></div>' +
      '<span class="tiny">開啟＝抓線上今日運勢（優先 click108 中文，取不到自動用英文／離線版）；關閉＝純離線版</span></div>' +
      '<div class="set-row"><span>顯示農民曆宜忌</span><button class="sw' + (S.showYiji ? '' : ' off') + '" id="setYiji"></button></div>' +
      '<div class="set-row"><span>每週起始日</span><select id="setWeek"><option value="0"' + (S.weekStart === 0 ? ' selected' : '') + '>星期日</option><option value="1"' + (S.weekStart === 1 ? ' selected' : '') + '>星期一</option></select></div>' +
      '<p class="tiny" style="text-align:center;margin-top:16px">幹話日曆 PWA · v0.3</p>';
  }

  // ---------- 繪製 ----------
  function applyTheme() {
    try {
      var root = document.documentElement;
      var dark = S.theme === 'dark';
      root.setAttribute('data-theme', dark ? 'dark' : 'light');
      root.style.setProperty('--cream', dark ? (S.darkBg || '#1b1822') : (S.noteBg || '#fff6ef'));
    } catch (e) {}
  }
  function render() {
    applyTheme();
    app.innerHTML = tab === 'cal' ? viewCalendar() : tab === 'note' ? viewNotes() : viewSettings();
    document.querySelectorAll('nav button').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === tab); });
    bind();
    app.scrollTop = 0;
  }

  function bind() {
    document.querySelectorAll('[data-view]').forEach(function (b) { b.onclick = function () { calView = b.dataset.view; render(); }; });
    var navBtns = {
      pm: function () { cursor = new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1); },
      nm: function () { cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1); },
      py: function () { cursor = new Date(cursor.getFullYear() - 1, 0, 1); },
      ny: function () { cursor = new Date(cursor.getFullYear() + 1, 0, 1); },
      pd: function () { changeDay(-1); },
      nd: function () { changeDay(1); }
    };
    document.querySelectorAll('[data-nav]').forEach(function (b) { b.onclick = function () { navBtns[b.dataset.nav](); render(); }; });
    document.querySelectorAll('.cell[data-day]').forEach(function (c) {
      c.onclick = function () { selected = new Date(cursor.getFullYear(), cursor.getMonth(), +c.dataset.day); funIndex = -1; calView = 'day'; render(); };
    });
    if (tab === 'cal' && calView === 'day') { var dv = document.getElementById('dayview'); if (dv) attachDaySwipe(dv); loadDayMascot(selected); if (S.onlineHoro) loadOnlineHoro(selected); }
    document.querySelectorAll('.ymini[data-month]').forEach(function (c) {
      c.onclick = function () { cursor = new Date(cursor.getFullYear(), +c.dataset.month, 1); calView = 'month'; render(); };
    });
    document.querySelectorAll('[data-act]').forEach(function (b) {
      b.onclick = function () {
        var a = b.dataset.act;
        if (a === 'more') { var qn = currentQuotes().length, n = funIndex; while (qn > 1 && n === funIndex) n = Math.floor(Math.random() * qn); funIndex = n; render(); }
        else if (a === 'share') shareQuote();
        else if (a === 'back') { calView = 'month'; render(); }
        else if (a === 'add') openEditor(null);
        else if (a === 'om-draw') {
          var tube = b.closest('.om-tube'); if (tube) tube.classList.add('shake');
          var recD = omikujiForDay(selected); recD.drawn = true;
          setTimeout(function () { saveOmikuji(selected, recD); render(); }, 650);
        }
        else if (a === 'om-redraw') {
          var seedR = (hash('om-r' + Date.now() + '-' + Math.random())) & 0x7fffffff;
          saveOmikuji(selected, { lvl: pickLevel(seedR), seed: seedR, drawn: true });
          render();
        }
      };
    });
    bindNoteItems();
    var nsearch = document.getElementById('noteSearch');
    if (nsearch) {
      nsearch.oninput = function () { noteQuery = nsearch.value; refreshNotesList(); };
    }
    var nsclear = document.getElementById('noteSearchClear');
    if (nsclear) nsclear.onclick = function () { noteQuery = ''; render(); };
    document.querySelectorAll('.catbar button[data-cat]').forEach(function (b) {
      b.onclick = function () { noteCatFilter = b.dataset.cat; render(); };
    });
    // 行程 / 任務
    document.querySelectorAll('[data-dt]').forEach(function (b) {
      b.onclick = function () {
        draftType = b.dataset.dt;
        document.querySelectorAll('[data-dt]').forEach(function (x) { x.classList.toggle('on', x.dataset.dt === draftType); });
      };
    });
    var evAdd = document.getElementById('evAdd');
    var evInput = document.getElementById('evInput');
    function addEvent() {
      var t = evInput.value.trim();
      if (!t) { evInput.focus(); return; }
      var k = keyOf(selected);
      (EVENTS[k] = EVENTS[k] || []).push({ id: 'e' + Date.now() + Math.random().toString(36).slice(2, 5), type: draftType, text: t, done: false, updated: Date.now() });
      saveEvents(); render();
    }
    if (evAdd) evAdd.onclick = addEvent;
    if (evInput) evInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') addEvent(); });
    document.querySelectorAll('[data-evdel]').forEach(function (b) {
      b.onclick = function () {
        var k = keyOf(selected);
        (EVENTS[k] || []).forEach(function (e) { if (e.id === b.dataset.evdel) { e.deleted = true; e.updated = Date.now(); } });
        saveEvents(); render();
      };
    });
    document.querySelectorAll('[data-evcheck]').forEach(function (b) {
      b.onclick = function () {
        var k = keyOf(selected);
        (EVENTS[k] || []).forEach(function (e) { if (e.id === b.dataset.evcheck) { e.done = !e.done; e.updated = Date.now(); } });
        saveEvents(); render();
      };
    });
    var sz = document.getElementById('setZodiac');
    if (sz) sz.onchange = function () { S.zodiac = sz.value; saveSettings(); };
    var sqs = document.getElementById('setQuoteSet');
    if (sqs) sqs.onchange = function () { S.quoteSet = sqs.value; funIndex = -1; saveSettings(); render(); };
    var qsU = document.getElementById('qsUpload');
    if (qsU) qsU.onclick = function () { document.getElementById('txtPick').click(); };
    var qsD = document.getElementById('qsDelete');
    if (qsD) qsD.onclick = function () {
      if (!confirm('刪除目前這組語錄？')) return;
      var id = S.quoteSet.slice(2);
      S.customQuotes = (S.customQuotes || []).filter(function (c) { return c.id !== id; });
      S.quoteSet = 'ganhua'; funIndex = -1; saveSettings(); render();
    };
    var sdt = document.getElementById('setDogTheme');
    if (sdt) sdt.onchange = function () { S.dogTheme = sdt.value; saveSettings(); };
    var ilU = document.getElementById('illustUpload');
    if (ilU) ilU.onclick = function () { document.getElementById('illustPick').click(); };
    var ilD = document.getElementById('illustDelete');
    if (ilD) ilD.onclick = function () {
      if (!confirm('刪除目前這個插圖主題？（圖片會從這台裝置移除）')) return;
      var id = S.dogTheme.slice(2), t = imgThemeOf(id);
      if (t) { for (var i = 0; i < t.count; i++) IDB.del(id + ':' + i); }
      S.imgThemes = (S.imgThemes || []).filter(function (x) { return x.id !== id; });
      S.dogTheme = 'dog'; saveSettings(); render();
    };
    document.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.onclick = function () { S.theme = b.dataset.themeSet; applyTheme(); saveSettings(); render(); };
    });
    var sw = document.getElementById('setWeek');
    if (sw) sw.onchange = function () { S.weekStart = +sw.value; saveSettings(); };
    document.querySelectorAll('.bgsw').forEach(function (b) {
      b.onclick = function () { if (S.theme === 'dark') S.darkBg = b.dataset.bg; else S.noteBg = b.dataset.bg; applyTheme(); saveSettings(); render(); };
    });
    var yj = document.getElementById('setYiji');
    if (yj) yj.onclick = function () { S.showYiji = !S.showYiji; saveSettings(); yj.classList.toggle('off', !S.showYiji); };
    var oh = document.getElementById('setOnlineHoro');
    if (oh) oh.onclick = function () { S.onlineHoro = !S.onlineHoro; saveSettings(); oh.classList.toggle('off', !S.onlineHoro); };
    var si = document.getElementById('fbSignIn');
    if (si) si.onclick = signIn;
    var so = document.getElementById('fbSignOut');
    if (so) so.onclick = signOutFb;
  }

  function shareQuote() {
    var text = '「' + currentQuotes()[funIndex] + '」— 幹話日曆';
    if (navigator.share) { navigator.share({ text: text }).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(text).then(function () { toast('已複製幹話'); }).catch(function () { toast('長按文字可複製'); }); }
    else toast('長按文字可複製');
  }

  // 左滑刪除
  function changeDay(delta) {
    selected = new Date(selected.getFullYear(), selected.getMonth(), selected.getDate() + delta);
    funIndex = -1;
  }
  // 日檢視左右滑切換：向右滑→後一天，向左滑→前一天
  function attachDaySwipe(el) {
    var sx = 0, sy = 0, tracking = false;
    el.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true; }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (!tracking) return; tracking = false;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { changeDay(dx > 0 ? 1 : -1); render(); }
    }, { passive: true });
  }

  function enableSwipeDelete(el) {
    var sx = 0, dx = 0, on = false;
    el.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; dx = 0; on = true; }, { passive: true });
    el.addEventListener('touchmove', function (e) { if (!on) return; dx = e.touches[0].clientX - sx; if (dx < 0) el.style.transform = 'translateX(' + Math.max(dx, -90) + 'px)'; }, { passive: true });
    el.addEventListener('touchend', function () {
      on = false;
      if (dx < -60) { if (confirm('刪除這則筆記？')) { deleteNote(el.dataset.id); return; } }
      el.style.transform = '';
    });
  }
  function deleteNote(id) { NOTES.forEach(function (n) { if (n.id === id) { n.deleted = true; n.updated = Date.now(); } }); saveNotes(); render(); }

  // ---------- 筆記編輯器 ----------
  var editor = document.getElementById('editor');
  var eTitle = document.getElementById('eTitle');
  var eBody = document.getElementById('eBody');
  var editingId = null;

  var noteCatSel = document.getElementById('noteCat');
  function catOptions(sel) {
    var opts = '<option value="">未分類</option>';
    (S.noteCats || []).forEach(function (c) { opts += '<option value="' + esc(c) + '"' + (c === sel ? ' selected' : '') + '>' + esc(c) + '</option>'; });
    opts += '<option value="__new__">＋ 新增分類…</option>';
    return opts;
  }
  function openEditor(id) {
    editingId = id;
    var n = id ? NOTES.filter(function (x) { return x.id === id; })[0] : null;
    eTitle.value = n ? n.title : '';
    eBody.innerHTML = n ? (n.body || '') : '';
    noteCatSel.innerHTML = catOptions(n ? (n.cat || '') : '');
    curSize = 3; hideColorPop();
    editor.classList.remove('hidden');
    updateToolbarState();
    setTimeout(function () { eTitle.focus(); }, 60);
  }
  function closeEditor() { editor.classList.add('hidden'); hideColorPop(); }

  noteCatSel.onchange = function () {
    if (noteCatSel.value === '__new__') {
      var name = (prompt('新增分類名稱') || '').trim();
      if (name) {
        if ((S.noteCats || []).indexOf(name) === -1) { S.noteCats = (S.noteCats || []).concat([name]); saveSettings(); }
        noteCatSel.innerHTML = catOptions(name);
      } else { noteCatSel.innerHTML = catOptions(''); }
    }
  };

  document.getElementById('eCancel').onclick = closeEditor;
  document.getElementById('eSave').onclick = function () {
    var title = eTitle.value.trim();
    var body = eBody.innerHTML.trim();
    var plain = (eBody.textContent || '').trim();
    var cat = noteCatSel.value === '__new__' ? '' : noteCatSel.value;
    if (!title && !plain) { // 空的不存
      if (editingId) deleteNote(editingId);
      closeEditor(); if (tab === 'note') render(); return;
    }
    if (editingId) {
      NOTES.forEach(function (x) { if (x.id === editingId) { x.title = title; x.body = body; x.cat = cat; x.updated = Date.now(); } });
    } else {
      NOTES.push({ id: 'n' + Date.now() + Math.random().toString(36).slice(2, 6), title: title, body: body, cat: cat, updated: Date.now() });
    }
    saveNotes(); closeEditor(); render();
  };

  // 格式工具列
  var savedRange = null, curSize = 3;
  function saveSel() { var s = window.getSelection(); if (s && s.rangeCount && eBody.contains(s.anchorNode)) savedRange = s.getRangeAt(0).cloneRange(); }
  function restoreSel() { if (savedRange) { try { var s = window.getSelection(); s.removeAllRanges(); s.addRange(savedRange); } catch (e) {} } }
  function exec(cmd, val) { try { document.execCommand('styleWithCSS', false, true); } catch (e) {} document.execCommand(cmd, false, val == null ? null : val); }
  function changeSize(dir) { curSize = Math.max(1, Math.min(7, curSize + dir)); document.execCommand('fontSize', false, curSize); }
  function toggleHeading() {
    var block = '';
    try { block = (document.queryCommandValue('formatBlock') || '').toLowerCase(); } catch (e) {}
    document.execCommand('formatBlock', false, (block === 'h2' || block === '<h2>') ? 'p' : 'h2');
  }
  document.querySelectorAll('.etool button').forEach(function (b) {
    b.onclick = function (ev) {
      ev.preventDefault();
      var fx = b.dataset.fx;
      if (fx === 'WORD') { exportWord(eTitle.value.trim(), eBody.innerHTML); return; }
      if (fx === 'IMG') { document.getElementById('imgPick').click(); return; }
      eBody.focus();
      if (fx === 'UNDO') document.execCommand('undo');
      else if (fx === 'REDO') document.execCommand('redo');
      else if (fx === 'B') document.execCommand('bold');
      else if (fx === 'I') document.execCommand('italic');
      else if (fx === 'U') document.execCommand('underline');
      else if (fx === 'S') document.execCommand('strikeThrough');
      else if (fx === 'H') toggleHeading();
      else if (fx === 'UL') document.execCommand('insertUnorderedList');
      else if (fx === 'OL') document.execCommand('insertOrderedList');
      else if (fx === 'HL') toggleHighlight();
      else if (fx === 'BIGGER') changeSize(1);
      else if (fx === 'SMALLER') changeSize(-1);
      else if (fx === 'COLOR') toggleColorPop();
      updateToolbarState();
    };
  });
  // 字體下拉
  var fontSel = document.getElementById('fontSel');
  fontSel.addEventListener('mousedown', function () { saveSel(); });
  fontSel.onchange = function () {
    var v = fontSel.value;
    eBody.focus(); restoreSel();
    if (v) exec('fontName', v);
    fontSel.selectedIndex = 0;
  };
  // 避免點工具列時失去選取（下拉選單除外）
  document.querySelector('.etool').addEventListener('mousedown', function (e) {
    if (e.target.tagName !== 'SELECT' && e.target.tagName !== 'OPTION') e.preventDefault();
  });

  // 顏色調色盤
  var COLORS = ['#1d1726', '#e5484d', '#f5a623', '#eac100', '#2eac6a', '#3a7bd5', '#8b5cf6', '#e5509e', '#8a6d3b', '#9aa0a6'];
  var colorPop = document.getElementById('colorPop');
  colorPop.innerHTML = COLORS.map(function (c) { return '<button data-col="' + c + '" style="background:' + c + '"></button>'; }).join('');
  function hideColorPop() { colorPop.classList.add('hidden'); }
  function toggleColorPop() { saveSel(); colorPop.classList.toggle('hidden'); }
  colorPop.addEventListener('mousedown', function (e) { e.preventDefault(); });
  colorPop.querySelectorAll('button').forEach(function (b) {
    b.onclick = function () { eBody.focus(); restoreSel(); exec('foreColor', b.dataset.col); hideColorPop(); };
  });

  // 工具列開關狀態
  function stateOn(cmd) { try { return document.queryCommandState(cmd); } catch (e) { return false; } }
  function updateToolbarState() {
    if (editor.classList.contains('hidden')) return;
    var map = { B: 'bold', I: 'italic', U: 'underline', S: 'strikeThrough', UL: 'insertUnorderedList', OL: 'insertOrderedList' };
    document.querySelectorAll('.etool button[data-fx]').forEach(function (b) {
      var cmd = map[b.dataset.fx];
      if (cmd) b.classList.toggle('on', stateOn(cmd));
    });
    var hBtn = document.querySelector('.etool button[data-fx="H"]');
    if (hBtn) { var blk = ''; try { blk = (document.queryCommandValue('formatBlock') || '').toLowerCase(); } catch (e) {} hBtn.classList.toggle('on', blk === 'h2' || blk === '<h2>'); }
  }
  document.addEventListener('selectionchange', function () { if (!editor.classList.contains('hidden')) updateToolbarState(); });
  // Tab 縮排/取消縮排清單
  eBody.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') { e.preventDefault(); document.execCommand(e.shiftKey ? 'outdent' : 'indent'); }
  });

  function exportWord(title, bodyHtml) {
    title = title || '筆記';
    var fname = title.replace(/[\\/:*?"<>|]/g, '_') + '.doc';
    var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" ' +
      'xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>' + esc(title) + '</title>' +
      '<style>body{font-family:"Microsoft JhengHei","PMingLiU",sans-serif;font-size:12pt;line-height:1.6}h1{font-size:20pt}h2{font-size:15pt}img{max-width:100%}</style>' +
      '</head><body><h1>' + esc(title) + '</h1>' + (bodyHtml || '') + '</body></html>';
    var blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    var file = null;
    try { file = new File([blob], fname, { type: 'application/msword' }); } catch (e) {}
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: title }).then(function () { toast('已匯出，可存到檔案'); }).catch(function () {});
      return;
    }
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = fname;
    document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); toast('已匯出 Word 檔'); }, 200);
  }

  function toggleHighlight() {
    try {
      if (document.queryCommandSupported && document.queryCommandSupported('hiliteColor')) {
        document.execCommand('hiliteColor', false, '#fff3a0');
      } else {
        document.execCommand('backColor', false, '#fff3a0');
      }
    } catch (e) { toast('此裝置不支援螢光筆'); }
  }

  document.getElementById('imgPick').onchange = function () {
    var f = this.files && this.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      eBody.focus();
      document.execCommand('insertHTML', false, '<img src="' + reader.result + '">');
    };
    reader.readAsDataURL(f);
    this.value = '';
  };

  document.getElementById('txtPick').onchange = function () {
    var f = this.files && this.files[0];
    this.value = '';
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      var lines = String(reader.result || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length; });
      if (!lines.length) { toast('這個檔案沒有可用的句子'); return; }
      var def = f.name.replace(/\.txt$/i, '');
      var name = (prompt('這組語錄的名稱', def) || '').trim() || def || '我的語錄';
      var id = 'q' + Date.now().toString(36);
      S.customQuotes = (S.customQuotes || []).concat([{ id: id, name: name, lines: lines }]);
      S.quoteSet = 'c:' + id; funIndex = -1;
      saveSettings(); render();
      toast('已新增語錄「' + name + '」（' + lines.length + ' 句）');
    };
    reader.readAsText(f, 'utf-8');
  };

  document.getElementById('illustPick').onchange = function () {
    var files = [].slice.call(this.files || []).filter(function (f) { return /^image\//.test(f.type); });
    this.value = '';
    if (!files.length) { toast('沒有選到圖片'); return; }
    var name = (prompt('這個插圖主題的名稱', '我的插圖') || '').trim() || '我的插圖';
    var id = 'i' + Date.now().toString(36);
    toast('正在存入 ' + files.length + ' 張圖…');
    var idx = 0;
    (function next() {
      if (idx >= files.length) {
        S.imgThemes = (S.imgThemes || []).concat([{ id: id, name: name, count: files.length }]);
        S.dogTheme = 'i:' + id; saveSettings(); render();
        toast('已新增插圖主題「' + name + '」（' + files.length + ' 張）');
        return;
      }
      IDB.put({ key: id + ':' + idx, themeId: id, idx: idx, blob: files[idx] })
        .then(function () { idx++; next(); })
        .catch(function () { idx++; next(); });
    })();
  };

  // ---------- 底部導覽 ----------
  document.querySelectorAll('nav button').forEach(function (b) {
    b.onclick = function () { tab = b.dataset.tab; if (tab === 'cal' && calView === 'day') { } render(); };
  });

  // ---------- Toast ----------
  var toastEl = document.getElementById('toast'), toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 1800); }

  // ---------- 雲端同步（Firebase）----------
  var firebaseConfig = {
    apiKey: "AIzaSyDeMwFp6ryLxo4xqXYUhFQFNd-tr8p9bcE",
    authDomain: "ganhua-calendar.firebaseapp.com",
    projectId: "ganhua-calendar",
    storageBucket: "ganhua-calendar.firebasestorage.app",
    messagingSenderId: "827716818563",
    appId: "1:827716818563:web:2c88eb46e54e5a855bedb6"
  };
  var fbdb = null, fbUser = null, fbDoc = null, fbUnsub = null;
  var applyingRemote = false, pushTimer = null, syncState = 'off';

  function pickSettings() { return { zodiac: S.zodiac, showYiji: S.showYiji, weekStart: S.weekStart, quoteSet: S.quoteSet, theme: S.theme, noteBg: S.noteBg, darkBg: S.darkBg, noteCats: S.noteCats, dogTheme: S.dogTheme, customQuotes: S.customQuotes, onlineHoro: S.onlineHoro }; }

  function mergeNotes(localArr, cloudArr) {
    var byId = {};
    (localArr || []).forEach(function (n) { byId[n.id] = n; });
    (cloudArr || []).forEach(function (n) {
      var ex = byId[n.id];
      if (!ex || (n.updated || 0) >= (ex.updated || 0)) byId[n.id] = n;
    });
    return Object.keys(byId).map(function (k) { return byId[k]; });
  }
  function mergeEvents(localObj, cloudObj) {
    var out = {}, keys = {};
    Object.keys(localObj || {}).forEach(function (k) { keys[k] = 1; });
    Object.keys(cloudObj || {}).forEach(function (k) { keys[k] = 1; });
    Object.keys(keys).forEach(function (k) {
      var byId = {};
      ((localObj || {})[k] || []).forEach(function (e) { byId[e.id] = e; });
      ((cloudObj || {})[k] || []).forEach(function (e) {
        var ex = byId[e.id];
        if (!ex || (e.updated || 0) >= (ex.updated || 0)) byId[e.id] = e;
      });
      var arr = Object.keys(byId).map(function (i) { return byId[i]; });
      if (arr.length) out[k] = arr;
    });
    return out;
  }
  function applyRemote(data) {
    applyingRemote = true;
    try {
      if (data) {
        NOTES = mergeNotes(NOTES, data.notes);
        EVENTS = mergeEvents(EVENTS, data.events);
        if (data.settings) S = Object.assign({}, S, data.settings);
        try { localStorage.setItem('gh_notes', JSON.stringify(NOTES)); } catch (e) {}
        try { localStorage.setItem('gh_events', JSON.stringify(EVENTS)); } catch (e) {}
        try { localStorage.setItem('gh_settings', JSON.stringify(S)); } catch (e) {}
      }
    } finally { applyingRemote = false; }
    render();
  }
  function onRemote(snap) {
    var data = snap.exists ? snap.data() : null;
    applyRemote(data);
    var cloudStr = JSON.stringify({ notes: (data && data.notes) || [], events: (data && data.events) || {}, settings: (data && data.settings) || {} });
    var localStr = JSON.stringify({ notes: NOTES, events: EVENTS, settings: pickSettings() });
    if (cloudStr !== localStr) pushNow(); // 本機有雲端沒有的資料 → 上傳合併結果
  }
  function pushNow() {
    if (!fbUser || !fbDoc) return;
    syncState = 'syncing'; updateSyncRow();
    fbDoc.set({ notes: NOTES, events: EVENTS, settings: pickSettings(), rev: Date.now() })
      .then(function () { syncState = 'synced'; updateSyncRow(); })
      .catch(function () { syncState = 'error'; updateSyncRow(); });
  }
  function schedulePush() {
    if (applyingRemote || !fbUser) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushNow, 800);
  }
  function updateSyncRow() { if (tab === 'set') render(); }
  function syncStateText() {
    return syncState === 'syncing' ? '同步中…' : syncState === 'synced' ? '✓ 已同步到雲端'
      : syncState === 'error' ? '⚠ 同步發生問題，請檢查網路' : '';
  }
  function signIn() {
    if (typeof firebase === 'undefined') { toast('請連網後再登入'); return; }
    var provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider).catch(function (err) {
      try { firebase.auth().signInWithRedirect(provider); }
      catch (e) { toast('登入失敗：' + ((err && err.code) || '')); }
    });
  }
  function signOutFb() { try { firebase.auth().signOut(); } catch (e) {} }
  function initFirebase() {
    if (typeof firebase === 'undefined') return;
    try { firebase.initializeApp(firebaseConfig); } catch (e) {}
    try { fbdb = firebase.firestore(); } catch (e) { return; }
    try { fbdb.enablePersistence().catch(function () {}); } catch (e) {}
    try { firebase.auth().getRedirectResult().catch(function () {}); } catch (e) {}
    firebase.auth().onAuthStateChanged(function (u) {
      fbUser = u;
      if (fbUnsub) { fbUnsub(); fbUnsub = null; }
      if (u) {
        fbDoc = fbdb.collection('users').doc(u.uid);
        fbUnsub = fbDoc.onSnapshot(onRemote, function () { syncState = 'error'; updateSyncRow(); });
        syncState = 'synced';
      } else { fbDoc = null; syncState = 'off'; }
      updateSyncRow();
    });
  }

  // ---------- 啟動 ----------
  if (typeof Solar === 'undefined') {
    app.innerHTML = '<div class="empty">農曆函式庫載入失敗，請連網後重開一次。</div>';
  } else {
    render();
    initFirebase();
  }
})();
