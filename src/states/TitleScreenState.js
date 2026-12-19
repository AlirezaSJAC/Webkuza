import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { StateName } from "@src/enums.js";

/**
 * Shows the title until the player starts the game or opens the instructions.
 *
 * @extends {State<unknown>}
 */
export default class TitleScreenState extends State {
	/**
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { input, stateMachine } = this.game;

		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(StateName.Play);
		} else if (input.isKeyPressed(Input.KEYS.I)) {
			stateMachine.change(StateName.Instructions);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
    context.fillStyle = "#171717";

    context.fillRect(
        0,
        0,
        CANVAS_WIDTH,
        CANVAS_HEIGHT
    );

    context.textAlign = "center";

    context.fillStyle = "white";
    context.font = "42px sans-serif";

    context.fillText(
        "WEBKUZA: PROTOTYPE",
        CANVAS_WIDTH / 2,
        65
    );

    context.font = "15px sans-serif";
    context.fillStyle = "#dddddd";

    const instructions = [
        "Move using WASD or the arrow keys. Press J to punch.",
        "Move using WASD or the arrow keys. Press l to heavy attack.",
        "light attacks and heavy attacks can be chained into each other",
        "press k to block and space to",
        "Clear each area, then follow the arrow to the next one.",
        "Your health is displayed in the top-left corner."
    ];

    instructions.forEach((line, index) => {
        context.fillText(
            line,
            CANVAS_WIDTH / 2,
            105 + index * 25
        );
    });

    context.font = "20px sans-serif";
    context.fillStyle = "white";

    context.fillText(
        "Press Enter to start",
        CANVAS_WIDTH / 2,
        330
    );
}
}