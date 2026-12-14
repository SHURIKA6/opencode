/** @jsxImportSource @opentui/solid */
// A dialog whose `<Show>` selects the fallback: the other branch would throw if it ran.
import { Plugin } from "@opencode/plugin/tui"
import { Show } from "solid-js"

export default Plugin.define({
  id: "example.lazy",
  setup(context) {
    context.keymap.layer(() => ({
      mode: "global",
      commands: [
        {
          id: "lazy.open",
          run: () =>
            context.ui.dialog.show(() => (
              <Show when={false} fallback={<text>lazy fallback</text>}>
                {(() => {
                  throw new Error("lazy branch ran")
                })()}
              </Show>
            )),
        },
      ],
    }))
  },
})
