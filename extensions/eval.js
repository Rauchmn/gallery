(function(Scratch) {
  'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('This Eval Extension must run unsandboxed');
  }

  class eval {
    getInfo() {
      return {
        id: 'eval',
        name: 'Eval Extension',
        blocks: [
          {
            opcode: 'eval',
            blockType: Scratch.BlockType.REPORTER,
            text: 'eval [JS]',
            arguments: {
              JS:{
                type: Scratch.ArgumentType.STRING
              }
            }
            allowDropAnywhere: true
          }
        ]
      };
    }
    eval(args) {
      return eval(args.Js);
    }
  }
  Scratch.extensions.register(new HelloWorld());
})(Scratch);
