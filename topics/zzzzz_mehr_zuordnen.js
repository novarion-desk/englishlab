/* Zusätzliche Zuordnungen (10. Dez. 2026). Eine Zeile = eine Gruppe: Niveau|links=rechts|links=rechts|…
   In einer Gruppe darf jedes rechte Stück nur zu einem linken passen. */
(()=>{
 const add=(id,text)=>{
  const d=window.ZUORDNEN_DATA&&window.ZUORDNEN_DATA[id];if(!d)return;
  text.trim().split('\n').forEach(l=>{const [lv,...p]=l.split('|');d.g.push([+lv,p.map(x=>x.split('='))])});
 };
add('k',`
1|If you wear sunglasses,=your eyes will feel better.|If I bake a cake,=the whole house will smell nice.|If we run,=we will catch the tram.|If you tell me a secret,=I won't tell anyone.
1|If the baby wakes up,=she will start to cry.|If I have a headache,=I will lie down.|If you buy the tickets,=I will pay for the popcorn.|If the sky turns black,=there will be a storm.
2|If they close the road,=we will take another route.|If I pass my driving test,=my parents will celebrate with me.|If you leave ice cream in the sun,=it will melt.|If the cinema is full,=we will play cards at home.
2|If you copy someone else's work,=you will get into trouble.|If the volunteers help,=the festival will be a success.|If I don't write it on my hand,=I will forget the number.|If the batteries are flat,=the torch won't work.
1|If the phone rings,=I will answer it.|If you eat your vegetables,=you will get dessert.|If it snows tonight,=we will build a snowman.|If I get lost,=I will ask someone the way.
2|If you lend me your notes,=I will copy them tonight.|If the alarm doesn't go off,=I will oversleep.|If we plant these seeds now,=we will have tomatoes in summer.|If he keeps shouting,=he will lose his voice.
3|If the government builds more cycle paths,=more people will ride bikes.|If you don't charge your battery,=your phone will die.|If the lake freezes,=we will go ice skating.|If she gets the job,=she will move to Bern.
1|If I am hungry,=I will make a sandwich.|If it is cold,=I will wear a jacket.|If you ring the bell,=someone will open the door.|If we miss the film,=we will watch it online.
1|If you drop that glass,=it will break.|If I see Anna,=I will say hello from you.|If the dog is thirsty,=I will give it some water.|If you go to bed late,=you will be tired tomorrow.
2|If the wifi doesn't work,=I won't be able to send the email.|If you touch the oven,=you will burn your fingers.|If our team wins today,=we will be in the final.|If I save enough money,=I will buy a new skateboard.
3|If you ask your parents first,=you will avoid trouble.|If the weather stays dry,=the farmers will cut the grass.|If she misses the last train,=she will have to take a taxi.|If nobody waters the garden,=the flowers will not survive.
3|As soon as the lesson ends,=I will run to the bus stop.|Unless you book early,=there won't be any tickets left.|Provided that you finish your work,=you can use the tablet.|In case it gets cold later,=I will pack a jumper.
`);
add('c2',`
1|If I had wings,=I would fly to school.|If I were a chef,=I would invent new pizzas.|If it were Saturday,=I would still be in bed.|If I had a garden,=I would grow strawberries.
1|If I were very rich,=I would help poor people.|If he had a bike,=he would not walk to work.|If we had no homework,=we would have more free time.|If I could drive,=I would take you to the airport.
2|If the sun disappeared,=life on earth would end.|If I broke my arm,=I couldn't play tennis.|If she asked me nicely,=I would help her.|If our dog could cook,=it would make sausages every day.
2|If you read more,=your spelling would improve.|If the tickets were cheaper,=more fans would come.|If I saw a ghost,=I would scream.|If they sold their car,=they would take the train.
1|If I had a million francs,=I would travel around the world.|If I were an animal,=I would be a cat.|If we had a pool,=I would swim before breakfast.|If I had a time machine,=I would visit the dinosaurs.
2|If I were invisible,=nobody could see me.|If our teacher forgot the test,=we would be very happy.|If I lived on a farm,=I would have to get up early.|If he trained more,=he would run faster.
3|If water were more expensive,=people would waste less of it.|If I had been born in Japan,=I would speak Japanese now.|If she didn't like children,=she wouldn't work in a nursery.|If you could meet anyone,=who would you choose?
1|If I had a boat,=I would sail on the lake.|If I were a teacher,=I would give less homework.|If we lived by the sea,=we would swim every day.|If I had a horse,=I would ride to school.
1|If I could fly,=I would not need a bus.|If he had a camera,=he would take photos of the birds.|If she were taller,=she would play basketball.|If I found a wallet,=I would take it to the police.
2|If my phone broke,=I would have to buy a new one.|If it snowed in July,=everybody would be surprised.|If we had a bigger flat,=I would get my own room.|If you went to bed earlier,=you wouldn't be so tired.
2|If I met my favourite singer,=I would ask for an autograph.|If the school were closer,=I could walk there.|If they didn't argue so much,=they would be good friends.|If I knew how to cook,=I would make dinner tonight.
3|If nobody used cars,=the air would be much cleaner.|If animals could talk,=they would tell us what they need.|If there were no electricity,=we would light candles.|If I were the head teacher,=I would start school at nine.
3|If he weren't so shy,=he would join the drama club.|If we didn't have the internet,=we would read more newspapers.|If she spoke more slowly,=I could understand her.|If I had to choose a superpower,=I would pick being invisible.
`);
add('lw',`
1|He is very tall,=so he can reach the top shelf.|I don't like fish,=but my dad loves it.|She is tired=because she slept badly.|We can walk=or we can take the bus.
2|Although he was nervous,=he sang very well.|He turned up the radio=so that everyone could hear.|Don't leave the table=until you have finished.|I did my homework=before I went out.
3|She was ill;=therefore, she missed the exam.|The road was icy;=nevertheless, he drove fast.|As well as being clever,=she is very funny.|Owing to a power cut,=the shop had to close.
1|I wanted to swim,=but the water was too cold.|We opened the window=because it was hot.|He lost his ticket,=so he bought a new one.|She likes drawing=and painting.
2|You can borrow my bike=as long as you bring it back.|I will call you=as soon as I arrive.|He kept the receipt=in case he had to return the shoes.|She took a course=to improve her French.
3|The film was a success;=consequently, a sequel was made.|On the one hand it is cheap;=on the other hand it breaks easily.|No sooner had we sat down=than the phone rang.|Provided that it is dry,=the concert will be outside.
1|I was hungry,=so I ate an apple.|I like summer,=but I don't like wasps.|He is smiling=because he got a present.|You can have tea=or you can have juice.
1|She can't come=because she is ill.|It was sunny,=so we went to the park.|The bag is small=but very heavy.|We played cards=and then we went to bed.
2|Although it was late,=he went on reading.|I'll write it down=so that I don't forget it.|We waited=until the rain stopped.|She cut her finger=while she was cooking.
2|Take a map=in case you get lost.|He saved money=in order to buy a bike.|I haven't seen her=since she moved to Basel.|Wash your hands=before you start to eat.
2|The shop was closed.=Therefore, we bought nothing.|The hotel was nice.=However, the food was bad.|The flat is cheap.=Moreover, it is near the station.|We were tired.=Nevertheless, we kept walking.
3|He practised every day;=as a result, he won the competition.|My sister loves horror films,=whereas I can't stand them.|She not only plays the violin=but also composes music.|Unless you wear a helmet,=you are not allowed to ride.
3|Even though she had a map,=she got lost.|He left early=so as to avoid the traffic.|By the time we got there,=the match had finished.|The task was difficult;=nevertheless, everyone completed it.
3|Because of the storm,=all flights were cancelled.|Despite the storm,=the ferry left on time.|Instead of taking the bus,=we walked along the river.|Apart from a few clouds,=the sky was clear.
`);
add('r',`
1|A florist is a person who=sells flowers.|A stable is a place where=horses live.|A compass is a thing which=shows you where north is.|That is the man whose=wife is our doctor.
1|A baker is a person who=makes bread.|A garage is a place where=you keep a car.|An umbrella is a thing which=keeps you dry.|A cyclist is someone whose=hobby or job is riding bikes.
1|I met a man who=has been to the North Pole.|That is the park where=we play football.|We have a clock which=plays music.|She is the woman whose=son is a famous skier.
2|The students who=passed the test were proud.|The country where=I was born is very flat.|The parcel which=came today is for you.|The boy whose=phone rang in class looked embarrassed.
3|His brother, who=lives in Canada, is visiting.|The castle, which=is 800 years old, is open daily.|Basel, where=three countries meet, has a big carnival.|The artist, whose=pictures I love, lives nearby.
1|A vet is a person who=treats sick animals.|A museum is a place where=you can see old things.|A dictionary is a book which=explains words.|A widow is a woman whose=husband has died.
2|The people who=live upstairs are very noisy.|The restaurant where=we had lunch was cheap.|The email which=you sent has not arrived.|The girl whose=bike I borrowed is my cousin.
3|Our teacher, who=comes from Wales, sings in a choir.|Her new phone, which=cost a lot, is already broken.|The farm where=we spent our holidays has been sold.|The family whose=house burned down is staying with us.
1|A pilot is a person who=flies planes.|A library is a place where=you can borrow books.|A fridge is a machine which=keeps food cold.|An orphan is a child whose=parents have died.
1|I have a friend who=speaks three languages.|This is the shop where=I buy my comics.|He has a watch which=also works under water.|That is the boy whose=sister is in my class.
1|A dentist is a person who=looks after your teeth.|A bakery is a shop where=bread is made.|A key is a thing which=opens a lock.|That is the girl whose=cat ran away.
2|The nurse who=looked after me was very kind.|The hotel where=we stayed had a pool.|The film which=we watched last night was boring.|The man whose=car was stolen called the police.
2|She is the singer who=won the talent show.|Summer is the season which=I like best.|Zurich is the city where=my parents met.|He is the author whose=books are famous.
3|My grandfather, who=is eighty, still goes skiing.|The museum, which=opened in May, is free.|The village where=she grew up has only one shop.|Our neighbour, whose=garden is huge, grows pumpkins.
3|The scientist whose=discovery changed medicine got a prize.|The bridge which=connects the two towns is closed.|Anyone who=arrives late must wait outside.|The room where=we have music is on the top floor.
`);
add('p',`
1|think=about the weekend|belong=to my aunt|wait=for the doctor|smile=at the camera
2|excited=about the trip|kind=to animals|ashamed=of his behaviour|popular=with teenagers
3|apologise=for the mistake|believe=in yourself|borrow something=from a neighbour|explain something=to the class
1|laugh=at the clown|look forward=to the holidays|search=for your keys|take care=of the baby
2|good=for your health|surprised=by the news|tired=of waiting|married=to a pilot
3|specialise=in children's books|depend=on your results|apply=for a job|protect someone=from the sun
1|look=at the picture|talk=to a friend|ask=for help|dream=of a holiday
1|pay=for the tickets|worry=about the test|agree=with you|arrive=at the station
1|good=at drawing|afraid=of spiders|interested=in history|different=from my sister
2|proud=of my team|angry=with her brother|famous=for its cheese|married=to a nurse
2|concentrate=on your work|succeed=in passing the exam|complain=about the noise|compare=this one with that one
2|responsible=for the project|keen=on photography|similar=to mine|full=of water
3|suffer=from hay fever|insist=on paying|consist=of three parts|result=in a delay
3|accuse someone=of stealing|prevent someone=from leaving|congratulate someone=on winning|remind someone=about the meeting
`);
add('rf',`
1|I can do it=myself.|He cut=himself with the knife.|We made the cake=ourselves.|Tom, you should be proud of=yourself.
2|The cat washes=itself.|My parents painted the house=themselves.|Mia taught=herself to knit.|Help=yourselves, everyone!
3|The computer switches=itself off.|He was talking to=himself.|I couldn't stop=myself from laughing.|Did you two enjoy=yourselves?
`);
add('t',`
1|He is at home,=isn't he?|You can drive,=can't you?|They like fish,=don't they?|She was there,=wasn't she?
1|It isn't far,=is it?|We have met,=haven't we?|Tom plays golf,=doesn't he?|I didn't tell you,=did I?
3|There is a problem,=isn't there?|Let's start,=shall we?|Open the window,=will you?|I am late,=aren't I?
`);
add('ir',`
3|“I saw a fox,” said Nina.=Nina said she had seen a fox.|“We must leave,” said the men.=The men said they had to leave.|“I may be late,” said Kim.=Kim said she might be late.|“My phone is broken,” said Leo.=Leo said his phone was broken.
`);
add('c',`
1|tall=taller|nice=nicer|beautiful=more beautiful|easy=easier
2|cheap=the cheapest|boring=the most boring|large=the largest|thin=the thinnest
3|little=less|many=more|careful=more careful|noisy=noisier
`);
})();
