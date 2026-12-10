/* Mehr Aufgaben für «Umformen» und «Zuordnen» (Dez. 2026). Ergänzt die Daten aus zzzz_umformen.js und zzzz_zuordnen.js. */
(()=>{
 const U=window.UMFORMEN_DATA,Z=window.ZUORDNEN_DATA;
 /* Umformen: Niveau|Vorgabe|Satz|Antwort/Antwort */
 const ru=(id,text)=>{const d=U&&U[id];if(!d)return;text.trim().split('\n').forEach(l=>{const [lv,k,s,a]=l.split('|');if(!d.b.some(x=>x[0]===s&&x[1]===k))d.b.push([s,k,a.split('/'),+lv])})};
 ru('zbe',`
1|q|You are hungry.|Are you hungry?
1|q|The shop is open.|Is the shop open?
1|n|He is my brother.|He isn't my brother./He is not my brother./He's not my brother.
1|n|We are ready.|We aren't ready./We are not ready./We're not ready.
1|q|They are at school.|Are they at school?
1|n|The film is boring.|The film isn't boring./The film is not boring.
1|q|Your parents are at work.|Are your parents at work?
2|q|She was ill.|Was she ill?
2|n|I was tired.|I wasn't tired./I was not tired.
2|q|The tickets were expensive.|Were the tickets expensive?
2|ps|My friends are happy.|My friends were happy.
2|ps|I am in Bern.|I was in Bern.
3|n|There are any shops here. There are some shops here.|There aren't any shops here./There are not any shops here./There are no shops here.
3|q|There is a bank near here.|Is there a bank near here?
3|ps|There are many people at the party.|There were many people at the party.
`);
 U.zbe.b=U.zbe.b.filter(x=>x[0].indexOf('There are any')!==0);
 ru('zps',`
1|q|You speak English.|Do you speak English?
1|q|He plays chess.|Does he play chess?
1|n|I like fish.|I don't like fish./I do not like fish.
1|n|She walks to school.|She doesn't walk to school./She does not walk to school.
1|q|Your dog sleeps outside.|Does your dog sleep outside?
1|n|They have a car.|They don't have a car./They do not have a car./They haven't got a car.
2|q|Tom does his homework in the evening.|Does Tom do his homework in the evening?
2|n|My dad watches football.|My dad doesn't watch football./My dad does not watch football.
2|q|The shops open at nine.|Do the shops open at nine?
2|n|The bus stops here.|The bus doesn't stop here./The bus does not stop here.
2|ps|I get up early.|I got up early.
3|q|Anna has a bike.|Does Anna have a bike?/Has Anna got a bike?
3|ps|She teaches maths.|She taught maths.
3|ps|We buy our bread there.|We bought our bread there.
`);
 ru('zpc',`
1|q|She is reading.|Is she reading?
1|n|I am sleeping.|I'm not sleeping./I am not sleeping.
1|q|They are playing outside.|Are they playing outside?
1|n|He is listening.|He isn't listening./He is not listening./He's not listening.
1|pc|I write a letter.|I am writing a letter./I'm writing a letter.
1|pc|He runs in the park.|He is running in the park./He's running in the park.
2|pc|We sit in the garden.|We are sitting in the garden./We're sitting in the garden.
2|pc|She makes a cake.|She is making a cake./She's making a cake.
2|q|You are waiting for the bus.|Are you waiting for the bus?
2|n|We are watching TV.|We aren't watching TV./We are not watching TV./We're not watching TV.
2|pc|The dog lies on the sofa.|The dog is lying on the sofa./The dog's lying on the sofa.
3|pc|They swim in the lake.|They are swimming in the lake./They're swimming in the lake.
3|q|Your brother is doing his homework.|Is your brother doing his homework?
3|n|It is raining.|It isn't raining./It is not raining./It's not raining.
`);
 ru('zpas',`
1|q|He called you.|Did he call you?
1|n|I watched the match.|I didn't watch the match./I did not watch the match.
1|q|They arrived late.|Did they arrive late?
1|n|She opened the window.|She didn't open the window./She did not open the window.
1|ps|I walk to school.|I walked to school.
1|ps|We clean the kitchen.|We cleaned the kitchen.
2|ps|He eats an apple.|He ate an apple.
2|ps|They go to Italy.|They went to Italy.
2|q|You found your keys.|Did you find your keys?
2|n|He came to the party.|He didn't come to the party./He did not come to the party.
2|q|Your sister made this cake.|Did your sister make this cake?
2|n|I had breakfast.|I didn't have breakfast./I did not have breakfast.
3|ps|She writes a long email.|She wrote a long email.
3|q|The teacher gave you homework.|Did the teacher give you homework?
3|n|We took the train.|We didn't take the train./We did not take the train.
`);
 ru('zfut',`
1|q|He will come.|Will he come?
1|n|It will rain.|It won't rain./It will not rain.
1|q|You are going to help.|Are you going to help?
1|n|I am going to stay.|I'm not going to stay./I am not going to stay.
1|q|They will be there.|Will they be there?
1|n|She will forget.|She won't forget./She will not forget.
1|q|She is going to cook.|Is she going to cook?
1|n|We are going to move.|We aren't going to move./We are not going to move./We're not going to move.
2|q|Your dad will drive us.|Will your dad drive us?
2|n|He is going to sell his bike.|He isn't going to sell his bike./He is not going to sell his bike./He's not going to sell his bike.
2|q|The shop will be open.|Will the shop be open?
2|n|They will win the match.|They won't win the match./They will not win the match.
3|q|Anna is going to study medicine.|Is Anna going to study medicine?
3|n|I will tell someone.|I won't tell anyone./I will not tell anyone.
`);
 ru('zpf',`
1|q|You have seen this film.|Have you seen this film?
1|n|I have finished.|I haven't finished./I have not finished./I've not finished.
1|q|She has left.|Has she left?
1|n|He has called.|He hasn't called./He has not called./He's not called.
1|q|They have arrived.|Have they arrived?
2|n|We have eaten.|We haven't eaten./We have not eaten./We've not eaten.
2|q|Tom has broken his arm.|Has Tom broken his arm?
2|n|She has done her homework.|She hasn't done her homework./She has not done her homework.
2|q|Your parents have bought a house.|Have your parents bought a house?
3|q|He has been to Rome.|Has he ever been to Rome?/Has he been to Rome?
3|n|I have seen him today.|I haven't seen him today./I have not seen him today./I've not seen him today.
`);
 ru('k',`
1|cl|You will get wet if you don't take an umbrella.|If you don't take an umbrella, you will get wet./If you don't take an umbrella, you'll get wet./If you do not take an umbrella, you will get wet.
1|cl|I will help you if you ask me.|If you ask me, I will help you./If you ask me, I'll help you.
1|cl|We will go swimming if it is hot.|If it is hot, we will go swimming./If it's hot, we'll go swimming./If it is hot, we'll go swimming.
1|cl|She will be happy if you visit her.|If you visit her, she will be happy./If you visit her, she'll be happy.
1|cl|He will miss the bus if he doesn't hurry.|If he doesn't hurry, he will miss the bus./If he doesn't hurry, he'll miss the bus./If he does not hurry, he will miss the bus.
2|cl|You will feel better if you drink some water.|If you drink some water, you will feel better./If you drink some water, you'll feel better.
2|cl|They will cancel the match if it snows.|If it snows, they will cancel the match./If it snows, they'll cancel the match.
2|cl|I will buy the shoes if they have my size.|If they have my size, I will buy the shoes./If they have my size, I'll buy the shoes.
2|cl|You won't pass if you don't study.|If you don't study, you won't pass./If you do not study, you will not pass./If you don't study, you will not pass.
2|cl|Mum will be angry if we are late.|If we are late, Mum will be angry./If we're late, Mum will be angry./If we are late, Mum'll be angry.
3|cl|The plants will die if nobody waters them.|If nobody waters them, the plants will die.
3|cl|We will have a barbecue if the weather stays dry.|If the weather stays dry, we will have a barbecue./If the weather stays dry, we'll have a barbecue.
3|cl|He will lend you his bike if you are careful.|If you are careful, he will lend you his bike./If you're careful, he'll lend you his bike./If you are careful, he'll lend you his bike.
`);
 ru('c2',`
1|t2|I don't have a dog, so I don't go for walks.|If I had a dog, I would go for walks./If I had a dog, I'd go for walks.
1|t2|She doesn't live here, so she doesn't visit us.|If she lived here, she would visit us./If she lived here, she'd visit us.
1|t2|We don't have a garden, so we don't grow vegetables.|If we had a garden, we would grow vegetables./If we had a garden, we'd grow vegetables.
1|t2|He doesn't practise, so he doesn't win.|If he practised, he would win./If he practised, he'd win.
2|t2|I don't know the answer, so I can't help you.|If I knew the answer, I could help you.
2|t2|They don't have a car, so they take the bus.|If they had a car, they wouldn't take the bus./If they had a car, they would not take the bus.
2|t2|I am not rich, so I don't travel a lot.|If I were rich, I would travel a lot./If I was rich, I would travel a lot./If I were rich, I'd travel a lot./If I was rich, I'd travel a lot.
2|t2|It is raining, so we don't play outside.|If it weren't raining, we would play outside./If it wasn't raining, we would play outside./If it were not raining, we would play outside./If it weren't raining, we'd play outside.
2|t2|You eat so much that you feel sick.|If you didn't eat so much, you wouldn't feel sick./If you did not eat so much, you would not feel sick.
3|t2|He doesn't speak English, so he doesn't get the job.|If he spoke English, he would get the job./If he spoke English, he'd get the job.
3|t2|We live far away, so we don't see them often.|If we didn't live far away, we would see them often./If we did not live far away, we would see them often./If we didn't live far away, we'd see them often.
3|t2|I haven't got her number, so I don't call her.|If I had her number, I would call her./If I had her number, I'd call her./If I had got her number, I would call her.
`);
 ru('pv',`
1|pas|They clean the rooms every day.|The rooms are cleaned every day./The rooms are cleaned every day by them.
1|pas|People speak English here.|English is spoken here./English is spoken here by people.
1|pas|They sell tickets online.|Tickets are sold online.
1|pas|Someone stole my bike.|My bike was stolen.
1|pas|They built this house in 1950.|This house was built in 1950.
2|pas|Shakespeare wrote this play.|This play was written by Shakespeare.
2|pas|My mum made this cake.|This cake was made by my mum.
2|pas|The police caught the thief.|The thief was caught by the police./The thief was caught.
2|pas|Farmers grow rice in China.|Rice is grown in China by farmers./Rice is grown in China./Rice is grown by farmers in China.
3|pas|Somebody invited us to the party.|We were invited to the party.
3|pas|They don't allow dogs here.|Dogs aren't allowed here./Dogs are not allowed here.
3|pas|A famous artist painted these pictures.|These pictures were painted by a famous artist.
`);
 ru('ir',`
1|rep|He said: “I am hungry.”|He said he was hungry./He said that he was hungry.
1|rep|She said: “I like music.”|She said she liked music./She said that she liked music.
1|rep|Tom said: “I can swim.”|Tom said he could swim./Tom said that he could swim.
1|rep|Anna said: “I have a cat.”|Anna said she had a cat./Anna said that she had a cat.
1|rep|He said: “I work in a shop.”|He said he worked in a shop./He said that he worked in a shop.
2|rep|She said: “I will come.”|She said she would come./She said that she would come./She said she would go./She said that she would go.
2|rep|He said: “I am reading a book.”|He said he was reading a book./He said that he was reading a book.
2|rep|They said: “We don't like fish.”|They said they didn't like fish./They said that they didn't like fish./They said they did not like fish.
2|rep|She said: “My dog is old.”|She said her dog was old./She said that her dog was old.
3|rep|He said: “I saw the film.”|He said he had seen the film./He said that he had seen the film./He said he saw the film./He said that he saw the film.
3|rep|She said: “I have finished my work.”|She said she had finished her work./She said that she had finished her work.
3|rep|Ben said: “I must go.”|Ben said he had to go./Ben said that he had to go./Ben said he must go./Ben said that he must go.
`);
 ru('ia',`
1|rep|He said to me: “Sit down.”|He told me to sit down./He asked me to sit down.
1|rep|She said to us: “Be quiet.”|She told us to be quiet./She asked us to be quiet.
1|rep|Mum said to Tom: “Wash your hands.”|Mum told Tom to wash his hands./Mum asked Tom to wash his hands.
1|rep|He said to her: “Wait here.”|He told her to wait there./He asked her to wait there.
2|rep|She said to me: “Don't touch it.”|She told me not to touch it./She asked me not to touch it.
2|rep|The teacher said to us: “Don't talk.”|The teacher told us not to talk./The teacher asked us not to talk.
2|rep|Dad said to me: “Please help me.”|Dad asked me to help him./Dad told me to help him.
2|rep|He said to them: “Don't be late.”|He told them not to be late./He asked them not to be late.
3|rep|She said to him: “Please phone me tomorrow.”|She asked him to phone her the next day./She asked him to phone her the following day./She told him to phone her the next day./She told him to phone her the following day.
3|rep|The coach said to the team: “Don't give up.”|The coach told the team not to give up./The coach asked the team not to give up.
`);
 ru('iq',`
1|rep|He asked me: “Where do you live?”|He asked me where I lived.
1|rep|She asked him: “What is your name?”|She asked him what his name was.
1|rep|He asked me: “Are you tired?”|He asked me if I was tired./He asked me whether I was tired.
1|rep|She asked me: “Do you like pizza?”|She asked me if I liked pizza./She asked me whether I liked pizza.
2|rep|He asked her: “How old are you?”|He asked her how old she was.
2|rep|She asked me: “Can you swim?”|She asked me if I could swim./She asked me whether I could swim.
2|rep|He asked me: “What do you want?”|He asked me what I wanted.
2|rep|She asked Tom: “Where is your bag?”|She asked Tom where his bag was.
3|rep|He asked me: “Did you see the match?”|He asked me if I had seen the match./He asked me whether I had seen the match./He asked me if I saw the match./He asked me whether I saw the match.
3|rep|She asked me: “Will you help?”|She asked me if I would help./She asked me whether I would help.
`);
 ru('c',`
1|cmp|An elephant is bigger than a dog.|A dog is smaller than an elephant./A dog is not as big as an elephant./A dog isn't as big as an elephant.
1|cmp|A train is faster than a bus.|A bus is slower than a train./A bus is not as fast as a train./A bus isn't as fast as a train.
1|cmp|July is warmer than April.|April is colder than July./April is not as warm as July./April isn't as warm as July./April is cooler than July.
1|cmp|Lisa is older than Ben.|Ben is younger than Lisa./Ben is not as old as Lisa./Ben isn't as old as Lisa.
1|cmp|My bag is heavier than your bag.|Your bag is lighter than my bag./Your bag is not as heavy as my bag./Your bag isn't as heavy as my bag./Your bag is lighter than mine./Your bag is not as heavy as mine.
2|cmp|The red car is more expensive than the blue car.|The blue car is cheaper than the red car./The blue car is not as expensive as the red car./The blue car isn't as expensive as the red car./The blue car is less expensive than the red car./The blue car is cheaper than the red one./The blue car is less expensive than the red one./The blue car is not as expensive as the red one.
2|cmp|This exercise is more difficult than that exercise.|That exercise is easier than this exercise./That exercise is not as difficult as this exercise./That exercise is less difficult than this exercise./That exercise isn't as difficult as this exercise./That exercise is easier than this one./That exercise is less difficult than this one./That exercise is not as difficult as this one.
2|cmp|The first film was better than the second film.|The second film was worse than the first film./The second film was not as good as the first film./The second film wasn't as good as the first film./The second film was worse than the first one./The second film was not as good as the first one.
2|cmp|A lion is stronger than a fox.|A fox is weaker than a lion./A fox is not as strong as a lion./A fox isn't as strong as a lion.
3|cmp2|Tom is the fastest runner in the team.|No other runner in the team is faster than Tom./No other runner in the team is as fast as Tom.
3|cmp2|Everest is the highest mountain in the world.|No other mountain in the world is higher than Everest./No other mountain in the world is as high as Everest.
3|cmp2|Mia is the best singer in the school.|No other singer in the school is better than Mia./No other singer in the school is as good as Mia.
`);
 /* Zuordnen: pro Gruppe eine Zeile «Niveau # links > rechts # …» */
 const rz=(id,text)=>{const d=Z&&Z[id];if(!d)return;text.trim().split('\n').forEach(l=>{const [lv,...p]=l.split(' # ');d.g.push([+lv,p.map(x=>x.split(' > '))])})};
 rz('zbe',`
1 # She is happy. > Is she happy? # You are ill. > Are you ill? # It is late. > Is it late? # They are friends. > Are they friends?
1 # I am right. > Am I right? # He was here. > Was he here? # We were first. > Were we first? # The door is open. > Is the door open?
1 # My bike is new. > Is my bike new? # Your parents are home. > Are your parents home? # The test was hard. > Was the test hard? # Anna is twelve. > Is Anna twelve?
2 # The boys were tired. > Were the boys tired? # Your sister was late. > Was your sister late? # These shoes are yours. > Are these shoes yours? # The film is good. > Is the film good?
2 # We are in time. > Are we in time? # She was at school. > Was she at school? # The dogs are hungry. > Are the dogs hungry? # I was wrong. > Was I wrong?
2 # Tom and Lea are twins. > Are Tom and Lea twins? # The shop was closed. > Was the shop closed? # You were in Rome. > Were you in Rome? # He is a pilot. > Is he a pilot?
`);
 rz('zps',`
1 # I play tennis. > Do I play tennis? # He likes cats. > Does he like cats? # They eat meat. > Do they eat meat? # She sings well. > Does she sing well?
1 # You walk to school. > Do you walk to school? # Tom reads comics. > Does Tom read comics? # We have a dog. > Do we have a dog? # It rains a lot. > Does it rain a lot?
1 # My mum drives. > Does my mum drive? # The boys swim. > Do the boys swim? # Anna cooks. > Does Anna cook? # You speak German. > Do you speak German?
2 # The train stops here. > Does the train stop here? # Your friends like rap. > Do your friends like rap? # He goes by bus. > Does he go by bus? # We start at eight. > Do we start at eight?
2 # Sara studies a lot. > Does Sara study a lot? # They watch the news. > Do they watch the news? # The shop sells maps. > Does the shop sell maps? # I snore. > Do I snore?
`);
 rz('zpas',`
1 # He played golf. > Did he play golf? # They went home. > Did they go home? # She ate soup. > Did she eat soup? # You saw Tom. > Did you see Tom?
1 # We took the bus. > Did we take the bus? # Anna made tea. > Did Anna make tea? # The dog ran off. > Did the dog run off? # I slept well. > Did I sleep well?
1 # You had lunch. > Did you have lunch? # He came late. > Did he come late? # They sang a song. > Did they sing a song? # She wrote a card. > Did she write a card?
2 # The match started at three. > Did the match start at three? # Your dad drove you. > Did your dad drive you? # The girls swam in the lake. > Did the girls swim in the lake? # Ben forgot his key. > Did Ben forget his key?
2 # It snowed last night. > Did it snow last night? # The shop closed early. > Did the shop close early? # Mia caught the ball. > Did Mia catch the ball? # We chose the red one. > Did we choose the red one?
`);
 rz('zpc',`
1 # He is eating. > Is he eating? # They are running. > Are they running? # You are joking. > Are you joking? # She is dancing. > Is she dancing?
1 # I am dreaming. > Am I dreaming? # We are leaving. > Are we leaving? # It is snowing. > Is it snowing? # Tom is working. > Is Tom working?
1 # The baby is sleeping. > Is the baby sleeping? # The girls are singing. > Are the girls singing? # Dad is cooking. > Is Dad cooking? # Your dogs are barking. > Are your dogs barking?
2 # She is wearing a hat. > Is she wearing a hat? # They are building a house. > Are they building a house? # He is having a shower. > Is he having a shower? # We are winning the game. > Are we winning the game?
2 # The bus is coming now. > Is the bus coming now? # You are listening to me. > Are you listening to me? # Your parents are watching TV. > Are your parents watching TV? # Anna is learning Spanish. > Is Anna learning Spanish?
`);
 rz('zpf',`
1 # He has gone. > Has he gone? # They have won. > Have they won? # You have eaten. > Have you eaten? # She has called. > Has she called?
1 # We have met. > Have we met? # It has stopped. > Has it stopped? # I have changed. > Have I changed? # Tom has arrived. > Has Tom arrived?
1 # Your parents have left. > Have your parents left? # The film has started. > Has the film started? # The boys have finished. > Have the boys finished? # Mum has seen it. > Has Mum seen it?
2 # She has lost her bag. > Has she lost her bag? # They have been to Spain. > Have they been to Spain? # He has broken the cup. > Has he broken the cup? # You have done your homework. > Have you done your homework?
2 # The dog has had its food. > Has the dog had its food? # We have bought the tickets. > Have we bought the tickets? # Anna has taken the key. > Has Anna taken the key? # The guests have gone home. > Have the guests gone home?
`);
 rz('zfut',`
1 # He will come. > Will he come? # She is going to cook. > Is she going to cook? # They will win. > Will they win? # You are going to move. > Are you going to move?
1 # It will rain. > Will it rain? # We are going to swim. > Are we going to swim? # I am going to fall. > Am I going to fall? # Tom will help. > Will Tom help?
1 # The shop will open. > Will the shop open? # My parents are going to travel. > Are my parents going to travel? # Anna will be there. > Will Anna be there? # Your brother is going to study. > Is your brother going to study?
2 # She will pass the test. > Will she pass the test? # He is going to buy a bike. > Is he going to buy a bike? # They will be late. > Will they be late? # We are going to paint the room. > Are we going to paint the room?
2 # You are meeting Sam tonight. > Are you meeting Sam tonight? # He is flying to Rome. > Is he flying to Rome? # The train will stop here. > Will the train stop here? # They are going to invite us. > Are they going to invite us?
`);
 rz('k',`
1 # If you are hungry, > I will make a sandwich. # If it is cold, > wear a jacket. # If I miss the bus, > I will walk. # If she calls, > tell her I am out.
1 # If the sun shines, > we will go to the lake. # If you don't sleep, > you will be tired. # If he studies, > he will pass the test. # If you drop the glass, > it will break.
1 # You will get fit > if you do sport. # I will lend you my pen > if you give it back. # The dog will bite > if you pull its tail. # We will stay inside > if there is a storm.
2 # If we run, > we will catch the train. # If you save your money, > you can buy a new phone. # If the shop is closed, > we will try another one. # If I find your book, > I will bring it to you.
2 # Unless you hurry, > you will be late. # When I get home, > I will feed the cat. # As soon as it stops raining, > we will go out. # In case you get lost, > take my number.
3 # If you heat butter, > it melts. # If you see smoke, > call for help. # If he has finished, > he can leave. # If they don't answer, > send them a message.
`);
 rz('c2',`
1 # If I had wings, > I would fly to school. # If I were a teacher, > I would give no homework. # If we had a pool, > we would swim every day. # If she had a horse, > she would ride in the forest.
1 # If I won a million, > I would buy a house. # If I lost my keys, > I would ring the neighbours. # If he saw a snake, > he would run away. # If they lived in London, > they would speak English.
2 # If I were you, > I would say sorry. # If we had more time, > we could visit the castle. # If it weren't so late, > I would stay longer. # If you got up earlier, > you wouldn't miss the bus.
2 # I would help you > if I knew how. # She would sing > if she weren't so shy. # We would get a dog > if our flat were bigger. # He would be fitter > if he did some sport.
`);
 rz('pv',`
1 # They make cheese here. > Cheese is made here. # They sell flowers here. > Flowers are sold here. # They built the bridge. > The bridge was built. # Someone broke the windows. > The windows were broken.
1 # They grow coffee there. > Coffee is grown there. # They repair bikes here. > Bikes are repaired here. # Someone ate the cake. > The cake was eaten. # They found the keys. > The keys were found.
2 # People speak French there. > French is spoken there. # The police arrested two men. > Two men were arrested. # Someone cleans the office. > The office is cleaned. # They invited my parents. > My parents were invited.
2 # They show old films here. > Old films are shown here. # A storm damaged the roof. > The roof was damaged. # They deliver the post at ten. > The post is delivered at ten. # Somebody stole our car. > Our car was stolen.
`);
 rz('ir',`
1 # “I am cold.” > He said he was cold. # “I am happy.” > He said he was happy. # “I like tea.” > He said he liked tea. # “I can ski.” > He said he could ski.
1 # “I have a bike.” > She said she had a bike. # “I need a break.” > She said she needed a break. # “I will help.” > She said she would help. # “I live here.” > She said she lived there.
2 # “We are leaving.” > They said they were leaving. # “We left.” > They said they had left. # “We will leave.” > They said they would leave. # “We must leave.” > They said they had to leave.
2 # “I'll do it tomorrow.” > He said he would do it the next day. # “I did it yesterday.” > He said he had done it the day before. # “I'm doing it now.” > He said he was doing it then. # “I've done it.” > He said he had done it.
`);
 rz('ia',`
1 # “Open the door.” > He told me to open the door. # “Close the door.” > He told me to close the door. # “Don't open the door.” > He told me not to open the door. # “Paint the door.” > He told me to paint the door.
1 # “Sit down.” > She told us to sit down. # “Stand up.” > She told us to stand up. # “Don't move.” > She told us not to move. # “Go home.” > She told us to go home.
2 # “Please help me.” > He asked me to help him. # “Please don't tell anyone.” > He asked me not to tell anyone. # “Please wait for me.” > He asked me to wait for him. # “Please call me.” > He asked me to call him.
2 # “Don't be late.” > Mum told me not to be late. # “Be careful.” > Mum told me to be careful. # “Take a coat.” > Mum told me to take a coat. # “Don't forget your lunch.” > Mum told me not to forget my lunch.
`);
 rz('iq',`
1 # “Where is it?” > He asked where it was. # “What is it?” > He asked what it was. # “Who is it?” > He asked who it was. # “How much is it?” > He asked how much it was.
1 # “Are you ready?” > She asked if I was ready. # “Do you swim?” > She asked if I swam. # “Can you cook?” > She asked if I could cook. # “Have you eaten?” > She asked if I had eaten.
2 # “Where do you live?” > He asked where I lived. # “Where did you live?” > He asked where I had lived. # “Where will you live?” > He asked where I would live. # “Where are you living?” > He asked where I was living.
2 # “Why are you laughing?” > She asked why I was laughing. # “When does it start?” > She asked when it started. # “What did you say?” > She asked what I had said. # “How can I help?” > She asked how she could help.
`);
 rz('c',`
1 # A snail is > slower than a rabbit. # Everest is > the highest mountain in the world. # My twin is > as old as me. # Winter is > colder than summer.
1 # A mouse is smaller > than a cat. # The blue whale is > the biggest animal. # This is the best > day of my life. # She is not as tall > as her mother.
2 # The more you read, > the more you learn. # The sooner we start, > the sooner we finish. # It is getting > darker and darker. # He is by far > the funniest boy in class.
2 # tall > taller # good > better # bad > worse # far > further
`);
 rz('t',`
1 # It is hot, > isn't it? # You can drive, > can't you? # He was there, > wasn't he? # They like us, > don't they?
1 # She isn't here, > is she? # You didn't call, > did you? # We can't stay, > can we? # Tom likes golf, > doesn't he?
2 # You have a car, > don't you? # She has gone, > hasn't she? # They will win, > won't they? # He wouldn't lie, > would he?
2 # Let's start, > shall we? # Sit down, > will you? # I am next, > aren't I? # There is a lift, > isn't there?
`);
 rz('lw',`
1 # It was hot, > so we went swimming. # I couldn't sleep > because of the noise. # He is small, > but he is very strong. # Wash your hands > before you eat.
1 # She was hungry, > so she made toast. # We stayed inside > because it was snowing. # I called him, > but he didn't answer. # Don't open the present > until it is your birthday.
2 # Although it was late, > nobody wanted to leave. # He left early > in order to catch the train. # Take some money > in case you get thirsty. # The queue was so long > that we gave up.
2 # First of all, > open the packet. # After that, > add hot water. # While it is cooking, > lay the table. # Finally, > enjoy your meal.
2 # She is the girl > who won the prize. # This is the song > which I told you about. # That is the shop > where I bought it. # He is the man > whose dog got lost.
`);
 rz('rf',`
1 # I made it > myself. # He made it > himself. # She made it > herself. # We made it > ourselves.
1 # Sam, you can help > yourself to a drink. # They can help > themselves to drinks. # The cat is washing > itself. # We are enjoying > ourselves.
2 # The boy cut > himself with the scissors. # The girls saw > themselves on TV. # I told > myself to stay calm. # My aunt lives by > herself.
`);
 rz('r',`
1 # A vet is a person > who looks after animals. # A key is a thing > which opens a lock. # A school is a place > where children learn. # An orphan is a child > whose parents have died.
1 # A chef is someone > who cooks in a restaurant. # A hotel is a building > where tourists sleep. # A clock is a machine > which shows the time. # A widow is a woman > whose husband has died.
2 # This is the man > whose car was stolen. # This is the street > where I grew up. # This is the present > which she gave me. # This is the day > when we first met.
`);
 rz('p',`
1 # good > at maths # afraid > of snakes # interested > in history # proud > of my little sister
1 # arrive > at the station # pay > for the tickets # talk > to a friend # worry > about the exam
2 # famous > for its chocolate # married > to a doctor # angry > with her brother # full > of water
2 # spend money > on clothes # agree > with someone # dream > of becoming a singer # ask > for help
`);
})();
