class SimpTools {
  getInfo() {
    return {
      id: 'simpleToolsExt',
      name: 'Simple Tools',
      blocks: [
        {
          opcode: 'orElse',
          blockType: Scratch.BlockType.REPORTER,
          text: '[ONE] or else [TWO]',
          arguments: {
            ONE: {
              type: Scratch.ArgumentType.STRING
            },
            TWO: {
              type: Scratch.ArgumentType.STRING,
            }
          }
        },
        {
            opcode: 'rand',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'random',
            disableMonitor: true
        },
        {
            opcode: 'mathrand',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Math.random()',
            disableMonitor: true
        },
        {
            opcode: 'castToNum',
            blockType: Scratch.BlockType.REPORTER,
            text: 'cast [BOOL] to number',
            arguments: {
                BOOL: {
                    type: Scratch.ArgumentType.BOOLEAN
                }
            }
        },
        {
            opcode: 'alert',
            blockType: Scratch.BlockType.COMMAND,
            text: 'alert [text]',
            arguments: {
                text: {
                    type: Scratch.ArgumentType.STRING
                }
            }
        },
        {
            opcode: 'getDevicePixelRatio',
            blockType: Scratch.BlockType.REPORTER,
            text: 'get device pixel ratio'
        }
            
        ]
    };
  }

  orElse(args) {
    if (args.ONE > args.TWO){
        return args.ONE;
    } else {
        return args.TWO;
    }
  } rand(){
      return Math.random() > 0.5;
  } mathrand(){
      return Math.random();
  } castToNum(args) {
      return args.BOOL + 0;
  } alert(args) {
      alert(args.text);
  } getDevicePixelRatio() {
      return window.screen.width / window.screen.height;
  }
}
Scratch.extensions.register(new SimpTools());
