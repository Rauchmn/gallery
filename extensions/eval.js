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
        color1: '#F7DF1E',
        color3: '#000000',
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
          },
          {
            opcode: 'isCorrect',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'is[JS]correct?',
            arguments: {
        JS: {
          type: Scratch.ArgumentType.STRING
        }
            }
          }
        ]
      };
    }
    eval(args) {
      try {return(eval(args.JS));} catch {return 'Invalid syntax';}
    } isCorrect(args) {
      try {eval(args.JS); return 'true';} catch {return 'false';}
    }
  }
  Scratch.extensions.register(new evalExt());
})(Scratch);
