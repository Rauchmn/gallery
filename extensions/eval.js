(function(Scratch) {
  'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('This Extension must run unsandboxed!');
  }

  class evalExt {
    getInfo() {
      return {
        id: 'eval',
        name: 'Eval',
        blocks: [
            {
                blockType: Scratch.BlockType.LABEL,
                text: '⚠️ This extension is unsandboxed. ⚠️'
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
      try { return(eval(args.JS));} catch {console.log 'Invalid Syntax'; return 'Invalid Syntax';}
    }
  }
  Scratch.extensions.register(new evalExt());
})(Scratch);
