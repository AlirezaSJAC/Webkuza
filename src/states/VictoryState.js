import Input from "@lib/Input.js";
import State from "@lib/State.js";

import {
    CANVAS_HEIGHT,
    CANVAS_WIDTH,
} from "@src/config.js";

import { StateName } from "@src/enums.js";

export default class VictoryState extends State {
    update(dt) {
        if (this.game.input.isKeyPressed(Input.KEYS.ENTER)) {
            this.game.stateMachine.change(StateName.TitleScreen);
        }
    }

    render(context) {
        context.fillStyle = "#17251d";
        context.fillRect(
            0,
            0,
            CANVAS_WIDTH,
            CANVAS_HEIGHT
        );

        context.textAlign = "center";

        context.fillStyle = "#ffffff";
        context.font = "48px sans-serif";

        context.fillText(
            "YOU WIN!",
            CANVAS_WIDTH / 2,
            CANVAS_HEIGHT / 2 - 30
        );

        context.font = "18px sans-serif";

        context.fillText(
            "You defeated every enemy.",
            CANVAS_WIDTH / 2,
            CANVAS_HEIGHT / 2 + 15
        );

        context.fillText(
            "Press Enter to return to the title screen",
            CANVAS_WIDTH / 2,
            CANVAS_HEIGHT / 2 + 65
        );
    }
}