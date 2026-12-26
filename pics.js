/* Pictures of people. d = [width, height, paper?]. k = caption, r = credit when the photograph asks for one. */
const PIC={"hoplite":[1074,789,1],"chigi":[1253,845],"persian":[693,988],"pike":[376,536],"syntagma":[1368,467],"rider":[1318,789],"alexander":[1318,789],"javelin":[602,992,1],"chariot":[1309,796],"legion":[863,875],"gaul":[1152,823],"iberian":[758,858,1],"numidian":[1104,1306,1],"slinger":[638,875],"elephant":[1339,875],"miltiades":[584,853],"leonidas":[745,992],"xerxes":[501,642],"epaminondas":[760,800],"darius":[957,992],"hannibal":[595,875],"scipio":[940,1195],"paullus":[1113,1079],"philip":[1000,992],"flamininus":[995,992,1],"vercin":[1023,992],"caesar":[730,992],"pompey":[816,952],"p_marathon":[1024,667],"p_zama":[1132,874],"p_alesia":[1312,875],"p_cannae":[1250,875],"p_oxen":[1303,875],"e_mid":[641,445],"e_ren":[1500,848],"e_kings":[1018,713],"e_nap":[1432,1500],"e_ind":[1161,724],"e_ww1":[1200,592],"e_ww2":[1200,752],"e_nuke":[1200,733]};
const CAP={
hoplite:'The Greek shield, from the inside. Drawing by Johnny Shumate',chigi:'Hoplites on the Chigi vase, about 640 BC. Villa Giulia, Rome',persian:'Guards from the palace of Darius I at Susa, about 510 BC. Louvre',
pike:'Two guards painted on a tomb at Agios Athanasios, Macedonia, late 4th century BC',syntagma:'A Macedonian block of 256 men. Drawing from T. A. Dodge, 1890',alexander:'The Alexander Mosaic, Pompeii, about 100 BC. Naples',rider:'The Alexander Mosaic, Pompeii, about 100 BC, copy of a lost painting. Naples',
javelin:'An Agrianian javelin man. Drawing by Johnny Shumate',chariot:'The chariots at Gaugamela, as André Castaigne imagined them in 1899',legion:'Roman soldiers, relief from Rome, late 2nd century BC. Louvre',
gaul:'The Dying Gaul, Roman copy of a Greek bronze of about 220 BC. Capitoline Museums',iberian:'Warrior with a falcata, relief from Osuna, about 200 BC. National Archaeological Museum, Madrid',numidian:'A Numidian rider. Drawing from T. A. Dodge, 1891',
slinger:'A slinger from the Balearic Islands. Drawing by Johnny Shumate',elephant:'Hannibal’s elephants cross the Rhône, as Henri Motte imagined them in 1878',
miltiades:'Engraving of 1827, after an ancient bust',leonidas:'Warrior found at Sparta, about 480 BC. Archaeological Museum of Sparta',xerxes:'Relief at Persepolis, about 480 BC',epaminondas:'Detail of The Death of Epaminondas, Benjamin West, 1773',
darius:'The Alexander Mosaic, Pompeii, about 100 BC. Naples',hannibal:'Bust found at Capua, photographed by Alinari. Naples',scipio:'Bronze bust from Herculaneum, 19th-century photograph. Naples',paullus:'Detail of The Death of Paulus Aemilius, John Trumbull, 1773',
philip:'Silver coin of Philip V. Museum of Fine Arts, Boston',flamininus:'Gold coin struck in Greece, about 196 BC. National Library of France',vercin:'Gold coin of Vercingetorix, 52 BC. National Library of France',caesar:'Portrait of the Tusculum type, about 45 BC',pompey:'Marble copy of a portrait of about 55 BC. Ny Carlsberg Glyptotek, Copenhagen',
p_marathon:'The Heroes of Marathon, Georges Rochegrosse',p_zama:'The Battle of Zama, Cornelis Cort, 1567',p_alesia:'Vercingetorix throws down his arms, Lionel Royer, 1899',p_cannae:'The Death of Paulus Aemilius at Cannae, John Trumbull, 1773. Yale',
e_mid:'Bayeux Tapestry, 11th century',e_ren:'Paolo Uccello, The Battle of San Romano, about 1438',e_kings:'Carl Röchling, Prussian guards at Hohenfriedberg',e_nap:'Jacques-Louis David, Napoleon crossing the Alps',e_ind:'Winslow Homer, Prisoners from the Front, 1866',e_ww1:'John Singer Sargent, Gassed, 1919',e_ww2:'Robert F. Sargent, US Coast Guard, Omaha Beach, 6 June 1944',e_nuke:'US Army, Vietnam, 1966'};

/* The commanders. p = picture, w = how sure we are that this is his face */
const FACE={
Miltiades:{p:'miltiades',w:'The bust it copies carries his name. It was made in Roman times, centuries after his death.'},
Leonidas:{p:'leonidas',w:'The man who found this statue at Sparta in 1925 said: this is Leonidas. Nobody can prove it. But it is a Spartan warrior, made in his years.'},
Xerxes:{p:'xerxes',w:'The king on the wall of his own palace. Persian kings all have the same face: the sculptors show the office, not the man.'},
Epaminondas:{p:'epaminondas',w:'No portrait survives. Benjamin West imagined him in 1773, at Mantinea, with the spear still in his side.'},
Alexander:{p:'alexander',w:'From the mosaic of the battle with Darius. It probably copies a painting made in the lifetime of people who had known him.'},
'Darius III':{p:'darius',w:'The same mosaic. Look at his hand: he is not giving an order, he is reaching towards a man who dies for him.'},
Hannibal:{p:'hannibal',w:'The most famous Hannibal of all, and we are not sure. It was found at Capua. It may be a much later invention.'},
Scipio:{p:'scipio',w:'For centuries everybody called this bronze Scipio. Today most experts see a priest of Isis. No portrait of him is certain.'},
'Varro and Paullus':{p:'paullus',w:'This is Paullus, painted by John Trumbull in 1773, when he was about seventeen. He refuses the horse that could save him. Varro escaped.'},
'Philip V':{p:'philip',w:'His own coin. The hero Perseus, with a winged helmet, has the face of the king. Modesty was not in the budget.'},
Flamininus:{p:'flamininus',w:'Greeks put his head on a gold coin. He is probably the first living Roman who ever saw himself on one.'},
Vercingetorix:{p:'vercin',w:'His name is on the coin: VERCINGETORIXS. The face is young and beautiful like Apollo, so perhaps it is not really his.'},
Caesar:{p:'caesar',w:'This type of portrait was probably made while he was alive. Thin neck, deep lines, and less hair than he wanted.'},
Pompey:{p:'pompey',w:'A real portrait, copied for his family. The lock of hair over the forehead imitates Alexander.'}};

/* The fighters. s = places to look: [x, y, title, text]. o = whose army, z = other pictures, i = their icon */
const MEN={
hoplite:{n:'The hoplite',o:'Greek cities',y:'about 700 to 330 BC',i:'hop',p:'hoplite',t:'A farmer or a craftsman with enough money for bronze. This drawing shows a Macedonian guard, but the shield is the Greek one, and here you can see the secret of it: the inside.',s:[
 [.505,.425,'The arm goes through','A bronze band in the middle holds the forearm, not the hand. So the shield can weigh seven kilos, and he can hold it for an hour. The Greeks invented this.'],
 [.585,.44,'The hand on the edge','The fingers close on a cord at the rim. It cannot move to the right, so half of the shield sticks out on the left. That half is for the next man.'],
 [.31,.13,'The spear, over the shoulder','About 2.4 metres, with one hand. He strikes down, over the shields, at faces and necks.'],
 [.41,.175,'The face','Two centuries before, the helmet covered everything. Little by little they opened it. An army that manoeuvres needs to hear orders.']],
 z:[['chigi','And now many of them together. A Greek painted this about 640 BC, and it is the best picture of a phalanx that we have.',[
 [.46,.55,'Shield over shield','Each shield covers its owner and part of the next man. Alone, a hoplite is slow and half naked. In line, he is a wall.'],
 [.13,.36,'The boy with the flute','He is there for a reason. Men who hear the same music walk at the same step, and a line that walks together does not open. Spartans still did it in the time of Thucydides.'],
 [.6,.27,'Spears above everything','All at the same height, all pointing at faces. The first contact lasts a few seconds. After that it is weight, noise and nerves.'],
 [.96,.4,'Faces to frighten','Bulls, birds, a monster with its tongue out. Behind a helmet nobody can see your fear, and the shield does the talking.']]]]},
spartan:{n:'The Spartan',o:'Sparta',y:'about 550 to 370 BC',i:'hop',p:'leonidas',t:'The same shield and the same spear as any other Greek. The difference is his whole life. He starts at seven, he trains until he is old, and other people farm for him.',s:[
 [.5,.15,'The crest','Horsehair, on top of the helmet. It makes a man look taller and makes officers easy to find. This one is partly modern: the museum completed it.'],
 [.32,.71,'A ram on the cheek','Bronze plates protect the face, and somebody took the time to put a ram on them. War equipment was also the best thing a man owned.'],
 [.56,.75,'The smile','It is not happiness. Greek sculptors of those years gave this smile to everybody, also to the dying.'],
 [.29,.88,'Long hair, clean shield','Under the helmet the hair is long. Before Thermopylae, a Persian scout saw them combing it, and laughed. A Spartan combs his hair when he is ready to die.']]},
persian:{n:'The Persian guard',o:'Persian Empire',y:'about 550 to 330 BC',i:'light',p:'persian',t:'He looks like a dancer and he conquered from Egypt to the Indus. Persia wins from far away: thousands of arrows first, then the horsemen, then the spears.',s:[
 [.1,.885,'The ball on the spear','Herodotus describes it: a silver fruit at the end of the spear for nine thousand guards, a gold one for the thousand who walk next to the king.'],
 [.41,.36,'Bow and quiver','On his back, always. This is the real weapon. A line of archers can shoot for a long time at a man who walks in bronze.'],
 [.3,.68,'Where is the armour?','These are palace clothes. In war they wore scales of iron under the tunic. The shields, though, were of wicker: good against arrows, bad against a spear.'],
 [.14,.09,'A short spear','Shorter than the Greek one, says Herodotus. In the pass of Thermopylae, that is what decides.']]},
pike:{n:'The pikeman',o:'Macedon',y:'about 358 to 168 BC',i:'pike',p:'pike',t:'Philip takes shepherds, who cannot pay for bronze, and gives them the longest weapon of the ancient world. They are paid, and they train all year. These two were painted in their own time.',s:[
 [.075,.15,'Look where it ends','These are tall men, and the spear is almost twice their height. In the phalanx it was longer still: five or six metres, held with two hands.'],
 [.29,.49,'The hat','Not a helmet: a kausia, the flat felt hat of Macedonian mountain people. The richest army of the world, and still shepherds.'],
 [.76,.19,'A smaller shield','If both hands hold a pike, the shield hangs from the neck. So it becomes small. He does not protect his neighbour with it: the pikes do that.']],
 z:[['syntagma','Now 256 of them, sixteen by sixteen. This was the basic piece of the phalanx.',[
 [.3,.3,'A forest','The men behind hold their pikes up. Arrows hit the wood and fall. From in front, you cannot see where it ends.'],
 [.92,.8,'The first five ranks','Only their pikes come down. Five points for each man in front. Try to walk into that.'],
 [.35,.74,'The side','And here there is nothing. A man with a six-metre pike cannot turn to the left. Rome will understand this before anybody else.']]]]},
rider:{n:'The Companion',o:'Macedon',y:'about 358 to 323 BC',i:'cav',p:'rider',t:'The heavy cavalry of Macedon, friends of the king in a literal sense: they eat with him. In this mosaic the one in front is the king himself. Behind him rides another one, with a wreath on his helmet.',s:[
 [.13,.87,'The lance','More than three metres long, held low with one hand. Behind his arm it continues. It has just gone through a Persian.'],
 [.55,.86,'No stirrups','The mosaic is broken where his leg should be, but we know. Nobody has invented stirrups yet. He stays on with his knees and with balance, so if he hits badly, he falls. To charge like this needs years on a horse.'],
 [.375,.52,'The Medusa','On his chest, the head that turns enemies into stone. The armour is linen, many layers glued together. Light, cool and surprisingly hard.'],
 [.41,.17,'No helmet','He has lost it, or the painter wants us to see him. The king fights in the first line, and everybody must know that he is there.']]},
javelin:{n:'The Agrianian',o:'Allies of Macedon',y:'about 335 to 197 BC',i:'light',p:'javelin',t:'Mountain people from the north, in what is now Bulgaria. Alexander takes them to every difficult place: cliffs, rivers, night marches. A phalanx needs somebody to look after its sides.',s:[
 [.86,.78,'Several javelins','He runs in, throws, and runs out before you reach him. At Gaugamela they killed the drivers of the scythed chariots.'],
 [.72,.44,'A light shield','Wood and leather. Enough for a stone or a javelin. If a hoplite comes close, he does not discuss, he runs.'],
 [.33,.25,'No armour','His protection is distance. Armies always despise men like him, and always need them.'],
 [.35,.93,'The boots','A small thing that says everything. This man is not made for standing in a line.']]},
chariot:{n:'The scythed chariot',o:'Persian Empire',y:'about 400 to 47 BC',i:'cha',p:'chariot',t:'The secret weapon of Darius. He made the plain of Gaugamela flat so that they could run. A French illustrator imagined the charge in 1899.',s:[
 [.4,.47,'The blades','Long knives on the wheels, to cut legs and open the line. It is a machine for fear more than for killing.'],
 [.56,.12,'One driver','Everything depends on him, and he stands up where everybody can see him. Alexander’s javelin men aimed at drivers first.'],
 [.16,.36,'Four horses','They need a clear road and full speed. At Gaugamela the Macedonians opened lanes, and horses always choose the empty road.']]},
legion:{n:'The legionary',o:'Rome',y:'about 300 to 31 BC',i:'leg',p:'legion',t:'A citizen of a republic, called for a campaign that can last years. He throws, then he draws a short sword, and he works from behind the biggest shield of the age.',s:[
 [.46,.62,'The big shield','Curved, oval, of wood layers and leather, about 120 by 75 centimetres according to Polybius. He holds it by a grip in the centre, so he can also punch with it.'],
 [.19,.55,'The sword, on the right','Look at the hilt. Short, for stabbing. The model came from Spain: the Romans called it the Spanish sword, and they had learnt it from their enemies.'],
 [.23,.42,'Iron rings','A shirt of mail, ten kilos or more, an idea of the Celts. Rome’s real talent is this: it copies the best thing of everybody it fights.'],
 [.64,.07,'The plume','Polybius says that the feathers were there so that each man looked twice his size.']]},
gaul:{n:'The Gaul',o:'Tribes of Gaul',y:'about 400 to 50 BC',i:'gaul',p:'gaul',t:'Romans were afraid of Gauls for three hundred years: these people had burnt Rome. The Greeks who beat them made this statue. They could have shown a monster. They showed a man.',s:[
 [.25,.24,'The hair','Washed with lime until it was stiff and pale, like the mane of a horse, says Diodorus. And a moustache, which for a Greek or a Roman was very strange.'],
 [.3,.35,'The torc','A ring of twisted metal round the neck. It says who he is. Roman generals took them home as proof.'],
 [.36,.47,'Naked','Some Gauls really fought like this, in front of everybody, as a challenge. Polybius says it terrified the Romans, until they started to throw javelins.'],
 [.3,.79,'Sword and trumpet','They lie on the ground next to him. Long sword, for wide blows. And the horns: before the attack, the noise was part of the weapon.']]},
iberian:{n:'The Iberian',o:'Hired by Carthage',y:'about 400 to 72 BC',i:'gaul',p:'iberian',t:'Hannibal grew up among them, and brought thousands to Italy. This one was carved at Osuna, near Seville, in the years of that war.',s:[
 [.79,.47,'The falcata','A curved sword, heavy at the end like an axe. Diodorus says that no shield, helmet or bone could stop a Spanish blade.'],
 [.28,.66,'The long shield','Oval, like the Roman and the Gaulish one. Others carried a small round one, for quick fighting between rocks.'],
 [.62,.52,'The tunic','White, with a purple border. Polybius and Livy both remember it at Cannae: naked Gauls and shining Spaniards, one block next to the other.']]},
numidian:{n:'The Numidian',o:'North Africa',y:'about 220 to 46 BC',i:'cav',p:'numidian',t:'The best light horsemen of the ancient world, from what is now Algeria. Hannibal has them until Zama. At Zama, most of them ride for Rome. You know the result.',s:[
 [.09,.5,'No bridle, no saddle','He guides the horse with his knees, his voice and a small stick. Romans could not believe it, and they wrote it down again and again.'],
 [.27,.22,'Javelins','He comes, throws, and goes. You chase him, tired and angry, and that is what he wanted. This is how the day of the Trebia begins.'],
 [.33,.42,'A small round shield','Nothing else. No metal at all. Horse and man are quick because they carry almost nothing.']]},
slinger:{n:'The slinger',o:'Balearic Islands',y:'about 400 to 50 BC',i:'light',p:'slinger',t:'From Mallorca and Menorca. The ancient writers tell that a mother did not give her son bread until he had hit it with a stone. Carthage paid them, and later Rome did.',s:[
 [.46,.09,'A sling round his head','It is not decoration. They carried three: one for short distance, one for long, one for very long. Two are clothes until he needs them.'],
 [.7,.8,'The bag','Stones or lead bullets, the size of an almond. You do not see them arrive. Some had messages written on them, not very polite.'],
 [.44,.93,'The sling','Wool or hair, and it costs nothing. In good hands it reaches as far as a bow, and it breaks bones under the armour.']]},
elephant:{n:'The war elephant',o:'Carthage, and later everybody',y:'331 to 46 BC in the Mediterranean',i:'ele',p:'elephant',t:'Hannibal leaves Spain with 37. Here they cross the Rhône on rafts covered with earth, so that they believe they are still on land. The scene is in Polybius. The painter was born twenty-one centuries later.',s:[
 [.6,.42,'The animal','Horses that do not know the smell run away. Men too. The first time, an elephant is worth a thousand soldiers. The third time, much less.'],
 [.61,.23,'A tower? Perhaps not','Most of Hannibal’s elephants were probably African forest elephants, smaller than this one. We do not know if they carried towers. It is a good picture, not a photograph.'],
 [.565,.13,'The man on top','He carries a hammer and a chisel, says Livy. If the animal goes mad and turns on its own side, he must kill it with one blow.'],
 [.3,.72,'The rafts','Some panicked and fell into the river. Polybius says they walked on the bottom with their trunks out of the water. After the first winter in Italy, almost all of them were dead.']]}};
const ARMIES=[['Greeks and Persians',['hoplite','spartan','persian','chariot']],['Macedon',['pike','rider','javelin']],['Rome, Carthage and the men they hired',['legion','gaul','iberian','numidian','slinger','elephant']]];
/* what stands inside each block: [power, icon] to fighter. A battle can say something more exact */
const WHO=(b,u,f)=>{const g=BT[b].ag;if(g)return(g===1?WHO2:AGES[g].who)(b,u,f);const X={'cannae.al':'africans','cannae.ar':'africans','trebia.al':'africans','trebia.ar':'africans','trasi.ca':'africans','zama.c2':'africans','zama.c3':'africans','zama.ms':'numidian','cannae.nu':'numidian','gauga.lf':'javelin','trasi.cl':'slinger','cannae.cl':'slinger','issus.pc':'hoplite','thermo.im':'persian'}[b+'.'+u.id];if(X)return X;const k=u.k;if(k==='hop')return f==='sparta'?'spartan':f==='rome'?'legion':f==='carthage'?'africans':'hoplite';if(k==='light')return f==='macedon'?'javelin':f==='carthage'?'slinger':f==='persia'?'persian':'';if(k==='cav')return f==='macedon'?'rider':f==='numidia'?'numidian':'horse';return{pike:'pike',leg:'legion',gaul:'gaul',ele:'elephant',cha:'chariot',ship:'ship'}[k]||''};
/* blocks with no good picture: we say so */
const NOPIC={africans:['The Africans','Libyan infantry, the best that Carthage has. No ancient picture of them survives. At Cannae they wore Roman armour, taken from the dead.','hop'],horse:['The horsemen','Rich men on their own horses, without stirrups. They fight with spears, and often jump down and fight on foot.','cav'],ship:['The fleet','Long, light warships with three levels of oars. An army of this size cannot eat without them.','ship']};
/* paintings of the battles, shown in their panel */
const ART={marathon:['p_marathon','Painted about twenty-four centuries later. Look at the crests and the bulls’ horns: the painter had seen a lot of museums and wanted to use everything.'],thermo:['@leonidas','David, 1814. Beautiful, and not very practical as uniform.'],leuctra:['epaminondas','Epaminondas nine years after Leuctra, at Mantinea. He asks for his shield, and who has won.'],issus:['darius','The Alexander Mosaic. Many people think it shows this battle, others say Gaugamela.'],gauga:['chariot','The charge of the chariots, drawn in 1899. In reality they did very little.'],trebia:['elephant','Three months before the Trebia: the elephants cross the Rhône.'],cannae:['p_cannae','Paullus, wounded, gives his horse to a young officer and stays. Trumbull painted it at about seventeen.'],zama:['p_zama','An engraving of 1567. The artist had perhaps never seen an elephant, and he had certainly never seen eighty.'],cyno:['philip','Philip V, dressed as a hero on his own money.'],alesia:['p_alesia','Royer, 1899. A proud loser on a white horse. France had just lost a war to Germany, and needed him.'],phars:['pompey','The man who had everything that day: more soldiers, more horses, more senators.']};
