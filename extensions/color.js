class colorExt {
  getInfo() {
    return {
      id: 'colorExt',
      name: 'Color Utils',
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
    return '{"red":"#FF0000","green":"#00FF00","blue":"#0000FF"}'
  }
}

Scratch.extensions.register(new colorExt());
