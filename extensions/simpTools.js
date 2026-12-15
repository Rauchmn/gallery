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
            opcode: 'Boolrand',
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
            opcode: 'getDeviceAspectRatio',
            blockType: Scratch.BlockType.REPORTER,
            text: 'get device aspect ratio'
        },
        {
          opcode: 'getWindowAspectRatio',
          blockType: Scratch.BlockType.REPORTER,
          text: 'get window aspect ratio'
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
  } Boolrand(){
      return Math.random() >= 0.5;
  } mathrand(){
      return Math.random();
  } castToNum(args) {
      return Scratch.Cast.toNumber(args.BOOL);
  } getDeviceAspectRatio() {
      return window.screen.width / window.screen.height;
  } getWindowAspectRatio() {
    return window.innerWidth / window.innerHeight
  }
}
Scratch.extensions.register(new SimpTools());
