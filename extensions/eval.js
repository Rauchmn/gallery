(function(Scratch) {
  'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('This Custom JavaScript must run unsandboxed');
  }

  class evalExt {
    getInfo() {
      return {
        id: 'eval',
        name: 'Eval',
        blocks: [
            {
                blockType: Scratch.BlockType.LABEL,
                text: '⚠️ This extension is unsandboxed. It may run custom JavaScript. ⚠️'
            },
          {
            opcode: 'eval',
            blockType: Scratch.BlockType.REPORTER,
            text: 'eval([JS])',
            allowDropAnywhere: true,
            arguments: {
                JS: {
                    type: Scratch.ArgumentType.STRING,
                    defaultValue: 'Math.random() > 0.5'
                }
            }
          }
        ]
      };
    }
    eval(args) {
      return eval(args.JS);
    }
  }
  Scratch.extensions.register(new evalExt());
})(Scratch);
