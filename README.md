# Final Project

- [x] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [x] Replace the sample proposal below with the one for your game idea.
- [ ] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
- [ ] Place any assets in `assets/` and add them to `src/assets.js`.
- [ ] Decide on a width and height inside `src/config.js`. They will most likely be determined by the size of the assets you find. Pixel-art game? Set `PIXEL_ART` to `true`.
- [ ] Build one feature per branch, constantly referring to your contract to keep yourself on track.
- [ ] Keep the **Checks** workflow green: write JSDoc as you go, and put shared typedefs in `src/globals.d.ts`.
- [ ] Push the `slice` tag before class on December 8.
- [ ] Amend your contract and add the Playtest section by December 11.
- [ ] Record your video in Teams and share it with Vik, fill in the Final evidence tab of the Contract Builder, download the itch.io build (see below), and upload to the game jam by December 17.
- [ ] Good luck, you got this!

## 🕹️ itch.io Build

Every push to `main` runs the **Build for itch.io** workflow, which bundles and minifies your game. To get the build:

1. Open the **Actions** tab of your repo on GitHub and click the latest **Build for itch.io** run.
2. Under **Artifacts**, download **itch-build**. It's a zip with `index.html` at its root.
3. On your itch.io game page, set **Kind of project** to **HTML** and upload the zip.

Using Matter.js? Uncomment its `<script>` tag in `index.html` and the build will include it.

---

# Proposal

## ✒️ Pitch

Webkuza: Remastered is a 2D four-directional (eight if you count diagonal) beat-'em-up with a slightly angled top-down perspective. The player fights through an urban environment, using directional attacks and combos to defeat groups of enemies before confronting a boss with two combat phases. The core gameplay loop consists of exploring the level, engaging enemies using timed attacks and follow-ups, avoiding incoming attacks, and progressing towards the final boss.

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVjJktw2Ev2VDEbMjV0tHXzpW1tS2PLYI8W0YnyY8CEJJoupBgEOALJUcvjfJzLBrRbJLuvU1cSWy8uXD_i9GClE9q54eFkWiZOl4qH4larn4TM-wL-pw5goUF2URUddRSEWD_8tHi0H-ozwhGnExMVvZTFyTb54KIqyCP4gs34vOFFXPBT72BVl4bCjPO4PjkLxcPeyLHrPLsXi4UVZHFoKMiEGcx8TJrr_wfoK7ZP8_gVNy46Ksqi9o19bcsVD8aEl2GNH0GKED2J7CW9dTGEwib2LJby3eCzhP2ySD8cS0NXwA3b0bqQAekbcwZuRwhFSQBdZlkFs_cEBO0gt5VlQM-4DdmDQQUWQAu_3EpV5llixK8qix5AY7WTbVZPEBjFL3YKDD88lVEPSbSZDr9kJGAicT1D51AJ3vaWOXKJajk3cUUzY9Tm-xtdTpCPZRn79US7JYBf_VjK2Xqjtl7noLR4paJDQGIoRUOK4roNoApGDJvhOHVbAzV9TiwnoU2-RXdRh410K3sYSag6ke6AF47sKU46krz7K9_FK9K8dXHMUI0931_DXnqLGdzJAZyy7gw_TsdCRadGxibcGfs_phsCfRvedI6gCOtNCTwEawjQEgo7CXkGYPHTIroQDp1Ys7ThF8A4wgSWMCV6-gJqbhgK5BDUe42nAvtfNJ5gNkeoMys7HtGwnQ1NgrGx5IHq-HX3tjegjlzgxxftXLQY0icLuYyzhZOi9Au_y-1MKROmNo-54Ofi9j3H3MZ4GejkE-uCF0iLEFqXS--B7CrJSgddRan0dofEBep-Zo4TOj1qWJbSENrUlNGjY7Vf8lmC8tSyUC5UfXD1RQiBDPOpU7HBPO8hOlbBxIk8Vw4FdS4FTLiVOOrCwguSIAwiNxZ4Mo-XPVENFLY7sh3Ca-3yQ7rA5azlBWfDrMRAblshl5KiRS1EdKQmqdK8KI4GxGG-uoHTs_3YFCSO8ask8R-XcxvoD9BgjaZmIXQ1P5NJxKoG0KzSD06ypu2qz9hqEn55eewOV9eY5JyUde6qpWeBSHaHzQTxGB97J9pbACpewUyDutbvFXb1L8ZK9rtuaYxt9R4tpUbnJZldaHKVLbM27NcgTt6yBfr2h3o4s0cSEawJe_EnrWNrdZRHm5nb_1iUKfaD0ix_pdGqNCe-lruL9aUZfS1QPLbkHOGs-PYXGhw7wpG2kg79rWems8jBEqbWfnt79666mhh3VWryiB9C0-jvXTiNoV_pz3GEu4cQdu30JLafKf5K05KLNUMAR2WJlCRpvrT_cDX3cqY26K8--UgD6RGaQ7p5aigRqCW-EAjnq5PzMDjQdo0PPzpvnCs2zxkBMuQRRwyGmkyBgSrKEI1iPNdW5diUMumkctG83g7XH6bC4nhZBz5uMWmXL4uYU2_UQqf1v0CoXWPxw8Hd9KwRSCb80vG__Eg7PSf8MhbKZDr3KksBumonib3JZJ-4-RsHAV7H5YeETtTNzRm4JUGHm2nTwokcSO5PmkKlvcQePCb578Y-liShtykZ7lUYII0cWgOEQMGMOHB2g9wcKzTCnWfaRv3HhXk30OQoz1GqSaEtRLKdNMjeeaFOt2Euo6YJJHjd-2LdpsyvVU71JHWVQqqcrhCIZ7-r8VRfmXxtVPuvfb4AT3XwPOeeppcltLyUXImJDR9siliS8rW3mN7kWnHNeCT8OIU0_ZeU_peqofjfkj39GIqvAu-Q1VYZ-SBDofwMHTYareeR6QDvfMUTM0Ex_O3gj3k8Z36RC6Cj2ki7jg1CLPYII0EX7qIXGS6IyX27ZcaqCmqbRSyhNoRukoaG10AjzZQtLYGfsUM8wzX4GHsldgbWAaw5-7S-ESJSrY3YOg2k5kRG2uRVVxtsbUZX75_2P2j2-IkEXpZizB5ZGslk1YuBJrNckdotg13q75Pq5SW2yldfMsZlpYp0p--J08XEyfwhTxDksXVF6B3ZTf7DckAbtNJ1XfdH5566sF-HLq96pYd9IAgZvfoygMLKR6seOAl4td6NDeqVkN_gh2uPUFjN7TphufeDP3iWU_ipxGEVOG_03tUF400-MqBEqpQD8QYIfjTSmXLe5LPwQ1mCtBV6RTAoUU2ABhtTmttT1JqyqMXjfXZGeky9XzGeXnx_w0yJFt1aJIPMh696NYcstQHK8ovDWxMU-3JA40cMp3sc-sBB3CZar-yf97yKBj9YuHdXMiI0Td48cvNNLVX4NyDw-7QsBU0shq_zeoqHW2zrD3Q9yDxBf0e3teWWc9YhA-8FiOOkV0xlrk9Qe60PW_9csi4mt1bUbW26-ZqHjGwItcX2cpfEXBP51ff_VpnkeEL3ZCIC0FjQyd7ElSqsuj1oZ84NHlldzQ5zbRxxMCxiXZpXvsdI5chf9WkMSFTdbcLH-blm_MWhN3bk7UztSr9bL-rry5uJw9e3FgUPNfqoMYeKrOVkeWEX774PMg26IbNR1GZXwQNQBahoFogiJ3H4kWFffN06fn67tvaRSeOXqQWfPp4HkEUwBcmKNdI2OoyjQW-Na4y2Pdmd3gisXiPxp6Sj60vKz3MTCRfDfnyrIY4bp6RUxwoGslb9bgB1Vz5A8SUhHang_hBmQEovzq98OHmuVVJjP0MfOvCx_lbvF-cZZRyqzC2k6uSkmn1UZjvhkAvdprSqwfs_miw9Pq4dxa6IOZXm7sXdVdl_2VHfJfNhiqCXJ-lq_2vbXoPDbH_8H) · Fingerprint `3af2e9`

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=nVlLjxu5Ef4rhQZy69HYAXKZm9c21t7EsZEx4sNiDyWyWk0Pm-yQbMnyYv97UEX2S9KMNT6NRiTrXV899Ge1pxCNd9Xdy7pKJlmq7qovtH0YvuMd_Ic6jIkC6aquOuq2FGJ193v1yppA3xHuMe0xmeqPugr-wEd_ViZRV91Vu9hVdeWwY4JVXfmDo1Dd3bysq94bl2J196KuDi0FvhCDuo0JE93-av0W7T1__oCqNY6qutLe0ZeWXHVXfW4JdtgRtBjhMwtcw3sXUxhUMt7FGj5ZPNbwX6OSD8ca0Gn4FTv6uKcAwiNu4O2ewhFSQBcNP4PY-oMD4yC1lG-BNrgL2IFCB1uCFMxux6YYb7EUm6quegzJoC2yXRSJZWCxRC04-PBQw3ZIQqYIeklOwEDgfIKtTy2YrrfUkUukmW0k21R3VUepYjseq7vqFezEekWBLtsPTIQhkobkoUWnLavWNBTIpdEgFTu_o5iw67O_lNfiub_qyaXGxZ9y6dIWYoFzj_YWjxTE1KgUxQjI3pjfQVSByEETfCdmk1gdv00tJqBvvUXjohwr71LwNtagTSChgRaU77aYsj_89it_v7_gw0uMtYks5Jq6OFF7iuKlIoDcmKiDD4UtdKRadEbFR9y3YG0Ss9YUVTBbArR2zTd5MdkqDn_swJ1Jz3Dg2ksfHcE2oFMt9BSgIUxDIOgo7CQlkocOjavhYFLLGncmRfAOMIEljAlevljEncZjXBv-FyFegp7jNadI52OayPFRMbBlkgeih4UxR2KjQb-0xtL82OmigXE7OFBhA_QtkYtmT_ZYr9nJHeWdIpcCJtKAwQ9OgybU1rjrE6d9ZuKQSyYZirevWwyoEoXN11jD6uiT5Mz59_cpEKW3jrrj-eEvPsbN17j27cQE-uD3RlOE2CJDXR98T4Ffivk6Sq3XERofoPcZOtlme8GlGlpCm9oaGlRs4yn1alDeWsOFBrZswYKJgRSZvVzFDne0gaxUDQsl8lUWHIxrKZiUUcAkOZhgkcPCBGAcjz0pg9Z8Jw1banFv_BDW4ZYZCYUFr4mDlIGnbcAyTJbLwSpCTnhwpMQRJrS2GAmUxfhU8reGAgbVHsE3sGVayQOJXMmDmrzEYqQZNddnQRiGKyEhHfufhgQW-XVL6iFKSWusP0CPMZLkPQvYmIK6nUk1kBTdZnASE6KFWERKOcJv92-8gq316iG7PB170tRMwbg9QudFPXTgHZO3BJZB1jgJ81z-4kZvUjyH9cuyZs9F39EkWhTQtlmVFvdchJfiPQE590xnfqrha9RegfZq4BhF0fwguOTZTRG00Rwt17mrwO7ssjeL6taRJSrFZnblix9U56kvOQeL3BzcvneJQh8offB7Wl_VmPCW8z_ermPjDfvn0JK7g5P63lNofOgAV5U5HfxNawR6tx6GyJjw2_3Hf99oaowjLSDDjRuqVj7nHG84KzO4mw4z1CTTGberoTVp67-xgzO45KDCPRqLW0vQeGv94Wbo40ZkFKpm1JUC0DdSA7dhqaVIIJKYRUfHmcn8M4pRYSNHD86rhy2qB7EBi3Iejo0JMa2MgCnxExPBetSkM8awGYRoHKQ1agZrj4VZnLlFEH5FqLm_nNQstp2ZMEb9uKlcuI_z9O_QD6VOszXhwTAxJy3KpEv8uWD-fPA3fctIKeDXmF17VSCfVreTMGZicvQ6t092UTUlgIvN5OLma-QgejK4P0_QJnJm-Mq1D7ZY8PnguWdMxqk02lx0ixt4leAfL_42VUupD0xoJ-0rwt5EwxGKQ8BiZkcH6P2BQjOMccJ0-G-cioxEymkY51jVxNbmrJq4lYEmrqYQSfnzWJUHZRBq_LBr04Iq6ZKwnIg5qkXTOQYjKe90_lYe5k-L-WucdK6KxyAzDWapMLMgp3PryYYvhr4qCunZg-opPk5NwHJqPWuyFnm0BA_23XttM67y3HiKtTW8G0IqH_nlPznbSX8c8pc_Aq-55z7HU7GYHxIE-t9ggvjQabM3ehinyNzs0Qi7G3jL2pdAWXiQYTD27GXlA8OAlaZl7g1FQuXZvxmnl6hckkdTOT2PwGK6gesqY03DiJslrME4ZQc9RnfWM5g9uQvZwDE5Gl_7s0Yt8m4hK8etmEmkGKQenbjXo_YBz2btPQbjhwiU7YYCkFdFpvL2mZGZa__tO6l8T7T5UzeeIwAs7cnmzhyDKTOYJtad5zBJ9fM6NRbYhcfzm9G-I0LNN5kulrnY8f0hFK-ZMFV0rnvYlQpjTUNiqnVIXNRF7p-qMm9bzjcBa8Guw59345N5gkxeFA-dbFsatk8G5oMfrB6r_xUOx2fvzCjsjWIMwo4CXgQdJUeyOzBu8EO0x9IUxOUU0fpgvnuXkLsLtuSehx4l_6Y2MOj7Audi45rT0B_YfVFxVc3okZPTD2HRDUwwsyW-FCimYDi02HJLwJFVi3TfwfvuQgtfdLkgvnF5S4bfppZ-KRW3oz7k-WEh2DSrcZTMcfxotj_OP_d5VHC1GGy21nUBEPvwjADgISPF29gHw2WoBmu2t_fy31kgvLJ2aiumYTGWSrQ3wTsZofPaKlelQhcC8qCSp67eoqLWW50Tzw88l7HN0O3saY6eVLxAu8FiWFW-wmPuFKSk-5DnsUuSxWSslbcLWR4bqu-LCrjI1EB9oFj2BQtbXOUgdOYZDmJ_vBoHk0fGq8vT1ZOtw6khZULlAJZcFJVvYkuU5qkoSmaOm7jcm65XwDWPFy1gnEp23nZw_cy9xFNlmVvgUYKz9zfT-4VAs8tP1SlFWbSaVzrzy0d8LZPhYg9SKg_m-XBFgo0hHc2EBNdlp9PPz04ctPElNbkoXXTu9IMGj3C7vGPshmiU2JBPZdsb5YCaRjKB-7KsJVv94jptvWC9RHuKCQbIi4xOfq4IxGteibSVNJxinYk8BzzioA_CNC_R57pfCrbMt7IZzIttVi7xojaCNQ9U2qY4bvxQpSvbe43P2XmfjH0XZsT81VR3ZWv4L57Ww5lnP627_WNOpvUagdsIa_nvMg2O0nsSL8C4bjdmN4QxbdjQp-uBDbzS0v5i5iG_OeRn-VseH08J555f6h_njeNtQvK5g8Y93qtg-jTnPli_M-rRJeqsYVyKKEd5FFnIO3fhj2sqVDLatxg0u1Z-eptluwoIIrD7eF6MyXO1wgg84j8VPX_89X8)

**Team**: Alireza Satvati · **Total**: 110 / 100

| Type | Item | Pts | Owner | Where | Done when | Partial |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Global state machine | 10 |  | `src/state/GlobalStateMachine` | The game has Title, Instructions, Play, Victory, and GameOver states. Every transition shown in the state diagram can be triggered in the game. | The Title, Instructions, and PlayState work, but the Victory and GameOver states are not both implemented. |
| Core | Instructions | 5 |  | `src/state/InstructionsState` | The player can access an instructions screen from the title screen that explains the controls, directional combat, and objective. | The instructions screen displays the controls but does not explain the objective or combat mechanics. |
| Core | Git usage | 5 |  |  | One branch per feature merged into main, with commits on at least 10 different days. | Branches are used, but most commits are in the last week. |
| Core | Inheritance | 10 |  | `src/entities/Character.js, src/entities/Player.js, src/entities/StreetEnemy.js, src/entities/Boss.js` | Character provides shared properties and methods for position, movement, health, facing direction, collision bounds, and receiving damage. Player, StreetEnemy, and Boss inherit from it and implement their own specialized behaviour. | Player and StreetEnemy inherit the shared properties and methods from Character, but Boss does not yet use the base class. |
| Core | Types & JSDoc | 10 |  |  | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts. | The Checks workflow passes, but some functions or classes have no JSDoc block. |
| Feature | Directional melee combat | 10 | Alireza Satvati | `src/state/PlayState.js, src/entities/states/InterpretMoveState.js, src/data/moves/` | Done when: The player can perform a directional two-hit combo using JSON-defined moves. Each move specifies its animation, timing, hitboxes, damage, and available follow-ups. The move interpreter executes these definitions, and enemies receive damage and knockback when hit. | The first directional attack is loaded from JSON and successfully damages and knocks back enemies, but the follow-up combo attack is not implemented. |
| Feature | Two-phase boss fight | 10 | Alireza Satvati | `src/entities/Boss.js, src/entities/boss/BossController.js, src/data/enemies/boss.json, src/data/moves/` | The final boss has a health bar and two distinct attack phases. At 50% health, the boss gains a visible aura and a new powerful attack. Attacks use the JSON move interpreter, and defeating the boss triggers the Victory state. | The boss can be fought and defeated using its first phase, but the second phase and phase transition are not implemented. |
| Technique | Entity state machine | 10 |  | `src/entities/states/CharacterStateMachine.js` | The player and enemies use IdleState, InterpretMoveState, HurtState, and KnockedOutState. The move interpreter executes different JSON-defined moves without requiring individual states for each move. Entity state transitions respond correctly to movement, move completion, damage, and health depletion. | The player uses all five states, including the JSON-driven move interpreter, but enemies do not yet use the same state architecture. |
| Technique | Collision | 10 |  | `src/combat/Hitbox.js` | Character collisions with level boundaries are detected, and directional attack hitboxes correctly detect enemies. Attack hitboxes are active only during their specified frames and lifetimes. | Character collisions and level boundaries work, but directional combat hitboxes are not implemented. |
| Technique | Camera / scrolling | 5 |  | `src/services/Camera.js` | The camera continuously follows the player horizontally and vertically throughout the level, allowing scrolling in all four directions without being restricted to individual screens or rooms. | The camera follows the player in both axes, but scrolling in one or more directions does not work correctly. |
| Technique | Sprites | 5 |  | `assets/sprites/, lib/Sprite.js` | All visible characters and environment objects use sprites rather than placeholder coloured rectangles. | The player and regular enemies use sprites, but the boss or some environment objects still use placeholders. |
| Technique | Animations | 5 |  | `lib/Animation.js, src/entities/state/InterpretMoveState.js` | The player and regular enemies have working sprite-sheet animations in at least two different states, such as movement and move execution. | The player has working movement and move-execution animations, but the regular enemies do not have their own animations. |
| Technique | Sound & music | 5 |  | `assets/audio, lib/Sound.js` | The game has background music and gameplay sound effects for attacking and receiving damage. | Background music and at least one gameplay sound effect work, but the remaining sound effects are missing. |
| Technique | Data-driven content | 10 |  | `src/data/moves/, src/data/enemies/, src/services/EnemyLoader.js` | Player and enemy move definitions, as well as regular enemy archetype configurations, are loaded from JSON. Adding a move or configuring a new enemy archetype requires no changes to the JavaScript execution logic. | Player and enemy moves are loaded and executed from JSON, but enemy archetype configurations are still hardcoded in JavaScript. |

## Combat System

The combat system will use a data-driven approach. Instead of creating an individual state class for every possible attack, all attack and move executions will be handled by a shared InterpretMoveState.

Move definitions will be stored in JSON files. Each definition can describe properties such as:

-Animation and sprite information.

-Move duration and frame timing.

-Hitbox dimensions, offsets, and active frames.

-Damage and knockback.

-Movement properties during the move.

-Available follow-up moves.

When the player or an enemy selects a move, the entity enters InterpretMoveState, which reads the selected move's definition and executes it. This allows different attacks to share the same execution logic without requiring a separate state class for every attack.

Player input will determine which moves the player can select, while enemy AI will select moves according to its behaviour. The boss will use its own controller to determine which moves it can use during each phase.

Receiving damage and being knocked out will remain separate entity states because they represent distinct reactions that cannot simply be described as ordinary move executions.

Example move definition

The following is an illustrative example of how a move could be represented in JSON. The final schema may change during implementation.

{
  "id": "light_punch",
  "duration": 20,
  "animation": {
    "spriteSheet": "player_punch",
    "frameDuration": 4
  },
  "hitboxes": [
    {
      "activeFrames": [5, 9],
      "offset": { "x": 12, "y": 0 },
      "width": 16,
      "height": 12,
      "damage": 10,
      "knockback": 4
    }
  ],
  "followups": {
    "heavyAttack": "heavy_punch"
  }
}

This architecture will make it possible to add or adjust moves by editing data rather than writing a new state class for each move.

## 🤖 Global State Diagram

```mermaid
stateDiagram-v2
    [*] --> Title

    Title --> Instructions: Press I
    Instructions --> Title: Press Escape

    Title --> Play: Press Enter

    Play --> Victory: Boss health reaches 0
    Play --> GameOver: Player health reaches 0

    Victory --> Title: Press Enter
    GameOver --> Title: Press Enter
```
TitleState

-Displays the title screen and allows the player to start the game or open the instructions.

InstructionsState

-Explains the controls, combat mechanics, and objective.

PlayState

-Runs the main gameplay, including player movement, enemies, combat, and the boss encounter.

VictoryState

-Displays the victory screen after the boss is defeated.

GameOverState

-Displays the game-over screen after the player's health reaches zero.

## 🤖 Entity State Diagram

Characters will use an entity state machine to manage their movement, combat, and reactions to damage.

The same general state architecture will be used by the player, regular enemies, and the boss. Their differences will come from their input sources, AI behaviour, and available move definitions.

```mermaid
stateDiagram-v2
    [*] --> Idle

    Idle --> Moving: Movement input or AI movement
    Moving --> Idle: Movement stops

    Idle --> InterpretMove: Move selected
    Moving --> InterpretMove: Move selected

    InterpretMove --> Idle: Move ends and entity is stationary
    InterpretMove --> Moving: Move ends and movement continues

    Idle --> Hurt: Entity receives damage
    Moving --> Hurt: Entity receives damage
    InterpretMove --> Hurt: Entity receives damage

    Hurt --> Idle: Recovery finishes

    Idle --> KnockedOut: Health reaches 0
    Moving --> KnockedOut: Health reaches 0
    InterpretMove --> KnockedOut: Health reaches 0
    Hurt --> KnockedOut: Health reaches 0
```

IdleState

-The character is stationary and can receive movement or move-selection input.

MovingState

-The character moves in the selected direction.

InterpretMoveState

-Executes a selected move using its JSON definition, including its animation, timing, hitboxes, and follow-ups.

-HurtState

-Handles the character's reaction and recovery after receiving damage.

-KnockedOutState

-Handles the character's defeat after its health reaches zero.

## 🗺️ Types Table

| Thing with types | Base class   | Subclasses                      | What the base class shares                                                                    |
| ---------------- | ------------ | ------------------------------- | --------------------------------------------------------------------------------------------- |
| Character        | `Character`  | `Player`, `StreetEnemy`, `Boss` | Position, velocity, health, facing direction, collision bounds, movement, and damage handling |

## 🧵 Wireframes

![Title screen](./docs/wireframes/title.png)

The title screen spells the name out in the Yakuza series' iconic Edo SZ font, pressing enter to start

![Gameplay](./docs/wireframes/play.png)

The players health bar is displayed in the top left corner of the screen and the enemies health bar over their head. You see the level you are in, you and any enemies with you.

![Gameplay](./docs/wireframes/instructions.png)

A big "How to play" title is displayed with the left side of the screen showing a table of controls and the right side displaying a short paragraph detailing the game's objective.

![Gameplay](./docs/wireframes/GameOver.png)

A big "Game Over" title is displayed, letting the player know they lost the game and that they have to press enter to leave the screen.

![Gameplay](./docs/wireframes/Victory.png)

A big "Victory" title is displayed, letting the player know they won the game and that they have to press enter to leave the screen.


## 🎨 Assets

### 🖼️ Images

- Necessary sprites will be ai generated with ChatGPT and/or manually edited.
- Actual yakuza assets were rendered via blender. using yakuza mdl tools and takuza gmd/gmt importer
- shutterstock for background

### ✏️ Fonts

- [Joystix](https://www.dafont.com/joystix.font) by Typodermic Fonts for all the UI text.
- [Edo SZ](https://www.dafont.com/edo-sz.font) by VicFieger for the title screen

### 🔊 Sounds

- The sound effects and music come from Youtube or https://pixabay.com/sound-effects/

## 📦 Code Packages

None. Everything outside `lib/` is our own code (excluding any AI assisted code).

---

## 🎬 Final Submission

> [!note]
> For the final, fill in the **Final evidence** tab of the Contract Builder (video timestamp, code link, and self-assessment for each row), then replace your contract section with the updated Markdown.

Video shared with Vik in Teams on _date_. Our itch.io page is _link_.

## 🧪 Playtest

> [!note]
> Fill this in with your contract amendment by December 11.

What our playtesters told us:

-

What we're changing because of it:

-
