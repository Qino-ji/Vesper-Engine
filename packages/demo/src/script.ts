import type { Script } from "@vesper/scripting";

export const demoScript: Script = {
  commands: [
    {
      type: "bg",
      assetId: "bg-night",
      options: {
        transition: "fade",
        transitionOptions: { duration: 250 }
      }
    },
    {
      type: "show",
      character: "elara",
      emotion: "happy",
      options: {
        transition: "slide-left",
        transitionOptions: { duration: 250 }
      }
    },
    {
      type: "say",
      character: "elara",
      text: "Vesper Engine is running with a real DOM runtime.",
      emotion: "happy",
      options: {
        waitForInput: true
      }
    },
    {
      type: "show",
      character: "ren",
      emotion: "serious",
      options: {
        transition: "slide-right",
        transitionOptions: { duration: 250 }
      }
    },
    {
      type: "say",
      character: "ren",
      text: "Assets, transitions, dialogue, menu, jump, and stop are connected.",
      emotion: "serious"
    },
    {
      type: "menu",
      prompt: "เลือกโหมดทดสอบ",
      choices: [
        { id: "continue", text: "ต่อไป" },
        { id: "restart", text: "เริ่มใหม่" }
      ]
    },
    {
      type: "jump",
      label: "continue"
    },
    {
      type: "label",
      name: "continue"
    },
    {
      type: "say",
      character: "elara",
      text: "Demo scene finished. Runtime DOM is ready for end-to-end tests.",
      emotion: "happy"
    },
    {
      type: "wait",
      duration: 400
    },
    {
      type: "hide",
      character: "elara",
      options: {
        transition: "fade",
        transitionOptions: { duration: 200 }
      }
    },
    {
      type: "hide",
      character: "ren",
      options: {
        transition: "fade",
        transitionOptions: { duration: 200 }
      }
    },
    {
      type: "transition",
      name: "zoom",
      options: { duration: 250 }
    },
    {
      type: "stop"
    }
  ]
};
