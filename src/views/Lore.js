import React from "react";
import classNames from "classnames";
import { SectionProps } from "../utils/SectionProps";
import nini from "../assets/images/nini-quote.png";
import chapter7 from "../assets/images/np_fam.png"
import npcgmonad from "../assets/images/npc-gmonad.png";

const Lore = ({
  className,
  topOuterDivider,
  bottomOuterDivider,
  topDivider,
  bottomDivider,
  hasBgColor,
  invertColor,
  ...props
}) => {
  const outerClasses = classNames(
    "lore section", // Thay đổi lớp CSS nếu cần
    topOuterDivider && "has-top-divider",
    bottomOuterDivider && "has-bottom-divider",
    hasBgColor && "has-bg-color",
    invertColor && "invert-color",
    className
  );

  const innerClasses = classNames(
    "hero-inner section-inner",
    topDivider && "has-top-divider",
    bottomDivider && "has-bottom-divider"
  );

  return (
    <section {...props} className={outerClasses} style={{ zIndex: 1 }}>
      <div className="lore-padding-top"></div> {/* Thêm lớp này để tạo khoảng trắng trên cùng */}
      <div className={innerClasses}>
        <div className="lore-content">
          <div className="lore-text-container">
            <div>
              <h1 className="lore-title">NPC Lore</h1>
            </div>
            <div>
              <p className="lore-title-2">
                  Chapter 1: The Repetitive World
              </p>
              <p className="lore-text">
                In the magical land of the Monad, there lived a cheerful little Toad. His days were filled with joy as he hopped around, bringing smiles to everyone he met. But as time passed, Toad began to notice something strange. The people around him kept repeating the same phrases over and over again: "GMONAD," "HOW ARE YOU," "HOW IS YOUR DAY," "WHAT'S YOUR PLAN?" Toad, once full of happiness, now felt a tinge of sadness. He longed for genuine conversation, but everyone seemed trapped in a loop.             
               </p>
            </div>
            <div className="lore-gif">
                <img src={npcgmonad} alt="npc gmonad" />
            </div>
            <div>
              <p className="lore-title-2">
                Chapter 2: The Awakening              
              </p>
              <p className="lore-text">

              Confused and lonely, Toad decided to mimic the others. He took a deep breath and shouted, "GMONAD EVERYONE!" Suddenly, all eyes turned towards him, and a chorus of "GMONAD" echoed back, growing louder with each repetition. Among the crowd, a figure stood out—a character named Sailornini. With a knowing glance, Sailornini approached Toad, patted him on the shoulder, and said, "You are an NPC, my friend." Toad’s heart sank. He glanced at his reflection in a nearby puddle and saw his face had changed, now resembling everyone else’s blank expression.           
              </p>
            </div>
            <div className="lore-gif">
                <img src={nini} alt="nini" />
            </div>
            <div>
              <p className="lore-title-2">
              Chapter 3: The Escape
              </p>
              <p className="lore-text">
              Frightened and desperate, Toad fled into the forest. But no matter how far he ran, the echoes of "GMONAD" followed him. Even the animals seemed to parrot the phrase. Hungry and exhausted, Toad stumbled upon a cave with a warm, glowing light. Inside, he found a campfire surrounded by an abundance of food. Starving, he devoured the feast and collapsed into a deep sleep.
              </p>
            </div>
            <div>
              <p className="lore-title-2">
              Chapter 4: The Encounter
              </p>
              <p className="lore-text">

              At dawn, a chilling breeze woke Toad. As he opened his eyes, he noticed a shadowy figure looming over him. "Who are you?" Toad asked. The figure responded, "I am Mikweb, the first NPC to awaken." Toad, still confused, questioned, "Why have I become an NPC? What does it mean?" Mikweb explained, "NPCs are beings without purpose or worries. They live without problems, repeating the same actions and words because their fate is predetermined. You are neither good nor bad, Toad. You're simply an NPC, and it’s time to accept it."

              Toad shook his head, refusing to believe it. "I’m not like them! I can’t just accept this! Why don’t I have the freedom to choose my own path?" he cried. Mikweb chuckled darkly, "Freedom is an illusion, Toad. Life only gives you the semblance of choice, but your path was decided long ago."            
              </p>
            </div>
            <div>
              <p className="lore-title-2">
              Chapter 5: The Revelation
              </p>
              <p className="lore-text">
              To clear his mind, Mikweb suggested Toad go fishing at a nearby lake. Lost in thought, Toad tried to make sense of his fate. As he fished, the sky darkened, and the water began to churn. Emerging from the depths was a colossal creature, the guardian of the lake—Salmonad. "WHO DARES DISTURB THE SALMONAD?" the creature bellowed. Toad, startled, replied, "I’m just Toad, an NPC as it turns out." Salmonad’s eyes narrowed. "AN NPC? Then you must help me. I’ve guarded the NPC world for centuries, but a rift in the multiverse has trapped me here."
              "How can I help you find your way home?" Toad asked. Salmonad shared a legend: "When the last soul accepts their NPC identity, I will be free to return home." Toad nodded, determined to help.
              </p>
            </div>
            <div>
              <p className="lore-title-2">
              Chapter 6: The Return
              </p>
              <p className="lore-text">

              Toad returned to the cave, but Mikweb was gone. The cave was empty, save for a message scrawled on the wall: "Freedom is a scam." As Toad pondered the meaning, a French bulldog appeared at the cave’s entrance. "I know you… WOOF… you’re like me… an NPC… We must help each other… I’ll help you find your way back," the dog said. Toad, though puzzled by the talking dog, knew he had no other choice.
              </p>
            </div>
            <div>
              <p className="lore-title-2">
                  Chapter 7: The Acceptance
              </p>
              <p className="lore-text">

                Back in his village, Toad was greeted by the same blank faces, repeating "GMONAD" endlessly. Sailornini, seeing Toad’s return, called out, "The NPC has come back!" The crowd fell silent, their eyes locked on Toad. With a deep breath, Toad addressed them, "Yes, I am an NPC. And so are you. We exist to greet, to ask about each other’s day, and to repeat the same thing everyday. We believe free will is a skem. It’s time to admit that we are all NPCs."

                One by one, the crowd echoed, "I’m an NPC," and the world around them began to blossom. Flowers bloomed, and the air filled with a vibrant energy. Sailornini, smiling, patted Toad on the shoulder. "I always knew we could make the general great again." As Toad looked up, a beam of light pierced the sky, and in the clouds, he saw Salmonad’s smile. Finally, Salmonad was free to return home.
              </p>
              <div className="lore-gif">
                <img src={chapter7} alt="nini" />
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Lore.propTypes = { ...SectionProps.types };

export default Lore;
