/* ============================================================
   英文期末考題庫（12/28）—— 照老師公布的五大題分
   sec 命名：s＝句子填空（課本原題）c＝句子填空（課文原句）p＝段落填空 m＝意思配對（一次配一組）
            v＝看定義選字 d＝看字選定義 r＝課文閱讀題 e＝影片題
   課本題答案照老師 answer key；「自編」是照課文出的練習。段落與原句由程式從課文挖空，不會抄錯字。
   要先載入 read-data.js、mid-bank.js（3A 課本題沿用）、final-data.js
   ============================================================ */
(function () {
  'use strict';
  const items = [], n = {}, V = window.__ENV_F, Z = window.__ENGZH, TXT = {};
  window.__ENGREAD_F.forEach(r => { TXT[r.unit] = {}; r.paras.forEach(p => { TXT[r.unit][p.p] = p; }); });
  const strip = s => s.replace(/^<i>.*?<\/i>\s*/, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
  const push = (sec, tag, title, q, b, ex, x) => { n[sec] = (n[sec] || 0) + 1; const it = Object.assign({ id: 'ef-' + sec + '-' + n[sec], kind: 'cf', sec, no: n[sec], calc: false, bdg: tag, title, q, b, ex: ex || '' }, x || {}); items.push(it); return it; };
  const Q = (sec, title, q, o, ex, tag) => push(sec, tag || '課本原題', title, q, [{ o, a: 0 }], ex);
  /* 字形變化 → 原形，解釋裡附中文 */
  const LEM = { determined: 'determine', contaminated: 'contaminate', confined: 'confine', infected: 'infect', modified: 'modify', traits: 'trait', suspended: 'suspend', fantasies: 'fantasy', funds: 'fund', gaps: 'gap', appliances: 'appliance', descendants: 'descendant', vanished: 'vanish' };
  const zh = w => { const k = LEM[w] || w; return Z[k] && V_ALL[k] ? w + '＝' + Z[k] : ''; };
  const V_ALL = {}; Object.keys(V).forEach(u => V[u].forEach(x => { V_ALL[x[0]] = x[1]; }));

  /* ═════ Part 1 句子填空 ═════ */
  /* 課文原句：'…[答案]…'，後面放三個錯的選項 */
  const C = (u, s, wrong) => { const m = s.match(/\[(.+?)\]/); push('c' + u, '課文原句', 'Unit ' + u, s.replace(m[0], '{0}'), [{ o: [m[1]].concat(wrong), a: 0 }], zh(m[1]), { src: s.replace(/[\[\]]/g, '') }); };

  C('3A', 'In the developing world, [contaminated] food and water kill over half a million children a year.', ['compulsory', 'optimistic', 'nationwide']);
  C('3A', 'Bacteria are an [integral] part of a healthy life.', ['optimistic', 'compulsory', 'infected']);
  C('3A', 'Most of these bacteria help with [digestion], making vitamins, shaping the immune system, and keeping us healthy.', ['infection', 'contamination', 'sanitation']);
  C('3A', 'A single bacterium, given the right conditions, divides rapidly enough to produce [billions] over the course of a day.', ['dozens', 'hundreds', 'thousands']);
  C('3A', 'Periodic E. coli [outbreaks] turned her attention to the public food safety threat that exists in restaurants and in the food production system.', ['imports', 'recalls', 'vitamins']);
  C('3A', 'PulseNet, a national computer network of health laboratories that matches types of bacteria using [DNA] analysis.', ['blood', 'water', 'soil']);
  C('3A', "Then it's the job of the investigators to [determine] what went wrong in the food's journey to the table.", ['confine', 'contaminate', 'infect']);
  C('3A', 'This helps them decide whether to [recall] a particular food or to change the process by which it\'s produced.', ['import', 'infect', 'digest']);
  C('3A', 'Using PulseNet, the CDC identified 79 patients in 13 states who were [infected] with the same type of salmonella bacteria.', ['confined', 'determined', 'processed']);
  C('3A', 'As a result, we are depending more and more on [imports].', ['outbreaks', 'vitamins', 'laboratories']);
  C('3A', 'Costa Rica has made sanitary production of fruits and vegetables a [nationwide] priority.', ['optimistic', 'contaminated', 'virulent']);
  C('3A', 'Fresh fruits and vegetables are packed carefully in sanitary conditions; frequent hand washing is [compulsory]; and proper toilets are provided for workers in the fields.', ['contaminated', 'optimistic', 'infected']);
  C('3A', 'Such changes have made Carmela Velazquez, a food scientist from the University of Costa Rica, [optimistic] about the future.', ['compulsory', 'contaminated', 'integral']);
  C('3A', 'These successes suggest that it is indeed [feasible] for companies and farms to produce safe and sanitary food, while still making a profit.', ['compulsory', 'virulent', 'contaminated']);

  C('3B', 'Genetic engineering (GE) of crops and animals through the manipulation of DNA is producing a [revolution] in food production.', ['deficiency', 'trait', 'resistance']);
  C('3B', 'The potential to improve the quality and [nutritional] value of the food we eat seems unlimited.', ['allergic', 'deficient', 'distant']);
  C('3B', 'Such potential benefits [notwithstanding], critics fear that genetically engineered products—so-called biotech foods—are being rushed to market before their effects are fully understood.', ['thereby', 'gradually', 'roughly']);
  C('3B', 'Humans have been altering the genetic [traits] of plants for thousands of years by keeping seeds from the best crops and planting them the following years', ['toxins', 'pesticides', 'deficiencies']);
  C('3B', '[Conventional] breeders always used plants or animals that were related, or genetically similar.', ['Allergic', 'Genetic', 'Nutritional']);
  C('3B', 'Rat genes have been inserted into lettuce plants to make a plant that produces [vitamin C].', ['vitamin A', 'fumonisins', 'beta-carotene']);
  C('3B', 'Moth genes have been inserted into apple trees to add disease [resistance].', ['deficiency', 'revolution', 'digestion']);
  C('3B', 'Lab tests have linked fumonisins with [cancer] in animals.', ['blindness', 'allergies', 'hunger']);
  C('3B', 'Studies show that most corn [modified] for insect resistance has lower levels of fumonisins than conventional corn damaged by insects.', ['diminished', 'infected', 'confined']);
  C('3B', 'The modified soybeans contained a protein that causes reactions in humans who are [allergic] to nuts.', ['alternative', 'conventional', 'optimistic']);
  C('3B', 'Most scientists agree that the main safety issues of GE crops involve not people but the [environment].', ['economy', 'industry', 'government']);
  C('3B', 'some genetically modified plants may actually be good for the land, by offering an environmentally friendly [alternative] to pesticides', ['deficiency', 'revolution', 'trait']);
  C('3B', 'According to the World Health Organization, an estimated 250 million children in the world suffer from vitamin A [deficiency].', ['revolution', 'resistance', 'digestion']);
  C('3B', "Golden rice alone won't greatly [diminish] vitamin A deficiency", ['modify', 'insert', 'exaggerate']);
  C('3B', 'Golden rice does not contain much beta-carotene, and whether it will improve vitamin A levels [remains to be seen].', ['has been proven', 'is out of the question', 'goes without saying']);

  C('4A', 'The thorny devil can also do this when standing on wet sand—a [vital] competitive advantage in the desert.', ['vertical', 'rigid', 'portable']);
  C('4A', 'to make a [device] to help people collect water in the desert.', ['phase', 'gap', 'riddle']);
  C('4A', 'He has even drawn [inspiration] from nature\'s past', ['reflection', 'enthusiasm', 'surveillance']);
  C('4A', 'As part of the next [phase] in his plan to create a water-collection device inspired by the lizard, Parker sent his observations to Michael Rubner and Robert Cohen', ['gap', 'fund', 'insight']);
  C('4A', 'This combination of biological [insight] and engineering pragmatism is vital to success in biomimetics.', ['phase', 'gap', 'device']);
  C('4A', 'Looking at pretty structures in nature is not [sufficient]', ['vertical', 'complicated', 'painless']);
  C('4A', 'By analyzing how [termites] keep their large mounds at the right temperature and humidity, architects in Zimbabwe have built more comfortable buildings.', ['geckos', 'mosquitoes', 'kingfishers']);
  C('4A', 'medical researchers have developed a [painless] needle that is similar in shape to the proboscis of a mosquito.', ['vertical', 'sticky', 'complicated']);
  C('4A', 'Fearing is confident that over time he will close the [gap] between nature and human engineering.', ['phase', 'device', 'fund']);
  C('4A', "Cutkosky studied the extremely small structures on the tiny lizard's feet that allow it to run up and down [vertical] walls.", ['vital', 'biological', 'complex']);
  C('4A', 'The U.S. military, which [funds] the project, hopes that one day Stickybot will be able to climb up a building and stay there for days', ['replicates', 'copies', 'blames']);
  C('4A', 'Perhaps only one product has become truly famous—[Velcro].', ['Stickybot', 'Kevlar', 'Nylon']);
  C('4A', "But the main reason biomimetics hasn't yet been a business success is that nature is incredibly complex. [Nonetheless], the gap with nature is gradually closing.", ['Thereby', 'For example', 'As a result']);
  C('4A', 'the gap with nature is [gradually] closing.', ['biologically', 'vertically', 'maternally']);
  C('4A', 'High-speed trains have long beak-shaped noses, modeled after the [kingfisher] bird.', ['gecko', 'butterfly', 'lotus']);

  C('4B', 'One of his inventions, a jacket that stays [suspended] in the air like a balloon after it is taken off, arose from such a daydream.', ['rigid', 'confined', 'scattered']);
  C('4B', 'Soza is one of many dreamers and pioneers who are turning textile [fantasies] into realities.', ['appliances', 'fractions', 'vibrations']);
  C('4B', "The first truly [synthetic] fiber didn't appear until 1935, when scientists at the DuPont Company invented nylon.", ['natural', 'invisible', 'portable']);
  C('4B', 'Polymers can be pulled into a thread, which makes them well suited for use in textile [manufacturing].', ['fantasy', 'vibration', 'orbit']);
  C('4B', '[Kevlar], a textile that is stronger than steel, is used in bulletproof vests and in ropes used by astronauts.', ['Nylon', 'Velcro', 'Cotton']);
  C('4B', 'Not all companies are [forthcoming] about their products for fear of having their ideas stolen.', ['portable', 'rigid', 'suspended']);
  C('4B', 'There is an oil-eating textile that [absorbs] five times its weight in oil, and is perfect for cleaning up oil spills.', ['foresees', 'produces', 'suspends']);
  C('4B', 'They have inserted a spider gene into goats, [thereby] causing the goats to produce a milk that contains a protein required for spider silk.', ['nonetheless', 'notwithstanding', 'however']);
  C('4B', "It's no longer [passive]. It's active.", ['rigid', 'synthetic', 'invisible']);
  C('4B', 'It has a built-in microphone that allows the wearer to operate kitchen [appliances] using voice commands.', ['fantasies', 'uniforms', 'fibers']);
  C('4B', 'the researchers at Natick are also working on [portable] buildings made of what are essentially large, high-strength textile balloons.', ['forthcoming', 'passive', 'soluble']);
  C('4B', 'This "airbeam" technology would allow a team to build a hangar in a [fraction] of the time it would take to build one out of metal.', ['fantasy', 'thread', 'phase']);
  C('4B', 'are so [rigid] that you can hang a heavy truck from one.', ['passive', 'forthcoming', 'soluble']);
  C('4B', 'Who can [foresee] what these textile innovators will dream up next?', ['suspend', 'absorb', 'adjust']);

  C('5A', 'It ends about 200,000 years later, with their seven billion [descendants] spread across the Earth.', ['ancestors', 'artifacts', 'mutations']);
  C('5A', 'For decades, the only proof was found in a small number of [scattered] bones and artifacts that our ancestors had left behind.', ['identical', 'immense', 'imperceptible']);
  C('5A', 'The human genetic code, or genome, is 99.9 percent [identical] throughout the world.', ['scattered', 'immense', 'different']);
  C('5A', 'The [bulk] of our DNA is the same.', ['rate', 'trace', 'route']);
  C('5A', 'On very rare occasions, a small change—called a [mutation]—can occur.', ['migration', 'genome', 'descendant']);
  C('5A', 'By comparing mutations in many different populations, scientists can [trace] their ancestral connections.', ['vanish', 'split', 'populate']);
  C('5A', 'Because mutations seem to occur at a steady [rate] over time, scientists concluded that modern humans must have lived in Africa at least twice as long as anywhere else.', ['bulk', 'route', 'trace']);
  C('5A', 'They now [calculate] that all living humans maternally descend from a single woman', ['vanish', 'migrate', 'scatter']);
  C('5A', 'a single woman who lived [roughly] 150,000 years ago in Africa', ['identically', 'maternally', 'temporarily']);
  C('5A', 'one small group of people, the ancestors of modern humans outside of Africa, left Africa for western [Asia].', ['Europe', 'Australia', 'America']);
  C('5A', 'The movement was probably [imperceptible]', ['identical', 'immense', 'scattered']);
  C('5A', 'Archeological evidence of this 13,000-kilometer migration from Africa to Australia has almost completely [vanished].', ['calculated', 'advanced', 'migrated']);
  C('5A', "Most scientists believe that today's Native Americans descend from ancient Asians who crossed from Siberia to [Alaska] in the last ice age.", ['Australia', 'Africa', 'Malaysia']);
  C('5A', 'Once across, they followed the [immense] herds of animals into the mainland.', ['identical', 'imperceptible', 'scattered']);

  /* 課本句子題 */
  const K3 = i => window.__ENG1.items.find(x => x.id === 'en-k3A-' + i);
  const re = (sec, a, b) => { for (let i = a; i <= b; i++) { const k = K3(i); push(sec, '課本原題', '3A · ' + k.title, k.q, k.b, k.ex); } };
  re('s3A', 33, 39);
  const T = 'Vocabulary B', D3 = '3B · ', A4 = '4A · ', B4 = '4B · ', A5 = '5A · ';
  Q('s3B', D3 + T, 'Nutritional food is food that is {0} for you.', ['good', 'bad']);
  Q('s3B', D3 + T, 'If you have an alternative, there is {0}.', ['a choice', 'no choice']);
  Q('s3B', D3 + T, 'A diet deficient in protein includes too {0} protein.', ['little', 'much'], 'deficient＝缺乏的（deficiency 的形容詞）');
  Q('s3B', D3 + T, 'A conventional way of doing something is {0} way.', ['the usual', 'a new']);
  Q('s3B', D3 + T, "An example of a plant's traits might be its {0}.", ['size', 'price']);
  Q('s3B', D3 + T, 'When something diminishes, it becomes {0} in size or importance.', ['smaller', 'bigger']);
  Q('s3B', D3 + 'diminish 的近義字', 'In the United States, crop yields are expected to {0} because of droughts.', ['decline', 'fade'], '產量、數字下降用 decline；fade 是顏色、感覺慢慢淡掉。');
  Q('s3B', D3 + 'diminish 的近義字', 'Increases in oil production in the United States will {0} the need to import oil.', ['lessen', 'drop'], 'lessen the need＝降低需求。');
  Q('s3B', D3 + 'diminish 的近義字', "Many countries think it's a good idea to {0} the amount of pesticides used in agriculture.", ['reduce', 'contract'], 'reduce the amount＝減少用量；contract 是體積收縮。');
  Q('s3B', D3 + 'diminish 的近義字', 'Some consumers were initially reluctant to buy GE foods—but this resistance has started to {0}.', ['fade', 'contract'], '抗拒的感覺「慢慢淡掉」＝fade。');
  Q('s4A', A4 + T, 'If an organization funds a project, they {0} it.', ['pay for', 'are inspired by']);
  Q('s4A', A4 + T, 'Biological processes are those that describe {0}.', ['living organisms', 'mechanical objects']);
  Q('s4A', A4 + T, 'A device is an object created {0}.', ['for a particular purpose', 'by natural processes']);
  Q('s4A', A4 + T, 'A phase of an engineering project refers to {0}.', ['a particular stage', 'its overall cost']);
  Q('s4A', A4 + T, 'Something that is vital is {0}.', ['necessary', 'disproved by others']);
  const vb = ['importance', 'absolutely', 'role', 'link'], pick = (arr, w) => [w].concat(arr.filter(x => x !== w));
  Q('s4A', A4 + 'vital 搭配詞', 'The tourism industry is of vital {0} to the national economy.', pick(vb, 'importance'), 'be of vital importance to＝對…極為重要');
  Q('s4A', A4 + 'vital 搭配詞', 'Biomimetic research is {0} vital if we wish to develop more sustainable solutions to human challenges in design and engineering.', pick(vb, 'absolutely'), 'absolutely vital＝絕對重要');
  Q('s4A', A4 + 'vital 搭配詞', 'Mick Pearce has played a vital {0} in designing eco-friendly buildings in Africa.', pick(vb, 'role'), 'play a vital role in＝扮演關鍵角色');
  const tx = ['Textiles', 'fiber', 'Synthetic'];
  Q('s4B', B4 + 'Before You Read', '{0} are types of woven cloth.', pick(tx, 'Textiles'));
  Q('s4B', B4 + 'Before You Read', 'A {0} is a thin thread of a natural or artificial substance.', pick(tx, 'fiber'));
  Q('s4B', B4 + 'Before You Read', '{0} products are made from chemicals or artificial substances.', pick(tx, 'Synthetic'));
  const fo = ['cast', 'front', 'ground', 'sight'];
  Q('s4B', B4 + 'fore- 字首', 'Sales of smart clothing are fore{0} to rise in the future.', pick(fo, 'cast'), 'forecast＝預測');
  Q('s4B', B4 + 'fore- 字首', 'Steve Jobs had the fore{0} to reimagine the cell phone.', pick(fo, 'sight'), 'foresight＝遠見');
  Q('s4B', B4 + 'fore- 字首', 'Companies like Philips Electronics are at the fore{0} of wearable technologies.', pick(fo, 'front'), 'at the forefront of＝在…的最前線');
  const ct = ['Africa', 'South America', 'Asia', 'Europe'];
  Q('s5A', A5 + 'Before You Read', 'The first modern humans originally came from {0}.', pick(ct, 'Africa'));
  Q('s5A', A5 + 'Before You Read', 'The continent most recently populated by modern humans is {0}.', pick(ct, 'South America'), '地圖：15,000–12,000 年前，最晚。');
  Q('s5A', A5 + 'Before You Read', 'Modern humans crossed over to North America from {0}.', pick(ct, 'Asia'), '西伯利亞 → 阿拉斯加。');
  Q('s5A', A5 + 'Before You Read', '{0} was populated by modern humans 40,000–30,000 years ago.', pick(ct, 'Europe'));
  const rt = ['unemployment', 'success', 'steady', 'alarming'];
  Q('s5A', A5 + 'rate 搭配詞', 'When new jobs are created, the {0} rate is lowered.', pick(rt, 'unemployment'), 'unemployment rate＝失業率');
  Q('s5A', A5 + 'rate 搭配詞', "DNA-testing websites claim to have a good {0} rate for decoding people's genetic ancestry.", pick(rt, 'success'), 'success rate＝成功率');
  Q('s5A', A5 + 'rate 搭配詞', 'The economy is continuing to grow at a slow but {0} rate.', pick(rt, 'steady'), 'at a steady rate＝以穩定的速度');
  Q('s5A', A5 + 'rate 搭配詞', 'Arctic sea ice is melting at a(n) {0} rate, which is bad news for global sea levels.', pick(rt, 'alarming'), 'at an alarming rate＝以驚人（令人擔心）的速度');

  /* ═════ Part 2 段落填空：一段多格，共用一個字框 ═════ */
  const boxed = (sec, tag, title, text, extra, ex) => {
    const ans = []; const q = text.replace(/\[(.+?)\]/g, (m, w) => { ans.push(w); return '<span class="pf-n">' + ans.length + '</span>{' + (ans.length - 1) + '}'; });
    const box = Array.from(new Set(ans.concat(extra))).sort((a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : 1);
    push(sec, tag, title, '<div class="wbox">' + box.map(w => '<b>' + w + '</b>').join('') + '</div><div class="pf-t">' + q + '</div>', ans.map(w => ({ o: box, a: box.indexOf(w) })), (ans.map(zh).filter(Boolean).join('、') || '') + (ex ? '<br>' + ex : ''), { keep: true, words: ans });
  };
  boxed('p3A', '課本短文挖空', '3A · Vocabulary A 的短文（課本原本是配定義）', 'In 2008, [contaminated] food caused a scare in the United States. Nine people died and 700 people [nationwide] suffered [infection] from salmonella poisoning. Authorities [determined] that the cause of the salmonella outbreak was peanut products. Peanuts are used in a wide variety of products and are an [integral] part of health bars, cookies, ice cream varieties, and even dog biscuits. Although officials couldn\'t order a [compulsory] recall, stores voluntarily removed peanut products from their shelves.', ['feasible', 'optimistic'], 'infection＝感染（名詞）。2008 年花生製品的沙門氏菌事件；官方不能強制回收，店家自願下架。');
  boxed('p3B', '課本原題', '3B · Vocabulary A', 'According to a recent study, Chinese farmers growing rice that has been genetically [modified] successfully reduced pesticide use by 80 percent. The GE rice seed also boosted crop production by almost 10 percent. Some think this could signal a(n) [revolution] in food and agriculture. However, critics worry that some people may suffer unexpected [allergic] reactions to GE foods. Such fears and concerns [notwithstanding], proven examples of problems with GE foods have been quite rare.', ['conventional', 'diminish'], '最後一格前面是名詞、後面是逗號 → 只有 notwithstanding 可以放在名詞後面。');
  boxed('p3B', '課本原題', '3B · Reading Skill：正反意見表', 'FOR: People have been changing plants genetically for [thousands] of years with no problems. Studies indicate GE foods do not pose a [higher risk] to human health than non-GE foods. GE crops can produce their own [natural] pesticides, so farmers can apply fewer [chemical] pesticides. AGAINST: Something could go wrong when genes are moved across different species, with the possibility of [unexpected health effects]. GE crops are sometimes released into the environment before they have been [adequately tested].', [], '');
  boxed('p4A', '課本原題', '4A · Vocabulary A', 'One of the earliest examples of biomimicry is the Eastgate Centre in Harare, Zimbabwe. This large office building doesn\'t use conventional heating or air conditioning, but is [nonetheless] regulated such that it is never too hot or too cold. Pearce noticed that African termites keep their mounds cool inside by using a clever system of air vents that open and close, regulating temperature. This [insight] inspired him to design the Eastgate Centre to work in a similar way. A series of [gaps], vents, and [vertical] chimneys move air through the building—using less than 10 percent of the energy of a conventional building its size. As the temperature [gradually] rises and falls outside, it stays comfortable inside.', ['biologically', 'funds', 'phase', 'vital'], '');
  boxed('p4A', '課本短文挖空', '4A · Before You Read 的短文', 'Biomimetic engineers have a [specific purpose] in mind: to create designs that [have the potential] to change our everyday lives. These engineers [draw inspiration] from designs found in nature, many of which are [incredibly complex]. They then apply the design principles in order to improve existing technologies or to create entirely new ones.', [], '');
  boxed('p4B', '課本原題', '4B · Vocabulary A', 'The artist Christo uses colorful man-made materials to temporarily change how an outdoor place looks, [thereby] allowing people to see the place in a new way. In The Gates, large sheets of orange fabric were [suspended] over 7,500 vinyl frames and placed around Central Park in New York. In The Mastaba, Christo used over 7,000 oil barrels painted pink and blue to construct a large, [rigid] sculpture that floated on a lake in London. It takes an incredible amount of time to construct these kinds of projects. Once Christo settles on an artistic idea, it takes time, work, and money to turn his [fantasy] into reality.', [], '');
  boxed('p5A', '課本原題', '5A · Vocabulary A', 'Before modern humans, or Homo sapiens, migrated out of Africa, Neanderthals had occupied parts of Europe and Asia for [roughly] 200,000 years. Scientists [calculate] that there were no more than 15,000 of them at their population\'s peak. They were, however, [scattered] over a(n) [immense] area throughout Europe, the Middle East, and Asia. They were shorter than modern humans, but stronger. Their tools were rough and simple. Additionally, their food was not as varied; the [bulk] of their diet was meat. At some point, the Neanderthals [vanished] from Earth. The reason remains a mystery. Modern Homo sapiens may have killed them off, or they may have died from disease or climate change.', ['descendant', 'identical', 'rate', 'trace'], '');
  /* 影片短文（課本 p77、p59） */
  /* 自編：直接從課文挖空 */
  const PT = (u, ps, words, extra) => {
    let t = ps.map(p => strip(TXT[u][p].en)).join(' ');
    let from = 0;
    words.forEach(w => { const re = new RegExp('(^|[^A-Za-z\\[])(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![A-Za-z\\]])'), m = t.slice(from).match(re); if (!m) throw new Error('課文找不到（照順序）：' + u + ps + ' ' + w); const i = from + m.index + m[1].length; t = t.slice(0, i) + '[' + w + ']' + t.slice(i + w.length); from = i + w.length + 2; });
    boxed('p' + u, '自編 · 課文段落', u + ' · ' + ps.join('＋') + ' 段', t, extra, ps.map(p => TXT[u][p].zh).join(' '));
  };
  PT('3A', ['B'], ['integral', 'intestines', 'digestion', 'raw', 'illnesses', 'dangerous'], ['compulsory', 'recall']);
  PT('3A', ['G'], ['salmonella', 'infected', 'hospitalized', 'mangoes', 'investigation', 'contaminated', 'widespread'], ['feasible', 'digestion']);
  PT('3A', ['I'], ['stories', 'contamination', 'nationwide', 'sanitary', 'compulsory', 'optimistic', 'models'], ['virulent', 'integral']);
  PT('3B', ['A'], ['revolution', 'nutritional', 'notwithstanding', 'critics', 'market', 'effects'], ['trait', 'deficiency']);
  PT('3B', ['E'], ['modified', 'protein', 'allergic', 'damage', 'species', 'nervous', 'health'], ['conventional', 'deficiency']);
  PT('3B', ['I', 'J'], ['deficiency', 'blind', 'sight', 'solution', 'exaggerated', 'diminish', 'malnourished'], ['allergic', 'revolution']);
  PT('4A', ['A'], ['survive', 'secret', 'drenched', 'vital', 'riddle', 'biological', 'device'], ['gap', 'insight']);
  PT('4A', ['E'], ['movement', 'fins', 'fish', 'termites', 'comfortable', 'painless'], ['gecko', 'vertical']);
  PT('4A', ['H', 'I'], ['promise', 'Velcro', 'fur', 'profitable', 'complex', 'Nonetheless', 'gradually'], ['Stickybot', 'vertical']);
  PT('4B', ['A'], ['daydream', 'suspended', 'balloon', 'subway', 'pioneers', 'fantasies'], ['rigid', 'appliances']);
  PT('4B', ['B'], ['fibers', 'cotton', 'synthetic', 'nylon', 'polymers', 'thread', 'manufacturing'], ['forthcoming', 'orbit']);
  PT('4B', ['J'], ['portable', 'balloons', 'fraction', 'rigid', 'conventional', 'six'], ['foresee', 'passive']);
  PT('5A', ['B'], ['survival', 'routes', 'proof', 'scattered', 'artifacts', 'technologies', 'living'], ['identical', 'herds']);
  PT('5A', ['C'], ['blood', 'identical', 'bulk', 'differences', 'mutation', 'ancestor', 'trace'], ['scattered', 'vanished']);
  PT('5A', ['H'], ['evidence', 'vanished', 'traces', 'indigenous', 'buried', 'theories'], ['immense', 'rate']);

  /* ═════ Part 3 意思配對：一次一組（右邊選字）＋一題一題 ═════ */
  const match = (sec, tag, title, list, k) => {
    /* 定義順序固定打散（每次一樣，紀錄才對得上） */
    const box = list.map(x => x[0]).slice().sort((a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : 1);
    const L = list.length, step = [7, 3, 11, 13].find(s => L % s && [2, 3, 5, 7].every(p => !(s % p === 0 && L % p === 0)));
    const ord = list.map((_, i) => list[(i * step + (k || 2)) % L]);
    push(sec, tag, title, '<div class="wbox">' + box.map(w => '<b>' + w + '</b>').join('') + '</div><div class="mt">' + ord.map((x, i) => '<div class="mt-r"><span class="mt-n">' + (i + 1) + '</span><span class="mt-d">' + x[1] + '</span><span class="mt-s">{' + i + '}</span></div>').join('') + '</div>',
      ord.map(x => ({ o: box, a: box.indexOf(x[0]) })), ord.map(x => x[0] + '＝' + Z[x[0]]).join('、'), { keep: true });
  };
  const MAIN = ['3A', '3B', '4A', '4B', '5A'];
  MAIN.forEach(u => match('m1', '老師單字表', 'Unit ' + u + '：10 個字配 10 個意思', V[u], 2));
  match('m2', '課本／影片', 'Unit 3 補充＋影片字', V.x3, 1);
  match('m2', '課本／影片', 'Unit 4 補充＋影片字', V.x4, 1);
  match('m2', '老師補充字', 'Unit 5 老師補充字', V.x5, 1);
  /* 混合：每組從五篇各拿 2 個 */
  for (let g = 0; g < 5; g++) match('m3', '自編混合', '混合第 ' + (g + 1) + ' 組（五篇各 2 個字）', [].concat.apply([], MAIN.map((u, j) => [V[u][(g * 2 + j) % 10], V[u][(g * 2 + j + 1) % 10]])), 3);
  const pick3 = (arr, k) => { const r = []; for (let i = 1; r.length < 3 && i < arr.length + 3; i++) { const x = arr[(k + i * 3) % arr.length]; if (x !== arr[k] && r.indexOf(x) < 0) r.push(x); } return r; };
  Object.keys(V).forEach(u => {
    const L = V[u], ws = L.map(x => x[0]), ds = L.map(x => x[1]);
    L.forEach(([w, d], k) => push('v' + u, '看定義選字', '', '"' + d + '" = {0}', [{ o: [w].concat(pick3(ws, k)), a: 0 }], w + '＝' + Z[w] + '　💡 ' + window.__ENGMEM[w]));
    L.forEach(([w, d], k) => push('d' + u, '看字選意思', '', '<b>' + w + '</b> = {0}', [{ o: [d].concat(pick3(ds, k)), a: 0 }], w + '＝' + Z[w] + '　💡 ' + window.__ENGMEM[w]));
  });
  /* 課本換句話說的定義 */
  Q('m4', '5A · Vocabulary B', '"similar in every detail; exactly alike" = {0}', ['identical', 'scattered', 'immense', 'rate'], '老師單字表寫 exactly the same，意思一樣。');
  Q('m4', '5A · Vocabulary B', '"the speed at which something happens, or the number of times it happens in a particular period" = {0}', ['rate', 'bulk', 'trace', 'calculate']);
  Q('m4', '5A · Vocabulary B', '"a person related to someone from an earlier generation" = {0}', ['descendant', 'identical', 'vanished', 'bulk'], '注意：這句是「某個前輩的親人」→ 後代。看到 earlier 不要選成祖先 ancestor。');
  Q('m4', '4B · Vocabulary B', '"able to be easily carried or moved" = {0}', ['portable', 'forthcoming', 'fraction', 'appliance']);
  re('m4', 32, 32);

  /* ═════ Part 4 相關閱讀 ═════ */
  re('r3A', 5, 26);
  const RC = 'Comprehension ', RS = 'Reading Skill ';
  Q('r3B', RC + 'A1 · Purpose', "What is the author's purpose in writing the passage? {0}", ['to show both sides of the biotech foods issue', 'to make biotech foods seem as attractive as possible', 'to convince the reader that biotech foods are dangerous', 'to explain why biotech foods will probably not be successful'], '全文一問一答，正反兩面都講。');
  Q('r3B', RC + 'A2 · Detail', 'Which of the following is NOT practiced by conventional breeders? {0}', ['transferring just a few genes at a time from one organism to another', 'using related organisms to breed', 'altering the genetic traits of organisms', 'creating organisms with desired traits'], 'C 段：一次只轉幾個基因的是「現在的」基因工程師。');
  Q('r3B', RC + 'A3 · Inference', 'What is the danger of fumonisins? {0}', ['They might cause cancer in humans.', 'They could reduce insect resistance in modified corn.', 'They might cause insects to damage corn plants.', 'They could kill insects.'], 'D 段：實驗發現和動物的癌症有關。');
  Q('r3B', RC + 'A4 · Detail', 'Which of these concerns about GE crops is NOT mentioned? {0}', ['GE species will pollute water and harm animals.', 'Some GE crops are being developed too quickly.', 'Something could go wrong when moving genes across dramatically different species.', "GE crops are being released before they've been adequately tested."], 'G 段：會汙染水、傷害動物的是「農藥」。');
  Q('r3B', RC + 'A5 · Main idea', 'What is the main idea of the final paragraph? {0}', ['With care, the potential of biotech foods could possibly be realized.', 'The risks of biotech foods seem to outweigh any possible benefits.', 'The world has already seen great advances due to biotech foods.', 'Biotech food development has been slowed by the many risks involved.']);
  const ef = ['It has lower levels of a particular group of toxins.', 'Since it contains nut proteins, people could have allergic reactions.', 'It requires fewer chemical pesticides, so it is better for the environment.', 'It is more nutritious because it contains higher amounts of vitamin C.'];
  Q('r3B', RC + 'B1 · Matching', 'Effect of genetic alteration on corn: {0}', pick(ef, ef[0]), 'D 段');
  Q('r3B', RC + 'B2 · Matching', 'Effect of genetic alteration on soybean: {0}', pick(ef, ef[1]), 'E 段');
  Q('r3B', RC + 'B3 · Matching', 'Effect of genetic alteration on cotton: {0}', pick(ef, ef[2]), 'G 段');
  Q('r3B', '加練 · Golden rice', 'Why is golden rice called "golden"? {0}', ['because of its yellow color', 'because it is very expensive', 'because it won a prize', 'because it grows in the sun'], 'I 段：named for its yellow color。', '自編');
  Q('r3B', '加練 · Golden rice', 'Why does Marion Nestle doubt golden rice? {0}', ["Beta-carotene isn't converted to vitamin A when people are malnourished.", 'Golden rice causes cancer in animals.', 'Golden rice needs too many pesticides.', 'People are allergic to golden rice.'], 'J 段', '自編');

  Q('r4A', 'Before You Read B1', 'Who is Andrew Parker? {0}', ['a biologist who studied the thorny devil', 'an engineer who invented Velcro', 'a professor who built a robot fly', 'an architect from Zimbabwe']);
  Q('r4A', 'Before You Read B2', 'What special ability does the thorny devil have? {0}', ['It can drink water through its foot.', 'It can climb smooth vertical walls.', 'It can change its color.', 'It can live without water.']);
  Q('r4A', 'Before You Read B3', 'What does Parker want to do with the knowledge he has obtained? {0}', ['make a device to help people collect water in the desert', 'write a book about lizards', 'design a faster swimsuit', 'build a more comfortable house']);
  Q('r4A', RC + 'A1 · Detail', 'Why did Andrew Parker go to the Australian desert? {0}', ['to learn how the thorny devil collects water', 'to capture and bring back a thorny devil', 'to study the diet of the thorny devil', "to prove that thorny devils don't need water"]);
  Q('r4A', RC + 'A2 · Detail', 'What has the study of termite mounds inspired? {0}', ['more comfortable buildings', 'a more efficient car design', 'improved wind turbines', 'a painless needle'], 'E 段：辛巴威的建築。');
  Q('r4A', RC + 'A3 · Reference', 'What does "things" in "Some things are just too mysterious and complicated …" (paragraph F) refer to? {0}', ['abilities', 'robot flies', 'copies', 'rescue operations'], '指真的蒼蠅的能力。');
  Q('r4A', RC + 'A4 · Detail', 'According to the passage, what is a limitation of Stickybot? {0}', ["It can't climb up rough, uneven surfaces.", 'It can move forward but not backward.', 'It is too heavy to stay on a wall for long.', "The military won't let others use the technology."], 'G 段：目前只能爬 extremely smooth surfaces。');
  Q('r4A', RC + 'A5 · Detail', 'Which of these statements about biomimetics is NOT true? {0}', ['Stickybot is perhaps the most famous biomimetic creation so far.', 'Parker hopes to create a water-collection device inspired by the thorny devil.', 'Studying humpback whale fins may be useful for improving wind turbines.', 'The body of a certain fish has inspired a car design.'], '最有名的是 Velcro（H 段）。');
  const at = ['kingfisher beaks', 'butterfly body coverings', 'spider webs', 'sharkskin'];
  Q('r4A', RC + 'B1 · Matching', 'make rail travel quieter and faster ← {0}', pick(at, at[0]));
  Q('r4A', RC + 'B2 · Matching', 'develop brighter cell phone screens ← {0}', pick(at, at[1]));
  Q('r4A', RC + 'B3 · Matching', 'create a type of glass that is more bird-friendly ← {0}', pick(at, at[2]));
  Q('r4A', RC + 'B4 · Matching', 'design new swimwear that can make swimmers move faster ← {0}', pick(at, at[3]));
  const ty = ['a prediction', 'a contrast', 'a reason'];
  Q('r4A', RS + 'A1', '"Cutkosky believes there will be a range of nonmilitary uses as well." contains {0}', pick(ty, ty[0]), '看到 will ＝ 預測。');
  Q('r4A', RS + 'A2', '"For now, Stickybot can only climb extremely smooth surfaces—unlike a real gecko, which can run up just about any surface very quickly." contains {0}', pick(ty, ty[1]), 'unlike ＝ 對比。');
  Q('r4A', RS + 'A3', '"The main reason biomimetics hasn\'t yet been a business success is that nature is incredibly complex." contains {0}', pick(ty, ty[2]));
  const pg = (w, a) => [w].concat(a);
  Q('r4A', RS + 'B1', 'a definition of biomimetics → paragraph {0}', pg('B', ['A', 'E', 'I']));
  Q('r4A', RS + 'B2', 'a prediction about the future of robot flies → paragraph {0}', pg('F', ['C', 'G', 'H']));
  Q('r4A', RS + 'B3', 'the reason the U.S. military is financing a biomimetic project → paragraph {0}', pg('G', ['D', 'F', 'H']));
  Q('r4A', RS + 'B4', 'an example of a biomimetic product that has become truly famous → paragraph {0}', pg('H', ['B', 'E', 'G']));

  Q('r4B', RC + 'A1 · Purpose', 'What is the main purpose of the passage? {0}', ['to introduce the reader to developments in high-tech textiles', 'to provide a historical overview of innovative fashion styles', 'to convince the reader to buy the latest synthetic fashions', 'to explain how modern fashions are often inspired by nature']);
  Q('r4B', RC + 'A2 · Inference', "Why does Hugues Vinchon mention a motorboat you can't hear? {0}", ['to evoke admiration for a fabric that can absorb vibrations', 'to explain one of the properties of an oil-absorbing fabric', 'to give an example of how quietly his textile factory runs', 'to show that he is not afraid of having his ideas stolen'], 'D 段：Another absorbs vibrations。');
  Q('r4B', RC + 'A3 · Inference', 'Which person would be most likely to design a coat made of paper with six sleeves that three people can wear together? {0}', ['Alex Soza', 'Hugues Vinchon', 'Jeff Turner', 'Ian Scott'], '他靠白日夢設計，最天馬行空。');
  Q('r4B', RC + 'A4 · Paraphrase', 'What does Clive van Heerden mean, when talking about the jacket, that "it\'s not going to happen overnight"? {0}', ["It's going to take a long time to happen.", "It's not going to happen until tomorrow.", "It's going to take a short time to happen.", "It's probably never going to happen."]);
  Q('r4B', RC + 'A5 · Cohesion', '"Thanks to them, the world of high-tech textiles is an exciting place to be these days." would best be placed at the end of {0}', ['paragraph A', 'paragraph B', 'paragraph I', 'paragraph K'], 'them＝A 段最後的 dreamers and pioneers。');
  Q('r4B', RC + 'B1', 'a reason why there are no spider farms → paragraph {0}', pg('E', ['A', 'C', 'J']), '蜘蛛會互吃。');
  Q('r4B', RC + 'B2', 'three examples of fibers from natural sources → paragraph {0}', pg('B', ['C', 'D', 'H']), 'wool、cotton、silk。');
  Q('r4B', RC + 'B3', 'a quote from someone who discusses science fiction → paragraph {0}', pg('K', ['F', 'G', 'I']));
  Q('r4B', RC + 'B4', 'the purpose of everyday clothing in the past → paragraph {0}', pg('F', ['B', 'H', 'K']));
  Q('r4B', RC + 'B5', 'an explanation of how a fashion designer gets his ideas → paragraph {0}', pg('A', ['D', 'E', 'G']));
  const lc = ['antonyms', 'subordination', 'reference', 'repetition'];
  Q('r4B', RS + 'A1', 'natural … synthetic (paragraph B): {0}', pick(lc, 'antonyms'), '反義字');
  Q('r4B', RS + 'A2', 'Nylon … polymers (paragraph B): {0}', pick(lc, 'subordination'), '從屬：尼龍是聚合物的一種。');
  Q('r4B', RS + 'A3', 'Polymers … them (paragraph B): {0}', pick(lc, 'reference'), '指代：用代名詞指回去。');
  Q('r4B', RS + 'A4', 'warm … cool (paragraph C): {0}', pick(lc, 'antonyms'), '反義字');
  Q('r4B', RS + 'A5', 'clothing … clothes (paragraph F): {0}', pick(lc, 'repetition'), '重複：同一個字的不同形式。');
  const lx = ['active', 'smart', 'smart apron', 'invisible', 'innovators'];
  [['an antonym of "passive" in paragraph F', 0], ['a synonym of "intelligent" in paragraph G', 1], ['the word(s) referred to by "It" in paragraph G ("It has a built-in microphone…")', 2], ['a synonym of "impossible to see" in paragraph I', 3], ['a different form of the word "innovations" in paragraph K', 4]].forEach((x, i) => Q('r4B', RS + 'B' + (i + 1), x[0] + ' → {0}', pick(lx, lx[x[1]])));

  Q('r5A', 'Before You Read B', 'What kinds of evidence are scientists looking for to understand the migrations of our human ancestors? {0}', ['genetic mutations, archeological evidence, and genetic traces in the DNA of indigenous people', 'old maps, written records, and family photos', 'only bones and artifacts', 'languages and songs of indigenous people']);
  Q('r5A', RC + 'A1 · Gist', 'What could be another title for this reading? {0}', ['What DNA Teaches Us about Our Past', 'Finding Y-Chromosome Adam', 'Who Were the First Humans?', 'The Discovery of DNA in Africa']);
  Q('r5A', RC + 'A2 · Paraphrase', 'Which is closest in meaning to "Every drop of human blood contains a history book written in the language of our genes" (paragraph C)? {0}', ["A drop of blood contains information that can reveal a person's ancestral history.", 'The organization of information in a history book is similar to the structure of DNA.', 'Every drop of blood contains enough DNA information to fill many history books.', 'Although people speak different languages, all human blood is similar.']);
  Q('r5A', RC + 'A3 · Detail', 'What is true about the first group of humans that moved from Africa into Asia? {0}', ['They divided into two groups.', 'Most of the migrants turned back into Africa.', 'Most of the migrants moved quickly into Europe.', 'They all stayed in the Middle East for thousands of years.'], 'G 段：the population split。');
  Q('r5A', RC + 'A4 · Vocabulary', 'In paragraph G, the word "imperceptible" could be replaced with {0}.', ['unnoticeable', 'illogical', 'unpredictable', 'unbelievable']);
  Q('r5A', RC + 'A5 · Fact or theory', 'Which statement is a theory, not a fact according to the passage? {0}', ['Humans traveled along the coast of a land bridge between Siberia and Alaska.', 'Mutations are easiest to find in mtDNA and in the Y chromosome.', 'The majority of DNA is the same for humans across the world.', 'The bodies found at Lake Mungo are tens of thousands of years old.'], 'J 段用 Perhaps、would have ＝ 推測。');
  const l5 = ['synonym', 'antonym', 'repetition', 'reference', 'subordination'];
  Q('r5A', RC + 'B1', 'tale … it: {0}', pick(l5, 'reference'), '代名詞指回去');
  Q('r5A', RC + 'B2', 'descent … descend: {0}', pick(l5, 'repetition'), '同一個字的不同形式');
  Q('r5A', RC + 'B3', 'humans … woman: {0}', pick(l5, 'subordination'), 'woman 是 humans 的一種');
  Q('r5A', RC + 'B4', 'wider … narrow: {0}', pick(l5, 'antonym'), '反義');
  Q('r5A', RC + 'B5', 'traveling … moving: {0}', pick(l5, 'synonym'), '同義');
  const mp = ['200,000 years ago (Africa)', '70,000–50,000 years ago', 'the coastal route toward Australia', 'Lake Mungo', '20,000–15,000 years ago (Alaska)'];
  [['All living humans maternally descend from a single woman who lived a long time ago in Africa.', 0], ['One small group of people left Africa for western Asia.', 1], ['Moving a little farther with each new generation, they followed the coast toward Southeast Asia.', 2], ['Modern discoveries of 45,000-year-old bodies in Australia provide physical evidence for the theories.', 3], ["Today's Native Americans descend from ancient Asians who crossed from Siberia to Alaska during the last ice age.", 4]].forEach((x, i) => Q('r5A', RS + 'A' + (i + 1) + ' · 地圖', x[0] + ' → on the map: {0}', pick(mp, mp[x[1]])));
  Q('r5A', RS + 'B1', 'How does the sidebar information about Europe expand on the reading passage? {0}', ['It offers another theory: Europe might have been settled by an inland migration from India.', 'It proves that modern humans originated in Europe.', 'It says the oldest bones were found in India.', 'It shows that nobody lived in Europe before 1980.']);
  Q('r5A', RS + 'B2', 'Peter Forster says, "I think the broad human prehistoric framework is in place." Which idea in paragraph K does this support? {0}', ['Genetic researchers can tell us the basic outlines of the story.', 'Many details can only be imagined.', 'We know every detail of the movements of our ancestors.', 'Genetic researchers are descendants of Eve.']);
  Q('r5A', RS + 'B3', 'What is one discovery that has helped "fit in the details"? {0}', ['the 45,000-year-old bodies at Lake Mungo', 'the invention of nylon', 'the herds of animals in Alaska', 'the population of seven billion']);

  /* ═════ Part 5 影片 ═════ */
  const BW = 'Before You Watch', WW = 'While You Watch ', U3 = 'Unit 3 影片 · ', U4 = 'Unit 4 影片 · ';
  const g3 = ['globalization', 'hard to tell', 'unreported'];
  Q('e3', U3 + BW, '"expansion throughout the world" = {0}', pick(g3, g3[0]));
  Q('e3', U3 + BW, '"difficult to detect or understand" = {0}', pick(g3, g3[1]));
  Q('e3', U3 + BW, '"kept private or hidden" = {0}', pick(g3, g3[2]));
  Q('e3', U3 + WW + 'A', 'Which idea is NOT mentioned in the video? {0}', ['Symptoms of food poisoning may start within hours after eating contaminated food.', 'Contaminated water, animals, or equipment can taint food.', 'The majority of foodborne illnesses in the U.S. is caused by unknown pathogens.'], '課本答案：有提到的是 a、c；症狀幾小時內出現「沒提到」。');
  Q('e3', U3 + WW + 'B1', 'Annual food poisoning statistics in the U.S. — number of people who end up hospitalized: {0}', ['128,000', '3,000', '48,000,000', '3,800']);
  Q('e3', U3 + WW + 'B2', 'Annual food poisoning statistics in the U.S. — number of people killed: {0}', ['3,000', '128,000', '53', '855']);
  Q('e3', U3 + WW + 'B3', '2011 E. coli outbreak in Germany — nearly {0} people became sick with diarrhea, fever, and vomiting', ['3,000', '855', '128,000', '15']);
  Q('e3', U3 + WW + 'B4', 'Officials determined that {0} were the real cause.', ['sprouts', 'tomatoes', 'cucumbers', 'mangoes'], '一開始懷疑 lettuce、tomatoes、cucumbers，都不是。');
  Q('e3', U3 + WW + 'B5', 'Germany 2011 — number of deaths reported: {0}', ['53', '15', '855', '3,000']);
  Q('e3', U3 + WW + 'B6', 'Germany 2011 — number of countries affected: {0}', ['15', '53', '13', '6']);
  const S = '自編 · 影片字幕';
  Q('e3', U3 + '字幕', 'At least one in {0} Americans gets sick from food poisoning every year.', ['six', 'two', 'ten', 'sixty'], '', S);
  Q('e3', U3 + '字幕', 'Improper temperatures can cause food to {0}.', ['spoil', 'multiply', 'recover', 'dine'], 'spoil＝壞掉', S);
  Q('e3', U3 + '字幕', 'Poor sanitation can allow bacteria to {0}.', ['multiply', 'spoil', 'recover', 'vomit'], 'multiply＝繁殖', S);
  Q('e3', U3 + '字幕', 'In the U.S., {0} of foodborne illnesses are caused by unknown pathogens.', ['80%', '8%', '18%', '50%'], '', S);
  Q('e3', U3 + '字幕', 'The correct order from farm to table is {0}', ['farm → process → transport → vend → consume', 'farm → vend → process → consume → transport', 'farm → transport → consume → vend → process'], '', S);
  const df = ['a hard substance formed in the sea from the bones of very small sea animals', 'the complete set of genetic information in an organism', 'easily broken or damaged', 'to hold tightly'];
  ['coral', 'genome', 'fragile', 'grab'].forEach((w, i) => Q('e4', U4 + BW, w + ' = {0}', pick(df, df[i]), w + '＝' + Z[w]));
  Q('e4', U4 + WW + 'A', 'Which is NOT shown in the video? {0}', ['above-water applications of the squishy robot fingers', 'the development of the squishy robot fingers in a lab', 'scientists testing the squishy robot fingers in a deep-sea environment'], '課本答案：有出現的是 a、b。');
  const tf = (q, a, ex, i) => Q('e4', U4 + WW + 'B' + i, q + ' {0}', a === 'T' ? ['True', 'False'] : ['False', 'True'], ex);
  tf('The team is testing the squishy robot fingers in the Red Sea because it is a very rich coral environment.', 'T', '', 1);
  tf('The squishy robot fingers are made of rubber.', 'T', '', 2);
  tf('The squishy robot fingers were originally developed for oil exploration.', 'F', '為石油探勘做的是 David 原本用的「硬的手」。', 3);
  tf('The squishy robot fingers do not work well on land.', 'F', 'These squishy fingers do work well on land.', 4);
  tf('The deep-sea test of the squishy robot fingers was successful.', 'T', '', 5);
  Q('e4', U4 + '字幕', 'Before the Red Sea, the squishy fingers were tested in a {0}.', ['swimming pool', 'river', 'bathtub', 'coral reef'], '', S);
  Q('e4', U4 + '字幕', 'The old robot hands were basically {0} everything that they touched.', ['destroying', 'protecting', 'collecting', 'counting'], '', S);
  Q('e4', U4 + '短文', 'David Gruber is a {0}.', ['marine biologist', 'roboticist', 'fashion designer', 'geneticist'], 'Robert Wood 才是 roboticist（機器人學家）。', S);
  Q('e4', U4 + '短文', 'What is the problem with the old mechanical "hands"? {0}', ['Their hard, metal fingers damage fragile marine life.', 'They are too slow.', 'They cannot go underwater.', 'They are too expensive.'], '', S);

  window.__ENG2 = { name: 'eng-final', items };
})();
