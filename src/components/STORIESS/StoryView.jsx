
import React from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
// import storiesData from "./storiesData"; 
import "./StoryView.css";

//  const StoryView = () => {



const StoryView = () => {

  const storiesData = [

    {
      id: 1,
      title: "Tangeld",
      likes: 43,
      coverImg:
        "https://i.pinimg.com/1200x/95/fc/1c/95fc1cfd3357164aaefb50e31734740e.jpg",
      middleImg:
        "https://i.pinimg.com/1200x/95/fc/1c/95fc1cfd3357164aaefb50e31734740e.jpg",
      intro:
        "Once upon a time, there was a little girl named Rapunzel. She lived in a tall, tall tower with no door, just one window at the very top. A mean witch kept her there and wouldn’t let her go outside to play.",

      part1: `Rapunzel had very, very long hair. It was golden and shiny, like the sun. The witch would climb up to the tower by saying, “Rapunzel, Rapunzel, let down your hair!” And Rapunzel would let her long hair fall out of the window so the witch could climb up.One day, a prince was walking by the tower. He heard Rapunzel singing a sweet song. Her voice was so pretty that the prince wanted to see her. He hid and watched the witch call out, “Rapunzel, Rapunzel, let down your hair!” The prince saw the witch climb up Rapunzel’s hair and got an idea.The next day, after the witch left, the prince went to the tower and said, “Rapunzel, Rapunzel, let down your hair!” Rapunzel thought it was the witch, so she let her hair down, and the prince climbed up to see her. `,

      part2: `Rapunzel was surprised to see the prince but happy to have a friend. They talked and laughed. The prince told Rapunzel he would help her escape from the tower.The next day, when the witch came back, she found out what had happened and got very mad. But Rapunzel and the prince were brave! The prince helped Rapunzel escape from the tower. They ran far away to a beautiful place where Rapunzel was free.And they lived happily ever after, laughing and playing in the sunshine every day.
            
            The end!`
    },

    {
      id: 2,
      title: "Goldilocks and the Three Bears",
      likes: 101,
      coverImg:
        "https://www.readthetale.com/wp-content/uploads/2024/01/goldilocks-and-3-bears.webp",

      middleImg: "https://www.readthetale.com/wp-content/uploads/2024/01/goldilocks-and-3-bears.webp",

      intro:
        "Once upon a time, in a cozy little cottage deep in the woods with flower pots on the windowsill and smoke curling from a red chimney, lived a family of bears.",
      part1:
        " Papa Bear, with his big deep voice, Mama Bear, who wore a warm apron, and Baby Bear, who had a giggly laugh, were a happy trio. They loved going on forest walks, picking berries, and spending time together.One sunny morning, the bears decided to go for a stroll while their hot porridge cooled. As they wandered through the forest path, humming a happy tune, a curious little girl named Goldilocks was exploring nearby.Goldilocks had golden curls that bounced as she skipped along. She was tired and hungry from her adventure when she noticed a sweet little cottage tucked between tall trees. The door was open just a crack, and the delicious smell of porridge floated out.She peeked inside.. “Hello?” she called softly. No one answered.Inside, she saw a cozy room with three bowls of steaming porridge on the table. Her tummy rumbled.She tasted the first bowl — Papa Bear’s. “Ouch! Too hot!” she cried.She tried the second bowl — Mama Bear’s. “Brrr! Too cold.”   Then she tasted the third — Baby Bear’s. “Mmm, just right!” She smiled and ate every bite. With a full belly, Goldilocks looked around and saw three chairs by the crackling fireplace.She sat in the first chair — Papa Bear’s. “Too big!”She tried the second — Mama Bear’s. “Too squishy!”Then she sat in Baby Bear’s little wooden chair. “Just right!” she giggled, wiggling and rocking.But suddenly — CRACK! The chair broke into pieces!",

      part2:
        " Goldilocks stood up quickly, gasping. “Oh no…”Feeling sleepy, she climbed the stairs and found three beds in a snug little bedroom.Papa Bear’s bed was too hard. Mama Bear’s was too soft. But Baby Bear’s bed felt just right. She curled up under the covers and soon drifted into a deep sleep.Not long after, the bear family returned home.Mama Bear gasped, “Someone’s been eating our porridge!” Papa Bear said, “Someone’s been sitting in my chair!”“And someone broke mine!” Baby Bear cried. He looked at the broken pieces and his eyes filled with tears. “That was my favorite chair…”Suddenly, they heard a soft snore from upstairs. The bears tiptoed up and peeked into the bedroom.“There she is,” whispered Mama Bear.“Sleeping in my bed!” Baby Bear said. Mama Bear gently woke her. “Excuse me, little girl.”Goldilocks sat up with a fright. Three bears stood by the bed! But they didn’t look angry — just surprised.“I’m so sorry!” she said, eyes wide. “I didn’t mean to break anything. I didn’t know someone lived here…”Baby Bear looked at her and wiped his eyes. “You really didn’t mean to?”“No,” she said. “Your chair was perfect. I shouldn’t have used it without asking.” The bears saw that she meant it. Papa Bear nodded. “Next time, it’s important to ask before you touch someone else’s things.”Goldilocks nodded. “I understand now.”Mama Bear smiled warmly. “Would you like to join us for a fresh bowl of porridge?”Goldilocks smiled. “Yes, please.”And so, they all sat together at the table with new bowls of porridge. Baby Bear even showed her his favorite stuffed bear, and Goldilocks promised to visit again — this time, with a knock on the door. From that day on, Goldilocks and the bear family became good friends. And Goldilocks never forgot what she learned: always respect others’ homes, and it’s never too late to say you’re sorry.          The End!"
    },


    {
      id: 3,
      title: "The Talking Library",
      likes: 101,
      coverImg:
        "https://www.readthetale.com/wp-content/uploads/2025/05/The-Talking-Library.jpg",

      middleImg: "https://www.readthetale.com/wp-content/uploads/2025/05/The-Talking-Library.jpg",

      intro:
        "Sofia loved books more than anything. She loved the smell of them, the feel of their pages, and most of all, the amazing adventures inside. One rainy afternoon, as she walked home from school, she noticed a small, twisty path she had never seen before. ",
      part1:
        " At the end of the path was an old building with a sign that read: THE TALKING LIBRARYSofia’s eyes widened. Talking library? she thought. She stepped inside, and her mouth dropped open. Rows and rows of books lined the walls, and the moment she walked in, she heard whispers all around her.“Welcome!” said a deep voice.Sofia looked around. “Who said that?”A bright red book on a shelf wiggled. “We all talk here! I’m Pirates of the Seven Seas. Do you want to hear my story?” “Wow!” Sofia cried. “Yes, please!”She pulled the book down and sat in a cozy chair. As soon as she opened it, the book whispered its tale, as if tiny voices were floating out of the pages. Everywhere she went in the library, books whispered—jungle adventures, fairy tales, space journeys, and mystery stories.Sofia was so enchanted that she didn’t notice the rainstorm outside turning into a thunderstorm. Suddenly—BOOM! The power went out, and the lights flickered off. Sofia ran to the door, but it was stuck. She was locked inside! She felt a bit scared until the books whispered, “Don’t worry, Sofia. You’re safe here.”But then another voice cried out. It was coming from the very back of the library.“Oh no!” it wailed. “My chapter is missing! Without it, my story is broken!”Sofia hurried to the back and found a golden book glowing faintly. The title was The Magical Adventure. The book was shaking.“My most important chapter is gone!” the book said. “It’s the chapter where the hero finds the treasure. Without it, my story will never be complete.”",
      part2:
        "Sofia took a deep breath. “Don’t worry. I’ll help you find it. But I can’t do it alone.”At that moment, characters from other books began to pop out of their pages! There was Captain Bella from the pirate book, Sir Cedric the Knight from a dragon story, and Luna the Fairy from a fairy tale.“We’ll help too!” they said.The books whispered, “The missing chapter must have blown away during the storm. It might be hiding somewhere in the library.”Sofia and her new friends began to search. Captain Bella used her spyglass to look high on the shelves. Sir Cedric moved heavy books aside with his strong arms. Luna flew up to check between the rafters.Suddenly, Luna called out, “I see a fluttering page stuck in the ceiling fan!”But the fan was too high up for any of them to reach.Sofia thought hard. “Luna, can you sprinkle some fairy dust to lift me up?”Luna smiled and sprinkled sparkling dust over Sofia. Slowly, Sofia floated up like a balloon! She carefully reached out and grabbed the page.“I got it!” she cheered, floating back down.Sofia smiled and waved goodbye. As she stepped out into the fresh morning air, she looked back at the Talking Library and whispered, “I’ll be back soon.”And she kept her promise, returning many times for new adventures with her magical book friends. The End."
    },


    {
      id: 4,
      title: "The Lion King",
      likes: 101,
      coverImg:
        "https://www.readthetale.com/wp-content/uploads/2024/08/the-lion-king-bedtime-story2.jpg",

      middleImg: "https://www.readthetale.com/wp-content/uploads/2024/01/goldilocks-and-3-bears.webp",

      intro:
        "Once upon a time, in the heart of a vast savanna glowing in golden sunlight, lived a little lion cub named Simba. Simba wasn’t just any cub; he was a prince, destined to be king one day.",
      part1:
        " His father, Mufasa, the mighty lion with a mane like a crown, ruled the land with wisdom and kindness. He taught Simba all about the Circle of Life, a beautiful way of explaining how everything in the world was connected. Just like the sun sets to make way for the moon and the grass feeds the zebras, everything had its place and purpose.Simba’s best friend was Nala, a playful little lioness with fur as golden as the setting sun. Together, they explored the savanna, chased butterflies, and pounced on imaginary enemies. They were inseparable, two little adventurers with the whole world ahead of them.One day, Simba’s sneaky uncle, Scar, a cunning lion with a dark mane, decided he wanted to be king instead of Simba. He tricked Simba and his father into a dangerous stampede of wildebeests. Mufasa, trying to save Simba, got caught in the rushing herd and was tragically lost. Simba was very sad and scared. He ran away from the Pride Lands, his home, feeling alone. He stumbled into a lush jungle, far away from everything he knew. There, he was found by Timon and Pumbaa, a meerkat and a warthog who lived by the motto “Hakuna Matata” – no worries! Timon and Pumbaa, though different from Simba, cared for him like family. They taught him to forget his past and enjoy the carefree life in the jungle. Simba grew bigger and stronger, forgetting his royal lineage and the responsibility that came with it.Years passed, and Simba became a handsome young lion. One day, while chasing a clever bug named Rafiki, the wise mandrill who served as the royal advisor, Simba bumped into Nala, now a beautiful lioness. Nala, surprised to see Simba, was happy but also worried.",
      part2:
        "She saw that Simba had forgotten his past and the troubles the Pride Lands faced. Scar, the mean uncle, had become king and turned the once flourishing land into a barren wasteland. Scar’s time as king was marked by laziness, selfishness, and not caring about the Circle of Life.Nala begged Simba to come back and be the true king. Simba, unsure at first, remembered the things his father taught him and the pride he felt being Mufasa’s son. He realized he couldn’t ignore his responsibility and let Scar keep ruining the Pride Lands. With new courage and Nala by his side, Simba journeyed back home. He met with Rafiki, who reminded him of who he truly was – a future king. Rafiki also showed Simba his reflection in the water, where he saw his father’s eyes staring back.Simba understood. He was Mufasa’s son, and the future king. He couldn’t let fear stop him anymore. He had to fight for what was right, not just for himself, but for the whole Pride Lands.Simba returned with a roar, challenging Scar for the kingship. A big fight happened, Simba remembering his training and fighting with the courage of a true king. Scar, weakened by years of laziness, was eventually defeated.With Scar gone, Simba climbed up Pride Rock, the symbol of royalty. He looked over the land, once barren but now hopeful for a better future. Nala stood beside him, and together, they began to fix the damage Scar had caused.Simba, remembering the Circle of Life, knew everyone had a role to play. He restored the balance in the Pride Lands, allowing the animals to live in peace and harmony. Simba became a wise and fair king, just like his father. And so, the little lion cub who once ran away, scared and alone, returned as a strong and responsible leader. He had learned that facing your fears, honoring your family, and understanding the Circle of Life were the true marks of a king. The End!"
    },


    {
      id: 5,
      title: "The Snowflake Fairy ❄️",
      likes: 101,
      coverImg:
        "https://www.readthetale.com/wp-content/uploads/2025/11/Snowflake-Fairy.png",

      middleImg: "https://www.readthetale.com/wp-content/uploads/2024/01/goldilocks-and-3-bears.webp",

      intro:
        "High above the clouds lived a tiny fairy named Fern, the Snowflake Fairy. Every winter, when the air turned frosty, Fern came out with her silver paintbrush and painted snowflakes in beautiful patterns. No two were ever the same..",
      part1:
        " Some snowflakes got swirls.Some got stars.Some got little hearts hidden inside.Then Fern would release them into the wind and watch them tumble down to Earth like glitter from the sky.Fern loved her job. She loved seeing children press their faces to windows, trying to catch snowflakes on their tongues. She loved hearing people gasp, “Look how beautiful!” even though they didn’t know she was the one who painted them. One December morning, as Fern was painting snowflakes over the town of Silver Pine, she twirled happily in the air — a little too happily.Her fingers slipped.Her paintbrush tumbled out of her hands and dropped straight through a gap in the clouds.Fern gasped. “No, no, no! My brush!”Without the brush, snowflakes would fall plain and blank — just white little blobs with no patterns, no magic. Fern darted down after it, but she couldn’t fly lower than the cloud line. Fairy magic couldn’t reach the ground.She sat on the edge of the cloud and cried softly as plain snow began to fall onto the town below. ❄️ ❄️ ❄️ ❄️ ❄️ Down on the ground, a girl named Mia stepped outside to catch the first snow of winter. She twirled in her boots and held out her mitten.But when the snowflake landed on her glove, she frowned. “It looks… blank,” she whispered.Mia bent down and noticed something half-buried in the snow. It was tiny — no bigger than a toothpick — and it shimmered like silver moonlight.A paintbrush.She picked it up and held it close. “This isn’t normal,” she said. “This feels like magic.”",
      part2:
        "That night, she took a sheet of dark paper and gently touched the brush to it. A white snowflake pattern appeared — sparkling and perfect. Mia gasped.“This must belong to a snow fairy!”She ran to the window, searching the sky. High above the clouds, Fern saw her — a girl holding up the paintbrush as if asking, Is this yours?Fern jumped up and down excitedly and waved.“I think someone needs help,” Mia whispered.❄️ ❄️ ❄️ ❄️ ❄️ The next morning, Mia bundled up and ran outside. She pointed the paintbrush to the sky and swirled it gently.A snowflake drifted out — more beautiful than any she had ever seen.Fern cheered from above. Mia laughed.Together — one in the clouds, one on the ground — they painted snowflakes across the whole sky.Mia twirled her arm to make big snowflakes.Fern added the tiny details.Hearts, stars, spirals, snow animals, dancing patterns — magic filled the air. Soon people in the town started coming outside.“Look at the snow!” “I’ve never seen anything like it!” “It’s beautiful!”Children held out their hands to catch snowflakes. Adults stopped and stared in wonder. Even dogs looked up, watching the shimmering swirls in the sky.Fern pointed to the church clock — it was almost Christmas Eve. She mimed a hug and waved goodbye.Mia understood. It was time for Fern to go finish her winter work. She lifted the paintbrush and blew on it gently, like blowing out a candle.A soft wind rose from the clouds — the brush lifted from her hand and floated up, up, up.Fern caught it and twirled happily. She bowed to Mia in midair before disappearing into the snowy sky.❄️ ❄️ ❄️ ❄️ ❄️On Christmas Eve, snowflakes fell thicker than ever. Mia sat by the window with a mug of hot chocolate. She whispered, “Happy Christmas, Fern. Thank you.” A snowflake drifted down and landed on the glass right in front of her.It had a tiny heart inside.Mia smiled. “You’re welcome.”And from that winter on, every time snow fell over Silver Pine, Mia looked up at the sky and wondered if Fern was painting just for her. The end."
    },


    {
      id: 6,
      title: "The Holiday Time-Traveler",
      likes: 101,
      coverImg:
        "https://www.readthetale.com/wp-content/uploads/2024/08/The-Holiday-Time-Traveler.jpg",

      middleImg: "https://www.readthetale.com/wp-content/uploads/2024/01/goldilocks-and-3-bears.webp",

      intro:
        "On a snowy Christmas Eve, 7-year-old Sophie was exploring her Grandpa’s attic. She loved the attic’s treasure trove of old toys, books, and mysterious gadgets. That night, she found something extraordinary: a small, gold pocket watch with a shimmering snowflake on its cover.",
      part1:
        " “What’s this?” Sophie wondered aloud. She opened the watch, and a soft, magical glow filled the attic. Suddenly, she heard a tiny voice.“Welcome, traveler!”Sophie spun around. “Who said that?” “I did!” the voice said cheerfully. A tiny figure appeared in the light of the watch—a shimmering elf no taller than Sophie’s hand. “I’m Tinker, the Keeper of Holiday Time. This watch can take you to Christmases of the past, present, or future.”Sophie’s eyes widened. “Really? Can I try it?” “Of course!” said Tinker. “Where would you like to go first?”Sophie thought for a moment. “Take me to Christmas in the past!” Tinker waved his tiny wand, and the attic disappeared. Sophie found herself in a bustling town square from long ago. Snow fell gently as people in old-fashioned clothes gathered around a large Christmas tree. Children laughed, holding handmade wooden toys, and a choir sang carols. “This is beautiful,” Sophie said. But then she noticed a little boy sitting alone on a bench, looking sad. “Why is he all alone?” Sophie asked Tinker.“Let’s find out,” Tinker replied.Sophie approached the boy. “Hi, I’m Sophie. Are you okay?”The boy looked up. “I wanted to make my sister a gift, but I don’t have anything to give her,” he said.",
      part2:
        "Sophie smiled. “I have an idea!” She found some pinecones and string nearby and showed him how to make a beautiful pinecone ornament. The boy’s face lit up.“Thank you!” he said, running off to show his sister.Tinker appeared. “Time to visit another Christmas!”Before Sophie could reply, the pocket watch glowed again. This time, she was in her own living room. But it wasn’t the same—it was Christmas morning, and she saw herself opening a pile of presents.“Wow, I got so many gifts,” Sophie said. Then she noticed her little brother Max sitting nearby, holding a single toy.! “I didn’t realize Max only got one gift,” Sophie whispered.Tinker nodded. “Sometimes, seeing things from another view helps us understand.”“I’ll make sure Max feels special this Christmas,” Sophie said firmly.“Good,” Tinker replied. “Ready for one last stop?”Sophie nodded, and the watch glowed one final time. She found herself in a futuristic world where robots decorated trees and holograms played carols. It was exciting, but something felt missing. Sophie wandered until she found a group of children sitting together, sharing stories and handmade gifts. They laughed and sang, and Sophie felt warmth spread through her. “This is what makes Christmas magical,” she said. “It’s about being together.” The glow returned, and Sophie was back in the attic, holding the watch. Tinker smiled. “You’re a true holiday time-traveler now. Merry Christmas, Sophie!”As the glow faded, Sophie hugged the watch close. She couldn’t wait to share what she’d learned and make this Christmas her family’s best one yet. The end!"
    },

    {
      id: 7,
      title: "The Magical School Bus",
      likes: 101,
      coverImg:
        "https://i.pinimg.com/736x/c7/fb/58/c7fb5826516024cd9c951eca226aca4b.jpg",

      middleImg: "https://i.pinimg.com/736x/de/9f/13/de9f1371175bd6993d7893e298ad3d57.jpg",

      intro:
        "Once upon a time, in a colorful little town named Brightville, summer was coming to an end. The days had been filled with sunshine, swimming, and ice cream, but now the leaves on the trees were starting to turn golden, and the air was just a bit cooler.",
      part1:
        " It was almost time for school to start again. In a cozy house at the edge of town lived a brother and sister, Max and Mia. Max was 8 years old, full of energy and excitement, while Mia was 6, curious and always ready for an adventure. They loved summer, but they were also a little nervous about going back to school.One evening, as they were getting ready for bed, their mom said with a twinkle in her eye, “Tomorrow morning, you’ll be riding a very special bus to school. It’s not like any other bus you’ve ever seen before!” Max and Mia were intrigued. “What’s so special about this bus, Mom?” Max asked.“You’ll see,” she replied with a mysterious smile.The next morning, Max and Mia stood at the bus stop with their backpacks, eagerly waiting. Suddenly, they heard a soft humming sound, and around the corner came the most amazing bus they had ever seen. It was bright blue, with rainbow-colored wheels and shiny, star-shaped lights along the sides. The bus driver was a cheerful, little elf named Mr. Sparkles, who had a long, curly beard and a hat that changed colors every few seconds. “Welcome aboard the Magical School Bus!” Mr. Sparkles announced as the doors swung open. “Today, we’re going on an adventure before school starts!”Max and Mia climbed aboard, their eyes wide with wonder. The inside of the bus was even more incredible. The seats were made of fluffy clouds, and there were twinkling lights hanging from the ceiling like stars in the night sky. There were other children on the bus too, all looking just as amazed as Max and Mia.“Where are we going?” Mia asked, her voice full of excitement.Mr. Sparkles winked at her. “You’ll see, my dear. Just hold on tight!”With a wave of his hand, the bus lifted off the ground and flew into the sky. The children gasped as they looked out the windows and saw the town of Brightville shrinking below them. The bus soared over forests, lakes, and mountains, until it reached a place that looked like a giant playground in the clouds.",
      part2:
        "“Welcome to the Land of Learning,” Mr. Sparkles announced as the bus gently landed. “Here, you’ll discover that going back to school is the start of a wonderful new adventure!”The children stepped off the bus and found themselves in a magical world filled with amazing things to see and do. There was a giant library tree with books that flew around like birds, a math maze where the walls changed with each correct answer, and a science pond where they could mix potions to create rainbow bubbles.Max and Mia raced from one activity to the next, laughing and learning along the way. They played with alphabet puzzles that glowed when they spelled words, solved riddles with talking animals, and even met a wise old owl who taught them the secrets of reading maps and discovering new places.As they explored, Max and Mia realized that school wasn’t just about sitting in a classroom. It was about discovering new things, asking questions, and finding answers. They could be explorers, inventors, and even heroes in their own stories.After what felt like hours of fun, Mr. Sparkles called them back to the bus. “It’s time to head to school,” he said with a smile. “But remember, every day at school can be just as magical as today, if you bring your curiosity and imagination with you.” As the bus flew back to Brightville, Max and Mia talked excitedly about all the things they were going to do and learn when school started. They weren’t nervous anymore—they were ready for the adventure! When the bus landed at their school, Mr. Sparkles waved goodbye. “I’ll see you all again soon,” he said with a twinkle in his eye. “And remember, the magic of learning is always with you.”Max and Mia walked into school hand in hand, their hearts full of excitement for the new school year. They knew that, with a little imagination and a lot of curiosity, school would be an adventure they’d never forget.And from that day on, every time they saw the school bus, they couldn’t help but smile, knowing that they were about to embark on another magical day of learning.The end."
    },

    {
      id: 8,
      title: "The Spirit in the Bottle",
      likes: 101,
      coverImg:
        "https://www.readthetale.com/wp-content/uploads/2024/08/Untitled-2.jpg",

      middleImg: "https://i.pinimg.com/736x/de/9f/13/de9f1371175bd6993d7893e298ad3d57.jpg",

      intro:
        "The Spirit in the Bottle! Once upon a time, in a small village at the edge of a big forest, there lived a poor woodcutter and his son, Peter. Peter was a bright and curious boy who loved exploring the forest and learning about its secrets. Even though life was hard, Peter’s father always told him, “Kindness and bravery will take you far.”",
      part1:
        " One day, while helping his father chop wood, Peter wandered deeper into the woods than ever before. As he walked, he found an old, mossy bottle hiding under a tree. It was dusty and sealed with a strange cork. Curious, Peter pulled the cork out. Suddenly, a big cloud of smoke came out of the bottle! It twisted and turned until it became a scary spirit with glowing eyes. The spirit stretched and yawned. “At last, I’m free!” it said in a loud, booming voice. “I was trapped in that bottle for a thousand years. Now I will take my revenge on whoever let me out!” Peter was scared, but he remembered his father’s words. He stood tall and said, “Please don’t hurt me. I didn’t trap you. I just found the bottle and wanted to know what it was.” The spirit paused. “Very well,” it said. “I will give you one chance. If you can do a very hard task, I will spare you and give you three wishes. But if you fail, I will take you away forever.”Peter nodded, hoping he could find a way to win. The spirit handed him a small, empty jug and said, “Fill this jug with water from the river without spilling a single drop.” Peter walked to the river, holding the jug tightly. But when he saw the fast-moving water, he froze. What if I spill even one drop? he thought. He sat down, feeling stuck and afraid. Then he closed his eyes and thought of his father’s voice: “Kindness and bravery will take you far.” He took a deep breath and stood up, ready to try again. Just then, a clever fox peeked out from behind a bush. “You look like you need help,” said the fox. “I’ll help you if you promise to do me a favor later.” Peter agreed. The fox showed him how to place a big leaf on top of the jug. “Now fill it slowly,” the fox said. Peter did just that. Not a single drop spilled!Peter thanked the fox and returned to the spirit.",
      part2:
        "“You did it,” said the spirit, surprised. “Now, you may have three wishes.” Peter thought carefully. For his first wish, he said, “I wish my family never has to be poor again.” A big chest full of gold appeared! For his second wish, he said, “I wish to be wise so I can help others.” The spirit gave him the gift to learn and understand things quickly. For his last wish, Peter said, “I wish for you to be free from your curse and never hurt anyone again.”The spirit’s eyes softened. “No one has ever wished for me before,” it said. It turned into a soft wind and disappeared, finally free. Peter ran home, carrying the gold. His father was amazed and proud. They used the gold to build a better life and helped everyone in the village. Peter also kept his promise to the fox. He found the fox again in the forest and asked, “What can I do for you?” The fox said, “I wish for my family to have a safe place to live with food and water.” Peter used his gold and wisdom to make a special spot in the forest—full of fruit trees, clean water, and safety—for the fox family. The fox was so thankful that it promised to protect the forest forever.Peter and the fox stayed friends. And Peter never forgot that being kind, brave, and smart could change the world. And so, Peter, his father, and the whole village lived happily ever after. The End."
    },



    {
      id: 9,
      title: "Garden of The Queen Bee",

      coverImg:
        "https://www.readthetale.com/wp-content/uploads/2024/08/queen-bee.jpg",

      middleImg: "https://i.pinimg.com/736x/de/9f/13/de9f1371175bd6993d7893e298ad3d57.jpg",

      intro:
        "In a land far away, where the sun always shone and the flowers bloomed in every color, there lived a kind-hearted young girl named Lily. Lily loved spending her days exploring the magical garden that surrounded her castle, where magical creatures danced among the flowers and whispered secrets in the breeze.",
      part1:
        " One sunny morning, as Lily wandered through the garden, she found a big beehive hidden among some sweet-smelling roses. Curious, she approached the hive and was greeted by the queen bee, who shimmered with a golden glow and gave off warmth and kindness. “Welcome, dear child,” the queen bee said, her voice as sweet as honey. “I need your help. Our garden is in danger, and only someone with a good heart and a love for nature can save it.” Intrigued by the queen bee’s words, Lily eagerly agreed to help, her eyes shining with excitement. The queen bee led her to the heart of the garden, where a patch of wilted flowers lay limp and lifeless, drained of their bright colors. “We need your help to restore the magic of the garden,” the queen bee explained. “Only by working together can we bring back its beauty and make sure it stays beautiful for many years.”Determined to succeed, Lily set to work, taking care of the flowers with care and dedication. With each gentle touch and loving word, the flowers began to bloom once more, their petals opening in a riot of colors as they reached towards the sky.",
      part2:
        "But their task was not without challenges, for lurking in the shadows of the garden were mischievous troublemakers who wanted to disrupt their efforts. With the help of the queen bee and her loyal worker bees, Lily faced the troublemakers with courage and determination, driving them away with laughter and kindness. As the days passed and the garden blossomed with renewed life, Lily felt a sense of pride and joy swell within her heart. With the queen bee by her side, she had unlocked the magic of the garden and restored its beauty for all to enjoy.Grateful for Lily’s help, the queen bee gave her a gift – a small bottle of golden honey, filled with the essence of the garden’s magic. With a smile and a heartfelt thank you, Lily said goodbye to her newfound friends and returned to the castle, her heart filled with love and gratitude. And from that day on, whenever Lily needed a reminder of the magic she had discovered in the garden, she would take a sip of the golden honey and feel its warmth fill her soul, knowing that she had helped to create something truly special.The end!"
    },

    {
      id: 10,
      title: "Jack and the Beanstalk",

      coverImg:
        "https://www.readthetale.com/wp-content/uploads/2024/08/jack-and-beanstalk.jpg",

      middleImg: "https://i.pinimg.com/736x/de/9f/13/de9f1371175bd6993d7893e298ad3d57.jpg",

      intro:
        "Once upon a time, there was a boy named Jack who lived with his mother in a small cottage. They were very poor and had nothing left to eat. The only thing they owned was a cow named Daisy, who gave them milk. ",
      part1:
        " One day, the cow stopped giving milk, and Jack’s mother told him, “Jack, take Daisy to the market and sell her so we can buy food.” Jack set off to the market, leading Daisy. On the way, he met a strange man who looked at Daisy and said, “I’ll trade you these five magic beans for your cow. Plant them, and you’ll see something amazing!” Jack thought for a moment. The beans did seem special, and the man seemed so sure, so Jack made the trade and went home with the beans instead of money. When Jack’s mother saw what he had done, she was very angry. “You traded our cow for beans? How could you?” she shouted. She was so upset that she threw the beans out of the window. Jack felt sad, and he went to bed hungry that night. The next morning, Jack woke up and looked out of the window. To his amazement, a gigantic beanstalk had grown overnight! It reached so high that it disappeared into the clouds. Curious and excited, Jack decided to climb the beanstalk. He climbed and climbed, higher and higher, until he reached the top, where he found a strange land and a huge castle. Jack walked up to the castle and, feeling brave, he went inside. Everything was enormous—way bigger than anything Jack had ever seen! Suddenly, Jack heard a loud voice: “Fee-fi-fo-fum, I smell the blood of an Englishman!” It was a giant! Jack quickly hid behind a big chair, trembling with fear.",
      part2:
        "The giant sat down at his table and began to eat. When he finished, he called for his magical hen, which laid golden eggs. “Lay!” commanded the giant, and the hen laid a shiny golden egg. Then the giant took out his magical harp that played beautiful music all by itself. As the harp played, the giant fell asleep. Seeing his chance, Jack snuck out from behind the chair and quietly grabbed the hen and the harp. But as he tried to leave, the harp suddenly cried out, “Master! Master! Help!” The giant woke up with a start and saw Jack running away with his treasures. Furious, the giant began to chase him. Jack ran as fast as his legs could carry him. He reached the beanstalk and quickly started climbing down. The giant followed him, roaring with anger, shaking the beanstalk as he climbed. Jack could hear the giant getting closer, so he shouted to his mother, “Mother! Get an axe! Quick!” His mother rushed out with an axe, and when Jack reached the bottom, he began to chop down the beanstalk. He chopped and chopped until finally, the beanstalk began to fall. The giant, who was still climbing down, came crashing to the ground with a loud thud, and that was the end of him. With the hen that laid golden eggs and the magical harp, Jack and his mother were no longer poor. They had plenty of food, money, and music, and they lived happily ever after. The End. "
    },


    {
      id: 11,
      title: "Little Red Riding Hood",

      coverImg:
        "https://i.pinimg.com/1200x/e8/2a/80/e82a80e7fbe57df99e127f0c74083731.jpg",

      middleImg: "https://i.pinimg.com/1200x/34/54/8c/34548c2e6b9c0e2226f002ca600b112d.jpg",

      intro:
        "Once upon a time, in a cozy village surrounded by a deep green forest, there lived a sweet little girl named Little Red Riding Hood.  ",
      part1:
        " She was called that because of the bright red hooded cloak her grandmother had sewn just for her. It was her favorite thing to wear. Little Red loved visiting her grandmother, who lived in a cottage on the other side of the woods. One sunny morning, her mother packed a small basket with warm muffins, a jar of golden honey, and some herbal tea. “Take this to Grandma and stay on the path,” her mother said. “And remember—never talk to strangers.” “I promise, Mama,” Little Red said cheerfully and skipped off into the forest, her red cloak fluttering behind her like a flag. As she followed the winding trail, the birds chirped overhead and butterflies danced beside her. But hidden behind a tree, a sneaky gray wolf watched with sharp eyes. The wolf stepped out and smiled in a friendly way. “Good morning, little one. Where are you going with that lovely basket?” “To visit my grandmother,” Little Red replied politely. “She’s not feeling well, so I’m bringing her some treats.” “Ah,” said the wolf, pretending to care. “What a kind girl you are! Wouldn’t some fresh flowers make her feel even better? There’s a meadow just over there.” Little Red looked and saw a sunny patch full of colorful wildflowers. “That’s a great idea!” she said and walked over to pick a few. While she gathered flowers, the wolf dashed off to Grandma’s cottage, his paws barely making a sound. When he arrived, he knocked on the door. Grandma, who was resting in bed, called out, “Come in!” But when she saw the wolf, she gasped. Quick as a flash, he locked her in the closet and put on her cap and glasses. ",

      part2:
        " A little while later, Little Red arrived and knocked. “Grandma, it’s me!” she called. “I brought you muffins and honey!” “Come in, my dear,” the wolf said in a high, squeaky voice.Little Red stepped inside but paused. Something felt strange. “Grandma, what big eyes you have,” she said slowly. “The better to see you with, my dear,” the wolf replied.“And what big ears you have!” “The better to hear you with.” “And… what big teeth you have!” Little Red said, taking a step back. “The better to eat you with!” the wolf growled, leaping out of bed. Just as he jumped toward her, the door burst open! A brave woodsman had been passing by and heard the strange voices. With a loud shout, he rushed in and scared the wolf away with his axe. The woodsman opened the closet and helped Grandma out. She gave Little Red a big, relieved hug. From that day on, Little Red Riding Hood never wandered from the path again and never spoke to strangers, no matter how friendly they seemed. She thanked the woodsman with a warm muffin and a smile—and always remembered the adventure in the forest. The End!"
    },

    {
      id: 12,
      title: "Coco’s Spring Surprise",

      coverImg:
        "https://www.readthetale.com/wp-content/uploads/2025/04/Cocos-spring-suprise.jpg",

      middleImg: "https://i.pinimg.com/736x/de/9f/13/de9f1371175bd6993d7893e298ad3d57.jpg",

      intro:
        "Emily and Daniel had done everything fun: bike rides in the park, picnics under blooming trees, ice cream with rainbow sprinkles, and long afternoons playing fetch with their tiny, curly brown dog, Coco. ",
      part1:
        " Coco was a teacup poodle with soft, bouncy curls, shiny brown fur, and bright, curious eyes. He loved every second of spring break—chasing bubbles, rolling in the grass, and barking happily at butterflies. One day, he even wore a tiny sunhat at the beach (though he shook it off right away). But today felt different. The sun still shone, and the birds were still singing, but there was a quiet feeling in the air. Spring break was coming to an end. Tomorrow was back to school. Emily and Daniel weren’t sad exactly—but they were quiet. Daniel sat on the porch swing, slowly rocking back and forth. Emily leaned against the railing, watching Coco sniff around the backyard. “I wish spring break could last forever,” Emily sighed. “Yeah,” Daniel nodded. “It went by too fast.”Coco paused mid-sniff. His little brown ears perked up. He looked at his humans, tilted his head, and then suddenly zipped across the yard like a fuzzy brown rocket. “Where’s he going now?” Daniel asked. “He’s definitely up to something,” Emily said, hopping down the steps. The kids followed Coco as he raced to his favorite digging spot—under the old apple tree. With a few determined scratches, Coco began to dig, sending bits of soft dirt flying. Then he stopped and barked, tail wagging. Emily knelt down beside him. “What is it, Coco?”With a big doggy grin, Coco nudged something in the dirt with his nose. Daniel leaned closer. “It’s a container!” Emily carefully pulled it out. It was sealed with tape and covered in colorful stickers—including one that looked like Coco’s tiny paw print. Inside were tiny treasures. “Oh wow!” Emily said, opening the lid. Daniel’s eyes went wide. “It’s a spring break treasure box!”",
      part2:
        "Inside were bits and pieces Coco had somehow collected all week: > A pink flower petal from the park. > A mini seashell from the beach. > A crumpled amusement park ticket (with a bite mark!). > A sticker from the ice cream shop. Daniel laughed. “How did he get this picture?” Emily smiled. “He must’ve grabbed it from the table. Coco, you sneaky boy!” Coco barked and gave a proud little hop. Then he snuggled between them, tail still wagging. “He wanted us to remember all the fun,” Emily said, stroking his curly brown head. Daniel nodded. “So we wouldn’t feel sad about school.” They sat in the grass with Coco, looking through the tiny items again. Then Daniel had an idea. “Let’s make a real memory box—and add to it every spring break!” Emily’s eyes sparkled. “Yes! A Coco Collection!” They ran inside and came back with a new container—bigger and labeled in bright letters “Spring Break Memories – Coco’s Collection 🐾” They placed all the treasures inside carefully, then added a little note “Spring 2025 – Our best break ever! Thanks, Coco, for making it magical.” Coco barked once, then gave a happy little sneeze and wagged his whole body. They buried the box back in Coco’s special spot under the apple tree and placed a painted rock on top. It read: “Coco’s Spring Spot – Dig Up Smiles Here!” That night, while Emily and Daniel packed their school bags, they felt happy. “Back to school tomorrow,” Daniel said. “But Coco helped us keep the best parts forever,” Emily said, hugging their little brown pup. Coco curled up in his bed, gave a sleepy wag of his tail, and drifted off to dream of next spring’s surprise. The End!"
    }
  ];

  // ✅ Hooks always on top
  // const { id } = useParams();
  // const location = useLocation();
  // const navigate = useNavigate();
  // const story = location.state?.story;

  // console.log(story);


  // 1️⃣ Story from state (when clicking button)
  // const stateStory = location.state;

  // 2️⃣ Fallback: find from storiesData (page refresh case)
  // const currentStory =
  //   stateStory || storiesData.find((s) => s.id === Number(id));

  // if (!currentStory) {
  //   return (
  //     <h2 style={{ textAlign: "center", padding: "40px" }}>
  //       Story not found 😢
  //     </h2>
  //   );
  // }

  // 👉 Side stories (except current)
  // const relatedStories = storiesData.filter(
  //   (s) => s.id !== story.id
  // );


  
  const { id } = useParams();
  const location = useLocation();
 const navigate = useNavigate()

  // 1️⃣ first try state
  let story = location.state?.story;

  // 2️⃣ fallback using id
  if (!story) {
    story = storiesData.find(s => s.id === Number(id));
  }

  // 3️⃣ still not found safety
  if (!story) {
    return <h2 style={{ padding: "40px" }}>Story not found 😢</h2>;
  }

  const relatedStories = storiesData.filter(
    s => s.id !== story.id
  );

  return (

    // <div className="story-layout">

    //   {/* MAIN STORY */}
    //   <div className="story-main">

    //     <img
    //       src={story.coverImg}
    //       className="story-hero-img"
    //       alt={story.title}
    //     />

    //     <h1>{story.title}</h1>

    //     <p>{story.intro}</p>

    //     <img
    //       src={story.middleImg}
    //       className="story-middle-img"
    //       alt={story.title}
    //     />

    //     <p>{story.part1}</p>
    //     <p>{story.part2}</p>

    //   </div>


    //   {/* RIGHT – SIDE STORIES */}



    //   <div className="story-sidebar">
    //     <h3>You Might Also Like</h3>

    //     {relatedStories.slice(0, 6).map((story) => (
    //       <div
    //         key={story.id}
    //         className="side-story-card"
    //         onClick={() =>
    //           navigate(`/storyview/${story.id}`, {
    //             state: story,
    //           })
    //         }
    //       >
    //         <img src={story.coverImg} alt={story.title} />
    //         <p>{story.title}</p>
    //       </div>
    //     ))}
    //   </div>
    // </div>


  
  <div className="story-view-container">

    {/* LEFT SIDE – MAIN STORY */}
    <div className="story-main">
      

      <img
        src={story.coverImg}
        alt={story.title}
        className="story-main-img"
      />

      <h1>{story.title}</h1>

      <p className="story-content">{story.part1}</p>

       <img
        src={story.middleImg}
        alt={story.title}
        className="story-main-img"
      />

      <p className="story-content">{story.part2}</p>

    </div>

    {/* RIGHT SIDE – YOU MIGHT ALSO LIKE */}
    <div className="story-sidebar">
      <h3>You Might Also Like</h3>

      {relatedStories.slice(0, 6).map((s) => (
        <div
          key={s.id}
          className="side-story-card"
          onClick={() =>
            navigate(`/storyview/${s.id}`, {
              state: { story: s },
            })
          }
        >
          <img src={s.coverImg} alt={s.title} />
          <p>{s.title}</p>
        </div>
      ))}
    </div>

  </div>
);




  
};

export default StoryView;

