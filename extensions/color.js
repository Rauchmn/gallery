class colorExt {
  getInfo() {
    return {
      id: 'colorExt',
      name: 'Color',
      blocks: [
        {
          opcode: 'getColor',
          blockType: Scratch.BlockType.REPORTER,
          text: 'get [color]',
          arguments: {
              color: {
                  type: Scratch.ArgumentType.COLOR
            }
          }
        },
        {
          opcode: 'RGB'
          blockType: Scratch.BlockType.REPORTER,
          text: 'get RGB'
        }
      ]
    };
  }

  getColor(args) {
    return args.color;
  } RGB() {
    return '[#FF0000,#00FF00,#0000FF]'
  }
}

Scratch.extensions.register(new colorExt());
