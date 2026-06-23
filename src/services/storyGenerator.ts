import { CATEGORY_OPTIONS } from "@/constants";
import { Language, StoryCategory, StoryRequest } from "@/types";

/**
 * Story generation.
 *
 * Ships with a fully offline engine that assembles each story from rich banks
 * of fragments (titles + intros + adventures + endings) per category and
 * language. Because the parts are combined at random, every category yields
 * hundreds of unique stories and the user gets a different one each time.
 *
 * To use a real LLM instead (e.g. the Claude API), implement `generateWithAI`
 * and set `USE_AI = true`.
 */

const USE_AI = false;

interface StoryBank {
  titles: string[];
  intros: string[];
  quests: string[];
  endings: string[];
}

type CategoryBanks = Record<StoryCategory, StoryBank>;

/* ----------------------------- English banks ----------------------------- */

const englishBanks: CategoryBanks = {
  adventure: {
    titles: [
      "{name} and the Hidden Map",
      "{name}'s Great Treasure Hunt",
      "The Secret Cave of {name}",
      "{name} and the Whispering Hills",
      "Captain {name}'s Island Quest",
      "{name} and the Golden Key",
    ],
    intros: [
      "Early one morning, {name} found an old, dusty map tucked inside a library book. A red X marked a spot far beyond the whispering hills, with a note that read: 'Only a kind heart may find the treasure.'",
      "{name} loved exploring more than anything. So when a little paper boat floated down the stream carrying a tiny scroll, {name} knew a brand-new adventure had just begun.",
      "On the edge of a sleepy little town lived a curious child named {name}, who had always dreamed of finding something nobody else had ever seen.",
      "One breezy afternoon, the wind carried a single golden feather right into {name}'s hands. It shimmered and pointed the way toward a faraway mountain.",
      "{name} packed a small backpack — a torch, a water bottle, and a peanut-butter sandwich — and set off to discover what lay beyond the tall green trees.",
    ],
    quests: [
      "Along the dusty trail, {name} met a lost little rabbit who had wandered far from home. Instead of rushing past, {name} gently carried it back to its burrow, and the grateful rabbit hopped along as a new friend.",
      "A wide, rushing river blocked the path. {name} thought hard, then stacked smooth stones one by one to build a little bridge, stepping carefully across to the other side.",
      "Deep in the forest the trees grew so close it turned dark as night. {name} stayed brave, followed the glow of the fireflies, and found a hidden path winding through the leaves.",
      "Halfway up the hill, {name} shared the sandwich with a hungry bird. The happy bird flew ahead and showed {name} a secret shortcut through the rocks.",
      "A grumpy old troll guarded a narrow bridge, but {name} did not run away. With a warm smile and a friendly hello, {name} turned the troll's frown into a great big grin.",
      "Inside a cool, echoing cave, {name} found glittering walls and a puzzle of colored stones. Patient and clever, {name} matched them one by one until a secret door creaked open.",
    ],
    endings: [
      "At the very end of the trail there was no gold at all — only a chest full of seeds. 'Plant kindness,' whispered the wind, 'and a whole forest will grow.' So {name} did, and by morning the hills were bright with flowers. The End.",
      "{name} finally reached the treasure and shared every shining coin with the friends made along the way. The greatest adventures, {name} learned, are the ones we share. The End.",
      "As the sun set in ribbons of orange and pink, {name} headed home, pockets full of memories and a heart full of courage. The End.",
      "That night, snuggled warm in bed, {name} smiled and whispered, 'Tomorrow, another adventure.' And with happy dreams, off to sleep {name} went. The End.",
      "The map had led not to riches, but to a brand-new friend — and {name} knew that was the best treasure of all. The End.",
    ],
  },
  animals: {
    titles: [
      "{name} and the Talking Forest",
      "{name}'s Wild Friends",
      "The Day the Animals Spoke to {name}",
      "{name} and the Lost Little Fox",
      "{name} and the Brave Little Deer",
      "{name} and the Singing Birds",
    ],
    intros: [
      "Deep in a green, leafy forest lived a child named {name}, who loved animals more than anything in the world. One sunny morning a wise old owl blinked down and said, 'Good morning, {name}!' — and to everyone's surprise, the animals could talk!",
      "{name} woke to a soft tapping at the window. There sat a little sparrow with a message: the animals of the meadow needed {name}'s help today.",
      "At the bottom of {name}'s garden was a gap in the hedge, and beyond it lived a world of furry, feathery friends just waiting to meet a kind child like {name}.",
      "While walking by the pond, {name} heard a tiny voice calling for help. It was a duckling who had lost its way among the tall green reeds.",
      "{name} loved visiting the farm, where the cows mooed hello and the hens clucked good morning. But today something very special was about to happen.",
    ],
    quests: [
      "A worried squirrel told {name} that its acorns had tumbled into the stream. So {name} and a clever fox built a tiny raft of twigs and leaves and fetched every last one back.",
      "The littlest rabbit was too scared to cross the meadow. {name} held its paw, counted to three, and together they hopped across, brave as could be.",
      "A family of ducklings had lost their mother. {name} gathered them gently and, quacking softly, led them all the way back to the pond where she was waiting.",
      "High in a tree a baby bird had fallen from its nest. {name} climbed carefully, cupped it in two warm hands, and placed it safely home again.",
      "The animals were squabbling over the last juicy berries. {name} showed them how to share, and soon everyone had plenty, giggling together in the sunshine.",
      "A spotted deer had hurt its leg. {name} wrapped it with a soft leaf bandage and stayed close until the deer could leap happily once more.",
    ],
    endings: [
      "To say thank you, the animals threw a forest party with berry juice and dancing fireflies. {name} learned that every creature, big or small, has something special to share. The End.",
      "As the stars peeked out, the wise owl whispered, 'Be gentle, be brave, and always listen.' {name} promised to remember, and skipped home with a heart full of friends. The End.",
      "{name} waved goodbye to all the animal friends, knowing the forest would always be a second home. The End.",
      "That night {name} fell asleep to the faraway hoot of the owl, dreaming of the next adventure with the woodland friends. The End.",
      "The animals nuzzled {name} one by one, and {name} understood that kindness speaks a language every creature knows. The End.",
    ],
  },
  islamic: {
    titles: [
      "{name} Learns to Share",
      "{name} and the Kind Little Heart",
      "{name}'s Beautiful Good Deed",
      "{name} Says Bismillah",
      "{name} and the Thankful Day",
      "{name} and the Helping Hands",
    ],
    intros: [
      "In a cozy little town there lived a kind child named {name}. One day {name} baked warm, sweet dates with Grandmother and wondered what to do with the whole big plate.",
      "Every morning {name} loved to say 'Bismillah' before starting anything new. Today {name} woke up wondering how to make Allah happy with a good deed.",
      "{name} had been saving coins in a little clay jar for a long time. Grandmother smiled and said, 'Why not share some with those who have less, dear {name}?'",
      "It was a bright Friday morning, and {name} walked hand in hand with Baba to the masjid, the sweet sound of the adhan floating through the air.",
      "{name} found a wallet lying on the path, full of money. 'What should I do?' {name} wondered, remembering that honesty is loved by Allah.",
    ],
    quests: [
      "Grandmother said, 'The Prophet Muhammad ﷺ taught us that the best people are those who help others.' So {name} carried the plate of dates to the neighbours, sharing with everyone on the street.",
      "{name} gave a warm meal to old Mr. Yusuf, helped the children next door, and even left crumbs for the little birds. With every kind act, {name}'s heart felt lighter and happier.",
      "On the way home {name} saw an old woman struggling with heavy bags. {name} carried them all the way to her door, and she made a beautiful dua for {name}.",
      "{name} returned the lost wallet to its worried owner, who smiled and said, 'JazakAllah khair — may Allah reward you!' {name} felt prouder than ever.",
      "{name} noticed a friend sitting alone and sad, so {name} sat beside them and shared a snack. Soon both were laughing — for kindness is a gift to give freely.",
      "Before sleeping, {name} helped tidy the home, said sorry to a little brother, and folded two tiny hands to thank Allah for such a happy day.",
    ],
    endings: [
      "That evening {name} said 'Alhamdulillah' for a day full of giving, and learned that kindness shared is never less, but always more. The End.",
      "As the stars appeared, Grandmother hugged {name} and whispered, 'Good deeds are like seeds — they grow and grow.' And {name} drifted off to peaceful sleep. The End.",
      "{name} smiled, knowing that every small kindness brings barakah and makes the world a little brighter. The End.",
      "With a happy heart {name} made a quiet dua for everyone, and dreamed of doing even more good tomorrow, inshaAllah. The End.",
      "Everyone said, 'JazakAllah khair, {name}!' and {name} understood that the sweetest reward is making others smile for the sake of Allah. The End.",
    ],
  },
  fantasy: {
    titles: [
      "{name} and the Moonlight Dragon",
      "{name} and the Cloud Kingdom",
      "{name} and the Magic Garden",
      "{name} and the Sleepy Star Fairy",
      "{name} and the Rainbow Bridge",
      "{name} and the Wishing Well",
    ],
    intros: [
      "In a kingdom made of fluffy clouds, a gentle child named {name} discovered a tiny dragon who had lost its glow and could no longer fly home to the moon.",
      "At the bottom of the garden {name} found a little door no bigger than a book. Behind it sparkled a world of fairies, talking flowers, and gentle magic.",
      "One starry night a sleepy little star tumbled from the sky and landed softly on {name}'s windowsill, twinkling for help.",
      "{name} tossed a coin into the old wishing well and — splash! — up floated a friendly water sprite, ready to grant a magical adventure.",
      "A shimmering rainbow arched right down to {name}'s feet, and a tiny voice giggled, 'Come along, {name}! The Cloud Kingdom needs you!'",
    ],
    quests: [
      "'Don't worry,' said {name}, 'we'll find your sparkle together.' They journeyed past singing waterfalls and ticklish marshmallow trees, gathering glimmers of starlight in a glass jar.",
      "The magic garden had wilted because the Color Fairy was sad. {name} cheered her up with a silly dance, and the petals burst back into every color of the rainbow.",
      "A grumpy storm cloud blocked the rainbow bridge. {name} told it a funny joke, and the cloud laughed so hard it rained giggles instead of rain.",
      "{name} solved the riddle of the three glowing keys, helping a lonely unicorn unlock the gate to its sparkling meadow home.",
      "Tiny fairies were tangled in a knot of vines. With gentle fingers {name} freed them one by one, and they showered {name} with golden fairy dust.",
      "The well sprite had lost a silver bell. {name} dove through shimmering bubbles and found it gleaming at the bottom, ringing it clear and bright.",
    ],
    endings: [
      "When the jar was full, {name} poured the starlight over the little dragon and — whoosh! — it shimmered bright as a lantern, looping happily across the sky. The End.",
      "As a thank-you, the magical friends carried {name} on a moonlit ride above the sleeping world, then home to a soft, warm bed. 'Dream big,' they whispered. The End.",
      "The Cloud Kingdom sparkled once more, and {name} was named its bravest, kindest friend forever. The End.",
      "With a sprinkle of fairy dust and a happy yawn, {name} floated gently back home, magic still twinkling in both eyes. The End.",
      "{name} made one last wish — for sweet dreams — and the whole magical world whispered, 'Granted.' The End.",
    ],
  },
  space: {
    titles: [
      "Captain {name} and the Friendly Star",
      "{name}'s Trip to the Moon",
      "{name} and the Lost Little Planet",
      "Astronaut {name} and the Space Puppy",
      "{name} and the Rainbow Comet",
      "{name} and the Sleepy Sun",
    ],
    intros: [
      "Captain {name} loved looking at the night sky. One evening a little star floated down and said, 'I'm lost! Will you help me find my way back to the Milky Way?'",
      "{name} built a shiny rocket out of cardboard and dreams. With a countdown of three, two, one — blast off! — {name} zoomed up among the twinkling stars.",
      "Far above the clouds a tiny planet had rolled away from its family, and only a brave explorer like {name} could help it find its way home.",
      "While stargazing, {name} heard a soft beep-beep. It was a little space puppy in a bubble helmet, wagging its tail and asking {name} to play among the stars.",
      "The moon sent {name} a glowing invitation written in stardust: 'Please visit — we are having a moon-cheese picnic!'",
    ],
    quests: [
      "{name} zoomed past the giggling planet Jupiter and bounced gently on the rings of Saturn as if they were a giant trampoline.",
      "Using a map of constellations, {name} connected the dots from the Big Dipper all the way home, guiding the little star back to its sparkling family.",
      "A shower of shooting stars whizzed by, and {name} caught them in a net, hanging them up to light the dark and quiet sky.",
      "The space puppy floated too far away, so {name} flew the rocket in loops and swirls and scooped it safely back inside with a happy bark.",
      "{name} helped the sleepy sun find its blanket of clouds so it could rest, and promised to wake it gently in the morning for a brand-new day.",
      "On a tiny red planet {name} planted a single green seed, then watched in wonder as it grew into the very first flower in all of space.",
    ],
    endings: [
      "{name} guided the little star safely home, and the whole galaxy twinkled 'thank you!' Then Captain {name} flew back to Earth and a cozy, waiting bed. The End.",
      "Back on Earth, {name} looked up at the brightest star — now winking hello every single night. The End.",
      "The planets spun a happy dance, and {name} was given a shining medal made of pure moonlight. The End.",
      "With the space puppy curled up close, {name} drifted home through a sky full of sleepy, smiling stars. The End.",
      "{name} yawned a great big yawn, and the moon tucked a blanket of starlight around the whole world. Goodnight, space. The End.",
    ],
  },
};

/* ------------------------------- Urdu banks ------------------------------- */

const urduBanks: CategoryBanks = {
  adventure: {
    titles: [
      "{name} اور چھپا ہوا خزانہ",
      "{name} کی مہم جوئی",
      "{name} اور پراسرار غار",
      "{name} اور سنہری چابی",
    ],
    intros: [
      "ایک صبح {name} کو ایک پرانا نقشہ ملا جس پر سرخ نشان بنا تھا اور لکھا تھا: 'خزانہ صرف نیک دل کو ملے گا۔'",
      "{name} کو سیر و سیاحت بہت پسند تھی۔ جب ایک کاغذی کشتی میں ننھا پیغام بہہ کر آیا تو {name} سمجھ گیا کہ ایک نئی مہم شروع ہونے والی ہے۔",
      "بستی کے کنارے رہنے والا {name} ہمیشہ کچھ نیا دریافت کرنے کا خواب دیکھتا تھا۔",
      "ایک دن ہوا ایک سنہری پر اُڑا کر {name} کے ہاتھ میں لے آئی، جو دور پہاڑ کی طرف اشارہ کر رہا تھا۔",
    ],
    quests: [
      "راستے میں {name} کو ایک گم شدہ خرگوش ملا۔ {name} نے اُسے پیار سے اُٹھایا اور اُس کے گھر تک پہنچا دیا۔",
      "ایک تیز دریا راستے میں حائل تھا۔ {name} نے ایک ایک پتھر رکھ کر چھوٹا سا پل بنایا اور احتیاط سے پار ہو گیا۔",
      "گھنے جنگل میں اندھیرا چھا گیا، مگر {name} بہادر رہا اور جگنوؤں کی روشنی میں راستہ ڈھونڈ لیا۔",
      "{name} نے اپنا کھانا ایک بھوکے پرندے کے ساتھ بانٹا، اور خوش ہو کر پرندے نے اُسے ایک چھوٹا راستہ دکھا دیا۔",
      "ایک غار میں رنگ برنگے پتھروں کی پہیلی تھی۔ {name} نے صبر سے اُنہیں ملایا اور ایک خفیہ دروازہ کھل گیا۔",
    ],
    endings: [
      "راستے کے آخر میں سونا نہیں بلکہ بیجوں سے بھرا صندوق تھا۔ ہوا نے کہا: 'محبت بوؤ گے تو جنگل اُگے گا۔' {name} نے بیج بو دیے اور صبح پہاڑیاں پھولوں سے بھر گئیں۔ ختم شد۔",
      "{name} نے خزانہ اپنے نئے دوستوں کے ساتھ بانٹا اور سیکھا کہ سب سے بڑی خوشی بانٹنے میں ہے۔ ختم شد۔",
      "سورج ڈھلتے ہی {name} خوشی خوشی گھر لوٹا، دل ہمت اور یادوں سے بھرا ہوا تھا۔ ختم شد۔",
      "اُس رات نرم بستر میں {name} مسکرایا اور بولا: 'کل ایک اور مہم!' اور پیاری نیند سو گیا۔ ختم شد۔",
    ],
  },
  animals: {
    titles: [
      "{name} اور بولتا جنگل",
      "{name} کے جنگلی دوست",
      "{name} اور ننھی لومڑی",
      "{name} اور گاتے پرندے",
    ],
    intros: [
      "ہرے بھرے جنگل میں {name} رہتا تھا جسے جانوروں سے بہت پیار تھا۔ ایک صبح ایک دانا اُلّو بولا: 'صبح بخیر {name}!' اور سب جانور بات کرنے لگے!",
      "{name} کی کھڑکی پر ایک ننھی چڑیا نے دستک دی — آج جنگل کے جانوروں کو {name} کی مدد چاہیے تھی۔",
      "{name} کے باغ کے آخر میں ایک سوراخ تھا، جس کے پار رویں دار اور پردار دوستوں کی دنیا بستی تھی۔",
      "تالاب کے پاس {name} نے ایک ننھی آواز سنی — ایک بطخ کا بچہ راستہ بھول کر سرکنڈوں میں پھنسا ہوا تھا۔",
    ],
    quests: [
      "ایک پریشان گلہری کے بادام دریا میں گر گئے۔ {name} اور ایک ہوشیار لومڑی نے ٹہنیوں کا بیڑا بنا کر سب واپس نکال لیے۔",
      "سب سے چھوٹا خرگوش میدان پار کرنے سے ڈرتا تھا۔ {name} نے اُس کا ہاتھ تھاما اور دونوں بہادری سے پار ہو گئے۔",
      "بطخ کے بچے اپنی ماں سے بچھڑ گئے تھے۔ {name} نے نرمی سے اُنہیں جمع کیا اور تالاب تک پہنچا دیا۔",
      "ایک درخت پر چڑیا کا بچہ گھونسلے سے گر گیا۔ {name} نے احتیاط سے چڑھ کر اُسے واپس گھونسلے میں رکھ دیا۔",
      "ایک ہرن کی ٹانگ زخمی تھی۔ {name} نے نرم پتے کی پٹی باندھی اور اُس کے ساتھ رہا یہاں تک کہ وہ پھر سے کودنے لگا۔",
    ],
    endings: [
      "شکریے کے طور پر جانوروں نے دعوت رکھی۔ {name} نے سیکھا کہ ہر جاندار، چھوٹا ہو یا بڑا، کچھ خاص رکھتا ہے۔ ختم شد۔",
      "ستارے نکلے تو اُلّو نے کہا: 'نرم دل رہو، بہادر بنو، اور سنو۔' {name} وعدہ کر کے خوشی سے گھر لوٹا۔ ختم شد۔",
      "{name} نے سب دوستوں کو الوداع کہا، یہ جانتے ہوئے کہ جنگل ہمیشہ اُس کا دوسرا گھر رہے گا۔ ختم شد۔",
      "اُس رات {name} اُلّو کی دور سے آتی آواز سنتے سنتے سو گیا اور نئے خوابوں میں کھو گیا۔ ختم شد۔",
    ],
  },
  islamic: {
    titles: [
      "{name} نے بانٹنا سیکھا",
      "{name} اور نیک دل",
      "{name} کا خوبصورت نیک کام",
      "{name} اور شکر کا دن",
    ],
    intros: [
      "ایک پیارے قصبے میں نیک بچہ {name} رہتا تھا۔ ایک دن اُس نے دادی کے ساتھ میٹھی کھجوریں بنائیں اور سوچا کہ اِس بھری پلیٹ کا کیا کرے۔",
      "ہر صبح {name} 'بسم اللہ' کہہ کر کام شروع کرتا۔ آج وہ سوچ رہا تھا کہ کون سا نیک کام کر کے اللہ کو خوش کرے۔",
      "{name} نے مٹی کے گلک میں کافی سکے جمع کیے تھے۔ دادی مسکرائیں: 'کیوں نہ کچھ ضرورت مندوں کو دے دو، {name}؟'",
      "جمعہ کی روشن صبح {name} ابا کا ہاتھ تھامے مسجد گیا، اور اذان کی پیاری آواز فضا میں گونج رہی تھی۔",
    ],
    quests: [
      "دادی نے کہا: 'نبی محمد ﷺ نے فرمایا کہ بہترین لوگ وہ ہیں جو دوسروں کی مدد کریں۔' تو {name} نے کھجوروں کی پلیٹ پڑوسیوں میں بانٹ دی۔",
      "{name} نے بوڑھے یوسف چاچا کو کھانا دیا، ساتھ والے بچوں کی مدد کی اور پرندوں کے لیے دانے بھی ڈالے۔ ہر نیکی سے اُس کا دل ہلکا ہوتا گیا۔",
      "گھر جاتے ہوئے {name} نے ایک بوڑھی خاتون کے بھاری تھیلے اُٹھائے اور اُن کے گھر تک پہنچائے۔ خاتون نے {name} کے لیے دعا کی۔",
      "{name} کو ایک گری ہوئی تھیلی ملی۔ اُس نے ایمانداری سے اُس کے مالک کو لوٹا دی، جس نے کہا: 'جزاک اللہ خیر!'",
      "{name} نے ایک اداس دوست کے پاس بیٹھ کر اپنا کھانا بانٹا، اور تھوڑی دیر میں دونوں ہنسنے لگے۔",
    ],
    endings: [
      "اُس شام {name} نے 'الحمد للہ' کہا اور سیکھا کہ بانٹی ہوئی نیکی کبھی کم نہیں ہوتی، بڑھتی ہے۔ ختم شد۔",
      "ستارے نکلے تو دادی نے {name} کو گلے لگا کر کہا: 'نیکیاں بیج کی طرح بڑھتی ہیں۔' اور {name} سکون سے سو گیا۔ ختم شد۔",
      "{name} مسکرایا، یہ جان کر کہ ہر چھوٹی نیکی برکت لاتی ہے اور دنیا کو روشن کرتی ہے۔ ختم شد۔",
      "سب نے کہا: 'جزاک اللہ خیر، {name}!' اور {name} سمجھ گیا کہ سب سے پیارا انعام دوسروں کو خوش کرنا ہے۔ ختم شد۔",
    ],
  },
  fantasy: {
    titles: [
      "{name} اور چاندنی ڈریگن",
      "{name} اور بادلوں کی سلطنت",
      "{name} اور جادوئی باغ",
      "{name} اور خواہشوں کا کنواں",
    ],
    intros: [
      "بادلوں سے بنی سلطنت میں نرم دل {name} کو ایک ننھا ڈریگن ملا جس کی چمک کھو گئی تھی اور وہ چاند پر گھر نہیں جا سکتا تھا۔",
      "باغ کے آخر میں {name} کو ایک ننھا دروازہ ملا، جس کے پیچھے پریوں اور بولتے پھولوں کی دنیا چمک رہی تھی۔",
      "ایک ستاروں بھری رات ایک ننھا ستارہ آسمان سے گر کر {name} کی کھڑکی میں آ گرا اور مدد مانگنے لگا۔",
      "{name} نے کنویں میں سکہ ڈالا اور — چھپاک! — ایک دوست پانی پری نمودار ہوئی، جو ایک جادوئی مہم کے لیے تیار تھی۔",
    ],
    quests: [
      "'فکر نہ کرو،' {name} نے کہا، 'ہم تمہاری چمک ڈھونڈیں گے۔' وہ گاتے آبشاروں سے گزرے اور ایک مرتبان میں ستاروں کی روشنی جمع کی۔",
      "جادوئی باغ مرجھا گیا تھا کیونکہ رنگ پری اداس تھی۔ {name} نے مزے دار رقص کر کے اُسے ہنسایا اور پھول ہر رنگ میں کھل اُٹھے۔",
      "ایک چڑچڑے بادل نے پل روک رکھا تھا۔ {name} نے ایک لطیفہ سنایا اور بادل اتنا ہنسا کہ بارش کی جگہ قہقہے برسنے لگے۔",
      "ننھی پریاں بیلوں میں اُلجھ گئی تھیں۔ {name} نے نرمی سے ایک ایک کو آزاد کیا اور اُنہوں نے سنہری جادوئی دھول نچھاور کی۔",
      "{name} نے تین چمکتی چابیوں کی پہیلی حل کی اور ایک تنہا یونیکورن کے لیے اُس کے میدان کا دروازہ کھول دیا۔",
    ],
    endings: [
      "جب مرتبان بھر گیا تو {name} نے روشنی ڈریگن پر ڈالی اور — جھم! وہ لالٹین کی طرح چمک اُٹھا اور آسمان میں چکر کاٹنے لگا۔ ختم شد۔",
      "شکریے میں جادوئی دوستوں نے {name} کو چاندنی کی سیر کرائی اور نرم بستر تک پہنچایا۔ 'بڑے خواب دیکھو،' اُنہوں نے کہا۔ ختم شد۔",
      "بادلوں کی سلطنت پھر سے چمک اُٹھی اور {name} ہمیشہ کے لیے اُس کا بہادر دوست بن گیا۔ ختم شد۔",
      "ایک چٹکی جادوئی دھول کے ساتھ {name} نرمی سے گھر لوٹا، آنکھوں میں جادو ابھی بھی جگمگا رہا تھا۔ ختم شد۔",
    ],
  },
  space: {
    titles: [
      "کیپٹن {name} اور دوست ستارہ",
      "{name} کا چاند کا سفر",
      "{name} اور کھویا ہوا سیارہ",
      "خلا باز {name} اور خلائی پلا",
    ],
    intros: [
      "کیپٹن {name} کو رات کا آسمان دیکھنا پسند تھا۔ ایک شام ایک ننھا ستارہ بولا: 'میں کھو گیا ہوں! کیا تم مجھے کہکشاں تک پہنچاؤ گے؟'",
      "{name} نے گتے اور خوابوں سے راکٹ بنایا۔ تین، دو، ایک — اُڑان! — اور {name} جگمگاتے ستاروں میں پہنچ گیا۔",
      "بادلوں سے اوپر ایک ننھا سیارہ اپنے خاندان سے بچھڑ گیا تھا، اور صرف {name} جیسا بہادر ہی اُسے گھر پہنچا سکتا تھا۔",
      "ستارے دیکھتے ہوئے {name} نے بیپ بیپ سنی — ایک ننھا خلائی پلا بلبلے والے ہیلمٹ میں دم ہلا رہا تھا۔",
    ],
    quests: [
      "{name} ہنستے ہوئے مشتری کے پاس سے گزرا اور زحل کے حلقوں پر ٹرامپولین کی طرح اُچھلا۔",
      "ستاروں کے نقشے کی مدد سے {name} نے ننھے ستارے کو اُس کے چمکتے خاندان تک پہنچا دیا۔",
      "شہابیوں کی بارش ہوئی اور {name} نے اُنہیں جال میں پکڑ کر اندھیری خلا کو روشن کر دیا۔",
      "خلائی پلا دور نکل گیا، تو {name} نے راکٹ گھما کر اُسے واپس اندر لے لیا اور پلا خوشی سے بھونکا۔",
      "ایک ننھے سرخ سیارے پر {name} نے ایک بیج بویا اور حیرت سے دیکھا کہ پوری خلا کا پہلا پھول کھل اُٹھا۔",
    ],
    endings: [
      "{name} نے ننھے ستارے کو گھر پہنچایا اور ساری کہکشاں 'شکریہ' کہہ کر جگمگا اُٹھی۔ پھر کیپٹن {name} زمین پر اپنے بستر پر لوٹ آیا۔ ختم شد۔",
      "زمین پر واپس {name} نے سب سے روشن ستارے کو دیکھا — جو اب ہر رات اُسے ہیلو کہتا ہے۔ ختم شد۔",
      "سیاروں نے خوشی کا رقص کیا اور {name} کو چاندنی کا چمکتا تمغہ دیا گیا۔ ختم شد۔",
      "خلائی پلے کو ساتھ لیے {name} نیند بھرے مسکراتے ستاروں کے بیچ گھر لوٹ آیا۔ ختم شد۔",
    ],
  },
};

const banksByLanguage: Record<Language, CategoryBanks> = {
  en: englishBanks,
  ur: urduBanks,
};

/** Returns the display label + emoji for a category. */
export function categoryMeta(category: StoryCategory) {
  return (
    CATEGORY_OPTIONS.find((c) => c.value === category) ?? CATEGORY_OPTIONS[0]
  );
}

/** Fill template placeholders with the child's details. */
function fill(text: string, req: StoryRequest): string {
  return text
    .replace(/\{name\}/g, req.childName)
    .replace(/\{age\}/g, String(req.age));
}

/** Pick a random element from a non-empty array. */
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Pick a random element different from `not` when possible. */
function pickDifferent<T>(arr: T[], not: T): T {
  if (arr.length <= 1) return arr[0];
  let value = pick(arr);
  let guard = 0;
  while (value === not && guard < 12) {
    value = pick(arr);
    guard += 1;
  }
  return value;
}

// Remembers the last title shown per language+category to avoid back-to-back
// repeats of the same story.
const lastTitleByKey: Record<string, string> = {};

/** Optional hook for a real LLM backend (e.g. the Claude API). */
async function generateWithAI(_req: StoryRequest): Promise<{
  title: string;
  content: string;
}> {
  throw new Error("AI generation not configured. Set USE_AI=false.");
}

/**
 * Generate a story for the given request by assembling a random combination
 * of fragments. Resolves with a title + multi-paragraph content.
 */
export async function generateStory(
  req: StoryRequest,
): Promise<{ title: string; content: string }> {
  if (USE_AI) {
    return generateWithAI(req);
  }

  const bank = banksByLanguage[req.language][req.category];
  const key = `${req.language}:${req.category}`;

  const titleTemplate = pickDifferent(bank.titles, lastTitleByKey[key]);
  lastTitleByKey[key] = titleTemplate;

  const intro = pick(bank.intros);
  const quest1 = pick(bank.quests);
  const quest2 = pickDifferent(bank.quests, quest1);
  const ending = pick(bank.endings);

  const title = fill(titleTemplate, req);
  const content = [intro, quest1, quest2, ending]
    .map((part) => fill(part, req))
    .join("\n\n");

  // Small artificial delay so the loading state feels intentional.
  await new Promise((resolve) => setTimeout(resolve, 600));

  return { title, content };
}
